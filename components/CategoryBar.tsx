"use client";
import { motion } from "motion/react";
import { categories, featuredWorks, works, type Filter } from "@/content/works";

const count = (id: Filter) => (id === "featured" ? featuredWorks.length : works.filter((w) => w.category === id).length);
const used = [{ id: "featured" as const, label: "Featured" }, ...categories].filter((c) => count(c.id) > 0);

type Props = {
  show: boolean;
  active: Filter | null;
  onSelect: (c: Filter | null) => void;
};

export default function CategoryBar({ show, active, onSelect }: Props) {
  const item = (id: Filter | null, label: string, n: number) => {
    const on = active === id;
    return (
      <button
        key={id ?? "all"}
        type="button"
        aria-pressed={on}
        onClick={() => onSelect(on && id ? null : id)}
        className={`relative shrink-0 py-3 transition-colors duration-300 md:-my-3 ${
          on ? "text-white" : "text-white/65 hover:text-white"
        }`}
      >
        {label}
        <sup className="ml-0.5 text-[9px] tabular-nums opacity-80">
          {n}
          <span className="sr-only"> works</span>
        </sup>
        {on && (
          <motion.span
            layoutId="cat-underline"
            className="absolute inset-x-0 bottom-2 h-px bg-white md:bottom-1"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </button>
    );
  };

  return (
    <motion.nav
      aria-label="Filter work by category"
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.8, delay: show ? 0.5 : 0 }}
      className={`no-scrollbar fixed inset-x-0 top-9 z-40 flex gap-5 overflow-x-auto px-4 text-[13px] tracking-tight mix-blend-difference
        md:inset-x-auto md:left-1/2 md:top-4 md:-translate-x-1/2 md:gap-6 md:overflow-visible md:px-0 ${show ? "" : "pointer-events-none"}`}
    >
      {item(null, "All", works.length)}
      {used.map((c) => item(c.id, c.label, count(c.id)))}
    </motion.nav>
  );
}
