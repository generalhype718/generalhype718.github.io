/* Scoped CFI Toolkit offline references. Only exact public shell paths or explicitly authorized media. */
const PREFIX = 'cfi-toolkit-hub-';
const VERSION = 'v58';
const CACHE = PREFIX + VERSION;
const MEDIA = PREFIX + VERSION + '-ii-d';
const PRES_AUDIO = PREFIX + VERSION + '-pres-audio';
const SCOPE = new URL(self.registration.scope);
const SHELL = [
  '', 'index.html', 'resource-data.js', 'resource-search.js', 'keyword-search-v1.js',
  'offline-guide.html', 'icon-192.png', 'manifest.webmanifest', 'toolkit-home.css',
  'maneuvers/', 'maneuvers/index.html',
  'maneuvers/whiteboard-cues/FIA-Maneuver-Whiteboard-Cues-4Pack.pdf', 'maneuvers/whiteboard-cues/VIII-D-Whiteboard-Cue.pdf',
  'maneuvers/whiteboard-cues/IX-C-Whiteboard-Cue.pdf', 'maneuvers/whiteboard-cues/IX-D-Whiteboard-Cue.pdf',
  'maneuvers/whiteboard-cues/IX-E-Whiteboard-Cue.pdf',
  'presentations/', 'presentations/index.html', 'presentations/task-index.js',
  'presentations/quick-cards.js', 'presentations/presentations.js', 'presentations/andrew-voice.js',
  'presentations/default-study-profile.json', 'presentations/audio/index.json',
  'presentations/side-by-side/', 'presentations/side-by-side/index.html', 'presentations/side-by-side/player.js',
  'presentations/side-by-side/player.css', 'presentations/side-by-side/data/index.json',
  'acs/', 'acs/index.html', 'acs/FOI-ACS-Annotated-A-to-F.pdf',
  ...Array.from({length:6}, (_,i) => 'acs/pages/acs-'+(i+1)+'.webp'),
  ...Array.from({length:6}, (_,i) => 'acs/pages/plain-'+(i+1)+'.webp')
];
const STUDY = ['foi-recall/', 'foi-recall/index.html', 'foi-recall/manifest.webmanifest',
  'audio/II-D/', 'audio/II-D/index.html', 'audio/II-D/audio/index.json',
  'archer-wb/', 'archer-wb/index.html', 'foi-decoder/', 'foi-decoder/index.html'];
const MEDIA_ROOT = 'audio/II-D/';
const MEDIA_FILES = [
  ...Array.from({length:7}, (_,i) => {
    const clip = 'slide-0'+(i+1);
    return ['audio/'+clip+'.mp3', 'audio/'+clip+'.json'];
  }).flat(),
  'slides/board.webp', ...Array.from({length:6}, (_,i) => 'slides/box-'+(i+1)+'.webp')
].map(path => MEDIA_ROOT + path);
const urlFor = path => new URL(path, SCOPE).href;
const shellUrls = new Set([...SHELL, ...STUDY].map(urlFor));
const mediaUrls = new Set(MEDIA_FILES.map(urlFor));
const textStudyGroups = {
  toolkit: ['', 'offline-guide.html', 'resource-data.js', 'resource-search.js', 'keyword-search-v1.js', 'toolkit-home.css', 'presentations/', 'presentations/task-index.js', 'presentations/quick-cards.js', 'presentations/presentations.js', 'presentations/andrew-voice.js', 'presentations/audio/index.json'],
  recall: ['foi-recall/'],
  principles: ['audio/II-D/', 'audio/II-D/audio/index.json'],
  archer: ['archer-wb/'],
  decoder: ['foi-decoder/']
};
async function warmStudy() {
  const cache = await caches.open(CACHE);
  await Promise.allSettled(STUDY.map(path => cache.add(new Request(urlFor(path),{cache:'reload'}))));
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(path => new Request(urlFor(path),{cache:'reload'})));
    await warmStudy();
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE && key !== MEDIA && key !== PRES_AUDIO).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
const missing = () => new Response('Not saved in this browser. Reopen the Toolkit online or use your separately saved reference PDFs.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
async function stored(cacheName, link) {
  const cache = await caches.open(cacheName);
  const response = await cache.match(link);
  return response && response.ok ? response : null;
}
async function storeOnline(req, response, cacheName, link) {
  if (response.ok && response.status === 200 && response.type === 'basic' && !req.headers.has('range')) {
    try { await (await caches.open(cacheName)).put(link,response.clone()); } catch (_) {}
  }
}
async function mediaRange(req, response) {
  const value = req.headers.get('range');
  if (!value) return response;
  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const range = /^bytes=(\d*)-(\d*)$/i.exec(value.trim());
  const invalid = () => new Response(null, {status:416, headers:{'Content-Range':'bytes */'+size}});
  if (!range || (!range[1] && !range[2]) || !size) return invalid();
  const start = range[1] ? Number(range[1]) : Math.max(0, size-Number(range[2]));
  const end = range[1] && range[2] ? Math.min(size-1,Number(range[2])) : size-1;
  if (!(Number.isSafeInteger(start) && Number.isSafeInteger(end) && start <= end && start < size)) return invalid();
  const headers = new Headers({
    'Content-Type':response.headers.get('content-type') || 'audio/mpeg',
    'Content-Range':'bytes '+start+'-'+end+'/'+size,
    'Content-Length':String(end-start+1),
    'Accept-Ranges':'bytes'
  });
  return new Response(bytes.slice(start,end+1),{status:206,headers});
}
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin) return;
  url.search = ''; url.hash = '';
  const link = url.href;
  const isMedia = mediaUrls.has(link);
  const isPresAudio = /\/presentations\/audio\/[^/]+\.(?:mp3|json)$/.test(url.pathname);
  if (!isMedia && !isPresAudio && !shellUrls.has(link)) return;
  event.respondWith((async () => {
    const cacheName = isMedia ? MEDIA : isPresAudio ? PRES_AUDIO : CACHE;
    const hit = await stored(cacheName, link).catch(() => null);
    if ((isMedia || (isPresAudio && link.endsWith('.mp3'))) && hit) return mediaRange(req,hit);
    try {
      const response = await fetch(req);
      if (response.status >= 500 && hit) return hit;
      if (!isMedia) await storeOnline(req,response,cacheName,link);
      return response;
    } catch (_) { return hit || missing(); }
  })());
});
async function snapshot() {
  const shell = await caches.open(CACHE);
  const media = await caches.open(MEDIA);
  const groups = {};
  for (const [name, paths] of Object.entries(textStudyGroups)) {
    const hits = await Promise.all(paths.map(path => shell.match(urlFor(path))));
    groups[name] = hits.every(response => response?.ok);
  }
  const mediaHits = await Promise.all(MEDIA_FILES.map(path => media.match(urlFor(path))));
  return {version:VERSION,groups,mediaCount:mediaHits.filter(r => r?.ok).length,mediaTotal:MEDIA_FILES.length};
}
self.addEventListener('message',event => {
  const port = event.ports[0];
  const action = event.data?.type;
  if (!port || !['cfi-offline-status','cfi-offline-prepare','cfi-offline-ii-d'].includes(action)) return;
  event.waitUntil((async () => {
    try {
      if (action === 'cfi-offline-prepare') await warmStudy();
      if (action === 'cfi-offline-ii-d') {
        if (!await stored(CACHE,urlFor('audio/II-D/'))) await warmStudy();
        const cache = await caches.open(MEDIA);
        /* Limited batches avoid opening many concurrent audio connections on mobile. */
        for (let i=0;i<MEDIA_FILES.length;i+=3) {
          const part = MEDIA_FILES.slice(i,i+3);
          await Promise.allSettled(part.map(path => cache.add(new Request(urlFor(path),{cache:'reload'}))));
        }
      }
      port.postMessage(await snapshot());
    } catch (_) { port.postMessage({error:'Browser storage or download failed. Use your separate PDFs.'}); }
  })());
});
