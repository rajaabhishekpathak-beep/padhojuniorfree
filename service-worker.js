// Padho Junior Free - offline support (PWA)
// Bump VERSION when the cached file list changes.
const VERSION = 'v1';
const CACHE = 'padho-junior-' + VERSION;

const CORE = [
  './',
  'index.html',
  'books.js',
  'books-data.json',
  'manifest.webmanifest',
  'icon.svg',
  'mascot%20transparent.webp'
];

// Audio lessons: cached one by one so a single missing file
// can never stop the whole offline install.
const AUDIO = [
  'audio/maths-class5-ch1.mp3',
  'audio/maths-class5-ch2.mp3',
  'audio/maths-class5-ch3.mp3',
  'audio/maths-class5-ch4.mp3',
  'audio/maths-class5-ch5.mp3',
  'audio/maths-class5-ch6.mp3',
  'audio/maths-class5-ch7.mp3',
  'audio/maths-class5-ch8.mp3',
  'audio/maths-class5-ch9.mp3',
  'audio/maths-class5-ch10.mp3',
  'audio/maths-class5-ch11.mp3',
  'audio/maths-class5-ch12.mp3',
  'audio/maths-class5-ch13.mp3',
  'audio/maths-class5-ch14.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    await Promise.allSettled(AUDIO.map((url) => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function putInCache(request, response) {
  if (response && response.ok && response.status === 200) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

// Audio players ask for byte ranges; answer them from the cached file.
async function rangeResponse(request, cached) {
  const range = request.headers.get('range');
  if (!range) return cached;
  const match = /bytes=(\d*)-(\d*)/.exec(range);
  if (!match) return cached;
  const buffer = await cached.clone().arrayBuffer();
  const total = buffer.byteLength;
  let start = match[1] ? parseInt(match[1], 10) : 0;
  let end = match[2] ? parseInt(match[2], 10) : total - 1;
  if (!match[1] && match[2]) start = Math.max(total - parseInt(match[2], 10), 0);
  end = Math.min(end, total - 1);
  if (start > end) return cached;
  return new Response(buffer.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  // Never touch feedback submissions or other non-GET requests.
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Never cache Firebase/Firestore or any cross-origin request.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/service-worker.js')) return;

  event.respondWith((async () => {
    const cached = await caches.match(request, { ignoreSearch: true });
    const isPageOrData = request.mode === 'navigate' ||
      /\.(html|js|json|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');

    if (cached) {
      if (request.headers.has('range')) return rangeResponse(request, cached);
      // Cache-first, refreshed in the background when online so
      // children still get new lessons on a later visit.
      if (isPageOrData) {
        event.waitUntil(fetch(request).then((fresh) => putInCache(request, fresh)).catch(() => {}));
      }
      return cached;
    }

    try {
      const fresh = await fetch(request);
      return await putInCache(request, fresh);
    } catch (error) {
      if (request.mode === 'navigate') {
        const fallback = await caches.match('index.html');
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});
