import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const buildVersion = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  const precacheUrls = [
    '/manifest.webmanifest',
    '/favicon.svg',
    '/icons/icon-192.svg',
    '/icons/icon-192.png',
    '/icons/apple-touch-icon.png',
    '/',
    '/december/',
    '/stories/',
    '/places/',
    '/survival/',
    '/picks/'
  ];

  const swCode = `// PWA Service Worker for Osaka Story
// - 핵심 셸(메인 탭·아이콘)만 경량 프리캐시하고, 상세 페이지는 방문 시 런타임 캐시
const CACHE_NAME = 'osaka-story-${buildVersion}';
const CORE_SHELL_URLS = ${JSON.stringify(precacheUrls, null, 2)};

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : undefined)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // 1. HTML 페이지 이동 요청: Network-First, 캐시 키는 쿼리 제외한 pathname
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    const cacheKey = url.pathname;
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(cacheKey).then((res) => res || caches.match('/')))
    );
    return;
  }

  // 2. 정적 이미지·폰트·아이콘 에셋: Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse || new Response('', { status: 503 }));

      return cachedResponse || fetchPromise;
    })
  );
});
`;

  return new Response(swCode, {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
  });
};
