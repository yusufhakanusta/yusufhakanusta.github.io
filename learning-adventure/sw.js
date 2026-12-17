/* Learning Adventure service worker — caches the app shell so learning works offline. */
const CACHE = 'nla-3dad76f4ea2e';
const FILES = ["./","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/icon.svg","assets/audio/audio_manifest.json","assets/voice/index.json","assets/voice/voice-0.bin","assets/voice/voice-1.bin","assets/voice/voice-2.bin","assets/index-DMMVHECU.css","assets/index-B7R0CyLM.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('nla-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // never proxy third-party requests
  // Cache first. Anything else from this origin (for example an approved audio clip) is cached the first time it loads.
  e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./'))));
});
