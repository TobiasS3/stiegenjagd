/* Stiegenjagd – behält die Dateien im Handy, damit Neuladen sofort geht.
   Dateien mit ?v= ändern sich nie, die kommen aus dem Speicher. Die Seite selbst kommt immer zuerst aus dem Internet. */
const NAME = 'sj-' + (new URL(location.href).searchParams.get('v') || '0');
const fest = u => /[?&]v=/.test(u.search) || /\/(lib|fonts)\//.test(u.pathname);
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('sj-') && k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (!e.data || !Array.isArray(e.data.merk)) return; e.waitUntil((async () => { const c = await caches.open(NAME); for (const u of e.data.merk) try { if (!(await c.match(u))) { const r = await fetch(u); if (r.ok) await c.put(u, r); } } catch (x) { } })()); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range')) return;
  if (q.mode === 'navigate') return e.respondWith((async () => {
    const c = await caches.open(NAME), holen = fetch(q).then(r => { if (r.ok) e.waitUntil(c.put('seite', r.clone())); return r; });
    const alt = await c.match('seite'); if (!alt) return holen; return Promise.race([holen, new Promise(ok => setTimeout(() => ok(null), 6000))]).then(r => r && r.ok ? r : alt, () => alt);
  })());
  if (!fest(u) || u.pathname.endsWith('/sw.js')) return;
  e.respondWith((async () => { const c = await caches.open(NAME); if (q.cache !== 'reload' && q.cache !== 'no-cache') { const r = await c.match(q.url); if (r) return r; } const r = await fetch(q); if (r.ok) e.waitUntil(c.put(q.url, r.clone())); return r; })());
});
