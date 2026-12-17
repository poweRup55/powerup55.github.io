"use client";
import { createPortal } from "react-dom";
import { motion } from "motion/react";

type Props = {
  show: boolean;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
};

/** Preview size: a hairline slider pinned to the bottom of the screen.
 *  Higher value = bigger previews (fewer columns). */
export default function SizeSlider({ show, value, min, max, onChange }: Props) {
  const fill = max > min ? ((value - min) / (max - min)) * 100 : 0;
  // Portaled to <body>: the page wrapper animates `filter`, which would pin
  // a fixed element to the wrapper instead of the screen.
  return createPortal(
    <motion.div
      role="region"
      aria-label="Preview size controls"
      // Outside the page wrapper, so it needs its own inert during the intro.
      inert={!show}
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.8, delay: show ? 0.9 : 0 }}
      className={`fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-black/55 px-3.5 py-1.5 text-white ring-1 ring-white/10 backdrop-blur-md md:bottom-5 ${
        show ? "" : "pointer-events-none"
      }`}
    >
      <button
        type="button"
        aria-label="Smaller previews"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="-m-2 p-2 text-white/65 transition-colors hover:text-white"
      >
        <svg aria-hidden width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="currentColor">
          <rect x="0.5" y="0.5" width="3" height="3" />
          <rect x="5.5" y="0.5" width="3" height="3" />
          <rect x="0.5" y="5.5" width="3" height="3" />
          <rect x="5.5" y="5.5" width="3" height="3" />
        </svg>
      </button>
      <input
        type="range"
        aria-label="Preview size"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="size-range h-4 w-20 md:w-24"
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
      />
      <button
        type="button"
        aria-label="Bigger previews"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="-m-2 p-2 text-white/65 transition-colors hover:text-white"
      >
        <svg aria-hidden width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="currentColor">
          <rect x="0.5" y="0.5" width="8" height="8" />
        </svg>
      </button>
    </motion.div>,
    document.body,
  );
}
