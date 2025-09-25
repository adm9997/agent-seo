const CACHE_NAME = 'iac-marketing-v2';
const urlsToCache = [
  '/',
  '/blog',
  '/servicos',
  '/sobre',
  '/contato',
  '/agente-ia',
  '/quiz',
  '/manifest.json'
];

// Cache static assets
const STATIC_CACHE = 'static-v2';
const staticAssets = [
  '/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png',
  '/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png'
];

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)),
      caches.open(STATIC_CACHE).then(cache => cache.addAll(staticAssets))
    ])
  );
  self.skipWaiting();
});

// Fetch event with network-first strategy for pages, cache-first for assets
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  if (request.destination === 'image') {
    // Cache-first for images
    event.respondWith(
      caches.match(request)
        .then(response => response || fetch(request).then(fetchResponse => {
          const responseClone = fetchResponse.clone();
          caches.open(STATIC_CACHE).then(cache => cache.put(request, responseClone));
          return fetchResponse;
        }))
    );
  } else if (request.mode === 'navigate') {
    // Network-first for navigation
    event.respondWith(
      fetch(request)
        .then(response => {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
          return response;
        })
        .catch(() => caches.match(request))
    );
  } else {
    // Default cache-first strategy
    event.respondWith(
      caches.match(request)
        .then(response => response || fetch(request))
    );
  }
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  const allowedCaches = [CACHE_NAME, STATIC_CACHE];
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (!allowedCaches.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});