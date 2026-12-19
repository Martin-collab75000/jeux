// Service worker de Repères : rend le jeu installable et utilisable en grande partie hors ligne.
// Après une mise à jour du jeu en ligne, augmenter VERSION pour forcer le rafraîchissement.
const VERSION = "reperes-v4";
const FICHIERS = [
  "./", "index.html", "app.js", "style.css", "lib/leaflet.js", "lib/leaflet.css", "manifest.webmanifest",
  "data/config-en-ligne.js", "data/fond-carte.js", "data/brevet.js", "data/sciences.js", "data/explorateurs.js",
  "data/arts.js", "data/litterature.js", "data/musique.js", "data/cinema.js", "data/jeux-video.js",
  "data/monuments.js", "data/sport.js", "data/cuisine.js", "data/plantes.js", "data/catalogue.js",
  "icones/icone-192.png", "icones/icone-512.png", "icones/apple-touch-icon.png"
];

self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Classement en ligne et recherche d'images Wikipédia : toujours en direct
  if (url.hostname.endsWith("supabase.co") || url.pathname.includes("/w/api.php")) return;
  // Fichiers du jeu, Leaflet, polices et images : réponse immédiate depuis le cache,
  // puis mise à jour en arrière-plan pour la prochaine fois
  ev.respondWith(caches.open(VERSION).then(async (cache) => {
    const enCache = await cache.match(req, { ignoreSearch: url.origin === location.origin });
    const reseau = fetch(req).then((rep) => {
      if (rep && (rep.ok || rep.type === "opaque")) cache.put(req, rep.clone());
      return rep;
    }).catch(() => enCache);
    return enCache || reseau;
  }));
});
