/* Cache names and resources are injected into the production build. */
const version = '__GUIDE_VERSION__'
const resources = __GUIDE_RESOURCES__

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(resources)))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith('ff8guide-') && key !== version).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})
self.addEventListener('message', event => {
  if (event.data === 'ACTIVATE') event.waitUntil(self.skipWaiting())
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.open(version)).match('/')))
  } else {
    event.respondWith((async () => (await (await caches.open(version)).match(request.url)) || fetch(request))())
  }
})
