const CACHE = "madapass-v2";
const BASE = self.registration.scope;
const SHELL = ["manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];

async function precache() {
  const cache = await caches.open(CACHE);
  const page = await fetch(BASE, { cache: "reload" });
  const html = await page.clone().text();
  await cache.put(BASE, page);
  const urls = new Set(SHELL.map((path) => new URL(path, BASE).href));
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = new URL(match[1], BASE);
    if (url.origin === self.location.origin && !url.hash) urls.add(url.href);
  }
  for (const match of html.matchAll(/\/?_next\/static\/[^"'\\\s)]+\.(?:js|css)/g)) {
    urls.add(new URL(match[0].replace(/^\//, ""), BASE).href);
  }
  await Promise.all([...urls].map((url) => cache.add(url).catch(() => undefined)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function fromNetworkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) (await caches.open(CACHE)).put(request.mode === "navigate" ? BASE : request, response.clone());
    return response;
  } catch {
    return (await caches.match(request.mode === "navigate" ? BASE : request, { ignoreSearch: true })) || Response.error();
  }
}

async function fromCacheFirst(request) {
  const cached = await caches.match(request, { ignoreSearch: true });
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === "navigate" ? fromNetworkFirst(request) : fromCacheFirst(request));
});
