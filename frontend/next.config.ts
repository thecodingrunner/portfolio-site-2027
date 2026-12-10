import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const PAGE_EXTENSIONS = ["tsx", "ts", "jsx", "js"];

export default function config(phase: string): NextConfig {
  return {
    // A self-contained server (.next/standalone) for the Docker image
    output: "standalone",
    // This directory is the app's root. Pinned, so a stray lockfile higher
    // up (outside the repo) can't change what the build traces or where
    // server.js lands
    outputFileTracingRoot: __dirname,
    cacheComponents: true,
    partialPrefetching: true,
    // *.dev.tsx files are routes only under `next dev`. The /dev kitchen
    // sink (app/[locale]/dev/page.dev.tsx) is never built for production.
    pageExtensions:
      phase === PHASE_DEVELOPMENT_SERVER
        ? ["dev.tsx", ...PAGE_EXTENSIONS]
        : PAGE_EXTENSIONS,
    turbopack: {
      root: __dirname,
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
    allowedDevOrigins: ["192.168.27.13"],
    // Partially prerendered pages stream their dynamic parts after the
    // static shell. The host Nginx buffers responses by default, which
    // would hold the shell back until the whole page is done.
    async headers() {
      return [
        {
          source: "/:path*{/}?",
          headers: [{ key: "X-Accel-Buffering", value: "no" }],
        },
      ];
    },
  };
}
