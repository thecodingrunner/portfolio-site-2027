import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const PAGE_EXTENSIONS = ["tsx", "ts", "jsx", "js"];

export default function config(phase: string): NextConfig {
  return {
    cacheComponents: true,
    partialPrefetching: true,
    // *.dev.tsx files are routes only under `next dev`. The /dev kitchen
    // sink (app/[locale]/dev/page.dev.tsx) is never built for production.
    pageExtensions:
      phase === PHASE_DEVELOPMENT_SERVER
        ? ["dev.tsx", ...PAGE_EXTENSIONS]
        : PAGE_EXTENSIONS,
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
    allowedDevOrigins: ["192.168.27.13"],
  };
}
