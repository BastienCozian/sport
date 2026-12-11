// Généré par build.py : ne pas modifier à la main.
// Cache hors ligne : l'appli marche sans réseau une fois ouverte. Nouvelle version = nouveau cache ;
// les réglages (localStorage) ne sont pas touchés.
const VERSION = "sport-9eb90abb1c";
const FICHIERS = ["./", "index.html", "manifest.json", "icone-180.png", "icone-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(cles => Promise.all(cles.filter(k => k.startsWith("sport-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
