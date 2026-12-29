// BYK Denetim: ana ekrana yükleme için hizmet çalışanı. Hiçbir şeyi önbelleğe almaz (her açılışta güncel sürüm gelir).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BYK Denetim</title><body style="font:17px system-ui;padding:24px"><h2>İnternet bağlantısı yok</h2><p>BYK Denetim açılırken merkez sisteme bağlanır. Mobil veriyi ya da Wi-Fi\'yi açıp yeniden deneyin.</p><button onclick="location.reload()" style="font:inherit;padding:12px 18px">Yeniden dene</button>', { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});
