// BrainStride offline copy (service worker). build.js fills in VERSION and the file list; deploy.sh puts this
// file next to index.html. The page opens from the phone's copy at once; a fresh copy is fetched in the
// background and used on the next visit. Only this site's own files are kept; nothing about players is stored here.
// To switch it off everywhere: deploy a sw.js that only calls self.registration.unregister().
const VERSION = '6a5c3c6d2c';
const APP = 'bs-app-' + VERSION; const FILES = 'bs-files';   // FILES: content-named files (fonts, Tamil text, question banks)
const SCOPE = self.registration.scope; const PAGE = new URL('./', SCOPE).href;
const PRECACHE = ["assets/atkinson-400.woff2","assets/atkinson-700.woff2","assets/banks-all-20d3a19d00.js"];
const LANG_FILES = {"en":["assets/banks-en-748179e058.js"],"ta":["assets/ta-07113bf751.js","assets/banks-ta-4c3e7212c3.js"]}; // per language: the page keeps these itself on a first visit (keepFile in the app)
const TA_RE = /\/assets\/(ta|banks-ta)-[0-9a-f]+\.js$/; const EN_RE = /\/assets\/banks-en-[0-9a-f]+\.js$/;
const ONE_FILE_RE = /\/assets\/banks-[0-9a-f]+\.js$/; // before 2026-12-30 both languages shared one file
const OLD_RE = /\/assets\/(ta|banks|banks-all|banks-en|banks-ta)-[0-9a-f]+\.js$/;
self.addEventListener('install', e => e.waitUntil((async () => {
  const app = await caches.open(APP); await app.put(PAGE, await fetch(PAGE, { cache: 'no-cache' }));
  const files = await caches.open(FILES); const had = (await files.keys()).map(r => r.url);
  await files.addAll(PRECACHE.map(f => new URL(f, SCOPE).href));
  // Keep working offline after an update: fetch the new files of the languages this phone already uses.
  const ta = had.some(u => TA_RE.test(u)); const en = had.some(u => EN_RE.test(u)) || (!ta && had.some(u => ONE_FILE_RE.test(u)));
  const more = [...(ta ? LANG_FILES.ta : []), ...(en ? LANG_FILES.en : [])];
  await Promise.all(more.map(f => files.add(new URL(f, SCOPE).href).catch(() => {})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('bs-app-') && k !== APP) await caches.delete(k);
  const files = await caches.open(FILES); const keep = new Set([...PRECACHE, ...LANG_FILES.en, ...LANG_FILES.ta].map(f => new URL(f, SCOPE).href));
  for (const r of await files.keys()) if (OLD_RE.test(r.url) && !keep.has(r.url)) await files.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin || !req.url.startsWith(SCOPE)) return;
  if (req.url.startsWith(SCOPE + 'preview/')) return; // the preview has its own copy
  if (req.mode === 'navigate') { e.respondWith(page(e)); return; }
  if (url.pathname.includes('/assets/')) e.respondWith(file(req));
});
// The page: the phone's copy at once, refreshed in the background. No copy yet: the network as usual.
async function page(e) {
  const app = await caches.open(APP); const kept = await app.match(PAGE);
  const fresh = fetch(PAGE, { cache: 'no-cache' }).then(async r => { if (r.ok) await app.put(PAGE, r.clone()); return r; });
  if (kept) { e.waitUntil(fresh.catch(() => {})); return kept; }
  return fresh;
}
// Fonts, the Tamil text and the question banks never change under the same name: the phone's copy if there is one, else fetch and keep.
async function file(req) {
  const files = await caches.open(FILES); const kept = await files.match(req); if (kept) return kept;
  const r = await fetch(req); if (r.ok) await files.put(req, r.clone()); return r;
}
