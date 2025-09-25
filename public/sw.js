// Ultra-optimized Service Worker for Mobile Performance
const CACHE_NAME = 'iac-marketing-v3';
const STATIC_CACHE = 'iac-static-v3';
const DYNAMIC_CACHE = 'iac-dynamic-v3';
const IMAGE_CACHE = 'iac-images-v3';

// Critical resources to cache immediately
const staticAssets = [
  '/',
  '/blog',
  '/servicos',
  '/contato',
  '/quiz',
  '/agente-ia',
  '/sobre',
  '/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png',
  '/optimized-headshot.webp',
  '/manifest.json'
];

// Install event - Cache critical resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then((cache) => {
        return cache.addAll(staticAssets);
      }),
      caches.open(IMAGE_CACHE).then((cache) => {
        // Pre-cache optimized images
        return cache.addAll([
          '/optimized-headshot.webp',
          '/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png'
        ]);
      })
    ]).then(() => {
      return self.skipWaiting();
    })
  );
});

// Activate event - Clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== STATIC_CACHE && 
              cacheName !== DYNAMIC_CACHE &&
              cacheName !== IMAGE_CACHE &&
              cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch event - Ultra-optimized caching strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip external requests except critical ones
  if (url.origin !== location.origin && 
      !url.hostname.includes('fonts.googleapis.com') &&
      !url.hostname.includes('fonts.gstatic.com')) {
    return;
  }

  // Handle different resource types with optimized strategies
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

// Optimized image handling with WebP preference
async function handleImageRequest(request) {
  const cache = await caches.open(IMAGE_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const fetchResponse = await fetch(request);
    
    if (fetchResponse.status === 200) {
      // Clone for caching
      const responseClone = fetchResponse.clone();
      
      // Cache with optimized headers
      const optimizedResponse = new Response(responseClone.body, {
        status: fetchResponse.status,
        statusText: fetchResponse.statusText,
        headers: {
          ...Object.fromEntries(fetchResponse.headers.entries()),
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
      
      await cache.put(request, optimizedResponse.clone());
      return optimizedResponse;
    }
    
    return fetchResponse;
  } catch (error) {
    // Return optimized placeholder or cached fallback
    const fallback = await cache.match('/optimized-headshot.webp');
    return fallback || new Response('', { status: 404 });
  }
}

// Handle static assets (JS, CSS) with stale-while-revalidate
async function handleStaticAssets(request) {
  const cache = await caches.open(STATIC_CACHE);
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
      // Add optimized cache headers
      const optimizedResponse = new Response(fetchResponse.body, {
        status: fetchResponse.status,
        statusText: fetchResponse.statusText,
        headers: {
          ...Object.fromEntries(fetchResponse.headers.entries()),
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
      
      await cache.put(request, optimizedResponse.clone());
      return optimizedResponse;
    }
    return fetchResponse;
  } catch (error) {
    return new Response('Resource not available offline', { 
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Handle navigation with network-first strategy
async function handleNavigation(request) {
  const cache = await caches.open(STATIC_CACHE);
  
  try {
    // Try network first for navigation (fresh content)
    const fetchResponse = await fetch(request);
    
    if (fetchResponse.status === 200) {
      await cache.put(request, fetchResponse.clone());
    }
    
    return fetchResponse;
  } catch (error) {
    // Fallback to cached version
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
  const cache = await caches.open(DYNAMIC_CACHE);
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

// Background sync for performance optimization
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-optimize') {
    event.waitUntil(doBackgroundOptimization());
  }
});

async function doBackgroundOptimization() {
  // Pre-fetch likely next pages
  const urlsToPreCache = ['/servicos', '/contato', '/blog'];
  const cache = await caches.open(DYNAMIC_CACHE);
  
  for (const url of urlsToPreCache) {
    try {
      const response = await fetch(url);
      if (response.status === 200) {
        await cache.put(url, response);
      }
    } catch (error) {
      console.log(`Pre-cache failed for ${url}`);
    }
  }
}

// Message handling for cache updates
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'UPDATE_CACHE') {
    // Force update specific resources
    event.waitUntil(updateSpecificCache(event.data.urls));
  }
});

async function updateSpecificCache(urls) {
  const cache = await caches.open(STATIC_CACHE);
  
  for (const url of urls) {
    try {
      const response = await fetch(url, { cache: 'no-cache' });
      if (response.status === 200) {
        await cache.put(url, response);
      }
    } catch (error) {
      console.log(`Cache update failed for ${url}`);
    }
  }
}