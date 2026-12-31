// Keep only the application shell, immutable assets and explicitly saved records.
const root = new URL(self.registration.scope);
const name = "ntp-v1-" + root.pathname;
const url = path => new URL(path, root).href;
async function remember(path) {
  const cache = await caches.open(name);
  const response = await fetch(url(path));
  if (!response.ok) return;
  const html = await response.clone().text();
  await cache.put(url(path), response);
  const assets = new Set();
  for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = new URL(value, root);
    if (target.href.startsWith(url("_next/static/"))) assets.add(target.href);
  }
  await Promise.allSettled([...assets].map(async asset => {
    if (!await cache.match(asset)) await cache.add(asset);
  }));
}
self.addEventListener("install", event => event.waitUntil(remember("").then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("message", event => {
  const { id, remove } = event.data ?? {};
  if (!/^[a-z0-9-]+$/.test(id)) return;
  event.waitUntil(Promise.all(["documents/", "ne/documents/"].map(async prefix => {
    const path = prefix + id + "/";
    if (remove) return (await caches.open(name)).delete(url(path));
    await remember(path);
  })));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(root.href)) return;
  const asset = request.url.startsWith(url("_next/static/"));
  if (!asset && request.mode !== "navigate") return;
  event.respondWith((async () => {
    const cache = await caches.open(name);
    const cached = await cache.match(request, { ignoreVary: true });
    if (asset && cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && (asset || request.url === root.href || cached)) await cache.put(request, response.clone());
      return response;
    } catch {
      return cached ?? Response.error();
    }
  })());
});
