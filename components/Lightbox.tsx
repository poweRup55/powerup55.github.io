"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import type { Work } from "@/content/works";

function embedUrl(url: string) {
  const vm = url.match(/vimeo\.com\/(\d+)/);
  return vm ? `https://player.vimeo.com/video/${vm[1]}?autoplay=1&dnt=1&title=0&byline=0&portrait=0` : null;
}

export default function Lightbox({ work, onClose }: { work: Work | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!work) return;
    // Focus moves into the dialog, stays inside it, and returns to the tile on close.
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("button, iframe, video[controls], a[href]"),
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.documentElement.style.overflow = "";
      opener?.focus?.();
    };
  }, [work, onClose]);

  // Render at <body> level so no parent stacking context (filters/transforms) can trap it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const full = work?.full ?? (work ? `/works/${work.slug}.mp4` : "");
  const embed = work?.full ? embedUrl(work.full) : null;

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {work && (
        <motion.div
          key={work.slug}
          className="fixed inset-0 z-50 flex flex-col bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
        >
          <div className="flex items-start justify-between gap-6 px-4 py-3 text-[13px] md:px-6 md:py-4">
            <div>
              <h2 className="font-medium">{work.title}</h2>
              <p className="text-white/70">
                {work.description} {work.role && `· ${work.role}`} · {work.year}
              </p>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} className="-m-3 p-3 text-white/80 hover:text-white">
              Close
            </button>
          </div>
          <motion.div
            className="flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-16 md:pb-16"
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {embed ? (
              <iframe
                src={embed}
                title={`${work.title} (video player)`}
                className="aspect-video max-h-[calc(100dvh-9rem)] w-full max-w-6xl"
                // No allow-popups or allow-top-navigation: the player's own links can't leave this site.
                sandbox="allow-scripts allow-same-origin"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <video
                src={full}
                autoPlay
                controls
                loop={!work.full}
                playsInline
                onClick={(e) => e.stopPropagation()}
                aria-label={work.title}
                className="max-h-[calc(100dvh-6rem)] max-w-full object-contain md:max-h-[calc(100dvh-9rem)]"
              >
                {work.captions && <track kind="captions" src={work.captions} srcLang="en" label="English" default />}
              </video>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
