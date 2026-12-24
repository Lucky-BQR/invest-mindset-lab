// ==================== 知行认知 · PWA 离线缓存与秒刷新引擎 (v27.0) ====================
// 策略：HTML 导航采用 no-cache 强校验网络优先（彻底消除 GitHub Pages 10 分钟旧缓存），断网无缝回退离线缓存；图片采用 Cache-First
const CACHE_NAME = 'zhixing-invest-pwa-v35-0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './study/study.css',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/hero-growth.jpg',
  './app.js',
  './global-search.js',
  './courses/vol2-3.js',
  './courses/vol4-5.js',
  './courses/vol6-classics.js',
  './courses/vol7-9.js',
  './courses/vol10-12.js',
  './courses/vol13-14.js',
  './courses/vol15-16.js',
  './courses/vol17-practice.js',
  './courses/vol18-deep-invest.js',
  './courses/vol19-20-mastery.js',
  './courses/vol21-24-dojo.js',
  './courses/vol25-28-sandbox.js',
  './courses/vol29-32-masters.js',
  './courses/vol33-34-buyside1.js',
  './courses/vol35-36-buyside2.js',
  './courses/vol37-38-forensic.js',
  './courses/vol39-40-arb-200.js',
  './wiki/data-part1.js',
  './wiki/data-part2.js',
  './wiki/data-part3.js',
  './wiki/data-part4.js',
  './wiki/data-v13.js',
  './wiki/data-v14-invest.js',
  './wiki/data-v15-invest.js',
  './wiki/data-v16-invest.js',
  './wiki/data-v17-invest.js',
  './wiki/data-v19-invest.js',
  './wiki/data-v20-invest.js',
  './wiki/data-v21-invest.js',
  './wiki/finance-bridge.js',
  './wiki/wiki-app.js',
  './study/diagrams-backup.js',
  './study/sources.js',
  './study/readings.js',
  './study/world.js',
  './study/cases.js',
  './study/thinkers.js',
  './study/labs.js',
  './study/dojo.js',
  './study/sandbox.js',
  './study/companion.js',
  './study/playbook-theater.js',
  './study/masters-dossiers.js',
  './study/elder-log.js',
  './study/guide-playbook.js',
  './study/macro-alloc.js',
  './study/valuation-trade.js',
  './study/rules-antiscam.js',
  './study/report-masters.js',
  './study/plan.js',
  './study/materials.js',
  './study/local-library.js',
  './study/study.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(CORE_ASSETS.map(url => cache.add(new Request(url, { cache: 'reload' }))))
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isMedia = /\.(jpg|jpeg|png|svg|webp|ico)$/i.test(url.pathname);
  if (isMedia) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  // HTML 导航使用 no-cache 绕开 GitHub Pages 10 分钟 HTTP 磁盘缓存，确保刷新即见最新版；断网自动回退离线缓存
  const isNav = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  const netReq = isNav ? new Request(req, { cache: 'no-cache' }) : req;
  event.respondWith(
    fetch(netReq)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html')))
  );
});
