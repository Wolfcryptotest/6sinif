// Çevrimdışı çalışma: bütün uygulama dosyaları ilk açılışta tablete kaydedilir.
// Bu dosya otomatik üretilir; içerik değişince SURUM değişir ve tablet yeni sürümü indirir.
const ONEK = "ders8-";
const SURUM = ONEK + "12856886";
const DOSYALAR = ["erisim.js", "kitapcik.js", "sayac.js", "haftalik.js", "ana-duzen.js", "ozel-ders.js", "onkosul-veri.js", "onkosul.js", "tanilama.js", "sohbet.js", "lgs-uretec.js", "hata-bildir.js", "secmeli-video.js", "videolar.js", "sayisal-uretec.js", "soru-ekle.js", "soru-bank-turkce.js", "soru-bank-sozel.js", "soru-bank-mf.js", "isinma.js", "oyun.js", "deney.js", "ustalik.js", "secmeli.js", "secmeli-ortak.js", "secmeli-ortak2.js", "yedek.js", "takip.js", "secmeli-siyer.js", "okuma-atolyesi.js", "program.js", "./", "anlatim.js", "app.js", "apple-touch-icon.png", "ayar.js", "din.js", "fen.js", "havuz.js", "hazirlik.js", "ikon-192.png", "ikon-512.png", "ikon-maskable-512.png", "index.html", "ingilizce.js", "inkilap.js", "islem-alani.js", "lgs.js", "manifest.webmanifest", "matematik-uretec.js", "matematik.js", "ortak-uretec.js", "ses.js", "turkce.js", "veri.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SURUM).then((c) => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith(ONEK) && x !== SURUM).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // YouTube vb. dış istekler internetten
  const kapsam = self.registration.scope;
  if (!e.request.url.startsWith(kapsam)) return; // kapsam dışı
  if (/^\d+sinif\//.test(e.request.url.slice(kapsam.length))) return; // aynı sitedeki diğer sınıflara karışma
  e.respondWith(
    caches.open(SURUM).then((ca) => ca.match(e.request, { ignoreSearch: true }).then((c) => c || fetch(e.request).then((r) => {
      if (r.ok) ca.put(e.request, r.clone()); // hatalı yanıtlar (404) önbelleğe alınmaz
      return r;
    }).catch(() => ca.match("./"))))
  );
});
