"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, featuredSlugs, featuredWorks, works, type Filter, type Work } from "@/content/works";
import WorkTile from "./WorkTile";
import Lightbox from "./Lightbox";
import CategoryBar from "./CategoryBar";
import SizeSlider from "./SizeSlider";

// Columns per breakpoint: the default, and how far the size slider can go.
const COLS = {
  sm: { def: 2, min: 2, max: 3 },
  md: { def: 4, min: 2, max: 5 },
  lg: { def: 5, min: 3, max: 7 },
};
type Bp = keyof typeof COLS;
const bpNow = (): Bp => (matchMedia("(min-width: 1024px)").matches ? "lg" : matchMedia("(min-width: 768px)").matches ? "md" : "sm");

function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** "All" view: the featured works first, in their fixed order, then the rest shuffled. */
function withFeaturedFirst(list: Work[]) {
  return [...featuredWorks, ...shuffle(list.filter((w) => !featuredSlugs.includes(w.slug)))];
}

const isFilter = (v: string | null): v is Filter => v === "featured" || categories.some((c) => c.id === v);

export default function Collage({ show }: { show: boolean }) {
  const [open, setOpen] = useState<Work | null>(null);
  const close = useCallback(() => setOpen(null), []);

  // The selected category, kept in ?c=.
  const [active, setActive] = useState<Filter | null>(null);

  // Server render keeps the file order; the browser shuffles it before the intro ends.
  // "All" shows featured works first, in fixed order; a chosen category is plain random.
  const [order, setOrder] = useState(works);
  const [plain, setPlain] = useState(works);
  useEffect(() => {
    setOrder(withFeaturedFirst(works));
    setPlain(shuffle(works));
  }, []);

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

  const select = useCallback((c: Filter | null) => {
    setActive(c);
    const url = new URL(location.href);
    if (c) url.searchParams.set("c", c);
    else url.searchParams.delete("c");
    history.replaceState(history.state, "", url);
    if (matchMedia("(max-width: 767px)").matches) window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const shown =
    active === "featured" ? featuredWorks : active ? plain.filter((w) => w.category === active) : order;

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
          {shown.map((w) => (
            <WorkTile key={w.slug} work={w} onOpen={setOpen} active={show} />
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
      <Lightbox work={open} onClose={close} />
    </main>
  );
}
