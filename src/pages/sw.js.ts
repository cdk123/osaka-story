import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const buildVersion = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  const precacheUrls = [
    '/manifest.webmanifest',
    '/favicon.svg',
    '/favicon.ico',
    '/legacy-redirect.js',
    '/icons/icon-192.svg',
    '/icons/icon-192.png',
    '/icons/icon-512.svg',
    '/icons/icon-512.png',
    '/icons/apple-touch-icon.png',
    '/',
    '/december/',
    '/stories/',
    '/places/',
    '/survival/',
    '/picks/'
  ];

  const swCode = `// PWA Service Worker for Osaka Story
// - 핵심 셸(메인 탭·아이콘·리다이렉트)을 경량 프리캐시하고, 상세 페이지는 방문 시 런타임 캐시
const CACHE_NAME = 'osaka-story-${buildVersion}';
const CORE_SHELL_URLS = ${JSON.stringify(precacheUrls, null, 2)};

function safeCachePut(key, response) {
  return caches
    .open(CACHE_NAME)
    .then((cache) => cache.put(key, response))
    .catch((err) => {
      console.warn('[sw] Cache put failed:', err);
    });
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_SHELL_URLS))
      .catch((err) => {
        console.warn('[sw] Core shell precache failed:', err);
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : undefined)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const acceptHeader = event.request.headers.get('accept') || '';
  const isHtmlRequest =
    event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    acceptHeader.includes('text/html');

  // 1. HTML 페이지 이동·Prefetch 요청: Network-First, 캐시 키는 쿼리 제외한 pathname
  if (isHtmlRequest) {
    const cacheKey = url.pathname;
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            event.waitUntil(safeCachePut(cacheKey, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() =>
          caches
            .match(cacheKey)
            .then((res) => res || caches.match('/'))
            .then(
              (res) =>
                res ||
                new Response('오프라인 상태입니다. 네트워크 연결 후 다시 시도해 주세요.', {
                  status: 503,
                  headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                })
            )
        )
    );
    return;
  }

  // 2. 정적 CSS·JS·이미지·폰트·아이콘 에셋: Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            event.waitUntil(safeCachePut(event.request, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse || new Response('', { status: 503 }));

      if (cachedResponse) {
        event.waitUntil(fetchPromise);
        return cachedResponse;
      }
      return fetchPromise;
    })
  );
});
`;

  return new Response(swCode, {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
  });
};
