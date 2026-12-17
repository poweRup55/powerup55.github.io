import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    reactStrictMode: true,
    // The live site is a static export. `next dev` also serves the *.dev.ts(x)
    // routes (the /arrange page and its save endpoint), which are never built.
    ...(dev ? { pageExtensions: ["tsx", "ts", "dev.tsx", "dev.ts"] } : { output: "export" }),
    trailingSlash: true,
    images: { unoptimized: true },
  };
}
