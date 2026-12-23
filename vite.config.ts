// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // This project lives in a folder whose path contains an apostrophe (villa's club).
    // The router code-splitter emits import('...villa's club/...?tsr-split=...') — a
    // syntax error — so route-level code splitting cannot work here. Empty groupings
    // keep every route as a plain module (no split imports), which fixes dev and local
    // builds without changing runtime behavior.
    router: {
      codeSplittingOptions: {
        defaultBehavior: [],
      },
    },
  },
});
