"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, works, type Category, type Work } from "@/content/works";
import WorkTile from "./WorkTile";
import Lightbox from "./Lightbox";
import CategoryBar from "./CategoryBar";
import SizeSlider from "./SizeSlider";
import ScrollCue from "./ScrollCue";
import { packCollage } from "./packCollage";

// Columns per breakpoint: the default, and how far the size slider can go.
const COLS = {
  sm: { def: 2, min: 2, max: 3 },
  md: { def: 4, min: 2, max: 5 },
  lg: { def: 5, min: 3, max: 7 },
};
type Bp = keyof typeof COLS;
const bpNow = (): Bp => (matchMedia("(min-width: 1024px)").matches ? "lg" : matchMedia("(min-width: 768px)").matches ? "md" : "sm");

const isFilter = (v: string | null): v is Category => categories.some((c) => c.id === v);

export default function Collage({ show }: { show: boolean }) {
  const [open, setOpen] = useState<Work | null>(null);
  const close = useCallback(() => setOpen(null), []);

  // The selected category, kept in ?c=.
  const [active, setActive] = useState<Category | null>(null);

  // Size slider: 0 = the breakpoint's default, +1 = one column fewer (bigger), -1 = one more.
  const [bp, setBp] = useState<Bp | null>(null);
  const [size, setSize] = useState(0);
  useEffect(() => {
    const sync = () => setBp(bpNow());
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);
  const range = bp ? COLS[bp] : null;
  const cols = range ? Math.min(range.max, Math.max(range.min, range.def - size)) : null;

  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c");
    if (isFilter(c)) setActive(c);
  }, []);

  const select = useCallback((c: Category | null) => {
    setActive(c);
    const url = new URL(location.href);
    if (c) url.searchParams.set("c", c);
    else url.searchParams.delete("c");
    history.replaceState(history.state, "", url);
    if (matchMedia("(max-width: 767px)").matches) window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const shown = useMemo(() => (active ? works.filter((w) => w.category === active) : works), [active]);
  // Exact places that leave no empty cells, for this filter and column count.
  const cells = useMemo(() => (cols ? packCollage(shown.map((w) => w.size), cols, shown.findIndex((w) => w.biggest)) : null), [shown, cols]);

  return (
    <main id="main" className="@container px-1 pb-1 pt-[5.25rem] md:px-1.5 md:pb-1.5 md:pt-14">
      <h1 className="sr-only">Selected video work</h1>
      <CategoryBar show={show} active={active} onSelect={select} />
      <motion.div
        className="collage grid grid-flow-dense gap-1 md:gap-1.5"
        style={cols ? ({ "--cols": cols } as React.CSSProperties) : undefined}
        initial="hidden"
        animate={show ? "show" : "hidden"}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        <AnimatePresence mode="popLayout">
          {shown.map((w, i) => (
            <WorkTile key={w.slug} work={w} cell={cells?.[i]} onOpen={setOpen} active={show} />
          ))}
        </AnimatePresence>
      </motion.div>
      {range && cols && (
        <SizeSlider
          show={show}
          value={range.def - cols}
          min={range.def - range.max}
          max={range.def - range.min}
          onChange={(v) => setSize(v)}
        />
      )}
      {range && <ScrollCue show={show} />}
      <Lightbox work={open} onClose={close} />
    </main>
  );
}
