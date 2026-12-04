const CACHE = "musee-mx8dlzun";
const FILES = ["./","./index.html","./manifest.webmanifest","./favicon.svg","./icon-192.png","./icon-512.png","./assets/index-HA80HsFP.js","./assets/About-9sfkjXfZ.js","./assets/Anomalies-Chx3g5qo.js","./assets/Journey-B_Za9GLP.js","./assets/MapPage-BRRaJL_P.js","./assets/Tours-rxWnCeyQ.js","./assets/motion-D8ElGgdY.js","./assets/play-CuuHF-mx.js","./assets/react-DGZB7CBL.js","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/three-lWia1lc4.js","./assets/tunnel-WIdfSyso.js","./assets/types-pb9qH_xQ.js","./assets/fraunces-latin-ext-wght-normal-Ca2vKHc0.woff2","./assets/fraunces-latin-wght-normal-ukD16Tqj.woff2","./assets/fraunces-vietnamese-wght-normal-CnvboYUG.woff2","./assets/index-CfFVV3Is.css","./assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","./assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","./assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2"];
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
