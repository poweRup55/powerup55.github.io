import type { Work } from "@/content/works";

/** Where a tile sits on the grid: 0-based column and row, and its span in cells. */
export type Cell = { x: number; y: number; w: number; h: number };

// The normal span of each size, and the shape of the video inside it.
const SIZES: Record<Work["size"], { w: number; h: number; ratio: number }> = {
  small: { w: 1, h: 1, ratio: 1 },
  wide: { w: 2, h: 1, ratio: 16 / 9 },
  tall: { w: 1, h: 2, ratio: 9 / 16 },
  big: { w: 2, h: 2, ratio: 16 / 9 },
};

const MAX_CROP = 0.75; // how far a tile's shape may be from its video's (log scale)
const LOOKAHEAD = 4; // how many works ahead may jump the order to fill a spot
const BEAMS = [200, 2000]; // partial layouts kept at each step; the wider search runs only if the first finds nothing

type Shape = { w: number; h: number; cost: number };

/** The spans a size may take, each with a cost: 0 for the normal one, more for bigger or more cropped. */
function shapesFor(size: Work["size"], cols: number): Shape[] {
  const n = SIZES[size];
  const crop = (w: number, h: number) => Math.abs(Math.log(w / h / n.ratio));
  const shapes: Shape[] = [];
  for (let w = n.w; w <= cols; w++)
    for (let h = n.h; h <= w * 2; h++) {
      if (w === n.w && h === n.h) shapes.push({ w, h, cost: 0 });
      else if (crop(w, h) <= MAX_CROP)
        shapes.push({ w, h, cost: 0.4 + 0.5 * ((w * h) / (n.w * n.h) - 1) + 3 * Math.max(0, crop(w, h) - crop(n.w, n.h)) });
    }
  return shapes;
}

type State = { heights: number[]; used: boolean[]; cost: number; prev: State | null; index: number; cell: Cell | null };

/**
 * Places the works so the grid is a full rectangle: no empty cells in the middle
 * or in the last row. Keeps the order and the normal tile sizes as far as it can,
 * and enlarges a few tiles where the count does not divide evenly.
 * `lead` is the index of the work that must be the biggest tile (-1 for none).
 * Returns null when there is no such layout (the CSS grid then places the tiles).
 */
export function packCollage(sizes: Work["size"][], cols: number, lead = -1): Cell[] | null {
  if (!sizes.length) return null;
  const all = sizes.map((s) => shapesFor(s, cols));
  // Each set of shapes to try: with a lead, one per shape it can take, cheapest
  // first, where it is bigger than a "big" tile and all the others are smaller than it.
  const tries =
    lead < 0
      ? [all]
      : all[lead]
          .filter((l) => l.w * l.h > SIZES.big.w * SIZES.big.h)
          .sort((a, b) => a.cost - b.cost)
          .map((l) => all.map((list, i) => (i === lead ? [l] : list.filter((s) => s.w * s.h < l.w * l.h))));
  for (const beam of BEAMS)
    for (const shapes of tries) {
      const cells = search(shapes, cols, beam);
      if (cells) return cells;
    }
  return null;
}

function search(shapes: Shape[][], cols: number, width: number): Cell[] | null {
  let beam: State[] = [
    { heights: Array(cols).fill(0), used: shapes.map(() => false), cost: 0, prev: null, index: -1, cell: null },
  ];

  for (let step = 0; step < shapes.length; step++) {
    const next = new Map<string, State>();
    for (const s of beam) {
      // Always fill the topmost, leftmost free spot, so a hole can never be left behind.
      const y = Math.min(...s.heights);
      const x = s.heights.indexOf(y);
      let room = 1;
      while (s.heights[x + room] === y) room++;

      for (let i = 0, skipped = 0; i < shapes.length && skipped < LOOKAHEAD; i++) {
        if (s.used[i]) continue;
        for (const { w, h, cost } of shapes[i]) {
          if (w > room) continue;
          const heights = s.heights.slice();
          heights.fill(y + h, x, x + w);
          const used = s.used.slice();
          used[i] = true;
          const total = s.cost + cost + skipped * 0.8;
          const base = Math.min(...heights);
          const key = heights.map((v) => v - base).join() + used.map(Number).join("");
          const known = next.get(key);
          if (!known || total < known.cost)
            next.set(key, { heights, used, cost: total, prev: s, index: i, cell: { x, y, w, h } });
        }
        skipped++;
      }
    }
    beam = [...next.values()];
    if (step < shapes.length - 1) beam = beam.sort((a, b) => a.cost - b.cost).slice(0, width);
  }

  let best: State | null = null;
  for (const s of beam) if (s.heights.every((v) => v === s.heights[0]) && (!best || s.cost < best.cost)) best = s;
  if (!best) return null;
  const cells: Cell[] = [];
  for (let s: State | null = best; s?.cell; s = s.prev) cells[s.index] = s.cell;
  return cells;
}
