import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Offline-first, in the spirit of the 2029 "Great Silence": after the first visit the whole museum
 * (every chunk, font and icon) is cached by a service worker generated from the final bundle.
 */
function serviceWorker(): Plugin {
  return {
    name: "musee-sw",
    apply: "build",
    generateBundle(_, bundle) {
      const files = ["./", "./index.html", "./manifest.webmanifest", "./favicon.svg", "./icon-192.png", "./icon-512.png", ...Object.keys(bundle).map((f) => `./${f}`)];
      const version = Date.now().toString(36);
      this.emitFile({
        type: "asset",
        fileName: "sw.js",
        source: `const CACHE = "musee-${version}";
const FILES = ${JSON.stringify([...new Set(files)])};
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => null)))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); return r; }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; })));
});
`,
      });
    },
  };
}

/** Social previews need absolute URLs: set SITE_URL=https://… at build time on the host. */
function absoluteOg(): Plugin {
  const site = process.env.SITE_URL?.replace(/\/$/, "");
  return {
    name: "musee-og",
    transformIndexHtml: (html) => (site ? html.replace('content="./og.png"', `content="${site}/og.png"`) : html),
  };
}

export default defineConfig({
  plugins: [react(), serviceWorker(), absoluteOg()],
  base: "./",
  build: {
    // three.js is ~500 kB but only loads with the journey and room flights, in its own cached chunk.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("/three/")) return "three";
          if (id.includes("/motion") || id.includes("/framer-motion/")) return "motion";
          if (id.includes("/react-dom/") || id.includes("/react/") || id.includes("/scheduler/")) return "react";
          return undefined;
        },
      },
    },
  },
});
