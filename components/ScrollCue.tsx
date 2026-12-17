"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { useMotionPaused } from "./motion";

/** "Scroll for more": sits above the size slider while the page is at the top
 *  and there is more below; fades away once the visitor starts scrolling. */
export default function ScrollCue({ show }: { show: boolean }) {
  const paused = useMotionPaused();
  const [needed, setNeeded] = useState(false);

  useEffect(() => {
    const sync = () => setNeeded(scrollY < 60 && document.documentElement.scrollHeight - innerHeight > 120);
    sync();
    // The page height changes with the category filter and the size slider.
    const ro = new ResizeObserver(sync);
    ro.observe(document.body);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const on = show && needed;
  // Portaled to <body> for the same reason as the size slider.
  return createPortal(
    <motion.button
      type="button"
      // A visual hint only: keyboards and screen readers already move through the page.
      aria-hidden
      tabIndex={-1}
      onClick={() =>
        window.scrollTo({
          top: innerHeight * 0.75,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
      initial={{ opacity: 0 }}
      animate={{ opacity: on ? 1 : 0 }}
      transition={{ duration: on ? 0.8 : 0.3, delay: on ? 1.2 : 0 }}
      className={`fixed bottom-14 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-black/55 px-3 py-1.5 text-[12px] leading-4 tracking-tight text-white ring-1 ring-white/10 backdrop-blur-md md:bottom-[3.75rem] ${
        on ? "" : "pointer-events-none"
      } ${paused ? "motion-paused" : ""}`}
    >
      Scroll for more
      <svg className="scroll-cue-arrow" width="9" height="10" viewBox="0 0 9 10" fill="none" stroke="currentColor">
        <path d="M4.5 0.5v8.5M1 5.5l3.5 3.5L8 5.5" />
      </svg>
    </motion.button>,
    document.body,
  );
}
