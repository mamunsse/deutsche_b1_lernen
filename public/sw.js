// Offline support: network first (so updates show immediately), cache as fallback.
const CACHE = "b1-lernen-v5";
const SHELL = [
  "/",
  "/assets/styles.css",
  "/assets/js/app.js",
  "/assets/js/lib.js",
  "/assets/data/topics.js",
  "/assets/data/sentences.js",
  "/assets/data/words.js",
  "/assets/data/grammar1.js",
  "/assets/data/grammar2.js",
  "/assets/data/exam.js",
  "/assets/data/mocktests.js",
  "/assets/data/writing.js",
  "/assets/js/schreiben.js",
  "/assets/schreiben.css",
  "/assets/js/exam.js",
  "/assets/js/scoring.js",
  "/assets/js/audio.js",
  "/assets/exam.css",
  "/assets/js/words.js",
  "/assets/words.css",
  "/assets/data/vocab.js",
  "/assets/data/exams/index.js",
  "/assets/data/exams/exam1.js",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/manifest.webmanifest",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok || res.type === "opaque") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === "navigate" ? caches.match("/") : undefined)))
  );
});
