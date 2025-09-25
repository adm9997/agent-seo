// Desktop-optimized Service Worker
const DESKTOP_CACHE_NAME = 'desktop-cache-v1';
const DESKTOP_ASSETS = [
  '/',
  '/src/assets/delivery-pizza-2025.jpg',
  '/src/assets/restaurante-chef-2025.jpg', 
  '/src/assets/petshop-animais-2025.jpg',
  '/src/assets/empresarios-marketing-2025.jpg',
  '/optimized-headshot.webp',
  '/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png'
];

// Install event - cache desktop assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(DESKTOP_CACHE_NAME)
      .then((cache) => cache.addAll(DESKTOP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== DESKTOP_CACHE_NAME && cacheName.includes('desktop')) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache with desktop-optimized strategy
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  // Desktop-specific caching strategy
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version if available
        if (response) {
          // For desktop, also fetch in background to update cache
          fetch(event.request)
            .then((fetchResponse) => {
              const responseClone = fetchResponse.clone();
              caches.open(DESKTOP_CACHE_NAME)
                .then((cache) => cache.put(event.request, responseClone));
            })
            .catch(() => {}); // Ignore fetch errors for background updates
          
          return response;
        }

        // Fetch and cache for desktop
        return fetch(event.request)
          .then((fetchResponse) => {
            // Check if valid response
            if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
              return fetchResponse;
            }

            // Clone response for caching
            const responseToCache = fetchResponse.clone();

            // Cache static assets for desktop
            if (event.request.url.includes('.jpg') || 
                event.request.url.includes('.png') || 
                event.request.url.includes('.webp') ||
                event.request.url.includes('.css') ||
                event.request.url.includes('.js')) {
              
              caches.open(DESKTOP_CACHE_NAME)
                .then((cache) => cache.put(event.request, responseToCache));
            }

            return fetchResponse;
          })
          .catch(() => {
            // Return offline fallback for desktop if needed
            if (event.request.destination === 'image') {
              return new Response('', { status: 204 });
            }
          });
      })
  );
});

// Background sync for desktop performance analytics
self.addEventListener('sync', (event) => {
  if (event.tag === 'desktop-performance-sync') {
    event.waitUntil(
      // Send any queued desktop performance data
      sendDesktopPerformanceData()
    );
  }
});

function sendDesktopPerformanceData() {
  // Implementation for sending desktop performance metrics
  return Promise.resolve();
}