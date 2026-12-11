// Funciona sin conexión: guarda la app, los datos y las fotos ya vistas.
const VERSION = "v12";
const SHELL = `shell-${VERSION}`, IMG = "img-v1", DATA = "data-v1";
const FILES = ["./", "index.html", "styles.css?v=12", "app.js?v=12", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => ![SHELL, IMG, DATA].includes(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Clima: siempre en vivo (la app guarda el último por su cuenta)
  if (url.hostname === "api.open-meteo.com") return;
  // Fotos de perfumes y fuentes: de la memoria primero
  if (url.hostname === "fimgs.net" || url.hostname.endsWith("gstatic.com") || url.hostname === "fonts.googleapis.com") {
    e.respondWith(caches.open(IMG).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }
      catch { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Calificaciones compartidas: siempre en vivo
  if (url.pathname.includes("/api/")) return;
  // Lista de perfumes: primero internet (para ver cambios), si no hay, la guardada
  if (url.pathname.endsWith("/data/perfumes.json")) {
    e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => { const copy = res.clone(); caches.open(DATA).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req)));
    return;
  }
  // App: siempre la versión de internet; la guardada solo si no hay conexión
  e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((hit) => hit || caches.match("index.html"))));
});
