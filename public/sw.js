
const CACHE_NAME = 'nexoleolite-offline-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      const response = await fetch('/');
      if (!response.ok) {
        throw new Error('Could not load Nexoleolite app shell');
      }

      const html = await response.clone().text();

      await cache.put('/', response.clone());
      await cache.put('/index.html', response.clone());

      const assets = [
        ...html.matchAll(/(?:src|href)="([^"]+)"/g),
      ]
        .map((match) => match[1])
        .filter((url) => url.startsWith('/assets/'));

      await Promise.allSettled(
        assets.map(async (url) => {
          const assetResponse = await fetch(url);

          if (assetResponse.ok) {
            await cache.put(url, assetResponse);
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith('nexoleolite-') &&
              key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  // Keep API and chat requests online-only.
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/ws/')
  ) {
    return;
  }

  // Serve the app page offline when navigation fails.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put('/index.html', response.clone());
          }

          return response;
        } catch {
          return (
            (await caches.match('/index.html')) ||
            (await caches.match('/')) ||
            new Response('Nexoleolite is currently offline.', {
              headers: {
                'Content-Type': 'text/plain',
              },
            })
          );
        }
      })()
    );

    return;
  }

  // Cache application scripts, styles, and images.
  const isStaticAsset =
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/images/') ||
    /\.(?:js|css|png|jpg|jpeg|svg|webp|woff2?)$/i.test(
      url.pathname
    );

  if (isStaticAsset) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);

        if (cached) {
          return cached;
        }

        try {
          const response = await fetch(request);

          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }

          return response;
        } catch {
          return new Response('', { status: 503 });
        }
      })()
    );
  }
});