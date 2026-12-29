/* 오늘도 버거집 - 서비스워커
   - 앱 셸/아이콘은 설치 시 미리 캐시
   - HTML·매니페스트는 네트워크 우선(최신 유지), 실패하면 캐시
   - 그 외(CDN 라이브러리·폰트·아이콘)는 캐시 우선
   버전 키를 올리면 이전 캐시는 activate 단계에서 지워진다. */
const VERSION = 'burger-sim-v19';
const SHELL = [
  './',
  './index.html',
  './css/plus.css?v=19',
  './js/plus.js?v=19',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  /* 오프라인 첫 실행에도 글꼴·레이아웃이 그대로 (CDN 스타일시트) */
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
  'https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(SHELL.map(url =>
      cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k.startsWith('burger-sim-') && k !== VERSION)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

async function putSafe(cache, request, response) {
  try { await cache.put(request, response.clone()); } catch (e) { /* no-store 응답 등은 건너뜀 */ }
}

async function fixManifest(request, response) {
  if (!response || !response.ok) return response;
  if (!request.url.endsWith('manifest.webmanifest')) return response;
  const ct = response.headers.get('content-type') || '';
  if (ct.includes('manifest+json') || ct.includes('application/json')) return response;
  const body = await response.clone().text();
  return new Response(body, {
    status: 200,
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'no-cache' }
  });
}

async function handle(request) {
  const cache = await caches.open(VERSION);
  const url = new URL(request.url);
  const isNav = request.mode === 'navigate';
  const isFresh = isNav
    || url.pathname.endsWith('/index.html')
    || url.pathname.endsWith('/manifest.webmanifest');

  if (isFresh) {
    try {
      const network = await fetch(request, { cache: 'no-cache' });
      if (network && network.ok) {
        await putSafe(cache, request, network);
        if (isNav) await putSafe(cache, new Request('./index.html'), network);
      }
      return fixManifest(request, network);
    } catch (e) {
      const cached = await cache.match(request, { ignoreSearch: true })
        || await cache.match('./index.html');
      if (cached) return fixManifest(request, cached);
      return new Response('오프라인 상태예요. 연결이 돌아오면 다시 열어 주세요.', {
        status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  }

  const hit = await cache.match(request);
  if (hit) return hit;

  try {
    const network = await fetch(request);
    if (network && (network.ok || network.type === 'opaque')) {
      await putSafe(cache, request, network);
    }
    return network;
  } catch (e) {
    return Response.error();
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (!request.url.startsWith('http')) return;
  event.respondWith(handle(request));
});
