const CACHE_NAME = "matias-catuogno-v3";

const APP_SHELL = [
 "./index.html",
 "./styles.css",
 "./newdate.js",
 "./menubtn.js",
 "./form.js",
 "./site.webmanifest",
 "./assets/icon/icon_192px.webp",
 "./assets/icon/icon_512px.webp",
 "./assets/icon/icon_180px.webp"
];

self.addEventListener("install", (event) => {
 event.waitUntil(
  caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
 );
 self.skipWaiting();
});

self.addEventListener("activate", (event) => {
 event.waitUntil(
  caches.keys().then((names) => Promise.all(
   names
    .filter((name) => name !== CACHE_NAME)
    .map((name) => caches.delete(name))
  ))
 );
 self.clients.claim();
});

self.addEventListener("fetch", (event) => {
 if (event.request.method !== "GET") {
  return;
 }

 if (event.request.mode === "navigate") {
  event.respondWith(
   fetch(event.request)
    .then((response) => {
     const copy = response.clone();
     caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
     return response;
    })
    .catch(() => caches.match("./index.html"))
  );
  return;
 }

 event.respondWith(
  caches.match(event.request).then((cached) => {
   if (cached) {
    return cached;
   }

   return fetch(event.request).then((response) => {
    if (response.ok && new URL(event.request.url).origin === self.location.origin) {
     const copy = response.clone();
     caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
    }
    return response;
   });
  })
 );
});