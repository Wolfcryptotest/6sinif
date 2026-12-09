// 📊 Anonim kullanım sayacı (Minik ve 1–12; ana kopya kökte, sınıf klasörlerine aynen kopyalanır) — GoatCounter.
// Çerez yok, isim yok, cihaz kimliği yok, öğrenci verisi (cevap, puan, konu) yok. Yalnızca şu olaylar, sınıf adıyla sayılır:
//   cihaz/<sınıf>          : bu sınıf bu cihazda İLK kez açıldı (cihaz başına bir kez)      → kaç cihazda kullanılıyor
//   yuklu/<sınıf>          : ana ekrana yüklenmiş uygulama olarak açıldı (cihaz başına bir kez) → kaç telefona yüklü
//   aktif/<sınıf>          : bugün açıldı (cihaz başına günde bir kez)                        → günlük aktif cihaz
//   sure/<sınıf>/<aralık>  : önceki kullanım gününde uygulamada geçen süre aralığı (günde bir kez) → günde kaç dakika
//   siklik/<sınıf>/<aralık>: geçen hafta kaç farklı gün kullanıldı (haftada bir kez)           → haftada kaç gün
// Süre ve gün sayısı yalnızca cihazda (localStorage "sayac-kullanim") tutulur; sunucuya yalnızca aralık adı gider.
// Yönetim paneli: https://<AD>.goatcounter.com  — AD boşken hiçbir şey gönderilmez, süre de tutulmaz.
(function () {
  const AD = ""; // ← GoatCounter site adı buraya yazılacak (ör. "oyunlaogren")
  if (!AD || !/^https?:$/.test(location.protocol) || /^(localhost|127\.)/.test(location.hostname)) return;
  const parca = location.pathname.split("/").filter(Boolean);
  const sinif = parca.filter((p) => /^(minik|\d{1,2}sinif)$/.test(p)).pop() || "6sinif"; // depo adı da "6sinif" olduğu için en sondaki alınır
  const al = (a) => { try { return localStorage.getItem(a); } catch (e) { return null; } };
  const koy = (a, v) => { try { localStorage.setItem(a, v); } catch (e) {} };
  const iki = (n) => String(n).padStart(2, "0");
  const gunAd = (d) => d.getFullYear() + "-" + iki(d.getMonth() + 1) + "-" + iki(d.getDate());
  const haftaAd = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return gunAd(x); }; // haftanın pazartesisi
  const gonder = (yol, baslik) => {
    const q = new URLSearchParams({ p: yol, t: baslik, e: "true", rnd: Math.random().toString(36).slice(2) });
    return fetch(`https://${AD}.goatcounter.com/count?${q}`, { mode: "no-cors", cache: "no-store", credentials: "omit", keepalive: true }).then(() => true, () => false);
  };
  const birKez = (anahtar, deger, yol, baslik) => { if (al(anahtar) === deger) return; gonder(yol, baslik).then((ok) => ok && koy(anahtar, deger)); };

  // Cihazdaki kullanım özeti: { g: { "2026-12-09": dakika, ... } } — en çok son 21 gün
  const KA = "sayac-kullanim-" + sinif;
  const ozet = () => { try { const o = JSON.parse(al(KA)); if (o && o.g) return o; } catch (e) {} return { g: {} }; };
  const yaz = (o) => { const gl = Object.keys(o.g).sort(); gl.slice(0, Math.max(0, gl.length - 21)).forEach((k) => delete o.g[k]); koy(KA, JSON.stringify(o)); };
  const ekle = (dk) => { const o = ozet(), b = gunAd(new Date()); o.g[b] = Math.round(((o.g[b] || 0) + dk) * 10) / 10; yaz(o); };
  const sureAraligi = (dk) => (dk < 5 ? "0-5 dk" : dk < 15 ? "5-15 dk" : dk < 30 ? "15-30 dk" : dk < 60 ? "30-60 dk" : "60+ dk");
  const gunAraligi = (n) => (n <= 1 ? "1 gün" : n <= 3 ? "2-3 gün" : n <= 5 ? "4-5 gün" : "6-7 gün");

  // Süre: sayfa görünürken 30 saniyede bir yarım dakika eklenir (arka planda sayılmaz)
  setInterval(() => { if (document.visibilityState === "visible") ekle(0.5); }, 30000);

  const calis = () => {
    if (navigator.onLine === false) return; // çevrimdışıysa bir dahaki açılışta sayılır
    const simdi = new Date(), bugun = gunAd(simdi), o = ozet();
    const yuklu = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    birKez("sayac-cihaz-" + sinif, "1", "cihaz/" + sinif, "Cihaz · " + sinif);
    if (yuklu) birKez("sayac-yuklu-" + sinif, "1", "yuklu/" + sinif, "Yüklü · " + sinif);
    birKez("sayac-aktif-" + sinif, bugun, "aktif/" + sinif, "Aktif · " + sinif);
    // Önceki kullanım gününün süresi (bugünden önceki en son gün)
    const onceki = Object.keys(o.g).filter((k) => k < bugun).sort().pop();
    if (onceki && al("sayac-sure-" + sinif) !== onceki) { const a = sureAraligi(o.g[onceki]); birKez("sayac-sure-" + sinif, onceki, `sure/${sinif}/${a}`, `Günlük süre · ${sinif} · ${a}`); }
    // Geçen haftanın gün sayısı (yeni haftanın ilk açılışında)
    const buHafta = haftaAd(simdi), gecen = new Date(simdi); gecen.setDate(gecen.getDate() - 7); const gh = haftaAd(gecen);
    const ghGun = Object.keys(o.g).filter((k) => haftaAd(new Date(k + "T12:00:00")) === gh && o.g[k] > 0).length;
    if (ghGun > 0) birKez("sayac-siklik-" + sinif, buHafta, `siklik/${sinif}/${gunAraligi(ghGun)}`, `Haftalık sıklık · ${sinif} · ${gunAraligi(ghGun)}`);
    if (!o.g[bugun]) { o.g[bugun] = 0; yaz(o); } // bugün açıldı olarak işaretle
  };
  setTimeout(calis, 3000); // sayfa açılışını yavaşlatmasın
})();
