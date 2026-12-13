"use client";
import { useSyncExternalStore } from "react";

// Site-wide "pause motion" switch (WCAG 2.2.2: looping video that starts by
// itself must be pausable). Off by default; on by default for visitors whose
// system asks for reduced motion. The choice is kept per browser.
const KEY = "motion-paused";
const listeners = new Set<() => void>();

function read() {
  const saved = localStorage.getItem(KEY);
  if (saved !== null) return saved === "1";
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function setMotionPaused(paused: boolean) {
  localStorage.setItem(KEY, paused ? "1" : "0");
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useMotionPaused = () => useSyncExternalStore(subscribe, read, () => false);
