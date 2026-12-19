// Minimal service worker: makes the site installable. Always uses the network,
// so new versions of the site appear immediately.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
