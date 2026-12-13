"use client";
import { useEffect, useRef, useState } from "react";
import { intro } from "@/content/intro";
import ClayHead from "./ClayHead";
import { createMouthWindow } from "./mouthWindow";

const FPS = 12; // stop-motion "on twos"
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Keyframes that hold each pose for one frame at 12fps, like real stop-motion. */
function stepped(ms: number, ease: (t: number) => number, fmt: (t: number) => Partial<Keyframe>): Keyframe[] {
  const n = Math.max(1, Math.round((ms / 1000) * FPS));
  return Array.from({ length: n + 1 }, (_, i) => ({ offset: i / n, easing: "steps(1, end)", ...fmt(ease(i / n)) }));
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Fallback (no WebGL): how long before the clip ends the site shows through the black. */
const REVEAL_LEAD = 0.4;

/**
 * onReveal(blend): the site should start showing. blend=true means the intro
 * relies on "screen" blending to let the site through its black; false means
 * it cuts real see-through holes itself (mouth window) and needs no blending.
 */
export default function Intro({ onReveal, onDone }: { onReveal: (blend: boolean) => void; onDone: () => void }) {
  const zoomRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const boilRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const done = useRef(false);
  const revealed = useRef(false);
  const [glMode, setGlMode] = useState(false);

  const reveal = (blend = true) => {
    if (revealed.current) return;
    revealed.current = true;
    onReveal(blend);
  };
  const finish = () => {
    if (done.current) return;
    done.current = true;
    reveal(!glMode);
    onDone();
  };

  /** "Eat the screen": zoom into the mouth until it fills the viewport. */
  const eat = async (cx: number, cy: number, scale: number) => {
    const z = zoomRef.current!;
    z.style.transformOrigin = `${cx}px ${cy}px`;
    await z.animate([{ transform: "scale(1)" }, { transform: `scale(${scale})` }], {
      duration: 700,
      easing: "cubic-bezier(0.7, 0, 0.84, 0)",
      fill: "forwards",
    }).finished;
  };

  // Clay "boil": tiny random jitter every frame, the signature of hand-animated clay.
  useEffect(() => {
    const b = boilRef.current;
    if (!b) return;
    const r = (m: number) => (Math.random() * 2 - 1) * m;
    const id = setInterval(() => {
      b.style.transform = `translate(${r(1.4)}px, ${r(1.4)}px) rotate(${r(0.5)}deg)`;
    }, 1000 / FPS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(finish, 400);
      return () => clearTimeout(t);
    }
    if (intro.video) {
      const cfg = intro.video;
      const v = videoRef.current!;
      // Mouth window: the packed clip carries a mask, drawn with WebGL so the
      // open mouth is a real hole onto the site rendered underneath.
      const win = cfg.packed ? createMouthWindow(canvasRef.current!, v, cfg.aspect) : null;
      setGlMode(!!win);
      v.src = win ? cfg.packed! : cfg.src;
      const onResize = () => win?.resize();
      addEventListener("resize", onResize);

      let raf = 0;
      const tick = () => {
        const t = v.currentTime;
        if (win) {
          if (t >= cfg.siteUnderAt) reveal(false);
          // Push in on the mouth in 12fps steps, so the lips pass the screen
          // edges on any screen shape and the animation plays out to the end.
          const { from, at, mouth } = cfg.pushIn;
          const ft = Math.floor(t * FPS) / FPS;
          const u = Math.max(0, (ft - from) / (at - from));
          const target = Math.max(1.6, win.coverScale() * 1.15);
          win.draw(1, 1 + (target - 1) * u * u, mouth.x, mouth.y);
        } else if (t >= (v.duration || 3) - REVEAL_LEAD) reveal(true);
        if (!done.current) raf = requestAnimationFrame(tick);
      };
      // Browsers block sound until the visitor has interacted with the site;
      // when that happens the intro still plays, just silent.
      v.muted = false;
      v.play()
        .catch(() => { v.muted = true; return v.play(); })
        .then(() => { raf = requestAnimationFrame(tick); })
        .catch(finish);
      return () => {
        cancelAnimationFrame(raf);
        removeEventListener("resize", onResize);
        win?.dispose();
      };
    }

    let cancelled = false;
    const head = headRef.current!;
    const svg = head.querySelector("svg")!;
    const lids = Array.from(svg.querySelectorAll<SVGElement>(".lid"));
    const mouth = svg.querySelector<SVGGElement>("#mouth")!;
    const pose = (y: number, s: number) => ({ transform: `translateY(${y}dvh) scale(${s})` });

    (async () => {
      head.style.transform = "translateY(80dvh)";
      await wait(350);
      // 1. rise from the bottom, with a little overshoot
      await head.animate(
        stepped(1300, easeOut, (t) => pose(lerp(80, 0, t) + Math.sin(t * Math.PI) * -3, 1)),
        { duration: 1300, fill: "forwards" },
      ).finished;
      if (cancelled) return;
      await wait(450);
      // 2. blink
      const blink = (ms: number) =>
        Promise.all(lids.map((l) =>
          l.animate(
            [{ transform: "scaleY(0)" }, { transform: "scaleY(1)", offset: 0.4 }, { transform: "scaleY(1)", offset: 0.6 }, { transform: "scaleY(0)" }],
            { duration: ms, easing: "steps(4, end)" },
          ).finished,
        ));
      await blink(330);
      await wait(380);
      await blink(250);
      if (cancelled) return;
      await wait(300);
      // 3. lean in and open wide
      const approach = head.animate(
        stepped(900, easeInOut, (t) => pose(lerp(0, -4, t), lerp(1, 1.3, t))),
        { duration: 900, fill: "forwards" },
      ).finished;
      const open = mouth.animate(
        stepped(700, easeOut, (t) => ({ transform: `scaleY(${lerp(0.12, 1, t)}) scaleX(${lerp(1, 1.12, t)})` })),
        { duration: 700, delay: 250, fill: "forwards" },
      ).finished;
      await Promise.all([approach, open]);
      if (cancelled) return;
      await wait(200);
      // 4. eat the screen
      const inside = mouth.children[1].getBoundingClientRect();
      const scale = Math.max(innerWidth / inside.width, innerHeight / inside.height) * 2.2;
      reveal();
      await eat(inside.left + inside.width / 2, inside.top + inside.height / 2, scale);
      if (!cancelled) finish();
    })();

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`fixed inset-0 z-50 h-dvh overflow-hidden ${glMode ? "" : "bg-black"}`}>
      <div ref={zoomRef} className="absolute inset-0 will-change-transform">
        {intro.video ? (
          <>
            <video
              ref={videoRef}
              aria-hidden
              playsInline
              preload="auto"
              onEnded={finish}
              onError={finish}
              className={glMode ? "pointer-events-none absolute left-0 top-0 h-px w-px opacity-0" : "h-full w-full object-contain"}
            />
            <canvas ref={canvasRef} className={glMode ? "absolute inset-0 h-full w-full" : "hidden"} />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div ref={headRef} className="aspect-[400/480] h-[56dvh] max-w-[78vw] will-change-transform">
              <div ref={boilRef} className="h-full w-full will-change-transform">
                <ClayHead />
              </div>
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        autoFocus
        onClick={finish}
        className="absolute bottom-3 right-4 -m-3 p-3 text-[12px] tracking-tight text-white/70 transition-colors hover:text-white md:bottom-4 md:right-6"
      >
        Skip
      </button>
    </div>
  );
}
