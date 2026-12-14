// Service worker: giúp điện thoại nhận trang là app (cài được) và mở được trang khởi động khi mạng chập chờn
var BAN = 'ck-v3';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(BAN).then(function (c) { return c.addAll(['./', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable.png']); }).catch(function () {}));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (new URL(e.request.url).origin !== location.origin) return; // dữ liệu Google: không can thiệp
  e.respondWith(fetch(e.request).then(function (r) {
    var b = r.clone(); caches.open(BAN).then(function (c) { c.put(e.request, b); });
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
