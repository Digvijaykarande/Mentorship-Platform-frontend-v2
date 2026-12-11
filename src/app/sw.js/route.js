/**
 * Serves /sw.js, the service worker, with the deploy's ID written into it.
 *
 * Because the file's contents change on every deploy, the browser sees a new service worker each time,
 * installs it, and PwaRegister then refreshes the installed app. (A plain file in /public never changes,
 * so installed apps would not notice a new release until their caches expired.)
 *
 * Netlify provides DEPLOY_ID / COMMIT_REF at build time. This route is generated once at build.
 */
export const dynamic = "force-static";

const BUILD_ID = process.env.DEPLOY_ID || process.env.COMMIT_REF || String(Date.now());

const SERVICE_WORKER = `/*
 * Loyanox Mentor service worker (build ${BUILD_ID}).
 *
 * Keeps the app's own files (scripts, styles, icons) and the pages you opened so the app starts fast
 * and opens offline with a friendly fallback page.
 * Never touches /api/*: account data is not stored here. The app keeps its own small per-user copy
 * in IndexedDB, which is cleared on sign-out.
 */
const BUILD_ID = ${JSON.stringify(BUILD_ID)};
const SHELL_CACHE = "loyanox-shell-" + BUILD_ID;
const ASSET_CACHE = "loyanox-assets-" + BUILD_ID;
const PAGE_CACHE = "loyanox-pages-" + BUILD_ID;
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
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith("loyanox-") && !KEEP.includes(n)).map((n) => caches.delete(n))),
      )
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
    if (response.ok && response.type === "basic" && !response.redirected) {
      cache.put(request, response.clone()).then(() => trimPages(cache));
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    return cached || (await caches.match("/offline.html")) || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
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
`;

export function GET() {
  return new Response(SERVICE_WORKER, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Service-Worker-Allowed": "/",
    },
  });
}