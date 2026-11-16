const CACHE_NAME = "portfolio-emmanuel-v10";
const APP_SHELL = [
  "/",
  "/index.html",
  "/catalogue.html",
  "/apropos.html",
  "/projets.html",
  "/competences.html",
  "/contact.html",
  "/favicon.png",
  "/apple-touch-icon.png",
  "/manifest.webmanifest",
  "/style.css",
  "/script.js",
  "/js/icons.js",
  "/js/catalogue.js",
  "/images/catalogue-windows.jpg",
  "/images/catalogue-maintenance.jpg",
  "/images/catalogue-support.jpg",
  "/images/catalogue-network.jpg",
  "/images/catalogue-hardware.jpg",
  "/images/catalogue-printing.jpg",
  "/images/catalogue-development.jpg",
  "/images/catalogue-design.jpg",
  "/images/phoenix-mascotte.png",
  "/images/mascotte.png",
  "/images/fond.jpg",
  "/js/site-content.js",
  "/js/projects.js",
  "/js/supabase.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("portfolio-emmanuel-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  // Mettre en cache les visuels externes du catalogue pour préserver leur affichage hors ligne.
  if (url.origin !== self.location.origin) {
    const trustedImageHosts = ["images.unsplash.com", "images.pexels.com"];
    if (request.destination !== "image" || !trustedImageHosts.includes(url.hostname)) return;

    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response.ok || response.type === "opaque") {
            await cache.put(request, response.clone());
          }
          return response;
        } catch (error) {
          return new Response("", { status: 504, statusText: "Image indisponible hors ligne" });
        }
      })
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          return cached || caches.match("/index.html");
        })
    );
    return;
  }

  // Réseau prioritaire : les corrections publiées sur Netlify sont visibles
  // dès la prochaine visite, tout en conservant un secours hors ligne.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        return cached || Response.error();
      })
  );
});
