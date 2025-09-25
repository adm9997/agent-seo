// Mobile-optimized Service Worker
const MOBILE_CACHE_NAME = 'iac-mobile-v1';
const MOBILE_STATIC_CACHE = 'iac-mobile-static-v1';
const MOBILE_DYNAMIC_CACHE = 'iac-mobile-dynamic-v1';

// Cache only essential resources for mobile
const mobileStaticAssets = [
  '/',
  '/blog',
  '/servicos',
  '/contato',
  '/manifest.json',
  '/src/main.tsx',
  // Only cache critical images for mobile
  '/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png'
];

// Install event - cache critical mobile resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(MOBILE_STATIC_CACHE)
      .then((cache) => {
        return cache.addAll(mobileStaticAssets);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== MOBILE_STATIC_CACHE && 
              cacheName !== MOBILE_DYNAMIC_CACHE &&
              cacheName !== MOBILE_CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch event - mobile-optimized caching strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip external requests except fonts and critical CDN resources
  if (url.origin !== location.origin && 
      !url.hostname.includes('fonts.googleapis.com') &&
      !url.hostname.includes('fonts.gstatic.com')) {
    return;
  }

  // Handle different resource types
  if (request.destination === 'image') {
    event.respondWith(handleImageRequest(request));
  } else if (url.pathname.endsWith('.js') || url.pathname.endsWith('.css')) {
    event.respondWith(handleStaticAssets(request));
  } else if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
  } else {
    event.respondWith(handleDefault(request));
  }
});

// Handle image requests with mobile optimization
async function handleImageRequest(request) {
  const cache = await caches.open(MOBILE_DYNAMIC_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const fetchResponse = await fetch(request);
    
    // Only cache successful responses
    if (fetchResponse.status === 200) {
      // Clone response for caching
      const responseClone = fetchResponse.clone();
      
      // Cache with mobile-specific expiration
      await cache.put(request, responseClone);
    }
    
    return fetchResponse;
  } catch (error) {
    // Return placeholder or cached version if available
    return new Response('Image not available offline', { 
      status: 404,
      statusText: 'Not Found'
    });
  }
}

// Handle static assets (JS, CSS)
async function handleStaticAssets(request) {
  const cache = await caches.open(MOBILE_STATIC_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    // Serve from cache immediately, update in background
    fetch(request).then(response => {
      if (response.status === 200) {
        cache.put(request, response.clone());
      }
    }).catch(() => {
      // Silent fail for background update
    });
    
    return cachedResponse;
  }
  
  // Fetch and cache if not in cache
  try {
    const fetchResponse = await fetch(request);
    if (fetchResponse.status === 200) {
      await cache.put(request, fetchResponse.clone());
    }
    return fetchResponse;
  } catch (error) {
    return new Response('Resource not available offline', { 
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Handle navigation requests
async function handleNavigation(request) {
  const cache = await caches.open(MOBILE_STATIC_CACHE);
  
  try {
    // Try network first for navigation
    const fetchResponse = await fetch(request);
    
    // Cache successful navigations
    if (fetchResponse.status === 200) {
      await cache.put(request, fetchResponse.clone());
    }
    
    return fetchResponse;
  } catch (error) {
    // Fallback to cached version or offline page
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return cached index as fallback for SPA
    const indexCache = await cache.match('/');
    if (indexCache) {
      return indexCache;
    }
    
    return new Response('Page not available offline', { 
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Default handler for other requests
async function handleDefault(request) {
  const cache = await caches.open(MOBILE_DYNAMIC_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const fetchResponse = await fetch(request);
    
    if (fetchResponse.status === 200) {
      await cache.put(request, fetchResponse.clone());
    }
    
    return fetchResponse;
  } catch (error) {
    return new Response('Resource not available', { 
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Background sync for mobile (if supported)
self.addEventListener('sync', (event) => {
  if (event.tag === 'mobile-bg-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

async function doBackgroundSync() {
  // Implement background sync logic for mobile
  // This could include prefetching critical resources
  console.log('Mobile background sync executed');
}