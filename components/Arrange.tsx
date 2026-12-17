"use client";
import { useEffect, useRef, useState, type DragEvent } from "react";
import { allWorks, categories, categoryLabel, usesAi, works, type Category } from "@/content/works";

type Layout = { order: string[]; hidden: string[]; ai: string[] };

/** Where a dragged card would land: before or after this one. */
type Spot = { slug: string; after: boolean };

const bySlug = new Map(allWorks.map((w) => [w.slug, w]));
const visible = new Set(works.map((w) => w.slug));
const initial: Layout = {
  order: allWorks.map((w) => w.slug),
  hidden: allWorks.filter((w) => !visible.has(w.slug)).map((w) => w.slug),
  ai: allWorks.filter((w) => usesAi(w.slug)).map((w) => w.slug),
};

const toggle = (list: string[], slug: string) =>
  list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];

/** The local page for choosing the order of the works and which ones are shown. */
export default function Arrange() {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [filter, setFilter] = useState<Category | null>(null);
  // The refs are what the drag events read; the state only draws the marker.
  const dragged = useRef<string | null>(null);
  const spot = useRef<Spot | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [target, setTarget] = useState<Spot | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const inFilter = (slug: string, f: Category | null) =>
    !f || bySlug.get(slug)!.category === f;
  const shownIn = (f: Category | null) => draft.order.filter((s) => !draft.hidden.includes(s) && inFilter(s, f));
  const shown = shownIn(filter);

  const move = (slug: string, to: string, after: boolean) => {
    if (slug === to) return;
    setDraft((d) => {
      const order = d.order.filter((s) => s !== slug);
      order.splice(order.indexOf(to) + (after ? 1 : 0), 0, slug);
      return { ...d, order };
    });
  };

  // Handled on the whole grid, so a drop in the gap between cards uses the last spot.
  const dragOver = (e: DragEvent<HTMLOListElement>) => {
    if (!dragged.current) return;
    e.preventDefault();
    const card = (e.target as Element).closest<HTMLElement>("li[data-slug]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const next = { slug: card.dataset.slug!, after: e.clientX > r.left + r.width / 2 };
    if (spot.current?.slug === next.slug && spot.current.after === next.after) return;
    spot.current = next;
    setTarget(next);
  };

  const endDrag = () => {
    dragged.current = null;
    spot.current = null;
    setDragging(null);
    setTarget(null);
  };

  /** Puts a work at a 1-based position in the list on screen. */
  const moveToPosition = (slug: string, position: number) => {
    const from = shown.indexOf(slug);
    const to = Math.min(shown.length, Math.max(1, Math.round(position))) - 1;
    if (Number.isFinite(to) && to !== from) move(slug, shown[to], to > from);
  };

  const save = async () => {
    const sent = draft;
    setStatus("saving");
    try {
      const res = await fetch("/arrange/save/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sent),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSaved(sent);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  const tabs: { id: Category | null; label: string }[] = [
    { id: null, label: "הכול" },
    ...categories,
  ];
  const button = "rounded-full px-4 py-2 text-[14px] transition-colors disabled:opacity-40";

  return (
    <main id="main" dir="rtl" lang="he" className="px-4 pb-28 pt-20 md:px-6">
      <h1 className="text-[26px] font-medium">סידור הסרטונים</h1>
      <p className="mt-1 text-[14px] text-white/70">
        גרור כרטיס למקום חדש, או הקלד מספר מיקום. כפתור AI מוסיף תיוג AI לסרטון. הסדר הוא משמאל לימין, כמו באתר.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id ?? "all"}
            type="button"
            aria-pressed={filter === t.id}
            onClick={() => setFilter(t.id)}
            className={`${button} ${filter === t.id ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"}`}
          >
            {t.label} <span className="tabular-nums opacity-60">{shownIn(t.id).length}</span>
          </button>
        ))}
      </div>

      <ol
        dir="ltr"
        onDragEnter={dragOver}
        onDragOver={dragOver}
        onDrop={(e) => {
          e.preventDefault();
          if (dragged.current && spot.current) move(dragged.current, spot.current.slug, spot.current.after);
          endDrag();
        }}
        className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3"
      >
        {shown.map((slug, i) => {
          const w = bySlug.get(slug)!;
          const ai = draft.ai.includes(slug);
          const mark = target?.slug === slug && dragging !== slug ? target : null;
          return (
            <li
              key={slug}
              data-slug={slug}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", slug);
                dragged.current = slug;
                setDragging(slug);
              }}
              onDragEnd={endDrag}
              className={`relative cursor-grab rounded-lg bg-neutral-900 active:cursor-grabbing ${dragging === slug ? "opacity-30" : ""}`}
            >
              {mark && (
                <span aria-hidden className={`absolute inset-y-0 w-1 rounded bg-sky-400 ${mark.after ? "-right-2" : "-left-2"}`} />
              )}
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/works/${slug}.jpg`} alt="" draggable={false} className="aspect-[4/5] w-full rounded-t-lg object-cover" />
                <input
                  // Remounts when the position changes, so it always shows the real one.
                  key={i}
                  type="number"
                  min={1}
                  max={shown.length}
                  defaultValue={i + 1}
                  aria-label={`מיקום: ${w.title}`}
                  onFocus={(e) => e.currentTarget.select()}
                  onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                  onBlur={(e) => {
                    const n = e.currentTarget.valueAsNumber;
                    e.currentTarget.value = String(i + 1);
                    moveToPosition(slug, n);
                  }}
                  className="absolute left-2 top-2 h-8 w-11 rounded-full bg-black/75 text-center text-[14px] font-medium tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              <div className="p-2.5">
                <p className="truncate text-[13px] font-medium" title={w.title}>{w.title}</p>
                <p className="text-[12px] text-white/65">{categoryLabel(w.category)}</p>
                <button
                  type="button"
                  dir="rtl"
                  aria-pressed={ai}
                  aria-label={`יש AI: ${w.title}`}
                  onClick={() => setDraft((d) => ({ ...d, ai: toggle(d.ai, slug) }))}
                  className={`mt-2 w-full rounded-md py-1.5 text-[13px] transition-colors ${ai ? "bg-sky-400 font-medium text-black" : "bg-white/10 text-white/70 hover:bg-white/20"}`}
                >
                  {ai ? "✓ יש AI" : "אין AI"}
                </button>
                <button
                  type="button"
                  dir="rtl"
                  aria-label={`הורד מהאתר: ${w.title}`}
                  onClick={() => setDraft((d) => ({ ...d, hidden: toggle(d.hidden, slug) }))}
                  className="mt-2 w-full rounded-md bg-white/10 py-1.5 text-[13px] transition-colors hover:bg-red-500/40"
                >
                  הורד מהאתר
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {draft.hidden.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[18px] font-medium">לא מוצגים באתר ({draft.hidden.length})</h2>
          <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2">
            {draft.hidden.map((slug) => (
              <li key={slug} className="flex items-center gap-3 rounded-lg bg-neutral-900 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/works/${slug}.jpg`} alt="" className="size-12 rounded object-cover opacity-60" />
                <span dir="ltr" className="min-w-0 flex-1 truncate text-right text-[13px]">{bySlug.get(slug)!.title}</span>
                <button
                  type="button"
                  aria-label={`החזר לאתר: ${bySlug.get(slug)!.title}`}
                  onClick={() => setDraft((d) => ({ ...d, hidden: toggle(d.hidden, slug) }))}
                  className="rounded-md bg-white/10 px-3 py-1.5 text-[13px] transition-colors hover:bg-white/20"
                >
                  החזר
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center gap-3 border-t border-white/15 bg-neutral-950 px-4 py-3 md:px-6">
        <button type="button" onClick={save} disabled={!dirty || status === "saving"} className={`${button} bg-white font-medium text-black`}>
          {status === "saving" ? "שומר…" : "שמור"}
        </button>
        <button type="button" onClick={() => setDraft(saved)} disabled={!dirty} className={`${button} bg-white/10 hover:bg-white/20`}>
          בטל שינויים
        </button>
        <a href="/" target="_blank" className={`${button} bg-white/10 hover:bg-white/20`}>פתח את האתר</a>
        <p role="status" className="text-[13px] text-white/70">
          {status === "error"
            ? "השמירה נכשלה. נסה שוב."
            : dirty
              ? "יש שינויים שלא נשמרו"
              : "הכול שמור במחשב. האתר החי מתעדכן רק אחרי פרסום."}
        </p>
      </div>
    </main>
  );
}
