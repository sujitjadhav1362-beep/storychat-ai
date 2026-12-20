const CACHE_NAME = "storychat-ai-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Network-first passthrough so live Supabase auth & chats stay fresh
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
