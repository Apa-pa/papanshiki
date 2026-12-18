// キャッシュの名前（更新時にバージョンを変えると新しいキャッシュが作られます）
var CACHE_NAME = 'papanshiki-v77';

// 初回インストール時はポータル基盤（コアシェル）のみをプリキャッシュし、
// 個別ゲーム・画像・テストデータは初回アクセス時にランタイムキャッシュする
var CORE_URLS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './header04.webp',
  './202609favicon-32.png',
  './202609apple-touch-icon.png',
  './202609icon-192.png',
  './202609icon-512.png',
  './ranking.js',
  './sound.js',
  './print-helper.js',
  './firebase-ranking.js',
  './record.html',
  './dashboard.html',
  './backup.html',
  './calendar.html',
  './help.html',
  './privacy.html',
  './images/misc/player.webp',
  './images/misc/icon.webp',
  './images/characters/pippi192.webp',
  './images/characters/an192.webp',
  './images/characters/hi-192.webp',
  './images/characters/hi-an-192.webp',
  './images/icons/kiroku_icon.webp',
  './images/icons/calender_icon.webp',
  './images/icons/gacha_icon.webp',
  './images/icons/bank_icon.webp',
  './images/icons/stock_icon.webp',
  './images/icons/myroom_icon.webp',
  './images/icons/donguri.webp',
  './images/icons/math_icon.webp',
  './images/icons/Language_icon.webp',
  './images/icons/labo_icon.webp',
  './images/icons/puzzle_icon.webp',
  './images/icons/art_icon.webp',
  './images/icons/money_icon.webp',
  './images/icons/science_icon.webp',
  './images/icons/sheep_icon.webp'
];

// インストール処理（1件の欠損や通信失敗で全体インストールが失敗しないよう個別キャッシュ）
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return Promise.allSettled(
          CORE_URLS_TO_CACHE.map(function (url) {
            return cache.add(url).catch(function (err) {
              console.warn('Pre-cache skipped:', url, err);
            });
          })
        );
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

// 新しいService Workerをすぐ有効化し、古い世代のキャッシュを削除する
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (cacheNames) {
        return Promise.all(
          cacheNames
            .filter(function (cacheName) {
              return cacheName.startsWith('papanshiki-') && cacheName !== CACHE_NAME;
            })
            .map(function (cacheName) { return caches.delete(cacheName); })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

// 通信時の処理（ネットワーク優先 + ランタイムキャッシュ）
self.addEventListener('fetch', function (event) {
  // GET 以外や http(s) 以外（chrome-extension:// 等）は標準挙動に任せる
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        var responseToCache = response.clone();
        caches.open(CACHE_NAME)
          .then(function (cache) {
            cache.put(event.request, responseToCache);
          });

        return response;
      })
      .catch(function () {
        return caches.match(event.request).then(function (cached) {
          return cached || caches.match(event.request, { ignoreSearch: true });
        });
      })
  );
});
