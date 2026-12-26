const APP_CACHE = 'koto-app-v4.2.3-b423';
const AUDIO_CACHE = 'koto-audio-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './opus-polish.css',
  './v4-experience.css',
  './app.js',
  './shadow-eval.js',
  './cloud-sync.js',
  './content.version',
  './manifest.webmanifest',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './data/audio_manifest.js',
  './data/kana_course.js',
  './data/vocab_books.js',
  './data/vocab_openjlpt.js',
  './data/grammar_course.js',
  './data/tools_data.js',
  './data/jlpt_exams.js',
  './data/reading_materials.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => {
        if (!self.registration || !self.registration.active) return self.skipWaiting();
      })
      .catch(() => {
        if (!self.registration || !self.registration.active) return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith('koto-app-') && k !== APP_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return;

  // Audio files: cache-first in persistent AUDIO_CACHE so updates don't wipe offline audio
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        } catch (err) {
          return cached || new Response('', { status: 503, statusText: 'Offline' });
        }
      })
    );
    return;
  }

  // Core app shell & data: stale-while-revalidate for instant iOS PWA launch + silent updates
  event.respondWith(
    caches.open(APP_CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const fetchPromise = fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          cache.put(req, res.clone());
        }
        return res;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(fetchPromise);
        return cached;
      }
      const net = await fetchPromise;
      if (net) return net;
      if (req.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      return new Response('Offline', { status: 503 });
    })
  );
});

async function replyClient(source, msg) {
  if (source && typeof source.postMessage === 'function') {
    source.postMessage(msg);
    return;
  }
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  for (const c of clients) c.postMessage(msg);
}

self.addEventListener('message', (event) => {
  const data = event.data || {};
  const source = event.source;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'GET_AUDIO_CACHE_STATUS') {
    event.waitUntil(
      caches.open(AUDIO_CACHE)
        .then((cache) => cache.keys())
        .then((keys) => replyClient(source, { type: 'AUDIO_CACHE_STATUS', count: keys.length }))
        .catch(() => replyClient(source, { type: 'AUDIO_CACHE_STATUS', count: 0 }))
    );
    return;
  }

  if (data.type === 'CLEAR_AUDIO_CACHE') {
    event.waitUntil(
      caches.delete(AUDIO_CACHE)
        .then(() => replyClient(source, { type: 'AUDIO_CACHE_STATUS', count: 0 }))
    );
    return;
  }

  if (data.type === 'CACHE_AUDIO_LIST' && Array.isArray(data.urls)) {
    event.waitUntil((async () => {
      const cache = await caches.open(AUDIO_CACHE);
      const urls = [...new Set(data.urls.filter(Boolean))];
      const total = urls.length;
      let done = 0;
      let failed = 0;
      const BATCH = 8;

      for (let i = 0; i < urls.length; i += BATCH) {
        const slice = urls.slice(i, i + BATCH);
        await Promise.all(slice.map(async (rel) => {
          try {
            const req = new Request(rel, { cache: 'default' });
            const hit = await cache.match(req);
            if (!hit) {
              const res = await fetch(req);
              if (res && res.ok) await cache.put(req, res);
              else failed++;
            }
          } catch (_) {
            failed++;
          } finally {
            done++;
          }
        }));
        const keys = await cache.keys();
        await replyClient(source, {
          type: 'CACHE_AUDIO_PROGRESS',
          done,
          total,
          failed,
          cachedCount: keys.length,
          finished: done >= total
        });
      }
      if (total === 0) {
        const keys = await cache.keys();
        await replyClient(source, { type: 'CACHE_AUDIO_PROGRESS', done: 0, total: 0, failed: 0, cachedCount: keys.length, finished: true });
      }
    })());
  }
});
