const CACHE_NAME = 'tavinx-v1';
const ASSETS = [
    './',
    './index.html',
    './login.html',
    './css/style.css',
    './css/animations.css',
    './css/responsive.css',
    './js/auth.js',
    './js/panel.js',
    './js/utils.js',
    './manifest.json'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});
