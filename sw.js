// Gaga Korean PWA Service Worker (App Shell + Runtime Media Cache + Controlled Updates)
const SHELL_CACHE = "gaga-shell-v137";
const MEDIA_CACHE = "gaga-media-v11";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./styles.css",
  "./app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./vowels/index.html",
  "./vowels/app.js",
  "./consonants/index.html",
  "./consonants/app.js",
  "./data-curriculum.js",
  "./data-hangul.js",
  "./data-hangul-strokes.js",
  "./data-weakness-ru.js",
  "./data-l1-tips.js",
  "./data-audio-map.js",
  "./data-grammar-cautions-b12.js",
  "./data-grammar-cautions-i12.js",
  "./data-grammar-cautions-a12.js",
  "./data-lesson-culture.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: "no-cache" }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      )
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("gaga-shell-") && k !== SHELL_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 1. Navigation requests: Network-First -> cached index.html -> offline.html
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true })
            .then((hit) => hit || caches.match("./index.html"))
            .then((hit) => hit || caches.match("./offline.html"))
        )
    );
    return;
  }

  // 2. Audio & Images: Cache-First (instant playback + offline replay of visited lessons)
  if (/\/(audio|images|icons)\//.test(url.pathname)) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.ok && res.status === 200) {
              cache.put(req, res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  // 3. Scripts, Styles & Data modules: Network-First with offline fallback (ignoreSearch)
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
