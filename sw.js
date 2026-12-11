// Généré par build.py : ne pas modifier à la main.
// Cache hors ligne : l'appli marche sans réseau une fois ouverte. Nouvelle version = nouveau cache ;
// les réglages (localStorage) ne sont pas touchés.
// Page : réseau d'abord (3 s au plus), sinon la copie en cache → à jour dès l'ouverture quand il y a du réseau.
// Installation : fichiers relus sur le serveur (cache: "reload"), pas dans le cache HTTP (10 min sur GitHub Pages).
const VERSION = "sport-4abf2e4b10";
const FICHIERS = ["./", "index.html", "manifest.json", "icone-180.png", "icone-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(cles => Promise.all(cles.filter(k => k.startsWith("sport-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const enCache = req => caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }));
self.addEventListener("fetch", e => {
  const page = e.request.mode === "navigate" || /\/(index\.html)?$/.test(new URL(e.request.url).pathname);
  if (!page) { e.respondWith(enCache(e.request).then(r => r || fetch(e.request))); return; }
  e.respondWith(new Promise(resolve => {
    let fini = false;
    const copie = () => enCache("index.html").then(r => r || enCache("./")).then(r => r || fetch(e.request));
    const fin = r => { if (!fini) { fini = true; clearTimeout(t); resolve(r); } };
    const t = setTimeout(() => { if (!fini) { fini = true; resolve(copie()); } }, 3000);
    fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(r => {
      if (!r.ok) { fin(copie()); return; }
      const c2 = r.clone(); caches.open(VERSION).then(c => c.put("index.html", c2)).catch(() => {});
      fin(r);
    }).catch(() => fin(copie()));
  }));
});
