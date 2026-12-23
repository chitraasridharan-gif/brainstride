// BrainStride offline copy (service worker). build.js fills in VERSION and the file list; deploy.sh puts this
// file next to index.html. The page opens from the phone's copy at once; a fresh copy is fetched in the
// background and used on the next visit. Only this site's own files are kept; nothing about players is stored here.
// To switch it off everywhere: deploy a sw.js that only calls self.registration.unregister().
const VERSION = 'fe31b63469';
const APP = 'bs-app-' + VERSION; const FILES = 'bs-files';   // FILES: content-named files (fonts, Tamil text, question banks)
const SCOPE = self.registration.scope; const PAGE = new URL('./', SCOPE).href;
const PRECACHE = ["assets/atkinson-400.woff2","assets/atkinson-700.woff2","assets/banks-f7289948dc.js"];
const TA_RE = /\/assets\/ta-[0-9a-f]+\.js$/; const OLD_RE = /\/assets\/(ta|banks)-[0-9a-f]+\.js$/;
self.addEventListener('install', e => e.waitUntil((async () => {
  const app = await caches.open(APP); await app.put(PAGE, await fetch(PAGE, { cache: 'no-cache' }));
  const files = await caches.open(FILES); await files.addAll(PRECACHE.map(f => new URL(f, SCOPE).href));
  // Someone who uses Tamil keeps working offline after an update: fetch the new Tamil file too.
  if ((await files.keys()).some(r => TA_RE.test(r.url))) await files.add(new URL("assets/ta-7ef10e4bda.js", SCOPE).href).catch(() => {});
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('bs-app-') && k !== APP) await caches.delete(k);
  const files = await caches.open(FILES); const keep = new Set([...PRECACHE, "assets/ta-7ef10e4bda.js"].map(f => new URL(f, SCOPE).href));
  for (const r of await files.keys()) if (OLD_RE.test(r.url) && !keep.has(r.url)) await files.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin || !req.url.startsWith(SCOPE)) return;
  if (SCOPE.endsWith('/brainstride/') && url.pathname.startsWith('/brainstride/preview/')) return; // the preview has its own copy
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
