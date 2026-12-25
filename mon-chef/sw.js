// Ouvre l'app sans réseau. La version en ligne passe d'abord ; la version gardée sert de secours.
// Ce fichier ne lit et ne touche jamais le frigo.
const COPIE = 'mon-chef-701cbeb6b9';
const FICHIERS = ['./', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(COPIE).then(c => c.addAll(FICHIERS))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('mon-chef-') && n !== COPIE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const cle = e.request.mode === 'navigate' ? './' : e.request;
  const garde = () => caches.match(cle, { ignoreSearch: true });
  const ligne = fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(COPIE).then(x => x.put(cle, c))); }
    return r;
  });
  // Réseau trop lent : au bout de trois secondes, la version gardée s'ouvre.
  const lent = new Promise(ok => setTimeout(ok, 3000)).then(garde).then(r => r || ligne);
  e.respondWith(Promise.race([ligne, lent]).catch(() => garde().then(r => r || Response.error())));
});
