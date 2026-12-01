/* Feirinha da Agricultura Familiar — service worker
   Guarda o app e as fotos no aparelho para abrir mesmo sem internet.
   Ao publicar uma versão nova do catálogo, some 1 em VERSAO. */

const VERSAO = "feirinha-af-v1";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icone-192.png",
  "./icone-512.png",
  "./icone-512-maskable.png",
  "./apple-touch-icon.png",
  "./favicon.png"
];
/* outros endereços que podem ser guardados: fotos (Wikimedia) e fonte Inter */
const EXTERNOS = ["upload.wikimedia.org", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSAO)
      .then(c => c.addAll(ARQUIVOS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== VERSAO).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  const local = url.origin === location.origin;
  if(!local && !EXTERNOS.includes(url.hostname)) return;   // WhatsApp etc.

  // rede primeiro para a página; cache primeiro para o resto
  if(req.mode === "navigate"){
    e.respondWith(
      fetch(req)
        .then(r => { const c = r.clone(); caches.open(VERSAO).then(x => x.put(req, c)); return r; })
        .catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(cacheado => cacheado || fetch(req).then(r => {
      // guarda respostas boas (e as "opacas" de imagens de outros sites)
      if(r.ok || r.type === "opaque"){
        const c = r.clone();
        caches.open(VERSAO).then(x => x.put(req, c));
      }
      return r;
    }))
  );
});
