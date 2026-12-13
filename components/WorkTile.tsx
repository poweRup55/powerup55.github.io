"use client";
import { useEffect, useRef, useState, type Ref } from "react";
import { motion } from "motion/react";
import { categoryLabel, linkSite, type Work } from "@/content/works";
import { useMotionPaused } from "./motion";

const span: Record<Work["size"], string> = {
  small: "",
  wide: "col-span-2",
  tall: "row-span-2",
  big: "col-span-2 row-span-2",
};

type Props = { work: Work; onOpen: (w: Work) => void; active: boolean; /** Lets AnimatePresence measure the tile as it leaves. */ ref?: Ref<HTMLElement> };

export default function WorkTile({ work, onOpen, active, ref: tileRef }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const paused = useMotionPaused();

  // Pick the file size for this screen, then play only while on screen.
  useEffect(() => {
    const v = ref.current;
    if (!v || !active || work.posterOnly) return; // wait until the intro is over; poster-only tiles have no loop
    if (paused) { v.pause(); return; } // visitor stopped the videos: still frame only
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return; // poster only
    const small = matchMedia("(max-width: 767px)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSrc((s) => s ?? `/works/${work.slug}${small ? "-sm" : ""}.mp4`);
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [work.slug, work.posterOnly, active, paused]);

  useEffect(() => {
    if (src && !paused) ref.current?.play().catch(() => {});
  }, [src, paused]);

  const site = work.link ? linkSite(work.link) : null;
  const ai = work.ai ? [work.ai].flat() : [];
  const shared = {
    layout: "position" as const,
    variants: { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } } },
    // Filtered out: a plain fade while the rest close the gap.
    exit: { opacity: 0, transition: { duration: 0.3 } },
    className: `tile group relative overflow-hidden bg-neutral-950 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${span[work.size]}`,
  };

  const body = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/works/${work.slug}.jpg`} alt="" className="media absolute inset-0 h-full w-full object-cover" />
      <video
        ref={ref}
        src={src ?? undefined}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setReady(true)}
        className={`media absolute inset-0 h-full w-full object-cover transition-[opacity,filter] duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />
      <div className="caption pointer-events-none absolute inset-x-0 bottom-0 flex items-end gap-2 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 md:p-4">
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-[11px] leading-none text-white/75">
            {categoryLabel(work.category)} · {work.year}
          </p>
          <p className="text-[13px] font-medium leading-tight tracking-tight">{work.title}</p>
          <p className="mt-0.5 text-[12px] leading-snug text-white/80">{work.description}</p>
        </div>
        {/* Holds the badge's place so the caption text never runs under it. */}
        {ai.length > 0 && <span className="invisible"><AiBadges labels={ai} /></span>}
      </div>
      {ai.length > 0 && (
        <div className="pointer-events-none absolute bottom-2 right-2 md:bottom-3 md:right-3">
          <AiBadges labels={ai} />
        </div>
      )}
      {work.cue && (
        <>
          <span aria-hidden className="cue-glow pointer-events-none absolute inset-0">
            <span className="cue-orbit absolute inset-0" />
          </span>
          <span aria-hidden className="cue-orbit pointer-events-none absolute inset-0" />
        </>
      )}
      {(work.cue || work.highlight) && (
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1 md:left-3 md:top-3">
          {work.cue && (
            <span className="cue-label relative flex items-center gap-1.5 overflow-hidden rounded-full bg-white py-1 pl-1.5 pr-2.5 text-[11px] font-medium leading-none tracking-tight text-black">
              <span className="flex size-3.5 items-center justify-center rounded-full bg-black text-white">
                <svg aria-hidden width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><path d="M1 .6v4.8L5.2 3 1 .6Z" /></svg>
              </span>
              {work.cue}
            </span>
          )}
          {work.highlight && (
            <span className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium leading-none tracking-tight text-white tabular-nums backdrop-blur-sm">
              <HighlightIcon icon={work.highlight.icon} />
              {work.highlight.text}
            </span>
          )}
        </div>
      )}
    </>
  );

  // A post on another site opens there, in a new tab; everything else plays in the popup.
  if (work.link)
    return (
      <motion.a
        {...shared}
        ref={tileRef as Ref<HTMLAnchorElement>}
        href={work.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${work.cue ? `${work.cue}: ` : ""}${work.title} — ${work.description}${work.highlight ? ` · ${work.highlight.text}` : ""}${ai.length ? ` · ${ai.join(", ")}` : ""} (opens ${site} in a new tab)`}
      >
        {body}
      </motion.a>
    );

  return (
    <motion.button {...shared} ref={tileRef as Ref<HTMLButtonElement>} type="button" onClick={() => onOpen(work)} aria-label={`${work.cue ? `${work.cue}: ` : ""}${work.title} — ${work.description}${work.highlight ? ` · ${work.highlight.text}` : ""}${ai.length ? ` · ${ai.join(", ")}` : ""}`}>
      {body}
    </motion.button>
  );
}

/** Marks work where AI is the craft itself, in the same quiet style as the
 *  views/award tags: one small pill per label, stacked in the corner. */
function AiBadges({ labels }: { labels: string[] }) {
  return (
    <span aria-hidden className="flex shrink-0 flex-col items-end gap-1">
      {labels.map((l) => (
        <span key={l} className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium leading-none tracking-tight text-white backdrop-blur-sm">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
            <path d="M6 0c.4 2.9 1.6 4.6 6 6-4.4 1.4-5.6 3.1-6 6-.4-2.9-1.6-4.6-6-6 4.4-1.4 5.6-3.1 6-6Z" />
          </svg>
          {l}
        </span>
      ))}
    </span>
  );
}

/** Tiny glyphs for the highlight tag: an eye for views, a heart for likes, a star for a win. */
function HighlightIcon({ icon }: { icon: NonNullable<Work["highlight"]>["icon"] }) {
  if (icon === "views")
    return (
      <svg aria-hidden width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M1 6s1.8-3.5 5-3.5S11 6 11 6 9.2 9.5 6 9.5 1 6 1 6Z" />
        <circle cx="6" cy="6" r="1.5" />
      </svg>
    );
  if (icon === "likes")
    return (
      <svg aria-hidden width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
        <path d="M6 10.6S1 7.6 1 4.4A2.6 2.6 0 0 1 6 3.3a2.6 2.6 0 0 1 5 1.1c0 3.2-5 6.2-5 6.2Z" />
      </svg>
    );
  return (
    <svg aria-hidden width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
      <path d="M6 .8l1.55 3.2 3.5.48-2.55 2.44.62 3.48L6 8.75 2.88 10.4l.62-3.48L.95 4.48l3.5-.48L6 .8Z" />
    </svg>
  );
}
