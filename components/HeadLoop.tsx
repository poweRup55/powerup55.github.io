"use client";
import { useEffect, useRef } from "react";
import { useMotionPaused } from "./motion";

/** The floating head on the About page. Obeys the "Pause videos" button and the
 *  system's reduced-motion setting: paused, it is a still picture. */
export default function HeadLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const paused = useMotionPaused();
  useEffect(() => {
    if (paused) ref.current?.pause();
    else ref.current?.play().catch(() => {});
  }, [paused]);
  return (
    <video
      ref={ref}
      className="w-full mix-blend-screen"
      src="/about/head-float.mp4"
      poster="/about/head-float.jpg"
      loop
      muted
      playsInline
      preload="auto"
    />
  );
}
