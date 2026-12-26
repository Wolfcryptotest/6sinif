// Netpusula: çevrimdışı çalışma. Önce internetten güncel sürüm alınır; internet yoksa ya da 4 saniyede yanıt gelmezse kayıtlı sürüm açılır.
// Bu yüzden içerik değişince swbump gerekmez. Yeni .js dosyası eklenince DOSYALAR listesine yazılır.
const ONEK = "yks-";
const SURUM = ONEK + "139cda4e";
const DOSYALAR = ["./", "index.html", "havuz.js", "yks-ayrim.js", "yks-video.js", "yks-alternatif.js", "yks-ek.js", "yks-ek2.js", "yks-sinav.js", "yks-cikmis-cozum.js", "yks-dagilim.js", "yks-bilge.js", "yks-ozel-ders.js", "anlatim.js", "manifest.webmanifest", "ikon-192.png", "ikon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SURUM).then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, { cache: "no-cache" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith(ONEK) && x !== SURUM).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return; // YouTube, ÖSYM, yazı tipleri internetten
  const ag = caches.open(SURUM).then((ca) => fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) ca.put(e.request, r.clone());
    return r;
  }));
  const kayit = () => caches.open(SURUM).then((ca) => ca.match(e.request, { ignoreSearch: true }));
  e.waitUntil(ag.catch(() => {}));
  e.respondWith(new Promise((tamam, hata) => {
    const t = setTimeout(() => kayit().then((c) => c && tamam(c)), 4000);
    ag.then((r) => { clearTimeout(t); tamam(r); }, (x) => { clearTimeout(t); kayit().then((c) => (c ? tamam(c) : hata(x))); });
  }));
});
