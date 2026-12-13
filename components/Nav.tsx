"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { setMotionPaused, useMotionPaused } from "./motion";

export default function Nav() {
  const path = usePathname();
  const paused = useMotionPaused();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 text-[13px] tracking-tight mix-blend-difference md:px-6 md:py-4">
      <Link href="/" className="pointer-events-auto -m-3 p-3 font-medium">
        Yehonatan Koritny
      </Link>
      <div className="flex items-center gap-5">
        {path === "/" && (
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setMotionPaused(!paused)}
            className="pointer-events-auto -m-3 p-3 text-white/70 transition-colors hover:text-white"
          >
            {paused ? "Play videos" : "Pause videos"}
          </button>
        )}
        <Link
          href={path === "/about" ? "/" : "/about"}
          className="pointer-events-auto -m-3 p-3 text-white/70 transition-colors hover:text-white"
        >
          {path === "/about" ? "Work" : "About"}
        </Link>
      </div>
    </header>
  );
}
