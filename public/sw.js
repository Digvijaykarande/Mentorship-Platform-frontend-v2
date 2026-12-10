/*
 * Loyanox Mentor service worker.
 *
 * What it does: keeps the app's own files (scripts, styles, icons) and the pages you have opened so the
 * app starts fast and still opens offline, with a friendly fallback page.
 * What it never does: touch /api/*. Account data is never stored here; it comes from the server,
 * and the app keeps its own small, per-user copy in IndexedDB (cleared on sign-out).
 *
 * Bump VERSION to drop old caches after changing this file.
 */
const VERSION = "v1";
const SHELL_CACHE = `loyanox-shell-${VERSION}`;
const ASSET_CACHE = `loyanox-assets-${VERSION}`;
const PAGE_CACHE = `loyanox-pages-${VERSION}`;
const KEEP = [SHELL_CACHE, ASSET_CACHE, PAGE_CACHE];
const MAX_PAGES = 30;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(["/offline.html", "/icons/icon-192.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith("loyanox-") && !KEEP.includes(n)).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

const isStaticAsset = (url) => url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/");

async function cacheFirst(request) {
  const cache = await caches.open(ASSET_CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function trimPages(cache) {
  const keys = await cache.keys();
  if (keys.length > MAX_PAGES) await Promise.all(keys.slice(0, keys.length - MAX_PAGES).map((k) => cache.delete(k)));
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGE_CACHE);
  try {
    const response = await fetch(request);
    // Only plain successful pages: never redirects or errors.
    if (response.ok && response.type === "basic" && !response.redirected) {
      cache.put(request, response.clone()).then(() => trimPages(cache));
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    return cached || (await caches.match("/offline.html")) || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return; // never cache API traffic
  if (url.pathname === "/sw.js") return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }
  if (isStaticAsset(url)) event.respondWith(cacheFirst(request));
});
