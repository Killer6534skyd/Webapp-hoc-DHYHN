const CACHE_NAME = 'webapp-hoc-dhyhn-v2.5.3';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './favicon.svg',
  './styles/main.css',
  './data/courses-init.js',
  './data/courses/cnxhkh_y3.js',
  './data/courses-bootstrap.js',
  './js/state.js',
  './js/study.js',
  './js/exam.js',
  './js/flashcard.js',
  './js/analytics.js',
  './js/profiles-cloud.js',
  './js/question-manager.js',
  './js/annotations.js',
  './js/clinical-tools.js',
  './js/pro-tools.js',
  './js/theme-studio.js',
  './js/study-advanced.js',
  './js/exam-analytics-pro.js',
  './js/course-hub.js',
  './js/init.js',
  './assets/banner-v250.svg',
  './assets/themes/sky_clear_clouds.jpg',
  './assets/themes/sky_lilac_pastel.jpg',
  './assets/themes/sky_peach_dawn.jpg',
  './assets/themes/sky_rose_sunset.jpg',
  './assets/themes/sky_whale_gold.jpg',
  './assets/themes/sky_starry_teal.jpg',
  './assets/themes/sky_midnight_moon.jpg',
  './assets/themes/sky_moon_gold.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isFontHost = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !isFontHost) return;

  // Stale-while-revalidate for fast loading and offline access (including Web Fonts)
  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(event.request).then(cachedResponse => {
        const fetchPromise = fetch(event.request).then(networkResponse => {
          if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => cachedResponse);
        return cachedResponse || fetchPromise;
      })
    )
  );
});
