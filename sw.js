/*
 * Service Worker — DAR AL ARQAM SCHOOL ERP (App Shell Only — v3)
 * SECURITY POLICY:
 *   - Caches ONLY static launcher shell files (HTML/manifest/icons).
 *   - NEVER caches Google Apps Script responses, student records, fees,
 *     salaries, attendance, authentication tokens, or any API calls.
 */
var CACHE_NAME = 'daa-erp-shell-v3-mobile-fix';
var SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/favicon-32.png',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

self.addEventListener('install', function(event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(SHELL_ASSETS);
    })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
            .map(function(k) { return caches.delete(k); })
      );
    }).then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  // NEVER intercept or cache cross-origin traffic (Cloudflare Worker, Google Apps Script, APIs, Auth)
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-first for same-origin static shell files
  event.respondWith(
    fetch(req).then(function(res) {
      if (res && res.status === 200 && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function(cache) { cache.put(req, copy); });
      }
      return res;
    }).catch(function() {
      return caches.match(req);
    })
  );
});
