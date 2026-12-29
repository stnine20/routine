// 주간 루틴표: 항상 새 버전을 먼저 받고, 인터넷이 없으면 저장해 둔 화면을 보여줘요
const CACHE = "routine-v19";
const SHELL = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
// 책첵과 주소가 같으므로 내 것(routine-)만 지워요
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("routine-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.mode === "navigate" ? e.request.url : e.request, {cache: "no-cache"}).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then(async c => (await c.match(e.request)) || (e.request.mode === "navigate" ? c.match("index.html") : Response.error()))));
});
