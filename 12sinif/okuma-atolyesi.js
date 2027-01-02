// 📖 Okuma Atölyesi — akıcı okuma ve okuma becerisi egzersizleri (1–12. sınıfta aynı dosya).
// 9–12: Kitap Okuma (kitap seç, sayfa ve süre takibi, kitap defteri). Sesli koç ve Günlük Antrenman yalnızca 1–4.
// Schultz tablosu, kelime/kelime grubu flaşı, işaretçili okuma + anlama soruları, kamera zihni, göz egzersizi, gelişim grafiği.
// Hız tek başına hedef değildir: her okumanın sonunda anlama soruları sorulur; hız ancak anlama iyiyse artırılır.
// Uygulamaya dokunmaz: kendi tam ekran katmanında açılır. Giriş: 5–12'de ana sayfa kartı (ANA_KARTLAR), 1–4'te ana menüye düğme.
(function () {
  if (window.OKUMA_ATOLYESI) return;
  window.OKUMA_ATOLYESI = true;
  const S = window.SINIF || {};
  const NO = parseInt(S.anahtar || document.title, 10) || 6;
  if (NO < 1) return;
  const ANAHTAR = "okuma-atolyesi-" + (S.anahtar || NO + "sinif");
  const veri = (() => { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } })();
  veri.schultz = veri.schultz || []; veri.flas = veri.flas || { ms: null, gecmis: [] }; veri.okuma = veri.okuma || []; veri.kamera = veri.kamera || []; veri.gun = veri.gun || {}; veri.olcum = veri.olcum || []; veri.koc = veri.koc || []; veri.seviye = veri.seviye || 1;
  const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(veri)); } catch (e) {} };
  const bugun = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const karistir = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const wc = (s) => String(s).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const isaretle = () => { veri.gun[bugun()] = (veri.gun[bugun()] || 0) + 1; kaydet(); };

  // Sınıf düzeyine göre yaklaşık akıcı okuma hedefi (dakikada doğru okunan kelime). Uygulamadaki HIKAYE_HEDEF varsa o kullanılır.
  const NORM = { 1: [40, 60], 2: [60, 80], 3: [80, 100], 4: [100, 120], 5: [110, 150], 6: [120, 160], 7: [130, 170], 8: [140, 180], 9: [150, 190], 10: [160, 200], 11: [170, 210], 12: [180, 220] };
  const hedef = (() => { const h = String(window.HIKAYE_HEDEF || "").match(/(\d+)\D+(\d+)/); return h ? [+h[1], +h[2]] : NORM[Math.min(12, NO)] || [120, 160]; })();
  const SCH = NO <= 2 ? 3 : NO <= 5 ? 4 : 5;
  // Sesli okuma koçu ve Günlük Antrenman yalnızca ilkokulda (1–4); ortaokul ve lisede egzersizler tek tek seçilir.
  const KOC_VAR = NO <= 4, ANTRENMAN_VAR = NO <= 4, KITAP_VAR = NO >= 5;
  // Metin seviyesi (1–7): anlama %80+ → metin uzar, %60 altı → kısalır
  const seviyeNo = () => Math.round((veri.seviye - 0.6) / 0.2) + 1;
  const seviyeGuncelle = (anlama) => { const eski = veri.seviye; if (anlama >= 80) veri.seviye = Math.min(1.8, +(veri.seviye + 0.2).toFixed(2)); else if (anlama < 60) veri.seviye = Math.max(0.6, +(veri.seviye - 0.2).toFixed(2)); return veri.seviye > eski ? 1 : veri.seviye < eski ? -1 : 0; };

  // ---------- Metin kaynağı: sınıfın hikâyeleri; yoksa konu anlatımları ----------
  function metinler() {
    const l = [];
    (window.HIKAYELER || []).forEach((h) => {
      const sayfa = h.sayfalar || h.metin || [];
      const sor = (h.sorular || []).filter((q) => Array.isArray(q) && Array.isArray(q[2])).map((q) => ({ soru: q[0], dogru: q[1], secenek: karistir([q[1], ...q[2]]) }));
      if (sayfa.length) l.push({ baslik: h.baslik, metin: sayfa.join("\n"), sorular: sor });
    });
    // Hikâye yoksa Türkçe konu anlatımları (yabancı dil dersleri hariç; Türkçe/edebiyat ve sözel dersler önce)
    const YABANCI = /ingilizce|almanca|arapca|fransizca|ispanyolca|rusca|yabanci|^ing$|^alm$/i;
    const SOZEL = /turkce|edebiyat|sosyal|tarih|inkilap|cografya|din|felsefe|siyer|masal|okuma/i;
    const dersler = window.ICERIK ? Object.entries(ICERIK).filter(([dk]) => !YABANCI.test(dk)).sort((x, y) => SOZEL.test(y[0]) - SOZEL.test(x[0])).map((x) => x[1]) : [];
    if (!l.length) for (const D of dersler) for (const u of D.uniteler || []) for (const k of u.konular || []) {
      if (!k.anlatim || !k.anlatim.length || !k.sorular) continue;
      const tm = k.anlatim.join(" "); if (!/[çğıöşüÇĞİÖŞÜ]/.test(tm) || (tm.match(/[çğıöşü]/gi) || []).length < tm.length / 120) continue;
      l.push({ baslik: k.ad, metin: k.anlatim.join("\n"), sorular: k.sorular.slice(0, 5).map((q) => ({ soru: q.soru, dogru: q.secenekler[q.dogru], secenek: karistir(q.secenekler.slice()) })) });
    }
    return l;
  }
  // Okuma parçası: metnin bir bölümü (sınıfa göre uzunluk) + o metnin anlama soruları
  function okumaParcasi(carpan) {
    const l = metinler(); if (!l.length) return null;
    const hedefKelime = Math.round((NO <= 2 ? 60 : NO <= 4 ? 120 : NO <= 8 ? 220 : 280) * (carpan || veri.seviye || 1));
    const yeterli = l.filter((x) => wc(x.metin) >= hedefKelime * 0.6 && x.sorular.length);
    const m = pick(yeterli.length ? yeterli : l.slice().sort((a, b) => wc(b.metin) - wc(a.metin)).slice(0, 12));
    const kelimeler = m.metin.split(/\s+/).filter(Boolean);
    return { baslik: m.baslik, kelimeler: kelimeler.slice(0, Math.max(hedefKelime, Math.min(kelimeler.length, hedefKelime * 1.4))), tam: kelimeler.length, sorular: karistir(m.sorular).slice(0, 3) };
  }
  function kelimeHavuzu() {
    const set = new Set(); metinler().forEach((m) => m.metin.split(/\s+/).forEach((w) => { const t = w.replace(/[^\p{L}'’]/gu, ""); if (t.length >= 2 && t.length <= 12) set.add(t.toLocaleLowerCase("tr")); }));
    return [...set];
  }
  function grupHavuzu(n) {
    const l = []; metinler().forEach((m) => { const w = m.metin.replace(/["“”]/g, "").split(/\s+/).filter(Boolean); for (let i = 0; i + n <= w.length; i += n) { const g = w.slice(i, i + n).join(" ").replace(/[.,;:!?]+$/g, ""); if (g.length <= 34 && !/[.!?]/.test(g.slice(0, -1))) l.push(g); } });
    return l;
  }

  // ---------- Katman (tam ekran) ----------
  const css = document.createElement("style");
  css.textContent = `
.oa-kat{position:fixed;inset:0;z-index:60;background:var(--bg,#fffaf0);color:var(--yazi,#2b2140);overflow:auto;font-family:inherit}
.oa-ust{position:sticky;top:0;display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--kart,#fff);border-bottom:1px solid var(--sinir,#eadfc8);z-index:2}
.oa-ust b{flex:1;font-size:19px}.oa-ust button{border:1px solid var(--sinir,#eadfc8);background:var(--kart,#fff);color:inherit;border-radius:12px;padding:8px 12px;font-size:16px}
.oa-ic{max-width:760px;margin:0 auto;padding:16px}
.oa-menu{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.oa-serit{display:grid;gap:6px;background:color-mix(in srgb,#0ea5e9 9%,var(--kart,#fff));border:1px solid color-mix(in srgb,#0ea5e9 35%,var(--sinir,#ddd));border-radius:16px;padding:12px 14px;margin-bottom:12px;font-size:16px;line-height:1.45}
.oa-serit b{font-size:17px}.oa-bant{position:relative;height:12px;border-radius:8px;background:var(--sinir,#e5e7eb);margin:6px 0}.oa-bant i{position:absolute;top:0;bottom:0;background:#22c55e;border-radius:8px;opacity:.55}.oa-bant b{position:absolute;top:-5px;width:6px;height:22px;margin-left:-3px;border-radius:3px;background:#1d4ed8}
.koc-metin span.ok{background:#bbf7d0;border-radius:4px}.koc-metin span.atla{background:#fed7aa;border-radius:4px;text-decoration:underline wavy #ea580c}.koc-metin span.sira{outline:2px solid #3b82f6;border-radius:4px}.oa-durum{text-align:center;font-weight:700;min-height:22px;margin:4px 0}
.koc-kelimeler{display:grid;gap:8px;text-align:left}.koc-k{display:flex;align-items:center;gap:8px;background:var(--kart,#fff);border:1px solid var(--sinir,#ddd);border-radius:12px;padding:8px 12px;font-size:18px;flex-wrap:wrap}.koc-k b{flex:1}.koc-k button{border:1px solid var(--sinir,#ddd);background:var(--bg,#fff);border-radius:10px;padding:6px 10px;font-size:18px}
.oa-kart.koc{background:linear-gradient(135deg,#db2777,#f59e0b)!important;color:#fff!important;border:none!important}.oa-kart.koc small{color:#fff7ed!important}
@media (prefers-color-scheme:dark){.koc-metin span.ok{background:#14532d}.koc-metin span.atla{background:#7c2d12}}
.oa-kart.olc{background:linear-gradient(135deg,#16a34a,#0ea5e9)!important;color:#fff!important;border:none!important}.oa-kart.olc small{color:#f0fdf4!important}
.oa-sonuc{text-align:center;font-size:17px;line-height:1.5}.oa-karolar{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin:10px 0}.oa-karolar>div{background:var(--kart,#fff);border:1px solid var(--sinir,#ddd);border-radius:14px;padding:10px;display:flex;flex-direction:column;align-items:center}.oa-karolar b{font-size:28px;line-height:1.2}.oa-karolar small{color:var(--soluk,#6b7280);font-size:13px}
.oa-kart{border:2px solid var(--sinir,#eadfc8);background:var(--kart,#fff);border-radius:18px;padding:16px;text-align:left;font-size:17px;color:inherit;box-shadow:0 4px 0 rgba(0,0,0,.06)}
.oa-kart b{display:block;font-size:19px;margin:4px 0}.oa-kart small{color:var(--soluk,#7a6f8f)}.oa-kart .i{font-size:34px}
/*oa-telefon*/@media (max-width:560px){.oa-ic{padding:12px}.oa-menu{grid-template-columns:1fr;gap:8px}.oa-kart{display:grid;grid-template-columns:44px 1fr;column-gap:12px;align-items:center;padding:10px 14px;font-size:15px;border-radius:14px}.oa-kart .i{grid-row:1/3;font-size:28px;text-align:center}.oa-kart b{font-size:16.5px;margin:0}.oa-kart small{font-size:13px;line-height:1.35}.oa-btn{padding:10px 16px;font-size:16px}.oa-ust{padding:8px 12px}}
.oa-kart.kitap{background:linear-gradient(135deg,#7c3aed,#db2777)!important;color:#fff!important;border:none!important}.oa-kart.kitap small{color:#fdf4ff!important}
.kt-kitap{background:var(--kart,#fff);border:1px solid var(--sinir,#eadfc8);border-radius:14px;padding:12px 14px;margin:8px 0;display:grid;gap:6px}
.kt-kitap b{font-size:17px}.kt-kitap small{color:var(--soluk,#6b7280)}.kt-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.kt-row button,.kt-row a{border:1px solid var(--sinir,#ddd);background:var(--bg,#fff);color:inherit;border-radius:10px;padding:7px 11px;font-size:15px;text-decoration:none}
.kt-bar{height:8px;border-radius:5px;background:var(--sinir,#e5e7eb);overflow:hidden}.kt-bar i{display:block;height:100%;background:#7c3aed}
.kt-chip{border:1px solid var(--sinir,#ddd);background:var(--kart,#fff);color:inherit;border-radius:999px;padding:6px 12px;font-size:14px}.kt-chip.on{background:#7c3aed;color:#fff;border-color:#7c3aed}
.kt-in{width:100%;font-family:inherit;padding:9px 10px;border-radius:10px;border:1px solid var(--sinir,#ddd);font-size:16px;background:var(--bg,#fff);color:inherit;box-sizing:border-box}
.vk-buyuk{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:none;border-radius:16px;padding:14px 16px;margin-bottom:10px;background:linear-gradient(135deg,#0f766e,#2563eb);color:#fff;font:inherit;cursor:pointer}.vk-buyuk .i{font-size:34px}.vk-buyuk b{display:block;font-size:18px}.vk-buyuk small{color:#e0f2fe;font-size:14px}
.vk-devam{display:grid;gap:4px;width:100%;text-align:left;border:2px solid #7c3aed;background:var(--kart,#fff);color:inherit;border-radius:14px;padding:10px 14px;margin:0 0 10px;font:inherit;cursor:pointer}.vk-devam b{font-size:16.5px}.vk-devam small{color:var(--soluk,#6b7280)}
.vk-rozetler{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px;margin:8px 0}.vk-rozetler span{display:grid;justify-items:center;font-size:24px;padding:6px 2px;border-radius:12px;background:var(--kart,#fff);border:1px solid var(--sinir,#e5e7eb);filter:grayscale(1);opacity:.45}.vk-rozetler span.on{filter:none;opacity:1;border-color:#f59e0b}.vk-rozetler small{font-size:10.5px;text-align:center;line-height:1.2}
.vk-ara{position:sticky;top:58px;z-index:1;background:var(--bg,#fffaf0);padding:4px 0 8px}
.vk-raflar{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.vk-raflar .kt-chip{white-space:nowrap;flex:none}
.vk-liste h3{margin:14px 0 6px}
.vk-sat{display:grid;grid-template-columns:1fr auto;gap:0 8px;width:100%;text-align:left;border:none;border-bottom:1px solid var(--sinir,#e5e7eb);background:none;color:inherit;padding:10px 4px;font:inherit;cursor:pointer}.vk-sat .vk-ad{font-weight:700;font-size:16.5px}.vk-sat small{grid-column:1;color:var(--soluk,#6b7280);font-size:13.5px}.vk-sat em{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-size:13px;color:#7c3aed;font-weight:700}.vk-sat em.ok{color:#16a34a}.vk-sat .vk-ileri{color:#b45309;white-space:nowrap}
.vk-karar{text-align:center;padding:24px 8px;display:grid;gap:8px;justify-items:center}.vk-karar h2{margin:0}.vk-karar-dug{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.vk-yuk{text-align:center;padding:60px 10px}.vk-donen{width:42px;height:42px;margin:0 auto 12px;border-radius:50%;border:4px solid var(--sinir,#ddd);border-top-color:#2563eb;animation:vkd 1s linear infinite}@keyframes vkd{to{transform:rotate(360deg)}}
.oa-kat.vk-acik{--bg:#ffffff;--kart:#f7f7f8;--yazi:#1f2328;--sinir:#e4e4e7;--soluk:#6b7280;background:#fff;color:#1f2328}
.oa-kat.vk-sepya{--bg:#f4ecd8;--kart:#faf4e6;--yazi:#3a2e1f;--sinir:#e0d3b6;--soluk:#7a6a50;background:#f4ecd8;color:#3a2e1f}
.oa-kat.vk-koyu{--bg:#121417;--kart:#1c1f24;--yazi:#e4e4e4;--sinir:#2e333b;--soluk:#9aa0a8;background:#121417;color:#e4e4e4}
.oa-kat.vk-okur .oa-ic{max-width:700px}
.vk-bilgi{position:sticky;top:57px;z-index:1;background:var(--bg);padding:6px 0 4px;margin:-6px 0 8px}.vk-bilgi .kt-bar{height:4px}.vk-bilgi-s{display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:13px;color:var(--soluk,#6b7280);margin-top:4px}.vk-bilgi-s button{border:1px solid var(--sinir);background:var(--kart);color:inherit;border-radius:10px;padding:4px 12px;font-size:16px;font-family:Georgia,serif}
.vk-ayar[hidden]{display:none}.vk-ayar{display:grid;gap:8px;background:var(--kart);border:1px solid var(--sinir);border-radius:14px;padding:10px 12px;margin-top:6px}.vk-ayar div{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.vk-ayar span{min-width:96px;font-size:14px}.vk-ayar button{border:1px solid var(--sinir);background:var(--bg);color:inherit;border-radius:10px;padding:6px 10px;font-size:14px}.vk-ayar button.on{border-color:#2563eb;box-shadow:0 0 0 1px #2563eb inset}
.vk-metin{color:var(--yazi,inherit);hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word;padding-bottom:8px}.vk-metin.serif{font-family:Georgia,"Times New Roman",serif}.vk-metin.sans{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.vk-metin p{margin:0 0 .9em;white-space:pre-line;text-align:left}.vk-metin .vk-bas{text-align:center;margin:10px 0 26px}.vk-metin h1{font-size:1.45em;margin:0 0 4px;line-height:1.25}.vk-metin .vk-bas p{color:var(--soluk);margin:0;text-align:center}.vk-metin h2{font-size:1.15em;text-align:center;margin:1.2em 0 .8em}
.vk-alt{display:flex;justify-content:space-between;gap:8px;margin:18px 0 6px}
.vk-uyari{background:#fef3c7;color:#78350f;border-radius:10px;padding:8px 10px;font-size:14px}
.vk-secim{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:6px;z-index:70;background:#111827;padding:6px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.3)}.vk-secim button{border:none;background:#1f2937;color:#fff;border-radius:10px;padding:9px 12px;font-size:15px}.vk-secim[hidden]{display:none}
.vk-bildir{position:fixed;left:50%;top:80px;transform:translateX(-50%);background:#16a34a;color:#fff;padding:10px 16px;border-radius:12px;z-index:71;font-weight:700}
.vk-yildiz button{border:none;background:none;font-size:32px;padding:2px;color:#f59e0b}
.vk-oneri{display:grid;gap:4px;justify-items:center;border:2px dashed #7c3aed;border-radius:16px;padding:14px;margin:8px 0;max-width:420px}.vk-oneri b{font-size:19px}.vk-oneri span{color:var(--soluk)}.vk-oneri p{margin:4px 0}
.vk-alinti p{font-family:Georgia,serif;font-size:17px;line-height:1.6;margin:0;white-space:pre-line}
.kt-saat{font-size:44px;font-weight:800;text-align:center;font-variant-numeric:tabular-nums}
.oa-kart.ana{background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;border:none}.oa-kart.ana small{color:#e0e7ff}
.oa-btn{display:inline-block;border:none;border-radius:14px;padding:13px 20px;font-size:18px;font-weight:700;background:#0ea5e9;color:#fff;margin:6px 4px}
.oa-btn.ik{background:var(--kart,#fff);color:inherit;border:2px solid var(--sinir,#eadfc8)}
.oa-not{color:var(--soluk,#7a6f8f);font-size:15px}
.oa-sch{display:grid;gap:6px;margin:12px auto;max-width:440px;position:relative}
.oa-sch button{aspect-ratio:1;font-size:clamp(20px,6vw,34px);font-weight:800;border-radius:12px;border:2px solid var(--sinir,#eadfc8);background:var(--kart,#fff);color:inherit}
.oa-sch button.ok{background:#dcfce7;border-color:#22c55e;color:#15803d}
.oa-sch::after{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:#ef4444;pointer-events:none}
.oa-flas{min-height:140px;display:flex;align-items:center;justify-content:center;font-size:clamp(26px,7vw,48px);font-weight:800;border:2px dashed var(--sinir,#eadfc8);border-radius:18px;margin:14px 0;text-align:center;padding:10px}
.oa-sec{display:grid;gap:10px;grid-template-columns:1fr 1fr}
.oa-sec button{padding:14px;font-size:clamp(16px,4.4vw,22px);border-radius:14px;border:2px solid var(--sinir,#eadfc8);background:var(--kart,#fff);color:inherit;font-weight:700}
.oa-sec button.d{background:#dcfce7;border-color:#22c55e}.oa-sec button.y{background:#fee2e2;border-color:#ef4444}
.oa-metin{font-size:clamp(19px,4.6vw,25px);line-height:1.8;background:var(--kart,#fff);border-radius:18px;padding:18px;border:1px solid var(--sinir,#eadfc8)}
.oa-metin span{border-radius:6px;transition:background .12s}.oa-metin span.on{background:#fde047;color:#111}.oa-metin span.gecti{color:var(--soluk,#9a8fae)}
.oa-hiz{display:flex;align-items:center;gap:10px;justify-content:center;margin:10px 0;font-size:18px}
.oa-hiz button{width:52px;height:52px;border-radius:14px;font-size:24px;border:2px solid var(--sinir,#eadfc8);background:var(--kart,#fff);color:inherit}
.oa-goz{position:relative;height:300px;border-radius:18px;background:var(--kart,#fff);border:1px solid var(--sinir,#eadfc8);overflow:hidden}
.oa-goz i{position:absolute;width:34px;height:34px;margin:-17px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff 0 18%,#f43f5e 20%)}
.oa-kam{display:grid;gap:8px;margin:12px auto;max-width:420px}.oa-kam div{aspect-ratio:1;font-size:clamp(28px,9vw,48px);display:flex;align-items:center;justify-content:center;background:var(--kart,#fff);border-radius:12px;border:2px solid var(--sinir,#eadfc8)}
.oa-graf{display:flex;align-items:flex-end;gap:6px;height:150px;padding:8px;border:1px solid var(--sinir,#eadfc8);border-radius:14px;background:var(--kart,#fff);margin:8px 0}
.oa-graf div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:12px}
.oa-graf div i{width:100%;border-radius:6px 6px 0 0;background:#0ea5e9;min-height:2px}
.oa-hedefcizgi{font-size:13px;color:var(--soluk,#7a6f8f)}`;
  document.head.appendChild(css);

  let kat = null, zam = [], adimlar = null;
  const temizle = () => { zam.forEach((z) => (clearInterval(z), clearTimeout(z))); zam = []; };
  function ac(fn, baslik, geri) {
    temizle();
    if (!kat) { kat = document.createElement("div"); document.body.appendChild(kat); document.body.style.overflow = "hidden"; }
    kat.className = "oa-kat";
    kat.innerHTML = `<div class="oa-ust">${fn === menu ? "" : `<button data-geri>← ${geri ? "Geri" : "Atölye"}</button>`}<b>📖 ${esc(baslik || "Okuma Atölyesi")}</b><button data-kapat>✕ Kapat</button></div><div class="oa-ic"></div>`;
    kat.querySelector("[data-kapat]").onclick = kapat;
    const g = kat.querySelector("[data-geri]"); if (g) g.onclick = () => { adimlar = null; geri ? geri() : ac(menu); };
    kat.scrollTop = 0; fn(kat.querySelector(".oa-ic"));
  }
  function kapat() { temizle(); adimlar = null; if (kat) kat.remove(); kat = null; document.body.style.overflow = ""; }
  const sonraki = (el, mesaj) => {
    if (adimlar && adimlar.length) { const [f, b] = adimlar.shift(); el.insertAdjacentHTML("beforeend", `<p style="text-align:center"><button class="oa-btn" data-son>Sıradaki egzersiz: ${esc(b)} →</button></p>`); el.querySelector("[data-son]").onclick = () => ac(f, b); }
    else { if (adimlar) { adimlar = null; isaretle(); el.insertAdjacentHTML("beforeend", `<p style="text-align:center;font-size:20px">🎉 Günlük antrenman tamam! Yarın yine gel.</p>`); } el.insertAdjacentHTML("beforeend", `<p style="text-align:center"><button class="oa-btn ik" data-men>Atölyeye dön</button></p>`); el.querySelector("[data-men]").onclick = () => ac(menu); }
    if (mesaj) el.insertAdjacentHTML("afterbegin", mesaj);
  };

  // ---------- Kendi hızında okuma ölçümü ----------
  const etkili = (x) => Math.round((x.hiz * (x.anlama || 0)) / 100);
  const rekor = () => veri.olcum.filter((x) => x.gecerli !== false).reduce((m, x) => Math.max(m, etkili(x)), 0);
  const gunOnce = (t) => Math.round((new Date(bugun()) - new Date(t)) / 864e5);
  const gecerliOlcum = () => veri.olcum.filter((x) => x.gecerli !== false);
  function olcumAlt() {
    const son = gecerliOlcum().slice(-1)[0];
    if (!son) return "Kendi hızında oku, kaç kelime okuduğunu ve ne kadar anladığını öğren. Haftada bir ölç, gelişimini gör.";
    const g = gunOnce(son.t);
    return `Son: ${son.hiz} kelime/dk · anlama %${son.anlama} · rekor ${rekor()}${g >= 7 ? " · ⏰ Yeniden ölçme zamanı!" : g === 0 ? " · bugün ölçtün ✅" : ` · ${g} gün önce`}`;
  }
  function ozetSerit() {
    const go = gecerliOlcum(), son = go.slice(-1)[0], ilk = go[0];
    if (!son) return `<div class="oa-serit"><b>📖 Okuma hızını hiç ölçmedin.</b><span>Önce "Okuma Hızımı Ölç" ile başla; ${NO}. sınıf hedefi dakikada <b>${hedef[0]}–${hedef[1]}</b> kelime, anlama en az %80.</span></div>`;
    const fark = go.length > 1 ? son.hiz - ilk.hiz : 0;
    const yer = Math.max(0, Math.min(100, ((son.hiz - hedef[0] * 0.5) / (hedef[1] * 1.25 - hedef[0] * 0.5)) * 100));
    return `<div class="oa-serit"><b>📖 Okuma hızın: ${son.hiz} kelime/dk · Anlama: %${son.anlama}</b>
      <div class="oa-bant"><i style="left:${((hedef[0] - hedef[0] * 0.5) / (hedef[1] * 1.25 - hedef[0] * 0.5)) * 100}%;width:${((hedef[1] - hedef[0]) / (hedef[1] * 1.25 - hedef[0] * 0.5)) * 100}%"></i><b style="left:${yer}%"></b></div>
      <span>Yeşil bölge ${NO}. sınıf hedefi (${hedef[0]}–${hedef[1]}). Metin seviyen: <b>${seviyeNo()}/7</b>.${fark > 0 ? ` İlk ölçümünden bu yana <b>+${fark}</b> kelime/dk 👏` : ""}</span></div>`;
  }
  function olc(el) {
    const p = okumaParcasi(); if (!p) { el.innerHTML = "<p>Bu sınıfta okunacak metin bulunamadı.</p>"; return sonraki(el); }
    const kelime = p.kelimeler.filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
    el.innerHTML = `<div class="oa-serit"><b>Nasıl ölçülür?</b><span>1) "Okumaya başla"ya bas, metin görünsün. 2) Her zamanki gibi, <b>anlayarak</b> sessizce oku. 3) Bitince "Bitirdim"e bas. 4) Metne bakmadan ${p.sorular.length || 3} soruyu cevapla. Acele etme: hız kadar anlamak da puanına sayılır.</span></div>
      <h3 style="margin:10px 0 4px">${esc(p.baslik)}</h3><p class="oa-not">${kelime} kelime</p>
      <p style="text-align:center"><button class="oa-btn" id="oaOBas">▶ Okumaya başla</button></p>
      <div class="oa-metin" id="oaOM" style="display:none">${esc(p.kelimeler.join(" "))}</div>
      <p style="text-align:center"><button class="oa-btn" id="oaOBit" style="display:none;background:#16a34a">✅ Bitirdim</button></p>`;
    let bas = 0;
    el.querySelector("#oaOBas").onclick = (e) => { e.target.style.display = "none"; el.querySelector("#oaOM").style.display = ""; el.querySelector("#oaOBit").style.display = ""; bas = Date.now(); };
    el.querySelector("#oaOBit").onclick = () => {
      const sn = (Date.now() - bas) / 1000, hiz = Math.round(kelime / Math.max(sn / 60, 0.05)), gecerli = sn >= 8 && hiz <= 600;
      kat.scrollTop = 0; let n = 0, d = 0; const Q = p.sorular.slice(0, 4);
      if (!Q.length) { veri.olcum.push({ t: bugun(), hiz, anlama: 100, kelime, sn: Math.round(sn), gecerli }); kaydet(); el.innerHTML = `<p>✅ ${hiz} kelime/dk</p>`; return sonraki(el); }
      el.innerHTML = `<h3>Ne kadar anladın?</h3><p class="oa-not">Metne geri bakmadan cevapla.</p><div id="oaQ"></div>`;
      const soru = () => {
        if (n >= Q.length) return sonuc(Math.round((d / Q.length) * 100));
        const q = Q[n], k = el.querySelector("#oaQ");
        k.innerHTML = `<p style="font-size:20px"><b>${n + 1}/${Q.length}.</b> ${esc(q.soru)}</p><div class="oa-sec" style="grid-template-columns:1fr">${q.secenek.map((x) => `<button>${esc(x)}</button>`).join("")}</div>`;
        k.querySelectorAll("button").forEach((b) => (b.onclick = () => { const ok = b.textContent === String(q.dogru); if (ok) d++; k.querySelectorAll("button").forEach((y) => { y.disabled = true; if (y.textContent === String(q.dogru)) y.classList.add("d"); }); if (!ok) b.classList.add("y"); n++; zam.push(setTimeout(soru, 900)); }));
      };
      const sonuc = (anlama) => {
        const onceRekor = rekor(), onceki = veri.olcum.filter((x) => x.gecerli !== false).slice(-1)[0];
        const x = { t: bugun(), hiz, anlama, kelime, sn: Math.round(sn), gecerli }; veri.olcum.push(x); veri.olcum = veri.olcum.slice(-100); const svDeg = gecerli ? seviyeGuncelle(anlama) : 0; isaretle(); kaydet();
        const e = etkili(x), yeniRekor = gecerli && e > onceRekor && onceRekor > 0, hedefSonraki = Math.ceil((Math.max(gecerli ? e : 0, onceRekor, 20) * 1.05) / 5) * 5;
        const tavsiye = !gecerli ? "⚠️ Metni çok hızlı geçtin; bu ölçüm rekora sayılmadı. Bir dahakinde gerçekten okuyarak dene."
          : anlama < 70 ? "🐢 Hızlı okudun ama anlaman düştü. Bir dahaki ölçümde biraz yavaşla; önce anlamak gelir."
          : hiz < hedef[0] ? (ANTRENMAN_VAR ? "🌱 Anlaman iyi! Hızını artırmak için her gün <b>Günlük Antrenman</b> yap; 2 hafta sonra yeniden ölç." : "🌱 Anlaman iyi! Hızını artırmak için her gün birkaç dakika <b>İşaretçili Okuma</b> ve <b>Kelime Flaşı</b> yap; 2 hafta sonra yeniden ölç.")
          : hiz > hedef[1] && anlama >= 80 ? "🚀 Sınıf hedefinin üstündesin! Daha uzun metinlerle anlamayı korumaya çalış."
          : "👍 Sınıf hedefindesin. Düzenli okumaya devam; haftada bir ölç.";
        el.innerHTML = `<div class="oa-sonuc">
            <div style="font-size:46px">${!gecerli ? "⚠️" : yeniRekor ? "🏆" : anlama >= 80 ? "🌟" : anlama >= 60 ? "👍" : "📘"}</div>
            ${yeniRekor ? `<p style="font-size:22px;font-weight:800;color:#16a34a">Yeni rekor!</p>` : ""}
            <div class="oa-karolar"><div><small>Okuma hızı</small><b>${hiz}</b><small>kelime/dk</small></div><div><small>Anlama</small><b>%${anlama}</b><small>${d}/${Q.length} doğru</small></div><div><small>Etkili okuma</small><b>${e}</b><small>hız × anlama</small></div></div>
            ${onceki && gecerli ? `<p>Geçen ölçüme göre: hız <b>${hiz - onceki.hiz >= 0 ? "+" : ""}${hiz - onceki.hiz}</b> kelime/dk, anlama <b>${anlama - onceki.anlama >= 0 ? "+" : ""}${anlama - onceki.anlama}</b> puan.</p>` : gecerli ? "<p>Bu senin ilk ölçümün. Bundan sonraki ölçümler bununla karşılaştırılacak.</p>" : ""}
            <p>${tavsiye}</p>
            ${svDeg ? `<p>${svDeg > 0 ? "📈 Metin seviyen yükseldi" : "📉 Metin seviyen biraz düşürüldü"}: <b>${seviyeNo()}/7</b>. ${svDeg > 0 ? "Bir dahaki metin daha uzun olacak." : "Önce anlamayı güçlendirelim."}</p>` : ""}<p class="oa-not">Sonraki hedefin: etkili okuma <b>${hedefSonraki}</b>. ${NO}. sınıf hedefi: ${hedef[0]}–${hedef[1]} kelime/dk, anlama %80+.</p></div>`;
        sonraki(el);
      };
      soru();
    };
  }

  // ---------- Sesli okuma koçu (tarayıcının Türkçe ses tanıması) ----------
  const norm = (w) => String(w).toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");
  const benzer = (a, b) => { if (a === b) return 1; if (!a || !b) return 0; const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return 1 - d[m][n] / Math.max(m, n); };
  const seslendir = (t) => { try { if (window.SES && SES.konus) return SES.konus(t); const u = new SpeechSynthesisUtterance(t); u.lang = "tr-TR"; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
  function koc(el) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { el.innerHTML = `<div class="oa-serit"><b>🎤 Bu tarayıcı sesli okumayı tanımıyor.</b><span>Telefonda ya da bilgisayarda <b>Google Chrome</b> ile açarsan çalışır.</span></div>`; return sonraki(el); }
    const p = okumaParcasi(NO <= 2 ? 0.5 : 0.45); if (!p) { el.innerHTML = "<p>Okunacak metin bulunamadı.</p>"; return sonraki(el); }
    const W = p.kelimeler.filter((x) => /[\p{L}\p{N}]/u.test(x)), N = W.map(norm);
    el.innerHTML = `<div class="oa-serit"><b>Nasıl çalışır?</b><span>"🎤 Okumaya başla"ya bas ve metni <b>yüksek sesle, net</b> oku. Doğru okuduğun kelimeler yeşil olur. Bitince "Bitirdim"e bas; zorlandığın kelimeleri birlikte çalışalım.</span><span class="oa-not">Sesin, tanınması için tarayıcı tarafından Google'a gönderilir; uygulama sesini kaydetmez.</span></div>
      <h3 style="margin:10px 0 4px">${esc(p.baslik)}</h3>
      <p style="text-align:center"><button class="oa-btn" id="kBas">🎤 Okumaya başla</button> <button class="oa-btn" id="kBit" style="display:none;background:#16a34a">✅ Bitirdim</button></p>
      <div class="oa-durum" id="kDur"></div>
      <div class="oa-metin koc-metin">${W.map((w, i) => `<span data-i="${i}">${esc(w)}</span>`).join(" ")}</div>`;
    const sp = el.querySelectorAll(".koc-metin span"), dur = el.querySelector("#kDur");
    let rec = null, calis = false, bas = 0, finalMetin = "", durum = new Array(W.length).fill(0); // 0 okunmadı, 1 doğru, 2 atlandı/yanlış
    const hizala = (metin) => {
      const soz = metin.split(/\s+/).map(norm).filter(Boolean); const d = new Array(W.length).fill(0); let j = 0;
      for (const s of soz) { let bul = -1; for (let k = j; k < Math.min(W.length, j + 4); k++) if (benzer(s, N[k]) >= 0.72) { bul = k; break; } if (bul < 0) continue; for (let k = j; k < bul; k++) d[k] = 2; d[bul] = 1; j = bul + 1; }
      return { d, j };
    };
    const boya = (metin) => { const { d, j } = hizala(metin); durum = d; sp.forEach((s, i) => { s.className = d[i] === 1 ? "ok" : d[i] === 2 ? "atla" : i === j ? "sira" : ""; }); const ok = d.filter((x) => x === 1).length; dur.textContent = `✅ ${ok}/${W.length} kelime`; };
    const baslat = () => {
      rec = new SR(); rec.lang = "tr-TR"; rec.continuous = true; rec.interimResults = true;
      rec.onresult = (e) => { let ara = ""; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) finalMetin += " " + e.results[i][0].transcript; else ara += " " + e.results[i][0].transcript; } boya(finalMetin + " " + ara); };
      rec.onerror = (e) => { if (e.error === "not-allowed" || e.error === "service-not-allowed") { calis = false; dur.innerHTML = "🎤 Mikrofon izni verilmedi. Adres çubuğundaki kilit simgesinden mikrofona izin ver."; } };
      rec.onend = () => { if (calis) try { rec.start(); } catch (x) {} };
      try { rec.start(); } catch (x) {}
    };
    el.querySelector("#kBas").onclick = (e) => { e.target.style.display = "none"; el.querySelector("#kBit").style.display = ""; calis = true; bas = Date.now(); dur.textContent = "🎙️ Dinliyorum… Okumaya başla."; baslat(); };
    el.querySelector("#kBit").onclick = () => {
      calis = false; try { rec.stop(); } catch (x) {}
      const son = durum.lastIndexOf(1) + 1 || 1, okunan = durum.slice(0, son), dogru = okunan.filter((x) => x === 1).length;
      const dk = (Date.now() - bas) / 60000, hiz = Math.round(dogru / Math.max(dk, 0.1)), dogruluk = Math.round((dogru / Math.max(1, son)) * 100);
      const zor = [...new Set(W.filter((_, i) => i < son && durum[i] === 2).map((w) => w.replace(/[^\p{L}\p{N}'’]/gu, "")))].filter((w) => w.length > 1).slice(0, 8);
      veri.koc.push({ t: bugun(), dogruluk, hiz, kelime: son, zor }); veri.koc = veri.koc.slice(-60); isaretle(); kaydet();
      el.innerHTML = `<div class="oa-sonuc"><div style="font-size:46px">${dogruluk >= 95 ? "🌟" : dogruluk >= 85 ? "👍" : "💪"}</div>
        <div class="oa-karolar"><div><small>Doğru okuma</small><b>%${dogruluk}</b><small>${dogru}/${son} kelime</small></div><div><small>Hız</small><b>${hiz}</b><small>doğru kelime/dk</small></div></div>
        <p>${dogruluk >= 95 ? "Çok akıcı ve doğru okudun!" : dogruluk >= 85 ? "Güzel okudun; birkaç kelimede zorlandın." : "Biraz zorlandın; aşağıdaki kelimeleri birlikte çalışalım, sonra yeniden dene."}</p>
        ${zor.length ? `<h3 style="text-align:left">🔤 Çalışacağımız kelimeler</h3><p class="oa-not" style="text-align:left">🔊'ye basıp dinle, sonra 🎤'ya basıp sen söyle.</p><div class="koc-kelimeler">${zor.map((w, i) => `<div class="koc-k"><b>${esc(w)}</b><button data-d="${i}">🔊</button><button data-s="${i}">🎤</button><span data-r="${i}"></span></div>`).join("")}</div>` : "<p>Atladığın ya da zorlandığın kelime yok 👏</p>"}
        <p class="oa-not">Not: Ses tanıma bazen kelimeyi yanlış duyabilir; sonuç yaklaşık bir göstergedir.</p></div>`;
      el.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => seslendir(zor[+b.dataset.d])));
      el.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => {
        const i = +b.dataset.s, r = el.querySelector(`[data-r="${i}"]`), t = new SR(); t.lang = "tr-TR"; t.interimResults = false; r.textContent = "🎙️";
        t.onresult = (e) => { const s = norm(e.results[0][0].transcript.split(/\s+/)[0]), ok = benzer(s, norm(zor[i])) >= 0.75; r.textContent = ok ? "✅ Harika!" : `🔁 "${e.results[0][0].transcript}" duydum, tekrar dene`; };
        t.onerror = () => { r.textContent = "🎤 Duyamadım, tekrar dene"; }; try { t.start(); } catch (x) {}
      }));
      sonraki(el);
    };
  }

  // ---------- 📚 Kitap Okuma (9–12): kitap seç, oku, sayfa ve süre takibi, kitap defteri ----------
  // Telifi serbest Türkçe eserler (yazarı 1955 ve öncesinde vefat etmiş) için Vikikaynak'ta arama bağlantısı verilir.
  const ORTA_KITAP = [
    ["Küçük Prens", "Antoine de Saint-Exupéry", "Dünya klasikleri", 0], ["Beyaz Diş", "Jack London", "Dünya klasikleri", 0], ["Pinokyo", "Carlo Collodi", "Dünya klasikleri", 0],
    ["Define Adası", "Robert Louis Stevenson", "Dünya klasikleri", 0], ["Heidi", "Johanna Spyri", "Dünya klasikleri", 0], ["Oliver Twist", "Charles Dickens", "Dünya klasikleri", 0],
    ["Robinson Crusoe", "Daniel Defoe", "Dünya klasikleri", 0], ["Pollyanna", "Eleanor H. Porter", "Dünya klasikleri", 0], ["Tom Sawyer'ın Maceraları", "Mark Twain", "Dünya klasikleri", 0],
    ["Alice Harikalar Diyarında", "Lewis Carroll", "Dünya klasikleri", 0], ["Seksen Günde Devriâlem", "Jules Verne", "Dünya klasikleri", 0], ["Şeker Portakalı", "José Mauro de Vasconcelos", "Dünya klasikleri", 0],
    ["Martı", "Richard Bach", "Dünya klasikleri", 0], ["Momo", "Michael Ende", "Dünya klasikleri", 0], ["Charlie'nin Çikolata Fabrikası", "Roald Dahl", "Dünya klasikleri", 0],
    ["Beyaz Gemi", "Cengiz Aytmatov", "Dünya klasikleri", 0], ["Dede Korkut Hikâyeleri", "Anonim", "Türk edebiyatı", 0], ["Seçme Hikâyeler", "Ömer Seyfettin", "Türk edebiyatı", 0]
  ];
  const LISE_KITAP = [
    ["İntibah", "Namık Kemal", "Türk romanı", 1], ["Araba Sevdası", "Recaizade Mahmut Ekrem", "Türk romanı", 1],
    ["Mai ve Siyah", "Halit Ziya Uşaklıgil", "Türk romanı", 1], ["Aşk-ı Memnu", "Halit Ziya Uşaklıgil", "Türk romanı", 1],
    ["Eylül", "Mehmet Rauf", "Türk romanı", 1], ["Kuyucaklı Yusuf", "Sabahattin Ali", "Türk romanı", 1],
    ["İçimizdeki Şeytan", "Sabahattin Ali", "Türk romanı", 1], ["Kürk Mantolu Madonna", "Sabahattin Ali", "Türk romanı", 1],
    ["Ayaşlı ve Kiracıları", "Memduh Şevket Esendal", "Türk romanı", 1], ["Çalıkuşu", "Reşat Nuri Güntekin", "Türk romanı", 0],
    ["Yaprak Dökümü", "Reşat Nuri Güntekin", "Türk romanı", 0], ["Kiralık Konak", "Yakup Kadri Karaosmanoğlu", "Türk romanı", 0],
    ["Yaban", "Yakup Kadri Karaosmanoğlu", "Türk romanı", 0], ["Sinekli Bakkal", "Halide Edib Adıvar", "Türk romanı", 0],
    ["Ateşten Gömlek", "Halide Edib Adıvar", "Türk romanı", 0], ["Huzur", "Ahmet Hamdi Tanpınar", "Türk romanı", 0],
    ["Saatleri Ayarlama Enstitüsü", "Ahmet Hamdi Tanpınar", "Türk romanı", 0], ["Dokuzuncu Hariciye Koğuşu", "Peyami Safa", "Türk romanı", 0],
    ["İnce Memed", "Yaşar Kemal", "Türk romanı", 0], ["Bereketli Topraklar Üzerinde", "Orhan Kemal", "Türk romanı", 0],
    ["Yorgun Savaşçı", "Kemal Tahir", "Türk romanı", 0],
    ["Seçme Hikâyeler", "Ömer Seyfettin", "Hikâye, şiir, anı", 1], ["Semaver", "Sait Faik Abasıyanık", "Hikâye, şiir, anı", 1],
    ["Safahat", "Mehmet Akif Ersoy", "Hikâye, şiir, anı", 1], ["Dede Korkut Hikâyeleri", "Anonim", "Hikâye, şiir, anı", 1],
    ["Nutuk", "Mustafa Kemal Atatürk", "Hikâye, şiir, anı", 1],
    ["Suç ve Ceza", "Fyodor Dostoyevski", "Dünya klasikleri", 0], ["Sefiller", "Victor Hugo", "Dünya klasikleri", 0],
    ["Don Kişot", "Miguel de Cervantes", "Dünya klasikleri", 0], ["Hayvan Çiftliği", "George Orwell", "Dünya klasikleri", 0],
    ["Fareler ve İnsanlar", "John Steinbeck", "Dünya klasikleri", 0], ["Yaşlı Adam ve Deniz", "Ernest Hemingway", "Dünya klasikleri", 0],
    ["Dönüşüm", "Franz Kafka", "Dünya klasikleri", 0], ["Beyaz Diş", "Jack London", "Dünya klasikleri", 0],
    ["Martin Eden", "Jack London", "Dünya klasikleri", 0], ["Küçük Prens", "Antoine de Saint-Exupéry", "Dünya klasikleri", 0]
  ];
  const KITAPLAR = NO >= 9 ? LISE_KITAP : ORTA_KITAP;
  const kv = () => { veri.kitap = veri.kitap || {}; const k = veri.kitap; k.liste = k.liste || []; k.gun = k.gun || {}; k.hedef = k.hedef || 20; return k; };
  const kgun = (i) => { const d = new Date(Date.now() - i * 864e5); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const kSeri = () => { const g = kv().gun; let n = 0; for (let i = 0; i < 400; i++) { if (g[kgun(i)] > 0) n++; else if (i > 0) break; } return n; };
  const vikikaynak = (ad) => "https://tr.wikisource.org/w/index.php?search=" + encodeURIComponent(ad);
  function kitapAlt() {
    const k = kv(), okunan = k.liste.filter((x) => !x.bitti), biten = k.liste.filter((x) => x.bitti).length, bug = k.gun[bugun()] || 0;
    const dv = devamEdenler()[0]; if (dv) return `▶️ Devam et: ${esc(dv[1].ad)} %${dv[1].yuzde} · bugün ${bug}/${k.hedef} sayfa${kSeri() ? " · 🔥 " + kSeri() + " gün" : ""}`;
    if (!k.liste.length) return "Ücretsiz hikâye, roman, fıkra ve şiirleri uygulamada oku; kaldığın yerden devam et.";
    if (false) return "Bir kitap seç, her gün okuduğun sayfaları kaydet, bitirince kitap defterini doldur.";
    return `${okunan.length ? "Okuyorsun: " + esc(okunan[0].ad) + " · " : ""}bugün ${bug}/${k.hedef} sayfa · ${biten} kitap bitti${kSeri() ? " · 🔥 " + kSeri() + " gün" : ""}`;
  }
  function kitap(el) {
    const k = kv(), bug = k.gun[bugun()] || 0, biten = k.liste.filter((x) => x.bitti);
    const hafta = [...Array(7)].map((_, i) => k.gun[kgun(6 - i)] || 0), hMax = Math.max(k.hedef, ...hafta, 1);
    const dv = typeof devamEdenler === "function" ? devamEdenler()[0] : null, rd = rozetDurum(), bugDk = Math.round((vkv().dk || {})[bugun()] || 0);
    const rafSay = RAFLAR.reduce((a, r) => { const c = yerel.al("vk-raf-" + r.id); return a + (c && c.l && r.hepsi ? c.l.length : 0); }, 0);
    el.innerHTML = `<button class="vk-buyuk" id="vkKitaplik"><span class="i">📖</span><span><b>Kitaplık · uygulamada ücretsiz oku</b><small>${rafSay > 50 ? rafSay + "+ eser: " : ""}hikâye, roman, fıkra, şiir · arama, kaldığın yerden devam</small></span></button>
      ${dv ? `<button class="vk-devam" id="vkDevamAna"><b>▶️ Devam et: ${esc(dv[1].ad)}</b><small>${esc(dv[1].yazar || "")} · %${dv[1].yuzde} okundu</small><div class="kt-bar"><i style="width:${dv[1].yuzde}%"></i></div></button>` : ""}
      <div class="oa-serit"><b>📚 Bugün ${bug} / ${k.hedef} sayfa${bugDk ? ` · ⏱️ ${bugDk} dk` : ""}</b>
        <div class="kt-bar"><i style="width:${Math.min(100, (bug / k.hedef) * 100)}%"></i></div>
        <span>${kSeri() ? `🔥 ${kSeri()} gündür her gün okuyorsun.` : "Bugün okumaya başla, serini kur."} Bitirdiğin kitap: <b>${biten.length}</b>.
        Günlük hedef: <select id="ktHedef" class="kt-in" style="width:auto;display:inline-block;padding:4px 8px">${[10, 15, 20, 30, 40, 50].map((h) => `<option ${h === k.hedef ? "selected" : ""}>${h}</option>`).join("")}</select> sayfa</span></div>
      <div class="oa-graf" style="height:90px">${hafta.map((v, i) => `<div><small>${v || ""}</small><i style="height:${Math.round((v / hMax) * 100)}%;background:#7c3aed"></i><small>${["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"][new Date(Date.now() - (6 - i) * 864e5).getDay()]}</small></div>`).join("")}</div>
      <div class="vk-rozetler">${ROZETLER.map(([i, a, f]) => `<span class="${f(rd) ? "on" : ""}" title="${esc(a)}">${i}<small>${esc(a)}</small></span>`).join("")}</div>
      <div class="kt-row" style="margin:6px 0 4px"><button id="vkAlinti">💬 Alıntılarım (${vkv().alinti.length})</button></div>
      <details class="kt-kitap"><summary><b>🏛️ Bakanlıkların ücretsiz okuma kaynakları</b></summary>
        <p>📱 <b>e-Kitabım</b> (Kültür ve Turizm Bakanlığı): kamu ve özel yayınevlerinin binlerce e-kitabı ücretsiz; kitabı telefona indirip 15 gün okuyabilirsin. <a href="https://apps.apple.com/tr/app/ekitab%C4%B1m/id1549543546" target="_blank" rel="noopener">App Store</a> · <a href="https://play.google.com/store/search?q=e-Kitab%C4%B1m%20K%C3%BClt%C3%BCr%20ve%20Turizm%20Bakanl%C4%B1%C4%9F%C4%B1&c=apps" target="_blank" rel="noopener">Google Play'de ara</a></p>
        <p>🏛️ <b>Halk kütüphanesi üyeliği</b>: İlindeki halk kütüphanesine ücretsiz üye olursan kâğıt kitap ödünç alabilir, e-kitap hizmetlerinden yararlanabilirsin. Okulunun kütüphanesini de unutma.</p>
        <p>📜 <b>Türkiye Yazma Eserler Kurumu e-kitap</b>: klasik eserlerin PDF'leri ücretsiz. <a href="https://ekitap.yek.gov.tr" target="_blank" rel="noopener">ekitap.yek.gov.tr</a></p>
        <p>📚 <b>Vikikaynak</b>: Bu uygulamadaki Kitaplık metinlerinin kaynağı; telifi serbest eserler. <a href="https://tr.wikisource.org" target="_blank" rel="noopener">tr.wikisource.org</a></p>
        <p class="oa-not">Bu uygulamada okuduğun her eser ve kâğıt kitap, günlük hedefine ve rozetlerine sayılır.</p></details>
      <h3>📖 Elimdeki kâğıt kitaplar</h3>
      ${k.liste.filter((x) => !x.bitti).map((b) => { const i = k.liste.indexOf(b); return `<div class="kt-kitap"><b>${esc(b.ad)}</b><small>${esc(b.yazar || "")}${b.toplam ? ` · ${b.okunan || 0} / ${b.toplam} sayfa` : ` · ${b.okunan || 0} sayfa okundu`}</small>
        ${b.toplam ? `<div class="kt-bar"><i style="width:${Math.min(100, ((b.okunan || 0) / b.toplam) * 100)}%"></i></div>` : ""}
        <div class="kt-row"><button data-oku="${i}">⏱️ Okumaya başla</button><button data-sayfa="${i}">➕ Sayfa ekle</button><button data-bitir="${i}">✅ Bitirdim</button>${katalog[b.ad] ? `<button data-vkoku="${esc(b.ad)}">📖 Uygulamada oku</button>` : b.pd ? `<a href="${vikikaynak(b.ad)}" target="_blank" rel="noopener">🔗 Ücretsiz oku (Vikikaynak)</a>` : ""}<button data-sil="${i}" aria-label="Listeden çıkar">🗑️</button></div></div>`; }).join("") || '<p class="oa-not">Okul ya da halk kütüphanesinden aldığın kâğıt kitapları buraya ekleyip sayfa takibi yapabilirsin.</p>'}
      <p style="text-align:center"><button class="oa-btn" id="ktSec">➕ Kâğıt kitap ekle</button></p>
      ${biten.length ? `<h3>🏁 Bitirdiğim kitaplar</h3>${biten.map((b) => `<div class="kt-kitap"><b>${esc(b.ad)}</b><small>${esc(b.yazar || "")} · ${b.bitis || ""}${b.puan ? " · " + "⭐".repeat(b.puan) : ""}</small>${b.defter && b.defter.tema ? `<small>📝 ${esc(b.defter.tema)}</small>` : ""}<div class="kt-row"><button data-defter="${k.liste.indexOf(b)}">📝 Kitap defteri</button></div></div>`).join("")}` : ""}
      <p class="oa-not">Kayıtlar yalnızca bu cihazda tutulur. Uygulamada okuduğun her ~250 kelime bir sayfa sayılır ve günlük hedefine eklenir.</p>`;
    el.querySelector("#ktHedef").onchange = (e) => { k.hedef = +e.target.value; kaydet(); ac(kitap, "Kitap Okuma"); };
    el.querySelector("#ktSec").onclick = () => ac(kitapSec, "Kitap seç");
    el.querySelector("#vkKitaplik").onclick = () => ac(kitaplik, "Kitaplık", () => ac(kitap, "Kitap Okuma"));
    el.querySelector("#vkAlinti").onclick = () => ac(alintilar, "Alıntılarım", () => ac(kitap, "Kitap Okuma"));
    const dva = el.querySelector("#vkDevamAna"); if (dva) dva.onclick = () => eserAc(dv[0]);
    el.querySelectorAll("[data-vkoku]").forEach((b) => (b.onclick = () => eserAc(b.dataset.vkoku)));
    el.querySelectorAll("[data-oku]").forEach((b) => (b.onclick = () => ac((x) => kitapOturum(x, +b.dataset.oku), "Okuma zamanı")));
    el.querySelectorAll("[data-sayfa]").forEach((b) => (b.onclick = () => ac((x) => kitapSayfa(x, +b.dataset.sayfa, 0), "Sayfa ekle")));
    el.querySelectorAll("[data-bitir]").forEach((b) => (b.onclick = () => ac((x) => kitapDefter(x, +b.dataset.bitir), "Kitap defteri")));
    el.querySelectorAll("[data-defter]").forEach((b) => (b.onclick = () => ac((x) => kitapDefter(x, +b.dataset.defter), "Kitap defteri")));
    el.querySelectorAll("[data-sil]").forEach((b) => (b.onclick = () => { const i = +b.dataset.sil; if (b.dataset.onay) { k.liste.splice(i, 1); kaydet(); ac(kitap, "Kitap Okuma"); } else { b.dataset.onay = 1; b.textContent = "Emin misin? 🗑️"; } }));
  }
  function kitapSec(el) {
    const k = kv(), turler = ["Hepsi", ...new Set(KITAPLAR.map((x) => x[2]))]; let tur = "Hepsi";
    const ciz = () => {
      const l = KITAPLAR.filter((x) => tur === "Hepsi" || x[2] === tur);
      el.innerHTML = `<div class="kt-row" style="margin-bottom:8px">${turler.map((t) => `<button class="kt-chip ${t === tur ? "on" : ""}" data-tur="${esc(t)}">${esc(t)}</button>`).join("")}</div>
        ${l.map((x) => { const var_ = k.liste.some((b) => b.ad === x[0] && !b.bitti); return `<div class="kt-kitap"><b>${esc(x[0])}</b><small>${esc(x[1])} · ${esc(x[2])}${x[3] ? " · telifi serbest" : ""}</small><div class="kt-row"><button data-sec="${esc(x[0])}" ${var_ ? "disabled" : ""}>${var_ ? "✔ Listende" : "📖 Bu kitabı okuyacağım"}</button>${katalog[x[0]] ? `<button data-vkoku="${esc(x[0])}">📖 Uygulamada oku</button>` : x[3] ? `<a href="${vikikaynak(x[0])}" target="_blank" rel="noopener">🔗 Vikikaynak'ta ara</a>` : ""}</div></div>`; }).join("")}
        <h3>✍️ Listede olmayan bir kitap</h3>
        <div class="kt-kitap"><input class="kt-in" id="ktAd" placeholder="Kitabın adı"><input class="kt-in" id="ktYazar" placeholder="Yazarı"><input class="kt-in" id="ktTop" type="number" min="1" placeholder="Sayfa sayısı (isteğe bağlı)"><div class="kt-row"><button id="ktEkle">➕ Ekle</button></div></div>`;
      el.querySelectorAll("[data-tur]").forEach((b) => (b.onclick = () => { tur = b.dataset.tur; ciz(); }));
      el.querySelectorAll("[data-vkoku]").forEach((b) => (b.onclick = () => eserAc(b.dataset.vkoku)));
      el.querySelectorAll("[data-sec]").forEach((b) => (b.onclick = () => { const x = KITAPLAR.find((y) => y[0] === b.dataset.sec); ac((e) => kitapToplam(e, { ad: x[0], yazar: x[1], tur: x[2], pd: !!x[3] }), "Kitap seç"); }));
      el.querySelector("#ktEkle").onclick = () => { const ad = el.querySelector("#ktAd").value.trim(); if (!ad) { el.querySelector("#ktAd").focus(); return; } k.liste.push({ ad, yazar: el.querySelector("#ktYazar").value.trim(), toplam: Math.max(0, +el.querySelector("#ktTop").value || 0), okunan: 0, bas: bugun() }); kaydet(); ac(kitap, "Kitap Okuma"); };
    };
    ciz();
  }
  function kitapToplam(el, b) {
    el.innerHTML = `<div class="kt-kitap"><b>${esc(b.ad)}</b><small>${esc(b.yazar)}</small>
      <label>Elindeki baskı kaç sayfa? <input class="kt-in" id="ktTop" type="number" min="1" placeholder="Örn. 240"></label>
      <p class="oa-not">Sayfa sayısı baskıya göre değişir; kitabının son sayfasına bakabilirsin. Bilmiyorsan boş bırak.</p>
      <div class="kt-row"><button id="ktTamam">✅ Listeme ekle</button></div></div>`;
    el.querySelector("#ktTamam").onclick = () => { const k = kv(); k.liste.push({ ...b, toplam: Math.max(0, +el.querySelector("#ktTop").value || 0), okunan: 0, bas: bugun() }); kaydet(); ac(kitap, "Kitap Okuma"); };
  }
  function kitapSayfa(el, i, dk) {
    const k = kv(), b = k.liste[i]; if (!b) return ac(kitap, "Kitap Okuma");
    el.innerHTML = `<div class="kt-kitap"><b>${esc(b.ad)}</b>${dk ? `<p>⏱️ ${dk} dakika okudun. Aferin!</p>` : ""}
      <label>Kaçıncı sayfada kaldın? <input class="kt-in" id="ktKal" type="number" min="0" value="${b.okunan || ""}" placeholder="Örn. ${(b.okunan || 0) + 20}"></label>
      <p class="oa-not">Şu ana kadar kaydettiğin: ${b.okunan || 0}${b.toplam ? " / " + b.toplam : ""} sayfa.</p>
      <div class="kt-row"><button id="ktKaydet">💾 Kaydet</button></div><p class="oa-not" id="ktUyari"></p></div>`;
    el.querySelector("#ktKaydet").onclick = () => {
      const yeni = Math.floor(+el.querySelector("#ktKal").value || 0), fark = yeni - (b.okunan || 0);
      if (b.toplam && yeni > b.toplam) { el.querySelector("#ktUyari").textContent = `Kitap ${b.toplam} sayfa; daha büyük bir sayı girilemez.`; return; }
      if (fark < 0) { el.querySelector("#ktUyari").textContent = "Kaldığın sayfa öncekinden küçük olamaz."; return; }
      b.okunan = yeni; k.gun[bugun()] = (k.gun[bugun()] || 0) + fark; if (dk) b.dakika = (b.dakika || 0) + dk; isaretle(); kaydet();
      if (b.toplam && yeni >= b.toplam) return ac((x) => kitapDefter(x, i), "Kitap defteri");
      ac(kitap, "Kitap Okuma");
    };
  }
  function kitapOturum(el, i) {
    const b = kv().liste[i]; if (!b) return ac(kitap, "Kitap Okuma");
    el.innerHTML = `<h3 style="text-align:center">${esc(b.ad)}</h3><div class="kt-saat" id="ktSaat">00:00</div>
      <p class="oa-not" style="text-align:center">Telefonu sessize al, kitabını aç ve oku. Bitince "Bitirdim"e bas, kaldığın sayfayı yaz.</p>
      <p style="text-align:center"><button class="oa-btn" id="ktBitti" style="background:#16a34a">✅ Bitirdim</button></p>`;
    const bas = Date.now(), z = setInterval(() => { const sn = Math.floor((Date.now() - bas) / 1000), e = el.querySelector("#ktSaat"); if (e) e.textContent = String(Math.floor(sn / 60)).padStart(2, "0") + ":" + String(sn % 60).padStart(2, "0"); }, 500); zam.push(z);
    el.querySelector("#ktBitti").onclick = () => { clearInterval(z); const dk = Math.max(1, Math.round((Date.now() - bas) / 60000)); ac((x) => kitapSayfa(x, i, dk), "Sayfa ekle"); };
  }
  function kitapDefter(el, i) {
    const k = kv(), b = k.liste[i]; if (!b) return ac(kitap, "Kitap Okuma"); const d = b.defter || {};
    el.innerHTML = `<div class="kt-kitap"><b>📝 ${esc(b.ad)} — Kitap defteri</b><small>Kısa yazman yeterli; kendi cümlelerinle yaz.</small>
      <label>Kitabın konusu ve ana fikri (tema) nedir?<textarea class="kt-in" id="ktTema" rows="3">${esc(d.tema || "")}</textarea></label>
      <label>En çok etkilendiğin karakter kim, neden?<textarea class="kt-in" id="ktKarakter" rows="3">${esc(d.karakter || "")}</textarea></label>
      <label>Kitaptan aklında kalan bir sahne ya da düşünce:<textarea class="kt-in" id="ktSahne" rows="3">${esc(d.sahne || "")}</textarea></label>
      <label>Puanın: <select class="kt-in" id="ktPuan" style="width:auto;display:inline-block">${[5, 4, 3, 2, 1].map((p) => `<option value="${p}" ${b.puan === p ? "selected" : ""}>${"⭐".repeat(p)}</option>`).join("")}</select></label>
      <div class="kt-row"><button id="ktDefter">💾 Kaydet ve kitabı bitir</button></div></div>`;
    el.querySelector("#ktDefter").onclick = () => {
      b.defter = { tema: el.querySelector("#ktTema").value.trim(), karakter: el.querySelector("#ktKarakter").value.trim(), sahne: el.querySelector("#ktSahne").value.trim() };
      b.puan = +el.querySelector("#ktPuan").value; if (!b.bitti) { b.bitti = true; b.bitis = bugun(); if (b.toplam && (b.okunan || 0) < b.toplam) { k.gun[bugun()] = (k.gun[bugun()] || 0) + (b.toplam - (b.okunan || 0)); b.okunan = b.toplam; } }
      isaretle(); kaydet(); el.innerHTML = `<div class="oa-sonuc"><div style="font-size:46px">🏆</div><p style="font-size:20px"><b>${esc(b.ad)}</b> bitti! Bu ${k.liste.filter((x) => x.bitti).length}. kitabın.</p></div>`; sonraki(el);
    };
  }

  // ---------- 📖 Uygulama içi Kitaplık: telifi serbest Türkçe eserler Vikikaynak'tan (tr.wikisource.org) okunur ----------
  // Metin, öğrencinin tarayıcısında Vikikaynak API'sinden alınır (origin=* ile CORS), bir kez açılan eser cihazda saklanır.
  const VK = "https://tr.wikisource.org";
  function SECKI_YAZAR(y) { return SECKI.some((x) => x[1] === y); }
  const LISE = NO >= 9;
  // Sitede yazılmış sadeleştirilmiş uyarlamalar (internet gerekmez). Dede Korkut Kitabı anonimdir, kamu malıdır; metinler özgün sadeleştirmedir.
  // Olay örgüsü Dede Korkut Kitabı'nın bilinen anlatımına (Dresden ve Vatikan yazmaları) bağlı kalınarak yazıldı; her esere 5 anlama sorusu (YEREL_SORU).
  const DK_KAYNAK = "Kaynak: Dede Korkut Kitabı (anonim; Dresden ve Vatikan yazmaları). Eser kamu malıdır. Bu metin, ortaokul öğrencileri için sitemizde sadeleştirilerek yeniden anlatılmıştır.";
  const YEREL = {
    "Dede Korkut: Deli Dumrul": { ad: "Deli Dumrul", yazar: "Dede Korkut (sadeleştirilmiş)", tur: "Hikâye", sinif: 6, kaynak: DK_KAYNAK, par: [
      "Oğuzlar zamanında Duha Koca oğlu Deli Dumrul adında bir yiğit vardı. Gücüne çok güvenir, kendinden başka yiğit tanımazdı.",
      "Dumrul, kuru bir çayın üstüne bir köprü yaptırdı. Köprüden geçenden otuz üç akçe, geçmeyenden ise döve döve kırk akçe alırdı. Bunu neden mi yapıyordu? \"Benden güçlü bir yiğit varsa gelsin, benimle dövüşsün\" diyor, adının her yerde duyulmasını istiyordu.",
      "Bir gün köprünün yakınına bir oba konakladı. Obada yakışıklı bir yiğit hastalanıp öldü. Kimi \"Oğul!\" diye, kimi \"Kardeş!\" diye ağlıyor, herkes yas tutuyordu.",
      "Deli Dumrul atını sürüp geldi: \"Bre, benim köprümün başında niye ağlıyorsunuz?\" diye sordu. Obadakiler: \"Hanım, bir yiğidimiz öldü. Al kanatlı Azrail gelip canını aldı\" dediler.",
      "Dumrul öfkelendi: \"Azrail dediğiniz kimdir ki yiğitlerin canını alır? Ey yüce Allah, Azrail'i bana göster; onunla savaşayım, o yiğidin canını kurtarayım!\" dedi. Sonra evine döndü.",
      "Dumrul'un bu kibirli sözleri Allah'ın hoşuna gitmedi. Azrail'e, Dumrul'un karşısına çıkmasını emretti.",
      "Dumrul kırk yiğidiyle oturup yiyip içerken Azrail birden içeri girdi. Onu kapıdakilerin hiçbiri görmemişti. Dumrul \"Sen kimsin?\" diye bağırdı. \"Ben Azrail'im, senin canını almaya geldim\" cevabını aldı.",
      "Dumrul hemen kılıcını çekip Azrail'in üstüne yürüdü. Azrail bir güvercin olup pencereden uçup gitti. Dumrul kahkahalarla güldü: \"Yiğitlerim, gördünüz mü? Azrail'i öyle korkuttum ki kuş olup kaçtı. Doğanımı getirin, onu yakalayayım!\"",
      "Dumrul atına binip doğanıyla ava çıktı. Dönüş yolunda Azrail atının önüne çıktı. At ürktü, şaha kalktı ve Dumrul'u yere attı. Azrail, Dumrul'un göğsüne çöktü.",
      "Az önce böbürlenen Dumrul şimdi yalvarıyordu: \"Aman Azrail, canımı alma!\" Azrail: \"Bana yalvarma; Allah'a yalvar. Ben yalnızca O'nun emrini yerine getiririm\" dedi.",
      "Dumrul kibrinden pişman oldu ve Allah'a yalvardı. Allah, Dumrul'un duasını kabul etti ve şöyle buyurdu: \"Dumrul kendi canının yerine bir can bulursa onu bağışlarım.\"",
      "Dumrul önce babasına koştu. \"Baba, canımın yerine canını verir misin?\" diye sordu. Babası: \"Oğul, sana sürülerimi, malımı mülkümü vereyim ama canımı veremem. Can çok tatlıdır\" dedi.",
      "Sonra anasına gitti. Anası da: \"Oğul, seni dokuz ay karnımda taşıdım, büyüttüm, emek verdim. Ama canımı veremem\" dedi.",
      "Dumrul son olarak eşinin yanına gitti. Onunla vedalaşmak istiyordu: \"Ben gidiyorum. Benden sonra çocuklarımızı yalnız bırakma\" dedi. Eşi ağladı: \"Ne diyorsun? Senin canına benim canım kurban olsun. Ben senin için canımı veririm\" dedi.",
      "Dumrul eşinin bu sevgisi karşısında çok duygulandı. Allah'a şöyle dua etti: \"Allah'ım, ya ikimizin canını birlikte al ya da ikimizi birlikte bağışla.\"",
      "Allah, Dumrul'un duasını kabul etti. Dumrul ile eşine yüz kırk yıl ömür verdi; Dumrul'un anasının ve babasının canını aldı.",
      "Dedem Korkut gelip bu hikâyeyi anlattı. Hikâye bize şunu öğretir: Gücüne güvenip böbürlenme; sevginin ve fedakârlığın değerini bil."
    ] },
    "Dede Korkut: Dirse Han Oğlu Boğaç Han": { ad: "Dirse Han Oğlu Boğaç Han", yazar: "Dede Korkut (sadeleştirilmiş)", tur: "Hikâye", sinif: 6, kaynak: DK_KAYNAK, par: [
      "Bir gün Oğuzların büyük hanı Bayındır Han büyük bir şölen verdi. Bir ak otağ, bir kızıl otağ, bir de kara otağ kurdurdu. \"Oğlu olanı ak otağa, kızı olanı kızıl otağa, oğlu kızı olmayanı kara otağa oturtun\" dedi. Kara otağdakilerin altına kara keçe serildi, önlerine kara koyun yahnisi kondu.",
      "Dirse Han'ın hiç çocuğu yoktu. Onu da kara otağa oturttular. Dirse Han buna çok üzüldü, kırıldı. Şöleni bırakıp öfkeyle evine döndü ve olanları eşine anlattı.",
      "Eşi ona şöyle öğüt verdi: \"Bir şölen ver. Açları doyur, çıplakları giydir, borçluların borcunu öde. Herkesin hayır duasını al. Belki Allah bize de bir evlat verir.\" Dirse Han, eşinin dediklerini yaptı. Bir süre sonra bir oğulları oldu.",
      "Oğlan büyüdü, on beş yaşına geldi. Bir gün Bayındır Han'ın meydanında arkadaşlarıyla oynuyordu. O sırada Bayındır Han'ın azgın boğası meydana salındı. Çocuklar korkup kaçtı; Dirse Han'ın oğlu ise kaçmadı.",
      "Boğa üstüne saldırınca oğlan, boğanın alnına sert bir yumruk vurdu. Boğa geri geri gitti. Oğlan yeniden vurdu ve boğayı yere serdi. Bunu görenler hayran kaldı.",
      "Dedem Korkut geldi ve oğlana ad koydu: \"Bayındır Han'ın meydanında boğayı yendiği için bu oğlanın adı Boğaç olsun.\" Sonra Dirse Han'a döndü: \"Oğluna beylik ver, taht ver\" dedi. Dirse Han da oğluna beylik ve taht verdi.",
      "Dirse Han'ın yanında kırk namert vardı. Boğaç'ın beylik almasını kıskandılar. Dirse Han'a gelip oğlunu kötülediler, onun hakkında yalanlar söylediler. Dirse Han bu iftiralara inandı.",
      "Kırk namerdin sözüne kanan Dirse Han, oğlunu yanına alıp ava çıktı. Boğaç bir geyiği kovalayıp babasının önünden geçerken Dirse Han oğlunu okla vurdu. Boğaç atından düştü. Namertler, Dirse Han'ı alıp evine götürdüler.",
      "Boğaç'ın anası oğlunun dönmediğini görünce çok merak etti. Yanına kırk kız alıp oğlunu aramaya çıktı.",
      "Bu sırada yerde yaralı yatan Boğaç'ın yanına Hızır geldi. Eliyle yarasını üç kez sıvazladı ve \"Bu yaradan sana ölüm yoktur. Dağ çiçeği ile ananın sütü yarana merhemdir\" dedi.",
      "Anası sonunda oğlunu buldu. Boğaç, Hızır'ın söylediklerini anasına anlattı. Kızlar dağlardan çiçek topladı. Anası çiçekleri kendi sütüyle karıştırıp oğlunun yarasına sürdü. Boğaç kısa sürede iyileşti. Anası bunu bir süre herkesten, Dirse Han'dan bile gizledi.",
      "Bir gün kırk namert, Boğaç'ın iyileştiğini öğrendi. Çok korktular: \"Dirse Han oğlunun yaşadığını öğrenirse yaptığımızı anlar ve bizi cezalandırır\" dediler. Dirse Han'ı yakalayıp ellerini bağladılar ve onu düşmanlara götürmeye başladılar.",
      "Boğaç'ın anası oğluna koştu: \"Oğul, babanı kurtar!\" dedi. Boğaç, kendisini vuran babasına kin tutmadı. Kırk yiğidiyle yola çıktı, namertlerle savaştı ve babasını kurtardı.",
      "Dirse Han oğlunun yaşadığını görünce çok sevindi; yalanlara inanıp ona kıydığı için derin bir pişmanlık duydu. Bayındır Han, Boğaç'a beylik ve taht verdi.",
      "Dedem Korkut gelip bu hikâyeyi anlattı. Hikâye bize şunu öğretir: Duyduğun her söze hemen inanma; iyilik eden iyilik bulur."
    ] },
    "Dede Korkut: Uşun Koca Oğlu Segrek": { ad: "Uşun Koca Oğlu Segrek", yazar: "Dede Korkut (sadeleştirilmiş)", tur: "Hikâye", sinif: 5, kaynak: DK_KAYNAK, par: [
      "Oğuzlar zamanında Uşun Koca adında bir bey vardı. Uşun Koca'nın iki oğlu vardı. Büyüğünün adı Eğrek, küçüğünün adı Segrek'ti.",
      "Eğrek yiğit bir delikanlıydı. Bir gün arkadaşlarıyla akına çıktı. Ama Kara Tekür adlı düşman beyi bir koruda onlara tuzak kurmuştu. Eğrek tuzağa düştü, tutsak alındı ve Alınca Kalesi'ne götürüldü. Orada zindana atıldı.",
      "Eğrek zindanda yıllarca kaldı. Bu sırada kardeşi Segrek büyüdü, güçlü bir delikanlı oldu. Ama anası babası, ağabeyinin tutsak olduğunu ona hiç söylemediler. \"Duyarsa onu kurtarmaya gider, o da başına bir iş açar\" diye korkuyorlardı.",
      "Bir gün Segrek, çocukların arasında bir çocukla tartıştı. Çocuk ona şöyle dedi: \"Sen kendini yiğit mi sanıyorsun? Ağabeyin yıllardır düşmanın elinde tutsak. Git, önce onu kurtar!\"",
      "Segrek bu sözü duyunca çok şaşırdı ve üzüldü. Bir ağabeyi olduğunu ilk kez öğreniyordu. Hemen evine koştu, anasına babasına sordu. Onlar da gerçeği daha fazla saklayamadılar.",
      "Segrek kararını verdi: \"Ağabeyimi bulmaya gideceğim!\" Anası babası çok korktu. \"Bir oğlumuzu kaybettik, ikincisini de mi kaybedelim?\" diye düşündüler.",
      "Onu yolundan döndürmek için bir çare aradılar: \"Evlenirse gitmekten vazgeçer\" dediler ve Segrek'i nişanlısıyla evlendirdiler. Ama Segrek sözünden dönmedi: \"Ağabeyimi görmeden düğün sevinci yaşamam\" dedi.",
      "Segrek anasının babasının elini öptü, onların gönlünü aldı. Atına binip yola çıktı. Gece gündüz demeden at sürdü ve sonunda Alınca Kalesi'nin yakınına vardı.",
      "Kalenin yanındaki korulukta düşman askerleriyle karşılaştı. Segrek yiğitçe dövüştü; düşman askerleri onu yenemedi, kaleye kaçtı. Yorulan Segrek atının yanına uzanıp bir süre dinlendi.",
      "Kara Tekür çok kızdı: \"Bu yiğidi kim durdurur?\" Sonunda aklına bir oyun geldi: \"Zindandaki tutsak Oğuz yiğidini çıkarın. Bu yiğidi yenerse onu serbest bırakırım\" dedi. Böylece Eğrek, kendi kardeşiyle dövüşmek üzere zindandan çıkarıldı.",
      "Eğrek koruya geldi. İki kardeş birbirini hiç görmemişti; birbirlerini tanımadılar. Az kalsın iki kardeş birbirine kılıç çekecekti!",
      "Eğrek, delikanlının belinde bir kopuz gördü. Kopuzu eline alıp türkü söyleyerek ona sordu: \"Yiğit, söyle bakalım; sen kimin oğlusun, kimlerdensin?\"",
      "Segrek de türküyle cevap verdi: \"Babamın adı Uşun Koca'dır. Benim adım Segrek'tir. Bir ağabeyim varmış, adı Eğrek'tir. Ben onu kurtarmaya geldim.\"",
      "Eğrek bu sözleri duyunca gözleri doldu. \"Ağabeyin Eğrek benim!\" dedi. İki kardeş birbirine sarıldı, sevinçten ağladılar.",
      "Sonra iki kardeş omuz omuza verip düşmanın üstüne yürüdü. Kara Tekür'ün askerleri onlara dayanamadı. Kardeşler yurtlarına doğru yola çıktı.",
      "Uşun Koca ile eşi, iki oğlunu birlikte görünce sevinçten ne yapacaklarını bilemediler. Büyük bir şölen verdiler. Eğrek'e de gelin alındı, düğünler yapıldı.",
      "Dedem Korkut gelip bu hikâyeyi anlattı. Hikâye bize şunu öğretir: Kardeş kardeşin dayanağıdır; vefalı insan sevdiğini zor günde bırakmaz."
    ] },
    "Dede Korkut: Kazılık Koca Oğlu Yigenek": { ad: "Kazılık Koca Oğlu Yigenek", yazar: "Dede Korkut (sadeleştirilmiş)", tur: "Hikâye", sinif: 5, kaynak: DK_KAYNAK, par: [
      "Oğuzlar zamanında Bayındır Han'ın Kazılık Koca adında bir veziri vardı. Kazılık Koca yaşlıydı ama gönlü hâlâ bir delikanlı gibi yiğitti.",
      "Bir gün Kazılık Koca, Bayındır Han'ın önünde diz çöktü: \"Hanım, izin ver; Karadeniz kıyısındaki Düzmürd Kalesi'ne akın edeyim\" dedi. Bayındır Han izin verdi.",
      "Kazılık Koca yanına güvendiği yiğitleri aldı. Silahlarını kuşandı; nice dağlar, dereler, tepeler aşıp Düzmürd Kalesi'ne vardı.",
      "Kalenin beyi Arşun oğlu Direk Tekür'dü. Çok güçlü, iri yarı bir savaşçıydı. Kaleden çıktı, meydana girdi ve kendisiyle teke tek dövüşecek bir er istedi.",
      "Kazılık Koca'nın yanındakiler Direk Tekür'ün karşısında duramadı, dağılıp kaçtılar. Kazılık Koca yalnız kaldı. Direk Tekür onu yakaladı ve kaleye tutsak etti.",
      "Kazılık Koca yurdundan ayrılırken eşi bir çocuk bekliyordu. Kazılık Koca tam on altı yıl kalede tutsak kaldı. Bu sırada bir oğlu doğdu; adını Yigenek koydular.",
      "Yigenek büyüdü, güçlü ve cesur bir delikanlı oldu. Bir gün babasının sağ olduğunu, on altı yıldır Düzmürd Kalesi'nde tutsak bulunduğunu öğrendi. Bu haberi duyunca yüreği yerinden oynadı.",
      "Yigenek hemen Bayındır Han'ın huzuruna çıktı: \"Devletli Hanım, bana yardım et, bana asker ver. Babamı kurtarmaya gideceğim\" dedi.",
      "Bayındır Han, Yigenek'in kararlılığını beğendi. Yanına yirmi dört yiğit sancak beyini yoldaş olarak verdi. Oğuz beyleri Yigenek'in yanında yola çıktı.",
      "Uzun bir yolculuktan sonra Düzmürd Kalesi'ne vardılar. Daha önce bu kaleyi almaya çalışan Oğuz beyleri başaramamıştı. Herkes Direk Tekür'ün gücünü biliyordu.",
      "Direk Tekür yine kaleden çıktı, meydana girdi ve er diledi. Bu kez karşısına genç Yigenek çıktı. Direk Tekür ondan hem daha güçlü hem daha deneyimliydi.",
      "Ama Yigenek korkmadı. Atını Direk Tekür'ün üstüne sürdü, kılıcını savurdu ve onu yendi. Oğuz beyleri de onun ardından saldırdı; kale Oğuzların eline geçti.",
      "Kaleden tutsak Kazılık Koca'yı çıkarıp getirdiler. Baba ile oğul ilk kez yüz yüze geldi. Kazılık Koca, yurdundan ayrıldığında doğmamış olan oğlunu karşısında görünce ona sarıldı; ikisi de sevinçten ağladı.",
      "Oğuz beyleri yurda döndü. Yigenek kazandıklarından Bayındır Han'a armağanlar sundu. Herkes, babasını kurtaran yiğidi kutladı.",
      "Dedem Korkut gelip bu hikâyeyi anlattı. Hikâye bize şunu öğretir: Cesaret yaşa bakmaz; anne babasına vefalı olan evlat, onları zor günde yalnız bırakmaz."
    ] },
    "Dede Korkut: Salur Kazan'ın Evinin Yağmalanması": { ad: "Salur Kazan'ın Evinin Yağmalanması", yazar: "Dede Korkut (sadeleştirilmiş)", tur: "Hikâye", sinif: 6, kaynak: DK_KAYNAK, par: [
      "Oğuzlar zamanında Salur Kazan adında yiğit bir bey vardı. Oğuz beyleri onu çok severdi. Eşinin adı Burla Hatun, oğlunun adı Uruz'du.",
      "Bir gün Kazan Bey, Oğuz beyleriyle birlikte ava gitmeye karar verdi. Giderken oğlunu çağırdı: \"Oğlum Uruz, üç yüz yiğitle birlikte evimizin başında dur\" dedi. Sonra beylerle yola çıktı.",
      "Ama Oğuzların arasında düşmana haber taşıyan bir casus vardı. Casus hemen Gürcistan'ın beyi Şöklü Melik'e koştu: \"Kazan Bey ava gitti, yurdunda pek kimse kalmadı\" diye haber verdi.",
      "Şöklü Melik yedi bin askeriyle Kazan'ın yurduna saldırdı. Uruz ve yanındaki yiğitler bu kadar büyük bir orduya karşı koyamadı. Düşman evleri yağmaladı, Kazan'ın hazinesini ve atlarını aldı.",
      "Düşman, Burla Hatun'u, yanındaki kırk kızı ve Uruz'u da tutsak edip kendi ülkesine götürdü.",
      "Casus bir haber daha verdi: \"Kazan'ın on bin koyunu Kapılı Derbent denen geçitte otluyor.\" Şöklü Melik koyunları da almak için altı yüz asker gönderdi.",
      "Koyunların başında Karacuk Çoban ile iki kardeşi vardı. Çoban düşmanın geldiğini görünce geçidin ağzını kapattı, yanına yığın yığın taş topladı. Eline sapanını aldı.",
      "Düşman askerleri saldırınca Karacuk Çoban sapanıyla taş fırlatmaya başladı. Her taşı bir askeri yere seriyordu. Bir avuç çoban, altı yüz askere karşı yiğitçe dövüştü.",
      "Bu savaşta çobanın iki kardeşi şehit düştü, kendisi de yaralandı. Ama Karacuk Çoban yerinden kıpırdamadı. Sonunda düşman askerleri kaçtı; Kazan'ın koyunları kurtuldu.",
      "Avdan dönen Kazan Bey yurdunu bomboş buldu. Ne evi vardı ne eşi ne oğlu. Kazan'ın yüreği yandı. Koyunlarına ne olduğunu öğrenmek için geçide, Karacuk Çoban'ın yanına gitti.",
      "Kazan, yurduna ne olduğunu bilmediği için önce çobana kızdı. Ama çoban olanları bir bir anlatınca, onun yaralarını ve kardeşlerini kaybettiğini öğrenince sözlerinden pişman oldu. Çoban: \"Beyim, ben de seninle geleceğim. Senin evini ve aileni birlikte kurtaralım\" dedi.",
      "Bu sırada düşmanın ülkesinde Şöklü Melik, Burla Hatun'u kırk kızın arasından tanımak istiyordu. Burla Hatun kendini belli etmedi. Düşman beyi, Uruz'u cezalandırmakla tehdit etti.",
      "Uruz korkmadı. Annesine \"Ana, sakın kendini belli etme\" dedi. Anne ile oğul, düşmanın tehditlerine boyun eğmediler.",
      "Tam o sırada Kazan Bey ile Karacuk Çoban düşman ülkesine vardı. Oğuz beyleri de haber alıp yardıma yetişti; aralarında Kara Budak gibi nice yiğit vardı.",
      "Büyük bir savaş oldu. Oğuz yiğitleri düşmanı dağıttı, Şöklü Melik'in ordusu yenildi. Kazan Bey eşini, oğlunu ve kırk kızı kurtardı; yağmalanan malını da geri aldı.",
      "Kazan Bey yurduna dönünce, canını hiçe sayıp malını koruyan Karacuk Çoban'ı unutmadı. Onu ödüllendirdi ve atlarının, ahırlarının başına geçirdi; çoban artık Kazan'ın imrahoruydu.",
      "Dedem Korkut gelip bu hikâyeyi anlattı. Hikâye bize şunu öğretir: Bir insanın değeri işinden değil, yiğitliğinden ve vefasından belli olur; zor günde yanımızda duranları unutmamalıyız."
    ] },
    "Dede Korkut: Bamsı Beyrek": { ad: "Kam Püre Oğlu Bamsı Beyrek", yazar: "Dede Korkut (sadeleştirilmiş)", tur: "Hikâye", sinif: 7, kaynak: DK_KAYNAK, par: [
      "Bir gün Bayındır Han, Oğuz beylerine büyük bir şölen verdi. Beylerden Kam Püre'nin hiç oğlu yoktu. Öbür beylerin oğullarını görünce boynu büküldü, gözleri doldu. Beyler ellerini kaldırıp onun için dua ettiler: \"Allah sana bir oğul versin!\"",
      "Bay Bican Bey de ayağa kalktı: \"Allah bana da bir kız versin. Kızım olursa onu Kam Püre'nin oğluna beşik kertmesi nişanlı olarak veririm\" dedi. Beylerin duası kabul oldu: Kam Püre'nin bir oğlu, Bay Bican'ın da bir kızı oldu. Kıza Banu Çiçek adını verdiler.",
      "Kam Püre, oğlu için bezirgânları İstanbul'a gönderdi. Bezirgânlar oğlana güzel bir at, bir yay ve bir gürz alıp dönüyorlardı. Yolda düşmanlar önlerini kesti, mallarını aldı. Bezirgânlardan biri kaçıp kurtuldu ve yolda gördüğü bir delikanlıdan yardım istedi.",
      "Bu delikanlı, Kam Püre'nin henüz adı konmamış oğluydu. O zamanlar Oğuzlarda bir yiğitlik göstermeyen oğlana ad konmazdı. Delikanlı hiç korkmadan düşmanın üstüne yürüdü, onları dağıttı ve bezirgânların malını geri aldı.",
      "Bezirgânlar olanları Kam Püre'ye anlattı. Dedem Korkut gelip oğlana ad koydu: \"Bu oğlanın adı Bamsı Beyrek olsun.\" Beyrek böylece adını kendi yiğitliğiyle kazanmış oldu.",
      "Beyrek bir gün ava çıktı. Bir geyiğin peşinden giderken kırmızı bir çadırın önüne geldi. Bu çadır Banu Çiçek'indi. Banu Çiçek, kim olduğunu söylemeden Beyrek'i karşıladı ve onu sınamak istedi: \"Gel, at koşturalım, ok atalım, güreşelim. Beni yenersen Banu Çiçek'i de yenersin.\"",
      "Önce atlarını koşturdular; Beyrek önde geldi. Sonra ok attılar; Beyrek'in oku, Banu Çiçek'in okunu ortadan ikiye yardı. En sonunda güreştiler; Beyrek yine kazandı. Banu Çiçek o zaman kim olduğunu söyledi. Beyrek parmağındaki altın yüzüğü ona verdi: \"Bu yüzük nişanımız olsun\" dedi.",
      "Ama Banu Çiçek'in Deli Karçar adında bir ağabeyi vardı. Deli Karçar çok öfkeliydi; kız kardeşini isteyenlere kötülük ederdi. Oğuz beyleri kızı istemek için Dedem Korkut'u gönderdiler. Deli Karçar, Dedem Korkut'un üstüne yürüdü ama Dedem Korkut'un duasıyla eli havada kaldı. Karçar korkup özür diledi.",
      "Deli Karçar kız kardeşini vermek için ağır bir başlık istedi: \"Bana bin aygır, bin erkek deve, bin koç, bin köpek ve bin pire getirin!\" Herkes bu istek karşısında şaşırdı. Hele bin pireyi kim toplayacaktı?",
      "Oğuz beylerinin yardımıyla Dedem Korkut hepsini buldu, pireleri de getirdi. Pirelerin doldurulduğu ahıra Deli Karçar'ı soktu. Pirelerin ısırıklarından kaçacak yer bulamayan Karçar, yalvararak dışarı çıktı ve kız kardeşini Beyrek'e vermeye razı oldu. Düğün hazırlıkları başladı.",
      "Oğuzlar düğün için toplanmışken Bayburt Hisarı'nın beyi yedi yüz askerle ansızın baskın yaptı. Beyrek'i ve kırk yiğidini tutsak alıp hisara götürdü. Düğün yarım kaldı. Banu Çiçek'in sevinci yasa döndü.",
      "Aradan tam on altı yıl geçti. Beyrek'ten hiçbir haber gelmedi. Deli Karçar, Bayındır Han'ın divanında: \"Beyrek'in sağ olduğunu haber verene altın veririm; öldüğünü haber verene kız kardeşimi veririm\" dedi.",
      "Yalancı oğlu Yaltacuk adında biri vardı. Beyrek bir zamanlar ona bir gömlek armağan etmişti. Yaltacuk bu gömleği kana buladı ve divana getirdi: \"Beyrek öldü, işte gömleği!\" dedi. Banu Çiçek gömleği tanıdı ve ağladı. Herkes Beyrek'in yasını tuttu. Banu Çiçek, Yaltacuk'a nişanlandı.",
      "Beyrek'in babası ise oğlunun öldüğüne bir türlü inanamıyordu. Uzak ülkelere giden bezirgânlara oğlunu sordu. Bezirgânlar Bayburt Hisarı'nda Beyrek'i buldular; Banu Çiçek'in Yaltacuk'la evlenmek üzere olduğunu ona haber verdiler.",
      "Bayburt beyinin kızı, Beyrek'i severdi ve tutsaklığına üzülürdü. Onun yardımıyla Beyrek gizlice hisardan kaçtı. Bir at bulup yurduna doğru yola çıktı.",
      "Beyrek kimse onu tanımasın diye bir ozan kılığına girdi. Elinde kopuzuyla Yaltacuk'un düğününe geldi. On altı yıl geçtiği için kimse onu tanımadı.",
      "Düğünde ona ok atması için bir yay verdiler. Beyrek yayı çekince yay kırıldı. Bunun üzerine Beyrek'in kendi yayını getirdiler: \"Bu, yiğidimiz Beyrek'in yayıdır; çekebilirsen çek!\" Beyrek kendi yayını kolayca çekti ve okunu attı. Görenler şaşırdı.",
      "Sonra kadınların otağına gidip kopuz çaldı. Söylediği sözler herkesi şaşırttı. Sonunda ozan kim olduğunu açıkladı: O, on altı yıldır beklenen Bamsı Beyrek'ti! Yaltacuk'un yalanı ortaya çıktı.",
      "Yaltacuk, Beyrek'ten af diledi. Beyrek onu bağışladı. Ardından \"Kırk yiğidim tutsakken ben düğün yapamam\" dedi. Oğuz beyleriyle Bayburt Hisarı'na gidip kırk yiğidini kurtardı.",
      "Yurda dönünce Beyrek ile Banu Çiçek'in kırk gün kırk gece süren düğünü yapıldı. Dedem Korkut gelip bu hikâyeyi anlattı. Hikâye bize şunu öğretir: Sabır ve vefa sonunda kazanır; yalanın ömrü kısadır."
    ] }
  };
  const YEREL_SORU = {
    "Dede Korkut: Deli Dumrul": [
      ["Deli Dumrul, köprüsünden geçmeyen kişilerden ne alıyordu?", "Döve döve kırk akçe", ["Otuz üç akçe", "Hiçbir şey almıyordu", "Birer koyun"]],
      ["Dumrul'un Azrail'e meydan okumasına yol açan olay hangisidir?", "Köprünün yakınındaki obada bir yiğidin ölmesi", ["Babasının hastalanması", "Köprüsünün sel sularıyla yıkılması", "Bir yiğidin onu dövüşe çağırması"]],
      ["Allah, Dumrul'u hangi şartla bağışlayacağını bildirdi?", "Kendi canının yerine bir can bulursa", ["Köprüsünü yıkarsa", "Kırk akçe sadaka verirse", "Azrail'i yakalarsa"]],
      ["Dumrul'un yerine canını vermeye kim razı oldu?", "Eşi", ["Babası", "Anası", "Kırk yiğidi"]],
      ["Bu hikâyenin vermek istediği ana düşünce hangisidir?", "İnsan gücüne güvenip kibirlenmemeli; gerçek sevgi fedakârlıkla görünür.", ["Köprü yapan zengin olur.", "Güçlü olan her zaman kazanır.", "Ava çıkan kişi dikkatli olmalıdır."]]
    ],
    "Dede Korkut: Dirse Han Oğlu Boğaç Han": [
      ["Dirse Han, Bayındır Han'ın şöleninde neden kara otağa oturtuldu?", "Oğlu ve kızı olmadığı için", ["Şölene geç kaldığı için", "Bayındır Han'a küstüğü için", "Kara rengi sevdiği için"]],
      ["Dirse Han, eşinin öğüdüyle ne yaptı?", "Açları doyurdu, çıplakları giydirdi, borçluların borcunu ödedi.", ["Bayındır Han'la savaştı.", "Uzak bir ülkeye göç etti.", "Kırk namerdi cezalandırdı."]],
      ["Oğlana \"Boğaç\" adını kim, neden verdi?", "Dede Korkut; meydanda boğayı yendiği için", ["Bayındır Han; şölende ilk o konuştuğu için", "Dirse Han; doğduğu gün boğa doğduğu için", "Anası; Hızır öyle söylediği için"]],
      ["Hızır'a göre Boğaç'ın yarasına ne merhem olacaktı?", "Dağ çiçeği ile ana sütü", ["Kara koyun yahnisi", "Pınar suyu ile bal", "Kırk kızın duası"]],
      ["Dirse Han oğlunu neden okla vurdu?", "Kırk namerdin oğlu hakkındaki yalanlarına inandığı için", ["Oğlu boğayı öldürdüğü için kızdığı için", "Avda onu geyik sandığı için", "Bayındır Han öyle emrettiği için"]]
    ],
    "Dede Korkut: Uşun Koca Oğlu Segrek": [
      ["Eğrek nasıl tutsak düştü?", "Akına çıktığında düşmanın kurduğu tuzağa düştü.", ["Kardeşiyle kavga edip yurdunu bırakınca yolda yakalandı.", "Avda yolunu kaybedip bilmeden düşman kalesine girdi.", "Kara Tekür'e konuk olarak gitti."]],
      ["Segrek, ağabeyinin tutsak olduğunu kimden öğrendi?", "Tartıştığı bir çocuktan", ["Anasından", "Dedem Korkut'tan", "Kara Tekür'ün askerlerinden"]],
      ["Anası babası, Segrek'i yolundan döndürmek için ne yaptı?", "Onu nişanlısıyla evlendirdiler.", ["Atını sakladılar.", "Onu Bayındır Han'a gönderdiler.", "Kopuzunu elinden aldılar."]],
      ["İki kardeş birbirini neyle tanıdı?", "Kopuz çalınarak söylenen türküdeki sorular ve cevaplarla", ["Babalarından kalıp ikisinde de bulunan yüzükle", "Eğrek'in zindanda giydiği eski gömlekle", "Atlarının eyerindeki işaretlerden"]],
      ["Bu hikâyenin ana düşüncesi hangisidir?", "Kardeşler zor günde birbirine sahip çıkar; vefa çok değerlidir.", ["Düşmana hiçbir zaman güvenilmez.", "Evlenen kişi uzun yola çıkmamalıdır.", "Kale duvarları her zaman korur."]]
    ],
    "Dede Korkut: Kazılık Koca Oğlu Yigenek": [
      ["Kazılık Koca, Bayındır Han'dan ne için izin istedi?", "Düzmürd Kalesi'ne akın etmek için", ["Oğlunu evlendirmek için", "Uzak bir ülkeye göç etmek için", "Bayındır Han'ın şölenine gitmek için"]],
      ["Kazılık Koca neden yalnız kalıp tutsak düştü?", "Yanındakiler Direk Tekür'den korkup kaçtığı için", ["Yolda kaybolup kaleye tek başına vardığı için", "Bayındır Han ona hiç asker vermediği için", "Atı yorulup yolda kaldığı için"]],
      ["Kazılık Koca kalede kaç yıl tutsak kaldı?", "On altı yıl", ["Yedi yıl", "Kırk yıl", "Bir yıl"]],
      ["Bayındır Han, Yigenek'e yardım etmek için ne yaptı?", "Yanına yirmi dört sancak beyini yoldaş olarak verdi.", ["Direk Tekür'e barış için elçi gönderdi.", "Kazılık Koca'yı kurtarmak için kaleye fidye yolladı.", "Yigenek'i kaleye gitmekten vazgeçirdi."]],
      ["Bu hikâyenin ana düşüncesi hangisidir?", "Cesaret yaşa bakmaz; vefalı evlat anne babasını zor günde yalnız bırakmaz.", ["Yaşlı insanlar akına çıkmamalı, işi gençlere bırakmalıdır.", "Kaleler her zaman kolayca alınır.", "Güçlü olan her dövüşü mutlaka kazanır."]]
    ],
    "Dede Korkut: Salur Kazan'ın Evinin Yağmalanması": [
      ["Şöklü Melik, Kazan'ın yurduna saldırmak için hangi zamanı seçti?", "Kazan Bey, Oğuz beyleriyle ava gittiği zamanı", ["Kazan Bey'in büyük bir şölen verdiği zamanı", "Oğuzların yaylaya göç ettiği zamanı", "Kazan Bey'in hastalanıp yattığı zamanı"]],
      ["Şöklü Melik, Kazan Bey'in yurdunda kimse kalmadığını nasıl öğrendi?", "Oğuzların arasındaki bir casus ona haber verdi.", ["Uruz ona bir mektup gönderdi.", "Askerleri dağın tepesinden yurdu gözledi.", "Kazan Bey'in koyunlarını otlatan çobana sordu."]],
      ["Karacuk Çoban düşman askerlerine karşı hangi silahla dövüştü?", "Sapanla taş atarak", ["Ok ve yayla", "Kılıç ve kalkanla", "Mızrakla"]],
      ["Uruz, düşmanın tehditleri karşısında annesine ne söyledi?", "Kendini belli etmemesini söyledi.", ["Düşmana yalvarmasını söyledi.", "Kazan'ın yerini söylemesini istedi.", "Gizlice kaçıp yurda dönmesini istedi."]],
      ["Bu hikâyenin ana düşüncesi hangisidir?", "Bir insanın değeri yiğitliğinden ve vefasından belli olur; zor günde yanımızda olanlar unutulmamalıdır.", ["Avcılık tehlikeli bir iştir, ava çıkılmamalıdır.", "Koyunlar her zaman evden daha değerlidir.", "Güçlü bir ordusu olan her savaşı kazanır."]]
    ],
    "Dede Korkut: Bamsı Beyrek": [
      ["Kam Püre'nin oğluna neden uzun süre ad konmamıştı?", "Oğuzlarda yiğitlik göstermeyen oğlana ad konmadığı için", ["Babası ona ad vermek istemediği için", "Dedem Korkut uzak bir yerde olduğu için", "Beşik kertmesi nişanlısı henüz doğmadığı için"]],
      ["Banu Çiçek, Beyrek'i hangi yarışlarla sınadı?", "At koşusu, ok atma ve güreş", ["Kılıç, kalkan ve mızrak", "Yüzme, koşu ve tırmanma", "Kopuz çalma, şarkı söyleme ve dans"]],
      ["Deli Karçar'ın istediği başlıkta, toplanması en zor görüldüğü için herkesi şaşırtan şey hangisidir?", "Bin pire", ["Bin aygır", "Bin koç", "Bin erkek deve"]],
      ["Yaltacuk, Beyrek'in öldüğüne herkesi nasıl inandırdı?", "Beyrek'in ona verdiği gömleği kana bulayıp getirerek", ["Beyrek'in yayını kırıp getirerek", "Bayburt beyinden mektup getirerek", "Beyrek'in mezarını göstererek"]],
      ["Beyrek, Banu Çiçek ile düğün yapmadan önce neden yeniden Bayburt Hisarı'na gitti?", "Tutsak kalan kırk yiğidini kurtarmak için", ["Bayburt beyinin kızıyla evlenmek için", "Yaltacuk'u cezalandırmak için", "Kırılan yayının yerine yenisini almak için"]]
    ]
  };
  const yerelEser = (t) => (Object.prototype.hasOwnProperty.call(YEREL, t) ? YEREL[t] : null);
  // Öne çıkanlar: [Vikikaynak sayfa adı, yazar, tür, önerilen en küçük sınıf]. 9 = yalnız lise (ortaokulda görünmez); 5–8 öneridir, kapalı değildir.
  // Önerilen sınıf: çocuk kahramanlı, sade dilli eserler 5; savaş, şiddet ya da ağır konulu eserler 7–8; cinsellik, yetişkin ilişkisi ya da intihar içerenler 8–9; çok ağır eski dilli olanlar da 7–8 (2026-12-12: hepsi Vikikaynak metni okunarak gözden geçirildi). Yazar içindeki sıra, okullarda en çok okunanlardan başlar (öneri sırası).
  const SECKI = [
    ["Kürk Mantolu Madonna", "Sabahattin Ali", "Roman", 9], ["Kuyucaklı Yusuf", "Sabahattin Ali", "Roman", 9], ["Birdenbire Sönen Kandilin Hikâyesi", "Sabahattin Ali", "Hikâye", 9],
    ["Kaşağı", "Ömer Seyfettin", "Hikâye", 5], ["Pembe İncili Kaftan", "Ömer Seyfettin", "Hikâye", 8], ["Falaka", "Ömer Seyfettin", "Hikâye", 6], ["Forsa", "Ömer Seyfettin", "Hikâye", 7],
    ["Diyet", "Ömer Seyfettin", "Hikâye", 8], ["Başını Vermeyen Şehit", "Ömer Seyfettin", "Hikâye", 8], ["Kurbağa Duası", "Ömer Seyfettin", "Hikâye", 7], ["Bomba", "Ömer Seyfettin", "Hikâye", 9],
    ["And", "Ömer Seyfettin", "Hikâye", 7], ["Ferman", "Ömer Seyfettin", "Hikâye", 8], ["Kütük", "Ömer Seyfettin", "Hikâye", 7], ["Külah", "Ömer Seyfettin", "Hikâye", 7],
    ["Elma", "Ömer Seyfettin", "Hikâye", 9], ["Kerâmet", "Ömer Seyfettin", "Hikâye", 7], ["Bir Temiz Havlu Uğruna", "Ömer Seyfettin", "Hikâye", 7], ["Yalnız Efe", "Ömer Seyfettin", "Hikâye", 8],
    ["Primo Türk Çocuğu", "Ömer Seyfettin", "Hikâye", 9], ["Kızıl Elma Neresi?", "Ömer Seyfettin", "Hikâye", 7], ["Yüksek Ökçeler", "Ömer Seyfettin", "Hikâye", 9], ["Perili Köşk", "Ömer Seyfettin", "Hikâye", 7],
    ["Pireler", "Ömer Seyfettin", "Hikâye", 8], ["Üç Nasihat", "Ömer Seyfettin", "Hikâye", 9], ["Zeytin Ekmek", "Ömer Seyfettin", "Hikâye", 9], ["Bahar ve Kelebekler", "Ömer Seyfettin", "Hikâye", 9],
    ["Çakmak", "Ömer Seyfettin", "Hikâye", 6], ["Büyücü", "Ömer Seyfettin", "Hikâye", 8], ["İlk Namaz", "Ömer Seyfettin", "Hikâye", 8], ["Bir Hatıra", "Ömer Seyfettin", "Hikâye", 7],
    ["Aleko", "Ömer Seyfettin", "Hikâye", 9], ["Kurumuş Ağaçlar", "Ömer Seyfettin", "Hikâye", 7], ["Dünyanın Düzeni", "Ömer Seyfettin", "Hikâye", 9], ["Velinimet", "Ömer Seyfettin", "Hikâye", 7],
    ["Korkunç Bir Ceza", "Ömer Seyfettin", "Hikâye", 9], ["Yuf Borusu Seni Bekliyor", "Ömer Seyfettin", "Hikâye", 7], ["Kır Sineği", "Ömer Seyfettin", "Hikâye", 8], ["Vire", "Ömer Seyfettin", "Hikâye", 7],
    ...Object.entries(YEREL).map(([t, e]) => [t, e.yazar, e.tur, e.sinif]),
    ["Parayı Veren Düdüğü Çalar", "Nasreddin Hoca", "Fıkra", 5], ["O Konuşursa Bu da Düşünür", "Nasreddin Hoca", "Fıkra", 5], ["Beni Baş Aşağı Gömün", "Nasreddin Hoca", "Fıkra", 5],
    ["Çok Gezseydi Bizim Eve de Uğrardı", "Nasreddin Hoca", "Fıkra", 5], ["Allah Versin", "Nasreddin Hoca", "Fıkra", 5],
    ["Küfe", "Mehmet Âkif Ersoy", "Şiir", 7], ["Seyfi Baba", "Mehmet Âkif Ersoy", "Şiir", 8], ["Küçük Asker", "Tevfik Fikret", "Şiir", 5], ["Ağustos Böceği ile Karınca", "Tevfik Fikret", "Şiir", 5],
    ["Han-ı Yağma", "Tevfik Fikret", "Şiir", 9], ["Vatan Şarkısı", "Namık Kemal", "Şiir", 9], ["Hürriyet Kasidesi", "Namık Kemal", "Şiir", 9], ["Merdiven", "Ahmet Haşim", "Şiir", 9], ["Bir Günün Sonunda Arzu", "Ahmet Haşim", "Şiir", 9], ["Ramazan Sadakası", "Tevfik Fikret", "Şiir", 9], ["Ferdâ", "Tevfik Fikret", "Şiir", 9], ["Çanakkale Şehitlerine", "Mehmet Âkif Ersoy", "Şiir", 9], ["Bülbül (Mehmet Âkif Ersoy)", "Mehmet Âkif Ersoy", "Şiir", 9], ["Münâcât (İbrahim Şinâsî)", "İbrahim Şinâsî", "Şiir", 9], ["Şiir ve İnşâ", "Ziya Paşa", "Makale", 9], ["Öksüz", "Tevfik Fikret", "Şiir", 6], ["Kocakarı ile Ömer", "Mehmet Âkif Ersoy", "Şiir", 9], ["Bayram", "Mehmet Âkif Ersoy", "Şiir", 9], ["Rübâb-ı Şikeste/Verin Zavallılara!", "Tevfik Fikret", "Şiir", 9], ["Anlatamıyorum", "Orhan Veli Kanık", "Şiir", 7], ["Bedava", "Orhan Veli Kanık", "Şiir", 6], ["Gemilerim", "Orhan Veli Kanık", "Şiir", 6], ["Deniz", "Orhan Veli Kanık", "Şiir", 6]
  ].filter((x) => LISE || x[3] <= 8);
  const RAFLAR = [
    { id: "oyku", ad: "Ömer Seyfettin Hikâyeleri", ikon: "📕", kat: "Ömer Seyfettin hikayeleri", yazar: "Ömer Seyfettin", tur: "Hikâye", hepsi: LISE },
    { id: "fikra", ad: "Nasreddin Hoca Fıkraları", ikon: "😄", kat: "Nasreddin Hoca fıkraları", yazar: "Nasreddin Hoca", tur: "Fıkra", hepsi: true },
    { id: "orhan", ad: "Orhan Veli Şiirleri", ikon: "✒️", kat: "Orhan Veli şiirleri", yazar: "Orhan Veli Kanık", tur: "Şiir", hepsi: true },
    { id: "akif", ad: "Mehmet Âkif Ersoy Şiirleri", ikon: "🇹🇷", kat: "Mehmet Âkif Ersoy şiirleri", yazar: "Mehmet Âkif Ersoy", tur: "Şiir", hepsi: true },
    { id: "fikret", ad: "Tevfik Fikret Şiirleri", ikon: "🖋️", kat: "Tevfik Fikret şiirleri", yazar: "Tevfik Fikret", tur: "Şiir", hepsi: true },
    { id: "kemal", ad: "Namık Kemal Şiirleri", ikon: "🕊️", kat: "Namık Kemal şiirleri", yazar: "Namık Kemal", tur: "Şiir", hepsi: LISE },
    { id: "gokalp", ad: "Ziya Gökalp Şiirleri", ikon: "📜", kat: "Ziya Gökalp Şiirleri", yazar: "Ziya Gökalp", tur: "Şiir", hepsi: true },
    { id: "sabahattin", ad: "Sabahattin Ali Şiirleri", ikon: "🌙", kat: "Sabahattin Ali şiirleri", yazar: "Sabahattin Ali", tur: "Şiir", hepsi: LISE },
    { id: "turku", ad: "Türkü Hikâyeleri", ikon: "🎶", kat: "Türkü hikâyeleri", yazar: "Anonim (halk anlatısı)", tur: "Hikâye", hepsi: true },
    { id: "efsane", ad: "Efsaneler", ikon: "🐉", kat: "Türk halk edebiyatında efsaneler", yazar: "Anonim (halk anlatısı)", tur: "Efsane", hepsi: true },
    { id: "destan", ad: "Destanlar", ikon: "🏹", kat: "Türk halk edebiyatında destanlar", yazar: "Anonim (halk anlatısı)", tur: "Destan", hepsi: true },
    { id: "yunus", ad: "Yunus Emre", ikon: "🌹", kat: "Yunus Emre", yazar: "Yunus Emre", tur: "Şiir", hepsi: LISE },
    { id: "karaca", ad: "Karacaoğlan Türküleri", ikon: "🎻", kat: "Karacaoğlan türküleri", yazar: "Karacaoğlan", tur: "Şiir", hepsi: LISE },
    { id: "masal", ad: "Masallar", ikon: "🧚", kat: "Türk halk edebiyatında masallar", yazar: "Anonim (halk anlatısı)", tur: "Masal", hepsi: true },
    { id: "hasim", ad: "Ahmet Haşim Şiirleri", ikon: "🌅", kat: "Ahmet Haşim şiirleri", yazar: "Ahmet Haşim", tur: "Şiir", hepsi: LISE }
  ].filter((r) => r.hepsi || SECKI_YAZAR(r.yazar));
  const KELIME_SAYFA = 250; // basılı kitapta bir sayfa ≈ 250 kelime
  const PARCA = LISE ? 1800 : 1200; // bir okuma bölümü (kelime) — yaklaşık 10–12 dakikalık parça
  const trNorm = (s) => String(s || "").toLocaleLowerCase("tr").replace(/[âà]/g, "a").replace(/[îı]/g, "i").replace(/û/g, "u").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ö/g, "o").replace(/ü/g, "u");
  const vkAdres = (t) => VK + "/wiki/" + encodeURIComponent(String(t).replace(/ /g, "_"));
  const vkApi = async (p) => {
    const r = await fetch(VK + "/w/api.php?" + new URLSearchParams({ ...p, format: "json", formatversion: "2", origin: "*" }));
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json(); if (j.error) throw new Error(j.error.info || j.error.code); return j;
  };
  const yerel = { al: (a) => { try { return JSON.parse(localStorage.getItem(a)); } catch (e) { return null; } }, koy: (a, v) => { try { localStorage.setItem(a, JSON.stringify(v)); return true; } catch (e) { return false; } }, sil: (a) => { try { localStorage.removeItem(a); } catch (e) {} } };
  const vkv = () => { const k = kv(); k.vk = k.vk || {}; k.alinti = k.alinti || []; k.ayar = k.ayar || { boy: NO <= 8 ? 21 : 19, aralik: 1.75, font: "serif", tema: "acik" }; k.dk = k.dk || {}; return k; };
  const katalog = {}; // sayfa adı → {ad, yazar, tur, raf}
  SECKI.forEach((x, i) => (katalog[x[0]] = { ad: x[0].replace(/ \((Mehmet Âkif Ersoy|Ahmet Haşim|İbrahim Şinâsî|Orhan Veli|şiir|hikâye)\)$/, "").replace(/^Rübâb-ı Şikeste\//, ""), yazar: x[1], tur: x[2], sira: i, sinif: x[3] }));
  Object.entries(YEREL).forEach(([t, e]) => { if (katalog[t]) Object.assign(katalog[t], { ad: e.ad, kaynak: e.kaynak, yerel: true }); });
  // Eserin ilk sayfasında gösterilen kısa not. agir: true → ağır konulu; kendiliğinden önerilmez ("sınıfına önerilenler", "bana bir eser seç", sıradaki eser), öğrenci isterse listeden açar.
  const ESER_NOTU = {
    "Vatan Şarkısı": { not: "Namık Kemal (1840–1888), Tanzimat döneminin \"vatan şairi\"dir. Küçük sözlük: âmâl: emeller; efkâr: düşünceler; ikbâl: yükselme; serhat: sınır; hâk: toprak; kâm: istek; nâm: ün, şan; lerze-resân: titreten; şîr: aslan; ihvân: kardeşler." },
    "Hürriyet Kasidesi": { not: "Namık Kemal (1840–1888) bu kasidede hürriyeti ve vatanı över; dili ağır Osmanlıcadır. Küçük sözlük: ahkâm: hükümler; münharif: sapmış; bâb-ı hükûmet: hükûmet kapısı; hakir: hor görülen; cevher: değerli taş; sâkıt: düşmüş; cihangir: dünyayı fetheden; bîdâd: zulüm; idrâk: anlayış; âdemiyet: insanlık; şîr-i jeyân: kükreyen aslan; hâb-ı gaflet: gaflet uykusu." },
    "Merdiven": { not: "Ahmet Haşim (1884–1933), Türk şiirinde sembolizmin en önemli temsilcisidir; şiirlerinde akşam, hüzün ve renkler öne çıkar. Küçük sözlük: semâ: gökyüzü; arz: yer, toprak; muttasıl: durmadan; tunç: kızıla çalan sarı metal; lisân-ı hafî: gizli dil, sessiz anlatım." },
    "Bir Günün Sonunda Arzu": { not: "Ahmet Haşim (1884–1933) bu şiirinde gün sonunun yorgunluğunu ve akşamın büyüsünü anlatır. Küçük sözlük: arzu: istek; fecr: tan vakti, şafak; nümâyân: görünen; nâlân: inleyen, inleyici; i'lân: duyurma; sefer eylemek: yolculuğa çıkmak; sırma: altın ya da gümüş tel; bu dem: şu an." },
    "Ramazan Sadakası": { not: "Tevfik Fikret (1867–1915) bu şiirinde, soğuk ve yağmurlu bir ramazan akşamında köprüde dilenen yoksul ve sakat bir çocuğu, yanından umursamadan geçen varlıklı insanları anlatır. Küçük sözlük: nevha: ağıt; enîn: inilti; riyâh: rüzgârlar; girye: ağlama; tıfl: çocuk; sefâlet: yoksulluk; mebhût: şaşkın; istirhâm: yalvarma; refah: bolluk, varlık; istikrâh: tiksinme; sehâb: bulut; burûdet: soğukluk." },
    "Çanakkale Şehitlerine": { not: "Mehmet Âkif Ersoy (1873–1936), İstiklal Marşı'nın şairidir. Bu şiir, Safahat'ın altıncı kitabı Âsım'ın bir bölümüdür (Sebîlürreşâd, 1924) ve Çanakkale Savaşı'nda (1915) vatan için şehit düşen askerleri anar. Savaş sahneleri sert anlatılır; düşmana yönelik ağır sözler savaş yıllarının öfkesini yansıtır. Küçük sözlük: kesîf: yoğun; tehaşşüd: yığılma; akvâm-ı beşer: insan toplulukları; lağam: patlayıcı konan yer altı tüneli; enkâz: yıkıntı; tabya: savunma yeri; istihkâm: sağlam savunma yapısı; şühedâ: şehitler; makber, lahd: mezar; Süreyyâ: Ülker yıldız kümesi; ehl-i salîb: Haçlılar; savlet: saldırı." },
    "Bülbül (Mehmet Âkif Ersoy)": { not: "Mehmet Âkif Ersoy (1873–1936) bu şiiri Millî Mücadele yıllarında, 1921'de Ankara'da Tâceddin Dergâhı'nda yazdı; şiir Sebîlürreşâd'da yayımlandı, sonra Safahat'ın yedinci kitabı Gölgeler'e girdi. Yazıldığı günlerde Yunan işgali altındaki topraklardan, özellikle Bursa'dan acı haberler geliyordu. Küçük sözlük: hilkat: yaratılış, evren; lâl: dilsiz; istiğrak: kendinden geçme; zalâm: karanlık; enîn: inilti; aşiyan: yuva; hazan: sonbahar; hân u mân: ev bark; eb'ad: boyutlar, uzaklıklar; âfâk: ufuklar; hâk-i ecdâd: ataların toprağı; nâkûs: kilise çanı; turab: toprak; mevasız: barınaksız." },
    "Münâcât (İbrahim Şinâsî)": { not: "İbrahim Şinâsî (1826?–1871), Tanzimat edebiyatının öncülerindendir. Münâcât \"Allah'a yakarış\" demektir; şiir 1862'de Müntehabât-ı Eş'âr adlı kitabında yayımlandı. Beyitlerle ve aruz ölçüsüyle yazılmıştır; şair son bölümde kendi adını (mahlas) anar. Küçük sözlük: azamet: büyüklük; lâ-mekân: mekânı olmayan; bünyâd: temel, yapı; pertev: ışık; lem'a: parıltı; hışm: öfke; bürhân: kanıt; zerre: en küçük parça; basiret: gönül gözü; vahdet: birlik; havf: korku; nedâmet: pişmanlık; ye's: umutsuzluk; mağfiret: bağışlama; bî-nihâye: sonsuz; kerem: cömertlik; şefî': aracı, şefaatçi." },
    "Şiir ve İnşâ": { not: "Ziya Paşa (1829–1880), Tanzimat'ın önemli şair ve yazarlarındandır. Bu makale Eylül 1868'de Londra'da çıkan Hürriyet gazetesinde yayımlandı. Yazar, divan şiirinin ve resmî yazı dilinin taklide dayandığını, halkın bunları anlamadığını; asıl şiirimizin halk şiiri olduğunu savunur. Dil çok ağırdır: ağır gelen cümleleri atlayıp ana düşünceyi izleyebilirsin. Küçük sözlük: inşâ: düzyazı, yazı yazma; kelâm-ı mevzûn: ölçülü söz; melez: karışık; münşeât: mektup ve resmî yazı örnekleri; ibâre: söz dizisi; muharrerât-ı resmîye: resmî yazılar; avâm-ı nâs, ahâli: halk; Düstûr: kanunlar kitabı; istintak: sorgu; kâtip: yazıcı memur; irticâlen: hazırlıksız, doğaçlama; tabiata ittiba': doğallığa uymak." },
    "Kocakarı ile Ömer": { not: "Mehmet Âkif Ersoy (1873–1936) bu manzum hikâyeyi Safahat'ın 1911'de basılan Birinci Kitap'ına aldı ve Ali Ekrem Bey'e ithaf etti. Olayı sahabi Abbas anlatır: Halife Hz. Ömer bir gece Medine'yi dolaşırken aç torunlarıyla yaşayan yaşlı bir kadının çadırına rastlar. Küçük sözlük: İbni Hattâb: Hattab'ın oğlu, yani Hz. Ömer; zulmet: karanlık; ridâ: örtü, cübbe; mahallât: mahalleler; bîdâr: uyanık; nevâle: yiyecek; tirit: et suyuna ekmek doğranarak yapılan yemek; emîr: yönetici (burada halife); inkisâr: beddua; raiyyet: yönetilen halk; vedîa: emanet; zahire ambarı: tahıl ambarı; vebal: sorumluluk; mes'ûl: sorumlu; nafaka: geçim parası." },
    "Bayram": { not: "Mehmet Âkif Ersoy (1873–1936) bu şiiri de Safahat'ın Birinci Kitap'ına (1911) aldı. Şiir önce bayramın sevincini ağır bir dille anlatır, sonra şairin çocukluk hatırasına, İstanbul'da Fatih'teki bayram yerine geçer; buradan sonrası konuşma diliyle yazılmıştır. Küçük sözlük: âfâk: ufuklar; hande: gülümseme; şetâret: neşe; sabâvet, tufûliyyet: çocukluk; ıyd: bayram; nâ-müsâit: elverişsiz; tenezzüh: gezinti; ehibbâ: dostlar; herc ü merc: karmakarışıklık; Caponya: Japonya; okka, dirhem: eski ağırlık ölçüleri; tahtırevan: taşınan oturak; mürüvvet: iyilik, cömertlik." },
    "Öksüz": { not: "Tevfik Fikret (1867–1915) çocuklar için de şiirler yazdı. Bu şiir, okuldan dönen bir çocuk ile onu büyüten halası arasında geçen bir konuşmadır. Küçük sözlük: öksüz: annesini (ya da annesini ve babasını) kaybetmiş çocuk; yarım öksüz: anne ya da babasından birini kaybetmiş; vakıa: gerçi; âlem: dünya; cihan: dünya; teselli: avuntu; haşr: kıyamet günü (\"ta haşre kadar\": sonsuza dek)." },
    "Rübâb-ı Şikeste/Verin Zavallılara!": { not: "Tevfik Fikret (1867–1915) bu şiiri 1898'deki Balıkesir depremi için, depremzedelere yardım çağrısı olarak yazdı; şiir Servet-i Fünûn dergisinde yayımlandı, sonra Rübâb-ı Şikeste'ye girdi. Küçük sözlük: harâb-ı zelzele: depremle yıkılmış; manzûr: görünen; sukut: çökme; levha: tablo, manzara; münkir: inkâr eden; haşîn: kaba; mülevves: kirli; kenâr-ı bârid: soğuk bir köşe; ridâ-yi berf: kar örtüsü; sûziş: yanma, acı; ye's: umutsuzluk; girye: ağlama; hamiyyet: yurt sevgisi; rikkat: acıma, incelik; sîne-i hâk: toprağın göğsü; eytâm: yetimler; enîn: inilti." },
    "Ferdâ": { not: "Tevfik Fikret (1867–1915) bu şiirinde \"bugünün gençlerine\" seslenir: Gelecek onlarındır ama aynı zamanda onlara bir emanettir. Küçük sözlük: ferdâ: yarın, gelecek; teceddüd: yenileşme; şebâb: gençlik; ma'kes: yansıma; âfitâb: güneş; âfâk: ufuklar; mâzî: geçmiş; müebbeden: sonsuza dek; makber: mezar; vedîa: emanet; âtî: gelecek; terakkî: ilerleme; inhitât: gerileme." },
    "And": { not: "Çocukların kan karıştırması o dönemin bir âdetidir. Kanla hastalık bulaşabilir, sakın deneme! Bir hayvan ısırırsa yara hemen bol su ve sabunla yıkanır, bir büyüğe haber verilir ve vakit kaybetmeden sağlık kuruluşuna gidilir." },
    "Bomba": { agir: true, not: "Bu hikâyede ağır şiddet, bir kadına yönelik saldırı ve sarsıcı bir son var. Okumak istemezsen başka bir eser seçebilirsin." },
    "Zeytin Ekmek": { agir: true, not: "Bu hikâye, savaş yıllarında yoksul bir kadının kandırılıp kötüye kullanılmak istenmesini ve çaresizliğini anlatıyor. Konusu ağırdır; okurken üzülürsen güvendiğin bir yetişkinle konuş." },
    "Dünyanın Düzeni": { agir: true, not: "Bu hikâyenin anlatıcısı, kadınların ezilmesini doğal gösteren düşünceler söylüyor. Bunlar bugünkü eşitlik ve insan hakları anlayışına aykırıdır; hikâyeyi eleştirel bir gözle oku. Şiddet hiçbir ilişkide kabul edilemez." },
    "Korkunç Bir Ceza": { agir: true, not: "Yetişkinler arasında geçen bir gülmece hikâyesidir; kaba sözler ve kadınlar için küçümseyici ifadeler içerir." },
    "Aleko": { agir: true, not: "Bu hikâyede savaş yıllarında küçük bir çocuğun üzerindeki bombayla kendini ve başkalarını öldürmesi kahramanlık gibi anlatılıyor, bir milletin bütün insanları düşman gösteriliyor. Dönemin savaş koşullarını düşünerek eleştirel bir gözle oku: şiddet hiçbir amaçla haklı gösterilemez." },
    "Yüksek Ökçeler": { not: "Hikâyenin kahramanı on üç yaşında yaşlı bir adamla evlendirilmiş; hikâyede yetişkinlere yönelik imalar da var. Çocuk yaşta evlilik çocuğun haklarına aykırıdır; hikâyeyi dönemin koşullarını düşünerek oku." },
    "Üç Nasihat": { not: "Hikâyenin bir bölümünde kılık değiştiren bir koca geceleyin karısının odasına giriyor, kadın korkup bağırıyor; öfke ve tehdit içeren gergin bir sahnedir. Yetişkinler arasında geçtiği için liseye önerilir." },
    "Bahar ve Kelebekler": { not: "Hikâyede yetişkinlere yönelik tasvirler var; bu yüzden lise öğrencilerine önerilir." },
    "Primo Türk Çocuğu": { agir: true, not: "Vikikaynak'taki bu metin hikâyenin özgün hâli değil, özetidir. Ayrıca Trablusgarp Savaşı günlerinde yazıldığı için başka milletler hakkında öfkeli sözler içerir; dönemin koşullarını düşünerek oku." }
  };
  const agirKonu = (t) => !!(ESER_NOTU[t] && ESER_NOTU[t].agir);
  const sinifUygun = (t) => !(katalog[t] && katalog[t].sinif > NO) && !agirKonu(t); // önerilen sınıfı gelmemiş ya da ağır konulu eser değil (bilinmeyenler uygun sayılır)
  const rafYukle = async (raf) => {
    const an = "vk-raf-" + raf.id, c = yerel.al(an);
    if (c && Date.now() - c.t < 7 * 864e5 && c.l && c.l.length) return c.l;
    const l = []; let devam = {};
    for (let i = 0; i < 5; i++) {
      const j = await vkApi({ action: "query", list: "categorymembers", cmtitle: "Kategori:" + raf.kat, cmnamespace: "0", cmtype: "page", cmlimit: "500", ...devam });
      (j.query && j.query.categorymembers || []).forEach((m) => l.push(m.title));
      if (!j.continue) break; devam = j.continue;
    }
    if (l.length) yerel.koy(an, { t: Date.now(), l });
    return l.length ? l : (c && c.l) || [];
  };
  const rafEserleri = (raf, l) => l.filter((t) => !vkv().bos || !vkv().bos[t]).map((t) => (katalog[t] = katalog[t] || { ad: t.replace(/ \((hikâye|Nasreddin Hoca fıkrası|Orhan Veli|Sabahattin Ali|Mehmet Âkif Ersoy|Ahmet Haşim|şiir)\)$/, "").replace(/^Rübâb-ı Şikeste\//, ""), yazar: raf.yazar, tur: raf.tur, raf: raf.id }, t));

  // Bazı sayfalarda (ör. And) metnin içine dil bilgisi ödevi notları karışmış: "doğan(-an,sıfat fiil)", "bildiğim()". Bunlar atılır; yapışan kelimeler ayrılır.
  const NOT_KALIP = /\(\s*\)|\(\s*-\s*[a-zçğıöşü]+\s*[,.]?\s*(?:isim|sıfat|zarf)\s*-?\s*fiil/i;
  // Vikikaynak metnindeki bilinen yazım hataları (Öksüz: "VakIa", "Oksüzüz", "YaşasIn"; Kocakarı ile Ömer: "koydıı", "üfliyerekl", "süıûr", "Medâne", "kan bî-kes"…); hem yeni hem cihazda saklı metne uygulanır.
  const YAZIM_DUZELT = [[/\bVakIa\b/g, "Vakıa"], [/\bOksüzüz\b/g, "Öksüzüz"], [/\bYaşasIn\b/g, "Yaşasın"], [/ koydıı,/g, " koydu,"], [/ üfliyerekl/g, " üfliyerek"], [/rûh-i süıûr/g, "rûh-i sürûr"], [/Medâne halkını/g, "Medîne halkını"], [/nerdeysegün/g, "nerdeyse gün"], [/-Durunda yavrularım/g, "-Durun da yavrularım"], [/"Susundu yavrularım/g, "\"Susun da yavrularım"], [/Bir ihtiyar kan bî-kes/g, "Bir ihtiyar kadın bî-kes"]];
  const yazimDuzelt = (s) => YAZIM_DUZELT.reduce((x, [r, y]) => x.replace(r, y), String(s));
  const notTemizle0 = (s) => !NOT_KALIP.test(s) ? s : String(s).replace(/\s*\((?:\s*-\s*[a-zçğıöşü]+\s*[,.]?\s*(?:isim|sıfat|zarf)\s*-?\s*fiil\s*\)?|\s*\))(\s*)(?=(.?))/gi, (m, b, c) => (b || /[\p{L}\d"“—]/u.test(c) ? " " : "")).replace(/ +([,.;:!?…])/g, "$1");
  const notTemizle = (s) => yazimDuzelt(notTemizle0(s));
  // HTML → paragraflar (şiirlerde satır sonları korunur) + alt sayfa (bölüm) bağlantıları
  function vkCoz(html, baslik) {
    const d = new DOMParser().parseFromString(html, "text/html"), kok = d.querySelector(".mw-parser-output") || d.body;
    const eksik = /tamamlanmamış olduğu yönünde/i.test(kok.textContent);
    const alt = [...new Set([...kok.querySelectorAll("a[title]:not(.new)")].map((a) => a.getAttribute("title")).filter((t) => t && t.indexOf(baslik + "/") === 0))];
    // Bazı şiirler {{söz}} alıntı şablonuyla bir tablonun içine konmuş (ör. Verin Zavallılara!, Bir İçim Su); tablolar atılmadan önce şiir dışarı alınır.
    kok.querySelectorAll("table").forEach((tb) => { const ps = [...tb.querySelectorAll(".poem")].filter((x) => x.closest("table") === tb); if (ps.length && tb.isConnected) tb.replaceWith(...ps); });
    kok.querySelectorAll("table,style,script,.ambox,[class*='mbox'],[class*='sister'],[class*='kardes'],[class*='license'],[class*='lisans'],[class*='metadata'],[role='navigation'],.toc,#toc,sup.reference,ol.references,.reference,.mw-references-wrap,.mw-editsection,.noprint,.ws-noexport,.navbox,img,figure,.thumb,.licenseContainer,#headertemplate,.header_template,.ws-header,.catlinks,.pagenum,.ws-pagenum,.mw-empty-elt,.mw-kartographer-maplink").forEach((e) => e.remove());
    kok.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
    kok.querySelectorAll("p,div,h1,h2,h3,h4,h5,h6,li,dd,dt,blockquote,center,pre,section").forEach((b) => b.append("\n\n"));
    // Bazı sayfalarda (ör. Kütük) metnin sonuna düzenleyici menüsü ve eserin ikinci kopyası yapıştırılmış; oradan sonrası atılır.
    const par = kok.textContent.replace(/\r/g, "").replace(/\n\s*Gelişmiş\s+Özel karakterler\s+Yardım[\s\S]*$/, "").split(/\n[ \t ]*\n/)
      .map((s) => s.split("\n").map((x) => x.replace(/[ \t ]+/g, " ").trim()).filter(Boolean).join("\n"))
      .filter((s) => s && !/^(Kaynak|İkincil kaynak|Telif durumu|İlk yayımlanış|Kaynakça)\s*:/i.test(s) && !/kamuya maledilmiştir|Fikir ve Sanat Eserleri Kanunu|koruma süresi dolmuştur|tamamlanmamış olduğu yönünde|kardeş projeler|Vikiveri ögesi|Daha fazla bilgi$/i.test(s) && !/^\[?\d+\]?$/.test(s));
    return { par: par.map(notTemizle), alt, eksik };
  }
  async function vkSayfa(t) {
    const j = await vkApi({ action: "parse", page: t, prop: "text", redirects: "1", disableeditsection: "1", disablelimitreport: "1" });
    return vkCoz(j.parse.text, j.parse.title || t);
  }
  // Eseri getir: önbellek → Vikikaynak. Kısa ana sayfa + alt sayfalar varsa bölümler sırayla birleştirilir.
  async function eserGetir(t, ilerle) {
    const ye = yerelEser(t); if (ye) return { t: Date.now(), b: [{ ad: "", par: ye.par }], eksik: false, yerel: true };
    const an = "vk-m-" + t, c = yerel.al(an); if (c && c.b) return { ...c, b: c.b.map((x) => ({ ...x, par: (x.par || []).map(notTemizle) })) };
    const ana = await vkSayfa(t), b = [];
    if (ana.alt.length && wc(ana.par.join(" ")) < 600) {
      for (let i = 0; i < ana.alt.length; i++) {
        ilerle && ilerle(i + 1, ana.alt.length);
        let s = await vkSayfa(ana.alt[i]);
        if (s.alt.length && wc(s.par.join(" ")) < 600) { const ic = []; for (const a of s.alt) ic.push(...(await vkSayfa(a)).par); s = { ...s, par: ic }; }
        b.push({ ad: ana.alt[i].slice(t.length + 1).replace(/\//g, " · "), par: s.par });
      }
    } else b.push({ ad: "", par: ana.par });
    const e = { t: Date.now(), b, eksik: ana.eksik };
    const k = vkv(); k.onbellek = (k.onbellek || []).filter((x) => x !== t); k.onbellek.push(t);
    while (k.onbellek.length > 25) yerel.sil("vk-m-" + k.onbellek.shift());
    if (!yerel.koy(an, e)) { while (k.onbellek.length > 1) { yerel.sil("vk-m-" + k.onbellek.shift()); if (yerel.koy(an, e)) break; } }
    kaydet(); return e;
  }
  // Bölümleri ~PARCA kelimelik okuma parçalarına böl
  function parcala(e) {
    const p = [];
    e.b.forEach((bol, bi) => {
      let cur = { bol: bi, ad: bol.ad, par: [], kel: 0 };
      bol.par.forEach((x) => { const n = wc(x); if (cur.kel && cur.kel + n > PARCA) { p.push(cur); cur = { bol: bi, ad: bol.ad, par: [], kel: 0 }; } cur.par.push(x); cur.kel += n; });
      if (cur.par.length) p.push(cur);
    });
    return p;
  }
  const kisiHiz = () => { const k = vkv(); let kel = 0, sn = 0; Object.values(k.vk).forEach((x) => { kel += x.kelime || 0; sn += x.sure || 0; }); return sn > 300 && kel > 300 ? Math.max(80, Math.min(400, Math.round(kel / (sn / 60)))) : Math.round((hedef[0] + hedef[1]) / 2); };
  const dkMetin = (kel) => { const d = Math.max(1, Math.round(kel / kisiHiz())); return d < 60 ? `~${d} dk` : `~${Math.floor(d / 60)} sa ${d % 60} dk`; };
  const bitenSay = () => Object.values(vkv().vk).filter((x) => x.bitti).length;
  const devamEdenler = () => Object.entries(vkv().vk).filter(([, x]) => !x.bitti && (x.yuzde || 0) > 0).sort((a, b) => (b[1].son || 0) - (a[1].son || 0));
  function sayfaEkle(kel) { // uygulama içinde okunan kelimeleri günlük sayfa hedefine çevir
    const k = vkv(); k.birikim = (k.birikim || 0) + kel; const s = Math.floor(k.birikim / KELIME_SAYFA);
    if (s > 0) { k.birikim -= s * KELIME_SAYFA; k.gun[bugun()] = (k.gun[bugun()] || 0) + s; }
  }
  function oneri(t) { // aynı yazarın sıradaki (çok okunan) eseri; yoksa aynı raftan okunmamış bir eser
    const k = vkv(), e = katalog[t] || {}, okunmamis = (x) => x !== t && !(k.vk[x] && k.vk[x].bitti) && !(k.bos && k.bos[x]);
    const ayni = SECKI.filter((x) => x[1] === e.yazar).map((x) => x[0]).filter(okunmamis);
    const ayniU = ayni.filter(sinifUygun); if (ayniU.length) return ayniU[0];
    if (ayni.length) return ayni[0];
    const raf = RAFLAR.find((r) => r.yazar === e.yazar || r.id === e.raf), c = raf && yerel.al("vk-raf-" + raf.id);
    const l = c && c.l ? c.l.filter(okunmamis) : []; return l.length ? pick(l) : null;
  }
  const ROZETLER = [
    ["🌱", "İlk eser", (s) => s.biten >= 1], ["📗", "5 eser", (s) => s.biten >= 5], ["📚", "15 eser", (s) => s.biten >= 15], ["🏛️", "40 eser", (s) => s.biten >= 40],
    ["📖", "İlk roman", (s) => s.roman >= 1], ["🔥", "3 gün seri", (s) => s.seri >= 3], ["⚡", "7 gün seri", (s) => s.seri >= 7], ["🌟", "30 gün seri", (s) => s.seri >= 30],
    ["⏱️", "1 saat okuma", (s) => s.dk >= 60], ["🕰️", "10 saat okuma", (s) => s.dk >= 600], ["💬", "5 alıntı", (s) => s.alinti >= 5], ["🧭", "4 farklı yazar", (s) => s.yazar >= 4],
    ["🧠", "5 eseri anlayarak", (s) => s.kart >= 5]
  ];
  function rozetDurum() {
    const k = vkv(), v = Object.entries(k.vk), biten = v.filter(([, x]) => x.bitti);
    return { biten: biten.length + k.liste.filter((x) => x.bitti && !x.vk).length, roman: biten.filter(([t]) => (katalog[t] || {}).tur === "Roman").length + k.liste.filter((x) => x.bitti && !x.vk && /roman|klasik/i.test(x.tur || "")).length,
      seri: kSeri(), dk: Math.round(v.reduce((a, [, x]) => a + (x.sure || 0), 0) / 60), alinti: k.alinti.length, yazar: new Set(biten.map(([t, x]) => x.yazar)).size,
      kart: biten.filter(([, x]) => x.kart || x.anlama != null).length };
  }

  // ---- 🧠 Anladım mı? Eser bitince anlama adımı ----
  // KITAP_SORU: metni doğrulanmış eserler için çoktan seçmeli anlama soruları. Anahtar Vikikaynak sayfa adıdır.
  // Biçim: "Kaşağı": [[soru, doğru, [yanlış, yanlış, yanlış]], ...] (her esere 5 soru — Adem'in isteği). Soru yalnızca metin okunup doğrulandıktan sonra eklenir.
  // Sorusu olmayan her eserde öğrenci türe göre "okuma kartı"nı doldurur (kendi cümleleriyle) ve ne kadar anladığını kendisi değerlendirir.
  // Vikikaynak eserleri: sorular eserin Vikikaynak metni okunarak yazıldı (2026-12-12'den beri).
  const VK_SORU = {
    "Kaşağı": [
      ["Anlatıcı, İstanbul'dan gelen güzel kaşağıyı neden kırdı?", "Atlar rahat durmayınca öfkesini kaşağıdan çıkarmak istediği için", ["Kardeşi Hasan'ı kıskanıp onu suçlamak istediği için", "Kaşağı paslanıp kullanılamaz hâle geldiği için", "Babası onu ahırda oynadığı için azarladığı için"]],
      ["Babası kaşağıyı kimin kırdığını sorunca anlatıcı ne yaptı?", "Suçu kardeşi Hasan'ın üzerine attı.", ["Suçunu hemen itiraf etti.", "Suçu Dadaruh'a attı.", "Kaşağıyı atların ezdiğini söyledi."]],
      ["Babası, Hasan'a nasıl bir ceza verdi?", "Ahıra girmesini yasakladı.", ["Onu İstanbul'a gönderdi.", "Ona atların bakımını verdi.", "Onunla bir hafta konuşmadı."]],
      ["Pişman olan anlatıcı, gerçeği neden babasına söyleyemedi?", "Sabahı beklemesi söylendi; o gece Hasan öldü.", ["Babası onu dinlemek istemedi.", "Hasan onu çoktan affetmişti.", "Pervin'e kimseye söylemeyeceğine söz vermişti."]],
      ["Bu hikâyenin vermek istediği ana düşünce hangisidir?", "İftira, insanın içinde ömür boyu silinmeyen bir vicdan azabı bırakır.", ["Atlara her gün iyi bakmak ve onları sevmek gerekir.", "Küçük çocuklar büyüklerden izinsiz ahıra girmemelidir.", "Anneden gelen hediyeler özenle saklanmalıdır."]]
    ],
    "Falaka": [
      ["Hikâyedeki Abdurrahman Çelebi kimdir?", "Hoca Efendi'nin ihtiyar eşeği", ["Mektebin kalfası", "Kaymakam Bey", "Anlatıcının sınıf arkadaşı"]],
      ["Falaka ilk kez neden ortadan kalktı?", "Mektebi ziyaret eden Kaymakam Bey yasak ettiği için", ["Çocuklar falakayı saklayıp kırdığı için", "Hoca Efendi artık dövmemeye karar verdiği için", "Kalfa falakayı camiye götürdüğü için"]],
      ["Enfiye olayından sonra Hoca Efendi hangi davranışı en büyük kabahat saymaya başladı?", "Esnemeyi ve hapşırmayı", ["Derse geç kalmayı", "Eşeğe ot getirmemeyi", "Leblebi yemeyi"]],
      ["Anlatıcı, eşeği nasıl hapşırttı?", "Hocanın enfiyesini kâğıt borulara doldurup burnuna üfleyerek", ["Burnuna ot sokarak", "Ona acı biber yedirerek", "Yüzüne soğuk su serperek"]],
      ["Anlatıcı, yıllar sonra bu olayı hatırlayınca ne hisseder?", "Gülümser ama hocanın işini kaybetmesine yol açtığı için vicdan azabı duyar.", ["Yaptığı şakayla hâlâ övünür ve herkese anlatır.", "Kendisini dövdüğü için hocaya hâlâ çok kızgındır.", "Olanlar için arkadaşlarını suçlar, kendini haklı görür."]]
    ],
    "Perili Köşk": [
      ["Sermet Bey'in bir şeyin var olduğuna inanması için ne gerekiyordu?", "Ona eliyle dokunup hissetmesi", ["Onu gözüyle görmesi", "Komşulardan duyması", "Bekçinin doğrulaması"]],
      ["Hayaletin peri olmadığını Sermet Bey nasıl anladı?", "Dokunduğunda kaybolmayıp kaçmaya başlayınca", ["Hayaletin sesini tanıyınca", "Bekçi ona gerçeği söyleyince", "Hayalet gündüz ortaya çıkınca"]],
      ["Beyaz çarşafın altından kim çıktı?", "Köşkün sahibi Hacı Niyazi Efendi", ["Bekçi", "Hizmetçi Artemisya", "Komşulardan biri"]],
      ["Hacı Niyazi Efendi'nin \"peri\" oyununun amacı neydi?", "Kiracıları kaçırıp peşin aldığı kirayı kendinde tutmak", ["Komşularını mahalleden göndermek", "Köşkte gizli bir hazine aramak", "Kiracılarla şakalaşıp eğlenmek"]],
      ["Hikâyenin sonunda Sermet Bey, Hacı Niyazi Efendi'ye ne yazdırdı?", "Altı yıllık kirayı peşin aldığını gösteren bir belge", ["Köşkü ona sattığını gösteren bir belge", "Bir daha kimseyi korkutmayacağına dair bir söz", "Komşulardan özür dileyen bir mektup"]]
    ],
    "Pembe İncili Kaftan": [
      ["Dîvan, Şah İsmail'e gidecek elçide en çok hangi özelliği arıyordu?", "Ölümden korkmayıp devletin onurunu kıracak hakarete karşı durması", ["Farsçayı ve Arapçayı çok iyi bilmesi", "Zengin ve soylu bir aileden gelmesi", "Sarayda uzun yıllar görev yapmış olması"]],
      ["Muhsin Çelebi, elçilik masraflarını ve kaftanı nasıl karşıladı?", "Malını mülkünü rehine verip tüccarlardan borç alarak", ["Hazineden birkaç bin altın alarak", "Sadrazamdan borç para isteyerek", "Kaftanı Toroğlu'ndan hediye olarak alarak"]],
      ["Şah'ın huzurunda oturacak yer bırakılmadığını görünce Muhsin Çelebi ne yaptı?", "Kaftanını yere serip üzerine oturdu.", ["Şah'ın önünde diz çöküp bekledi.", "Ayakta durup tek söz söylemedi.", "Nâmeyi vermeden sarayı terk etti."]],
      ["Muhsin Çelebi, kendisine getirilen kaftanı neden geri almadı?", "Bir Türk'ün yere serdiği şeyi bir daha sırtına koymayacağını söyleyerek", ["Kaftan yırtılıp inciler döküldüğü için", "Şah'ın cellatlarından korktuğu için", "Kaftanı yolda kaybetmekten çekindiği için"]],
      ["Hikâyenin sonunda Muhsin Çelebi'nin hayatı nasıl geçti?", "Yoksul bir sebzeci oldu ama kimseye boyun eğmedi, yaptığıyla övünmedi.", ["Sadrazam olup büyük bir konağa yerleşti.", "Devletten yüklü bir ödül alıp çiftliğini kurtardı.", "Tebriz'e dönüp kaftanını geri istedi."]]
    ],
    "Üç Nasihat": [
      ["Müstakim Efendi, Durmuş'a bir yıllık hizmeti için ne vereceğini söyledi?", "Bir kuruş ve bir öğüt", ["Beş on lira", "Her ay bir kuruş", "Bir at ve bir heybe"]],
      ["\"Yolunu, izini bilmediğin yere gitme!\" öğüdü Durmuş'u neden kurtardı?", "Atını girdaplı suya sürmekten", ["Eşkıyalara soyulmaktan", "Ormanda yolunu kaybetmekten", "Yanlış köye gitmekten"]],
      ["\"Emanete hıyanetlik etme!\" öğüdünü tutması Durmuş'a ne kazandırdı?", "Somunları yolda kırmadığı için içlerindeki altınlar eşkıyaya kaptırılmadı.", ["Hemşerilerinin parasını eşkıyadan saklayabildi.", "Eşkıyalardan dayak yemekten kurtuldu.", "Efendisinin kitaplarını korumuş oldu."]],
      ["Efendisinin hediye diye verdiği somunların içinden ne çıktı?", "Altınlar", ["Üç öğüdün yazılı olduğu bir kâğıt", "Pembe inciler", "Efendisinin bir mektubu"]],
      ["Durmuş, yaşadıklarından sonra hangi sonuca vardı?", "Akıl ve öğüt, paradan daha değerlidir.", ["Gurbette her zaman çok para kazanılır.", "Yolculuğa hiç çıkmamak gerekir.", "Kimsenin hediyesini kabul etmemek gerekir."]]
    ],
    "İlk Namaz": [
      ["Anlatıcıyı çocukken ilk sabah namazına kim kaldırmıştı?", "Annesi", ["Babası", "Hizmetçi Pervin", "Mahallenin müezzini"]],
      ["Anlatıcı, ilk sabah namazını kaç yıl sonra hatırlıyor?", "On beş yıl", ["Beş yıl", "Yirmi yıl", "Bir yıl"]],
      ["Namaz sırasında annesi onu neden düzeltti?", "Tekbiri kadınlar gibi ellerini omuzlarına kaldırarak aldığı için", ["Abdest almayı unuttuğu için", "Duaları yüksek sesle okuduğu için", "Seccadeyi ters serdiği için"]],
      ["Annesi ona dua ederken neler dilemesini öğütledi?", "Vatanın, sıkıntı çeken insanların selameti ve kendisinin iyi bir insan olması", ["Yalnızca derslerinde başarılı olması", "Zengin olması ve çok oyuncağı olması", "Okulun bir an önce tatil olması"]],
      ["Anlatıcı, bugünkü hayatını çocukluğuyla nasıl karşılaştırıyor?", "Çocukluğunu huzurlu ve mutlu, bugününü boş ve heyecansız buluyor.", ["Bugününü çocukluğundan çok daha mutlu buluyor.", "Çocukluğunu hiç hatırlamadığını söylüyor.", "İkisini de aynı derecede mutlu buluyor."]]
    ],
    "Bahar ve Kelebekler": [
      ["Genç kızın okuduğu Fransızca roman kimleri anlatıyormuş?", "Sevinçten ve mutluluktan mahrum Türk kadınlarını", ["Paris'te okuyan öğrencileri", "Eski Osmanlı padişahlarını", "Kelebek toplayan bilim insanlarını"]],
      ["Büyük nineye göre eskiden kadınlar baharda o yılki talihlerini nasıl öğrenirdi?", "İlk gördükleri kelebeğin rengine bakarak", ["Martıların uçuşuna bakarak", "Gökteki yıldızları sayarak", "Denizin rengine bakarak"]],
      ["Eski inanışa göre siyah kelebek neye işaret sayılırdı?", "Felakete, yasa ve ölüme", ["Mutluluğa ve talihe", "Sağlığa ve esenliğe", "Bolluğa ve zenginliğe"]],
      ["Büyük nineye göre yeni kuşak kadınlar neden mutsuzdu?", "Yabancı kitaplar ve alafrangalık yüzünden kendi geleneklerinden uzaklaştıkları için", ["Çok çalışmak zorunda kaldıkları için", "Hiç kitap okumadıkları için", "Baharı ve doğayı sevmedikleri için"]],
      ["Pencereden baktıklarında hangi renk kelebekler göründü?", "Siyah ve sarı", ["Beyaz ve pembe", "Kırmızı ve beyaz", "Yalnızca beyaz"]]
    ],
    "Kurbağa Duası": [
      ["Bâhir Hoca'nın tek kusuru olarak anlatılan alışkanlığı nedir?", "Nargileye çok düşkün olması", ["Derslere sürekli geç kalması", "Herkesle kavga etmesi", "Kitaplarını kaybetmesi"]],
      ["Tekkedeki eğlencede herkesin keyfini kaçıran şey neydi?", "Havuzdaki kurbağaların gürültüsü", ["Birden yağmur başlaması", "Dervişlerin misafirleri kovması", "Sazların akordunun bozuk olması"]],
      ["Bâhir Hoca kurbağaları aslında nasıl susturmuştu?", "Nargilenin marpucunu suya sarkıtıp kurbağalara yılan sandırarak", ["Okuduğu bir duayla", "Havuza taşlar atarak", "Havuzun suyunu boşaltarak"]],
      ["Anlatıcı, hocanın sırrını öğrenmek için ne yaptı?", "Hayvanların ruhu üzerine konuşup onu köşeye sıkıştırdı.", ["Doktorla birlikte onu gizlice izledi.", "Tekkedeki dervişlere sordu.", "Havuzun başında bir gece boyunca bekledi."]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Gerçeği bilmeyenler sıradan bir olayı bile olağanüstü sanabilir.", ["Taşrada yaşamak İstanbul'da yaşamaktan sıkıcıdır.", "Bilim, dünyadaki her olayı hemen açıklayabilir.", "Kurbağalar insanlara zarar veren hayvanlardır."]]
    ],
    "Forsa": [
      ["Kara Memiş kaç yıldan fazladır esirdi?", "Kırk yıl", ["Beş yıl", "On beş yıl", "Seksen yıl"]],
      ["Kara Memiş, gemide zincirli kürek çekerken en çok neye üzülürdü?", "Abdest alamamasına", ["Yemeğinin az olmasına", "Ailesinden mektup gelmemesine", "Güneşin altında çalışmasına"]],
      ["Uyandığında gördüğü gemilerin rüya olmadığını anlamak için ne yaptı?", "Elini ısırdı, bir taşla alnına vurdu.", ["Denize girip yüzünü yıkadı.", "Martılara seslenip cevap bekledi.", "Kulübesine girip yeniden uyudu."]],
      ["Bey, karşısındakinin gerçekten Kara Memiş olduğunu nasıl anladı?", "Kolundaki haç biçimli yara izinden", ["Sesini hatırlayarak", "Taşıdığı eski bir yüzükten", "Söylediği bir türküden"]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Vatan sevgisi ve umut, yıllar geçse de sönmez.", ["İnsan yaşlandıkça vatanını unutur.", "Esirlikten kurtulan kişi bir daha savaşmak istemez.", "Denizcilik tehlikeli olduğu için yapılmamalıdır."]]
    ],
    "Diyet": [
      ["Koca Ali'nin yaptığı bıçak ve kılıçların en önemli özelliği neydi?", "Bükülse bile kırılmamaları", ["Karanlıkta parlamaları", "Altınla süslenmiş olmaları", "Çok ucuza satılmaları"]],
      ["Koca Ali gençken amcasının konağından neden kaçmıştı?", "Kimseye minnet borcu olmasın diye", ["Amcası onu evden kovduğu için", "Askere gitmek istediği için", "Kayıp bir hazineyi aramak için"]],
      ["Koca Ali hangi nedenlerle hırsızlıkla suçlandı?", "Gece dışarıda olması ve delillerin dükkânında bulunması", ["Budak Bey'in mandırasında çalışması", "Komşularının onu ihbar etmesi", "Pazarda çalıntı parayla görülmesi"]],
      ["Hacı Kasap, Koca Ali'nin diyetini hangi şartla ödemeyi kabul etti?", "Ölene kadar ona bedava hizmet etmesi şartıyla", ["Ona her ay kılıç yapması şartıyla", "Şehirden hemen gitmesi şartıyla", "Parayı bir yılda geri ödemesi şartıyla"]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Onurlu biri için başa kakılan iyilik en ağır yüktür.", ["Suçsuz olan kişi mahkemede her zaman kurtulur.", "İnsan çok para kazanmak için çalışmalıdır.", "Usta bir zanaatkâr hiçbir zaman haksızlığa uğramaz."]]
    ],
    "Başını Vermeyen Şehit": [
      ["Düşman saldırdığında Grijgal palangasında Kuru Kadı ile birlikte kaç kişi vardı?", "Yüz on dört kişi", ["Kırk kişi", "Beş yüz kişi", "Üç bin kişi"]],
      ["Gaziler hemen kapının açılmasını isteyince Kuru Kadı ne önerdi?", "Önce namaz kılıp helalleşmeyi", ["Kaleyi düşmana teslim etmeyi", "Gece olunca gizlice kaçmayı", "Yardım gelene dek dışarı çıkmamayı"]],
      ["Düşman askerleri neden şaşırıp bozguna uğradı?", "Yoldaki tozu görüp büyük bir yardım ordusu geliyor sandılar.", ["Komutanları savaşın başında kaçtı.", "Çıkan fırtına toplarını kullanılmaz hâle getirdi.", "Kalenin topları onların toplarını patlattı."]],
      ["Deli Hüsrev'e göre Kuru Kadı gördüğü kerameti neden artık göremez oldu?", "Gördüklerini herkese anlattığı için", ["Namaz kılmayı bıraktığı için", "Mezarı ziyaret etmeyi bıraktığı için", "Palangadan uzaklaştığı için"]],
      ["Deli Hüsrev'in sözlerine göre hikâyenin ana düşüncesi hangisidir?", "Bazı manevi sırlar saklanmazsa kaybedilir.", ["Savaşı her zaman sayıca kalabalık olan kazanır.", "Kahramanlar yalnızca ödül ve rütbe için savaşır.", "Yaşlı insanlar savaşa hiç katılmamalıdır."]]
    ],
    "Külah": [
      ["Mıstık at pazarında aldığı hayvanların değerini nasıl artırırdı?", "Tırnaklarını temizleyip yelesini keserek bakım yapardı.", ["Onları aylarca besleyip semirtirdi.", "Hayvanlara pahalı eyerler takardı.", "Sahte belgelerle soylu at diye satardı."]],
      ["Molla gece Mıstık'ın kapısını çalıp ona hangi işi haber verdi?", "Valinin çocuğu için beyaz bir eşek arandığını", ["Kayseri'de çok ucuz atlar satıldığını", "Hacı Hüseyin'in hanını satmak istediğini", "Pazarda hasta hayvanların bedava dağıtıldığını"]],
      ["Molla'nın gündüz \"ağzıma bir damla koymam\" deyip gece sarhoş gelmesi onun hakkında neyi gösterir?", "Dindar görünüp gerçekte başka türlü davrandığını", ["Gerçekten ağır bir hastalığı olduğunu", "Mıstık'a karşı her zaman dürüst olduğunu", "Hayatında hiç yalan söylemediğini"]],
      ["Mıstık, beyaz eşeği Molla'dan habersiz ele geçirmek için nasıl bir plan kurdu?", "Eşeği gece çalıp boyamayı ve vilayete götürmeyi", ["Hacı Hüseyin'e kırk lira verip almayı", "Eşeği Molla ile birlikte satıp kârı bölmeyi", "Eşeği alıp Bulgaristan'a kaçırmayı"]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Başkasını kandırmaya çalışan, sonunda kendisi kandırılabilir.", ["Hayvan ticareti dünyanın en kârlı işidir.", "Yaşlı insanların sözüne asla güvenilmez.", "Sık sık göç etmek insanı zengin eder."]]
    ],
    "Kerâmet": [
      ["Mahalle halkı yangının neden türbenin önünde duracağına inanıyordu?", "Orada bir evliyanın türbesi olduğu için", ["İtfaiye o sokakta daha güçlü olduğu için", "Aradaki evler önceden boşaltıldığı için", "O tarafta hiç rüzgâr esmediği için"]],
      ["Çiroz Ahmet yanan evlerden neden bir şey çalmaya uğraşmadı?", "Fakir evlerde değerli eşya olmadığını bildiği için", ["Polisler onu tanıyıp peşine düştüğü için", "Kendi evi de o sırada yanmak üzere olduğu için", "İtfaiyecilere yardım etmeyi doğru bulduğu için"]],
      ["Çiroz Ahmet türbeden aldığı eşyalarla nasıl dışarı çıktı?", "Sandukanın altına girip onu taşıyarak yürüdü.", ["Arka pencereden atlayıp tenha sokağa kaçtı.", "İtfaiyeci kılığına girip kalabalığa karıştı.", "Kalabalık dağılana kadar türbede saklandı."]],
      ["Hikâyenin sonunda türbe ve mahalleli için ne değişti?", "Türbe saygınlığını korudu ama dua edenler artık kıbleye dönüyor.", ["Türbe yangında tamamen yanıp yok oldu.", "Mahalleli türbeye bir daha hiç uğramadı.", "Halk türbeyi yıkıp yerine yeni bir ev yaptı."]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Batıl inançlar insanların kolayca kandırılmasına yol açar.", ["Çalışkan insan her zaman emeğinin karşılığını alır.", "Yangın anında itfaiyeye yardım etmek herkesin görevidir.", "Eski eşyalar her zaman yenilerinden daha değerlidir."]]
    ],
    "Kızıl Elma Neresi?": [
      ["Padişah, divan dağıldıktan sonra vezirleri neden yeniden huzuruna çağırdı?", "Kızıl Elma'nın neresi olduğunu öğrenmek için", ["Sefer kararından vazgeçtiğini bildirmek için", "Ordudaki bir isyanı bastırmak için", "Yeni bir sadrazam seçmek için"]],
      ["Vezirlerin ve kazaskerlerin Kızıl Elma hakkındaki cevapları için hangisi doğrudur?", "Her biri başka bir yer söyledi, cevaplar birbirini tutmadı.", ["Hepsi Kızıl Elma'nın Viyana olduğunda birleşti.", "Hiçbiri tek söz etmeden otağdan çıktı.", "Hepsi Kızıl Elma'nın İstanbul olduğunu söyledi."]],
      ["Bodur ve inatçı kazasker Kızıl Elma için ne söyledi?", "Halkın uydurduğu, aslı olmayan bir efsane olduğunu", ["Yerini haritada kendisinin gösterebileceğini", "Çoktan fethedilmiş bir kalenin adı olduğunu", "Eski bir yemeğin adı olduğunu"]],
      ["Padişah ordudan getirilen üç kişiyi dinledikten sonra ne yaptı?", "Her birine üçer yüz kese akçe bağışladı.", ["Onları cezalandırıp ordudan çıkardı.", "Üçünü de vezirliğe yükseltti.", "Onları Viyana'ya casus olarak gönderdi."]],
      ["Hikâyeye göre Kızıl Elma nedir?", "Padişahın ve ordunun ulaşmak istediği yüce bir hedef", ["Sonunda Roma olduğu anlaşılan bir şehir", "Kitaplarda yeri yazılı olan uzak bir ada", "Askerlerin şenlikte oynadığı bir oyunun adı"]]
    ],
    "Yüksek Ökçeler": [
      ["Hatice Hanım yüksek ökçeli ayakkabılarını neden çıkarıp yünden terlik giydi?", "Doktor baş dönmesinin sebebinin ökçeler olduğunu söylediği için", ["Hizmetçilerini gizlice yakalamak istediği için", "Ayakkabılarını hizmetçiler çaldığı için", "Kış gelip köşk soğuduğu için"]],
      ["Hatice Hanım terlik giymeye başladıktan sonra ne oldu?", "Hizmetçilerinin pek çok hırsızlığını yakalamaya başladı.", ["Başının dönmesi artıp yatağa düştü.", "Hizmetçileri ondan şikâyet edip işi bıraktı.", "Köşkünü satıp başka bir semte taşındı."]],
      ["Hizmetçiler o güne kadar neden hiç yakalanmamıştı?", "Ökçelerin takırtısından hanımın geldiğini önceden duydukları için", ["Hatice Hanım evde neredeyse hiç bulunmadığı için", "Kiler ve dolaplar her zaman kilitli olduğu için", "Hepsi köşke yeni alınmış hizmetçiler olduğu için"]],
      ["Hatice Hanım'ın en çok önem verdiği şeyler nelerdir?", "Temizlik ve namusluluk", ["Gezmek ve misafir ağırlamak", "Ticaret yapıp para biriktirmek", "Kitap okumak ve yazı yazmak"]],
      ["Hikâyenin sonu düşünüldüğünde ana düşünce hangisidir?", "İnsan bazen huzur için gerçeği görmemeyi seçer.", ["Doktorun sözünü dinleyen her derdinden kurtulur.", "Hizmetçi sık değişirse dürüst biri mutlaka bulunur.", "Zenginlik insanı her türlü üzüntüden korur."]]
    ],
    "Vire": [
      ["Hikâyenin başında kaledeki askerleri en çok ne kaygılandırıyordu?", "Erzaklarının yalnızca birkaç ay yetecek olması", ["Cephanelerinin bitmek üzere olması", "Komutanlarının ağır hastalanması", "Kale duvarlarının yıkılmak üzere olması"]],
      ["Barhan Bey'i en iyi anlatan özellik hangisidir?", "Çok düşünen, kolay kandırılmayan akıllı bir komutan olması", ["Üvey kardeşi gibi olağanüstü güçlü bir pehlivan olması", "Saçı sakalı ağarmış, kırk yıllık bir savaşçı olması", "Askerlerine danışmadan hep aceleyle karar vermesi"]],
      ["Barhan Bey kuyuya ve sarnıca siyah toz döktürerek ne yapmak istedi?", "Düşmanın suyu zehirli sanıp içmekten korkmasını", ["Suyu gerçekten zehirleyip düşmanı öldürmeyi", "Kışın suyun donmasını önlemeyi", "Suyu kendi askerleri için temizlemeyi"]],
      ["Şövalyeler kaleye girdikten hemen sonra Türk askerleri ne yaptı?", "Tümseği tutup düşmanın dışarıdaki cephanesini ele geçirdi.", ["Memleketlerine doğru hızla yola çıktı.", "Kale duvarlarına merdiven dayayıp hücum etti.", "Padişahtan yardım istemek için ulak gönderdi."]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Akıl ve tedbir, sayıca üstün düşmanı bile yenebilir.", ["Sayıca kalabalık olan taraf her savaşı kazanır.", "Zor durumdaki komutan hemen teslim olmalıdır.", "Düşmanla konuşmak her zaman yenilgi getirir."]]
    ],
    "Çakmak": [
      ["İboş ile Mıstık, Makedonya'dayken ne iş yapardı?", "Sürücülük ve mevsimlik ticaret", ["Çiftçilik ve bahçıvanlık", "Fırıncılık ve bakkallık", "Marangozluk ve demircilik"]],
      ["İboş'a neden \"Bir pire için yorgan yakan\" derlerdi?", "En küçük hakkının bile peşini bırakmadığı için", ["Evinin temizliğine herkesten çok düşkün olduğu için", "Çok cömert olup parasını arkadaşlarına dağıttığı için", "Dalgın olduğundan eşyalarını sık sık kaybettiği için"]],
      ["Mıstık mahkemede davayı nasıl kazandı?", "Çakmağı almadığına yalan yere yemin ederek", ["Çakmağın kendisine ait olduğunu kanıtlayarak", "Yanında getirdiği iki şahidi konuşturarak", "İboş'tan özür dileyip onunla anlaşarak"]],
      ["Mıstık, davayı kazandığı hâlde çakmağı neden geri verdi?", "Mahkeme parası çakmağın değerinden fazla olduğu için", ["Yaptığından utanıp arkadaşından af dilemek istediği için", "Hâkim onun yalan söylediğini anlayıp ceza verdiği için", "Çakmağın bozuk olduğunu mahkemede fark ettiği için"]],
      ["Mıstık'ın, başkalarını yalan yere yemin etmekle suçladıktan sonra yaptıkları neyi gösterir?", "Kınadığı kusurun kendisinde de olduğunu", ["Verdiği sözü her zaman tuttuğunu", "Arkadaşlığa her şeyden çok değer verdiğini", "Mahkemelere hiç güvenmediğini"]]
    ],
    "Kütük": [
      ["Esir aldığı iki Türk gencini kaleden gönderirken Zondi ne yaptı?", "Onları güzelce giydirip ceplerini altınla doldurdu.", ["Serbest bırakmak için paşadan yüksek bir fidye istedi.", "Onları bir daha savaşmamaları için yemin ettirdi.", "Türk ordusunun planlarını anlatmaya zorladı."]],
      ["Arslan Bey'in en yakın adamları bile onun planını neden bilmiyordu?", "Sırların duyulacağını düşünüp planını saklardı.", ["Son ana kadar kendisinin de bir planı yoktu.", "Planı yalnızca Ali Paşa'ya mektupla bildirmişti.", "Adamları planı dinlemek istemeyip uyumuşlardı."]],
      ["Arslan Bey, kaleyi almak için havanın nasıl olmasını bekledi?", "Sisli", ["Güneşli", "Karlı", "Rüzgârlı"]],
      ["Kaledekileri teslim olmaya razı eden büyük \"top\" aslında neydi?", "Siyaha boyanmış kocaman bir ağaç kütüğü", ["İstanbul'un fethinde kullanılan gerçek bir top", "Düşmandan ele geçirilmiş eski ve bozuk bir top", "Üzeri çullarla örtülmüş büyük bir yük arabası"]],
      ["Hikâyenin ana düşüncesi aşağıdakilerden hangisidir?", "Akıl, bazen silah kullanmadan da zafer kazandırır.", ["Savaşı her zaman en büyük topu olan taraf kazanır.", "İyi bir komutan planını bütün askerlerine anlatır.", "Yüksek yere kurulan kaleleri kimse ele geçiremez."]]
    ],
    "Ferman": [
      ["Konak yerinde padişahın otağı neden kurulamamıştı?", "Otağcılar fırtınada yollarını kaybettiği için", ["Padişah o gece Semlin'de kalmak istediği için", "Haydutlar otağı taşıyan develeri kaçırdığı için", "Sadrazam otağı İstanbul'da unuttuğu için"]],
      ["Tosun Bey, otağın kaybolması yüzünden kimi ağır sözlerle eleştirdi?", "Sadrazamı", ["Padişahı", "Yeniçeri ağasını", "Kazasker Perviz Efendi'yi"]],
      ["Tosun Bey, taşıdığı fermanı açınca ne öğrendi?", "Kendi idam emrini taşıdığını", ["Beylerbeyi yapıldığını", "Niş kalesinin kuşatıldığını", "Otağın bulunduğunu"]],
      ["Tosun Bey önce kaçmayı düşündüğü hâlde bundan neden vazgeçti?", "Padişahın emrinden çıkmama öğüdünü hatırladığı için", ["Atı çok yorulduğundan uzağa gidemeyeceğini anladığı için", "Çiftlikteki adamların onu yakalayacağından korktuğu için", "Niş Beyi'nin kendisini saklayacağına güvendiği için"]],
      ["Fermanı okuyan ihtiyar Bey, Tosun Bey'e ne önerdi?", "Af isteğini yazıp padişaha ulaştırmayı", ["Hemen İran'a kaçıp izini kaybettirmeyi", "Fermanı yakıp hiç gelmemiş gibi yapmayı", "Yanına asker toplayıp İstanbul'a yürümeyi"]]
    ],
    "Büyücü": [
      ["Şam halkı Doğan'ı neden uğursuz sayıyordu?", "Evinde ne yaptığını bilmedikleri için", ["Komşularının eşyasını çaldığı için", "Düşmana gizlice haber gönderdiği için", "Çarşıda insanlarla kavga ettiği için"]],
      ["Durumu araştıran Ferruhşah, Doğan hakkında hangi sonuca vardı?", "Kimseye zararı olmayan bir bilgin olduğu", ["Halkı büyüyle korkutan bir sahtekâr olduğu", "Haçlılar için çalışan gizli bir casus olduğu", "Hazine saklayan zengin bir tüccar olduğu"]],
      ["Selahaddin, büyüye inanmadığı hâlde Doğan'ı şehirden neden gönderdi?", "Halk arasında kavga çıkmasını önlemek için", ["Onu Akkâ kalesinin komutanı yapmak için", "Yeni buluşlarını başkentte denetlemek için", "Kitaplarını ve aletlerini ele geçirmek için"]],
      ["Düşmanın Akkâ önüne kurduğu burçlar ilk başta neden yakılamadı?", "Deriyle ve yanmaz maddelerle kaplı oldukları için", ["Sürekli yağan yağmurla ıslanıp durdukları için", "Tamamı demirden ve taştan yapıldıkları için", "Kaleden atılan ateşin ulaşamayacağı kadar uzak oldukları için"]],
      ["Kaleyi kurtaran Doğan, hikâyenin sonunda sultandan ne istedi?", "Onu emir yapmak isteyen halktan kurtarılmayı", ["Yüz bin dinarla bir deve ve geniş topraklar", "Şam'daki evinin ve aletlerinin geri verilmesini", "Kendisine kötü davranan Şamlıların cezalandırılmasını"]]
    ],
    "Pireler": [
      ["Hikâyedeki İtalyan veterinere göre Koton neden hastalanmıştı?", "Sürekli uyuyup hiç hareket etmediği için", ["Sokakta bozulmuş yiyecekler yediği için", "Başka bir hasta köpekten mikrop kaptığı için", "Sahipleri ona yeterince yemek vermediği için"]],
      ["Anlatıcı, veterinerin \"bir avuç pire\" önerisini duyunca nasıl davrandı?", "Alay edildiğini sanıp ona hakaret etti.", ["Öneriyi çok mantıklı bulup teşekkür etti.", "Hiçbir şey söylemeden başka bir şehre gitti.", "Gülerek veterinere iki kat ücret ödedi."]],
      ["Anlatıcı, Koton için pireleri nerede buldu?", "Arkadaşının mağazasındaki çuval deposunda", ["Oturdukları apartmanın bodrumunda", "İtalyan veterinerin bahçesindeki kulübede", "İzmir'deki otelin eski halılarında"]],
      ["İhtiyar veterinere göre bir hastalığı tedavi etmek için önce ne yapılmalıdır?", "Hastalığın nedeni bulunmalıdır.", ["Hemen güçlü bir ilaç verilmelidir.", "Hasta her gün yıkanmalıdır.", "Hasta uzun süre uyutulmalıdır."]],
      ["Anlatıcının veterinere karşı tutumu hikâye boyunca nasıl değişti?", "Önce kızdı, sonra pişman olup sözünü dinledi.", ["Önce güvendi, sonra kandırıldığını anladı.", "Baştan sona ona kızgın kaldı.", "Baştan sona ona hayranlık duydu."]]
    ],
    "Bir Hatıra": [
      ["Genç anlatıcının uykularını aylarca kaçıran şey neydi?", "Anlamını çözemediği kısa bir cümle", ["Okulda kaldığı zor bir matematik sınavı", "İzmir'den ayrılmak zorunda kalması", "Kaybettiği değerli bir kitap"]],
      ["Anlatıcıya bu konuda yardım eden Logaritmacı Hasan kimdir?", "Eski matematik öğretmeni", ["Çocukluk arkadaşı", "Kıraathanenin sahibi", "Ünlü bir filozof"]],
      ["Hasan, yeşile boyanmış kaz ve at gibi kişneyen kedi örnekleriyle neyi anlatmak istiyor?", "Kendine uymayan duruma giren insanın gülünç olduğunu", ["Hayvanların insanlardan daha akıllı davrandığını", "Her insanın çalışarak istediği mesleği yapabileceğini", "Doğada hiçbir canlının birbirine benzemediğini"]],
      ["Memiş Ağa \"paşa\" olmadan önce köyünde nasıl biriydi?", "Sözü dinlenen, saygı gören biriydi.", ["Kimsenin güvenmediği bir tüccardı.", "Herkesin güldüğü bir palyaçoydu.", "Çok kitap okuyan bir öğretmendi."]],
      ["Memiş Paşa, açık havada bile palto ve şemsiyesini uşaklarına neden taşıtıyordu?", "Herkes ona bakıp saygı göstersin diye", ["Havanın birden bozacağından korktuğu için", "Eşyalarını pazarda satmak istediği için", "Doktoru ona üşümemesini söylediği için"]]
    ],
    "Kurumuş Ağaçlar": [
      ["Deli Murat hacca gitmek istediği hâlde neden çekiniyordu?", "Geçmişteki büyük suçlarından utandığı için", ["Yolculuk için yeterli parası olmadığı için", "Yolda düşmanlarının onu beklediğini bildiği için", "Ağır bir hastalıktan yeni kurtulduğu için"]],
      ["Karababa'nın gösterdiği iki yoldan Deli Murat hangisini seçti?", "Gelen geçen herkesi doyuracağı bir menzil açmayı", ["Servetinin tamamını satıp tekkede yaşamayı", "Yaktığı köyleri yeniden kurup halkını geri getirmeyi", "Ölümü hak eden bir adamı bulup cezalandırmayı"]],
      ["Deli Murat affedildiğini nasıl anlayacaktı?", "Diktiği kurumuş ağaçlar çiçek açınca", ["Rüyasında bir deveye binince", "Karababa ona mektup yazınca", "Kırk yolcu ona teşekkür edince"]],
      ["Deli Murat tabancasını ateşlerken aslında ne yapmak istiyordu?", "Atı durdurup yolcuya yemek yedirmek", ["Yolcunun üzerindeki mektubu almak", "Kaçan yolcuyu cezalandırmak", "Uşaklarına nişancılığını göstermek"]],
      ["Yolcunun üzerinden çıkan mektup neyi ortaya çıkardı?", "Herkesin iyi bildiği adamın bir kadına kötülük edeceğini", ["Adamın Deli Murat'ın yıllardır aradığı kardeşi olduğunu", "Adamın menzile yardım için para götürdüğünü", "Adamın Karababa'nın gönderdiği bir haberci olduğunu"]]
    ],
    "Velinimet": [
      ["Otomobilden inen zengin genç, eskiden Hasan'ın nesiydi?", "Selanik'teki uşağı", ["Okuldaki öğrencisi", "Fabrikadaki ortağı", "İzmir'deki komşusu"]],
      ["Hasan, köpeği Koton'u hangi özelliği nedeniyle Ahmet'e örnek gösterdi?", "Yarını düşünüp yiyeceğini sakladığı için", ["Sahibini hırsızlara karşı koruduğu için", "Aç kaldığında bile hiç ses çıkarmadığı için", "Bahçedeki çiçeklere zarar vermediği için"]],
      ["Hasan, aç olduğunu söyleyen Ahmet'e neden para vermedi?", "Karşılıksız yardımın onun azmini kıracağını düşündüğü için", ["Ahmet'in kendisine yalan söylediğinden emin olduğu için", "O gün yanında hiç para bulunmadığını fark ettiği için", "Ahmet eskiden ondan aldığı borcu geri ödemediği için"]],
      ["Hasan, para vermek yerine Ahmet için ne yaptı?", "Ona çalışabileceği yerleri gösterdi.", ["Onu yeniden uşak olarak yanına aldı.", "Onu evine götürüp yemek yedirdi.", "Ona okuması için kitaplar verdi."]],
      ["Anlatıcı, zengin genç için neden \"Yeni zengin işte\" diyerek yüzünü ekşitti?", "Onun başarısını içten içe kıskandığı için", ["Gencin kendisine selam vermeden gittiğini gördüğü için", "Gencin parasını haksız yoldan kazandığını öğrendiği için", "Gencin eski dostunu unutup kibirlendiğini düşündüğü için"]]
    ],
    "Yuf Borusu Seni Bekliyor": [
      ["Hikâyeye göre Câbir Paşa rütbelerini nasıl kazanmıştı?", "Saraylı eşinin sayesinde", ["Savaşlarda gösterdiği kahramanlıkla", "Askerî okulu birincilikle bitirerek", "Uzun yıllar sınırda görev yaparak"]],
      ["Emekli olan paşa, geçim sıkıntısı artınca köşkün zemin katını ne yaptı?", "Bakkal dükkânına çevirdi.", ["Okul olarak bağışladı.", "Askerlere kışla yaptı.", "Komşusuna sattı."]],
      ["Takunyalı Fitnat, paşayı neyle suçladı?", "Halkın şeker hakkından çalmakla", ["Veresiye defterini kaybetmekle", "Dükkânı geç saatte açmakla", "Mahalleye hiç selam vermemekle"]],
      ["Her gün paşayı görmezden gelenlerin, o üniformasını giyince eğilip kutlaması neyi gösterir?", "Saygılarının içten değil, makama göre olduğunu", ["Paşayı yıllardır gizlice çok sevdiklerini ve özlediklerini", "Paşanın bakkallığından çok memnun kaldıklarını", "Paşayı başka biriyle karıştırdıklarını"]],
      ["Hikâyenin sonunda Fitnat'ı öteki insanlardan ayıran nedir?", "Paşa hakkındaki düşüncesini değiştirmemesi", ["Paşaya yeni görevinde başarılar dilemesi", "Paşadan özür dileyip onu yolcu etmesi", "Paşayı tanımayıp ona kim olduğunu sorması"]]
    ],
    "Kır Sineği": [
      ["Anlatıcı neden kitaplarını karıştırmaya başladı?", "Yağmurlu bir kış günü canı sıkıldığı için", ["Sınavına çalışmak için bir kitap aradığı için", "Evden taşınacağı için eşyalarını topladığı için", "Arkadaşına hediye edecek bir kitap seçtiği için"]],
      ["Anlatıcı, eski cep defterinin sayfaları arasında ne buldu?", "Bir çiçekle birlikte kurumuş bir sinek", ["Bir dostundan gelmiş eski bir mektup", "Çocukken çekilmiş solgun bir fotoğraf", "Unuttuğu bir miktar kâğıt para"]],
      ["Defterdeki yazılar ne zaman yazılmıştı?", "Dört yıl önce", ["Bir ay önce", "On yıl önce", "Çocukluğunda"]],
      ["Anlatıcının bulduğu şey karşısındaki duygusu hangisidir?", "Tatlı bir hüzün", ["Büyük bir korku", "Derin bir öfke", "Hafif bir tiksinti"]],
      ["Anlatıcı o sayfayı neden özenle yeniden kapattı?", "Eski bir bahar hatırasını bozmamak için", ["Yazdıklarını kimsenin okumasını istemediği için", "Sinekten kurtulup defteri temizlemek için", "Yarım kalan şiiri daha sonra bitirmek için"]]
    ],
    "Bir Temiz Havlu Uğruna": [
      ["Üç arkadaş bu konuşmayı nerede yapıyor?", "Kalabalık bir Boğaz vapurunda", ["Sarıyer'deki okulun bahçesinde", "Sümbülefendi'deki bir evde", "Deniz kıyısındaki bir kahvede"]],
      ["Zayıf arkadaş, evlenmeden önce annesinden neye dikkat etmesini istemişti?", "İstemediği üç özelliğin gelinde olmamasına", ["Gelinin zengin bir aileden gelmesine", "Gelinin okuma yazma bilmesine", "Gelinin kendisiyle önceden tanışmasına"]],
      ["Zayıf arkadaş, mutsuz olduğu hâlde eşinden neden ayrılmadı?", "Eşinin bunda bir suçu olmadığını düşündüğü için", ["Annesi ayrılmasına kesin olarak izin vermediği için", "Zamanla eşini çok sevmeye başladığı için", "Eşinin ailesinden çok çekindiği için"]],
      ["Şişman arkadaşın annesi, gelin olarak seçtiği kızı neden beğendi?", "Evi tertemizdi ve ona temiz bir havlu tutmuştu.", ["Çok kitap okumuştu ve güzel konuşuyordu.", "Soylu ve zengin bir ailenin tek kızıydı.", "Oğluyla uzun zamandır tanışıyor ve anlaşıyordu."]],
      ["İki arkadaşın anlattıklarından çıkan ortak düşünce hangisidir?", "Evlilikte kişilerin kendi isteği göz ardı edilmemelidir.", ["Mutlu olmak için evin temiz olması tek başına yeterlidir.", "Anneler çocukları için her zaman en doğru seçimi yapar.", "Eski günleri konuşmak insana bütün dertlerini unutturur."]]
    ],
    "Aleko": [
      ["Küçük Ali, kafiledeki papaza neden adının \"Aleko\" olduğunu söyledi?", "Kendisine yardım etmeyeceklerinden korktuğu için", ["Ailesi ona küçükken bu adı verdiği için", "Jandarmalardan kaçan bir suçlu olduğu için", "Kafiledeki bir çocukla yer değiştirdiği için"]],
      ["Ali, köyündeki hocanın Hristiyanlar hakkında ne dediğini hatırlıyordu?", "Onlara kötülük etmenin büyük günah olduğunu", ["Onlarla hiçbir zaman konuşulmaması gerektiğini", "Onların köyden uzaklaştırılması gerektiğini", "Onların dilini öğrenmenin yasak olduğunu"]],
      ["Papaz, Ali'yi Çanakkale'ye hangi görevle gönderdi?", "İngiliz komutana gizli bir mektup götürmesi için", ["Yaralı askerlere yiyecek ve ilaç taşıması için", "Ailesini bulup köye geri getirmesi için", "Türk paşasından köy için yardım istemesi için"]],
      ["Ali, kendisine verilen mektubu ne yaptı?", "Türk paşasına ulaştırdı.", ["Yolda ırmağa attı.", "Jandarma karakoluna bıraktı.", "Okumadan papaza geri verdi."]],
      ["Son bölümde okurun acı duymasını sağlayan anlatım özelliği hangisidir?", "Paşanın bilmediği sonu okurun biliyor olması", ["Olayların Ali'nin ağzından anlatılıyor olması", "Hikâyenin mutlu bir kavuşmayla bitiyor olması", "Yazarın olayın gerçek nedenini okurdan saklaması"]]
    ],
    // 2026-12-17: metinler baştan sona okunarak yazıldı
    "And": [
      ["Musluğu Ali kopardığı hâlde diğer çocuk neden suçu üstlendi?", "Hasta olan kan kardeşini falakadan korumak istedi.", ["Ali ona bunun karşılığında para vermişti.", "Musluğu gerçekten kendisinin kopardığını sanıyordu.", "Büyük Hoca'nın onu hiç dövmeyeceğini biliyordu."]],
      ["Büyük Hoca, anlatıcının kulağını neden çekti?", "Doğru söylediği hâlde onun yalan söylediğini sandı.", ["Bahçedeki fıçının musluğunu kopardığını gördü.", "Derste arkadaşıyla konuştuğunu fark etti.", "Mektebe her gün geç kalıp dersi bölmesine çok kızdı."]],
      ["Anlatıcı, and içmek istediğini söyleyince annesi ne yaptı?", "Bunu uygun bulmayıp yapmamasını tembih etti.", ["Mıstık'la and içmesine hemen izin verdi.", "Onu Büyük Hoca'ya şikâyet etti.", "Bunun ne demek olduğunu bilmediğini söyledi."]],
      ["Kara köpek üzerlerine koşunca Mıstık ne yaptı?", "Anlatıcıyı arkasına alıp köpeğin önüne geçti.", ["Anlatıcıyı bırakıp evlerine doğru kaçtı.", "Yıkık duvarın üstüne çıkıp sopalı adamlardan yardım istedi.", "Sopalı adamların arkasına saklandı."]],
      ["Anlatıcı, parmağındaki küçük yara izini neden kutsal sayar?", "Kendisi için hayatını veren arkadaşını hatırlattığı için", ["Çocukken cirit oyununu kazandığı günü gösterdiği için", "Annesinin sözünü dinlemesi gerektiğini öğrettiği için", "Gönen'den ayrıldığı günün hatırası olduğu için"]]
    ],
    "Yalnız Efe": [
      ["Yaşlı kılavuz, çam ağacının altında neden tütün içilmesini istemez?", "Orayı Yalnız Efe'nin sır olduğu yer bildiği için", ["Ormanda yangın çıkmasından korktuğu için", "Avlayacakları ayıların kokuyu alıp kaçacağını düşündüğü için", "Orada bir köy mezarlığı bulunduğu için"]],
      ["Yalnız Efe'nin erkeklere görünmemesinin nedeni nedir?", "Genç bir kız olması", ["Yüzünde yara izi olması", "Aranan bir asker olması", "Gözlerinin görmemesi"]],
      ["Kız, dağa çıkmadan önce babasını öldüren kişi için ne yapmıştı?", "Hükümete başvurup yakalanmasını istemişti.", ["Köylüleri toplayıp çiftliği geceleyin basmıştı.", "Onu affettiğini herkese duyurmuştu.", "İzmir'e gidip bir avukat tutmuştu."]],
      ["Yalnız Efe, kendisini saran askerlere nasıl davrandı?", "Onlara kardeş deyip canlarını yakmak istemedi.", ["Onları tuzağa düşürüp silahlarını aldı.", "Hemen teslim olup silahını bıraktı.", "Para verip yolu açmalarını istedi."]],
      ["Hikâyede halkın bir efeye güvenmesine yol açan asıl sorun nedir?", "Görevlilerin adaleti sağlamaması", ["Köylülerin askere gitmek istememesi", "Dağ yollarının bakımsız ve uzun olması", "Köylerde yeterince okul bulunmaması"]]
    ],
    "Bomba": [
      ["Boris ile Magda neden Amerika'ya gitmek istiyor?", "Korkudan uzak, çalışarak huzur içinde yaşamak için", ["Orada yaşayan zengin akrabalarının yanına yerleşmek için", "Boris'in Sofya'da yarım kalan öğrenimini bitirmesi için", "Komitenin verdiği gizli bir görevi yerine getirmek için"]],
      ["Komite, Boris'i mektupla neden tehdit eder?", "Fikirlerini hainlik sayıp onu kendi yanlarına çekmek için", ["Köydeki okulu kapatıp Magda'yı işten çıkarmak için", "Babasının tarlasını ucuza satın almak için", "Türk askerlerinden kaçırdığı silahları geri almak için"]],
      ["Melina, Baba İstoyan'ın çağrıldığını söyleyince Boris neden kendisi gider?", "Yaşlı babasına işkence edilmesinden korktuğu için", ["Komitacılarla birlikte dağa çıkmaya karar verdiği için", "Babası o gece başka bir köyde kaldığı için", "Evdeki parayı onlara kendi eliyle vermek istediği için"]],
      ["Magda, haydutların hakaretlerine neden katlanır?", "Boris'i ancak böyle kurtarabileceğine inandığı için", ["Baba İstoyan ondan böyle istediği için", "Satılan evlerini geri alabileceğini düşündüğü için", "Haydutları eskiden beri tanıyıp onlara güvendiği için"]],
      ["\"Bomba\" sözü hikâyenin sonunda nasıl bir anlam kazanır?", "Bohçadaki korkunç gerçeği gizleyen acımasız bir yalan olduğu anlaşılır.", ["Komitacıların köyü havaya uçurma planının adı olduğu ortaya çıkar.", "Boris'in yıllardır evde sakladığı gerçek bir silah olduğu anlaşılır.", "Magda'nın haydutlardan kurtulmak için hazırladığı bir tuzak olduğu görülür."]]
    ],
    "Elma": [
      ["Süzun, anlatıcının soyduğu elmaya neden dalgın dalgın bakar?", "Elma ona ilk tanıştıkları akşamı hatırlatır.", ["Elmayı kendisi yemek istemektedir.", "Elmanın içinin çürük olduğunu fark etmiştir.", "Anlatıcının elini kesmesinden korkar."]],
      ["\"Bu elma sana bir şey hissettirmiyor mu?\" sorusu anlatıcıya neyi çağrıştırır?", "Newton'un yer çekimini bulmasını", ["Çocukken bahçesinde oynadığı ağacı", "Musset'nin bir şiirini", "Derste yapacağı bir deneyi"]],
      ["Süzun, anlatıcının verdiği cevaba nasıl tepki gösterir?", "Darılır ve onu susturur.", ["Güler ve başka konuya geçer.", "İlgiyle dinleyip soru sorar.", "Sofradan kalkıp evi terk eder, bir daha dönmez."]],
      ["Anlatıcının mesleğiyle ilgili hangi ipucu metinde yer alır?", "Öğrencilerine yazdıracağı notları hazırlaması", ["Her akşam tiyatroda sahneye çıkması", "Hastalarına ilaç tarifleri yazması", "Geceleri geç saatlere kadar gazeteye haber yazması"]],
      ["Elma, iki kişinin hangi farkını ortaya koyar?", "Birinin duyguyla, ötekinin bilgiyle bakmasını", ["Birinin zengin, ötekinin yoksul olmasını", "Birinin genç, ötekinin yaşlı olmasını", "Birinin çok çalışkan, ötekinin ise tembel olmasını"]]
    ],
    "Dünyanın Düzeni": [
      ["Hikâye kimin ağzından, hangi türde bir metin gibi anlatılır?", "Genç bir kızın hatıra defteri gibi", ["Bir annenin kızına mektubu gibi", "Bir gazetecinin haberi gibi", "Yaşlı bir adamın masalı gibi"]],
      ["Anlatıcı, horozu öldürdükten sonra hangi kararı vermişti?", "Hiç evlenmemeye", ["Bir daha hayvan beslememeye", "Evden ayrılıp çalışmaya", "Günlük tutmayı bırakmaya"]],
      ["Kâbustaki horoz, kendisinin öldürülmesini neye bağlar?", "Güzelliğinin kıskanılmasına", ["Sabahları erken ötmesine", "Bahçedeki çiçekleri ezmesine", "Yemleri tek başına yemesine"]],
      ["Anlatıcı, horozsuz geçen bir ayda kümeste ne değiştiğini görür?", "Tavuklar yumurtlamayı bırakmış, birbirleriyle dövüşür olmuştur.", ["Tavukların hepsi kümesten kaçıp komşu bahçelere dağılmıştır.", "Tavuklar eskisinden daha çok yumurta vermeye başlamıştır.", "Civcivler büyümüş, kümes iyice kalabalıklaşmıştır."]],
      ["Anlatıcının düşüncesi bugün hangi yönüyle eleştirilmelidir?", "Kümesteki durumu insanlara uygulayıp baskıyı doğal görmesi", ["Hayvanların davranışlarını dikkatle gözlemlemeye çalışması", "Gördüğü bir kâbusu hatıra defterine yazmış olması", "Annesinden bahçeye yeni bir horoz alınmasını istemesi"]]
    ],
    "Korkunç Bir Ceza": [
      ["Hasan Ağa, İstanbul'da ne iş yapar?", "Helvacı dükkânı işletir.", ["Bekçilik yapar.", "Kunduracı dükkânında çalışır.", "Hamallık yapar."]],
      ["Yanlış anlama hangi sözden doğar?", "Hasan Ağa'nın \"bir kişicik bul\" demesinden", ["Gülsüm'ün \"memlekete dönelim\" demesinden", "Hemşerilerin \"karını da getir\" demesinden", "Ayan Musa'nın \"tilki dalar\" demesinden"]],
      ["Hasan Ağa, öfkesini hangi yolla yatıştırır?", "Bir atasözünü hatırlayarak", ["Soğuk suyla yüzünü yıkayarak", "Komşusundan öğüt isteyerek", "Dua edip uykuya yatarak"]],
      ["Külhanbeyi yol boyunca neye inanır?", "Öldürülmeye götürüldüğüne", ["Karakola teslim edileceğine", "Memleketine gönderileceğine", "Hasan Ağa'nın şaka yaptığına"]],
      ["Hikâyenin başlığındaki \"korkunç\" sözü neden gülünçtür?", "Ceza, adamı sırtta taşıyıp uzağa bırakmaktan ibarettir.", ["Ceza olarak külhanbeyine bir tepsi helva yedirilmiştir.", "Cezayı Hasan Ağa değil, mahallenin bekçisi vermiştir.", "Hasan Ağa ceza vermeyi unutup hemen uyuyakalmıştır."]]
    ],
    "Zeytin Ekmek": [
      ["Naciye ile Sabire birbirlerini nereden tanıyor?", "Çocukluk arkadaşıdırlar.", ["Aynı dikişhanede çalışmışlardır.", "Üsküdar'da kapı komşusudurlar.", "Uzaktan akrabadırlar."]],
      ["Naciye, eşi askerdeyken nasıl geçinmektedir?", "Küçük bir maaş ve eşinin getirdiği zeytinle", ["Sabire'nin her ay gönderdiği parayla", "Babasından kalan evin kirası ve biriktirdiği parayla", "Komşularına yemek pişirip satarak"]],
      ["Naciye, kuşkulandığı hâlde kadınların yanından neden ayrılmaz?", "Açlığı ve sıcak bir yemek özlemi ağır bastığı için", ["Eşi ondan kadınlarla gitmesini istediği için", "Sabire'ye eski bir borcu olduğu için", "Kadıköy'deki akrabalarını aramak istediği için"]],
      ["Naciye, köşkün sofrasında tabağı görünce neden ağlar?", "Kaçmak istediği yoksulluk yine karşısına çıktığı için", ["Yemeğin soğuk ve tatsız hazırlandığını gördüğü için", "Eşinin onu köşkte bulmasından korktuğu için", "Tabaktaki zeytinlerin zehirli olduğunu sandığı için"]],
      ["Yazar, zengin kadınların sözleriyle en çok neyi eleştirir?", "Yoksulluğa acır görünüp ondan çıkar sağlamayı", ["Pahalı eşyaların çabuk eskimesini", "Komşuların birbirini yeterince ziyaret etmemesini", "Kadınların çalışma hayatına katılmasını"]]
    ],
    // Nasreddin Hoca fıkraları ve Tevfik Fikret şiirleri (2026-12-18): Vikikaynak metni okunarak yazıldı (fıkralar anonim; Tevfik Fikret öl. 1915).
    "Parayı Veren Düdüğü Çalar": [
      ["Nasreddin Hoca o gün nereye gitmek için yola çıkmıştı?", "Akşehir pazarına", ["Komşu köydeki bir düğüne", "Komşusunun tarlasına", "Konya'daki bir camiye"]],
      ["Mahallenin çocukları Hoca'dan ne istedi?", "Pazardan kendilerine düdük almasını", ["Onları da pazara götürmesini", "Kendilerine bir masal anlatmasını", "Eşeğine binmelerine izin vermesini"]],
      ["Hoca, çocuklara \"Peki, alayım.\" derken asıl ne istiyordu?", "Çocukların dilinden kurtulmayı", ["Her birine bir düdük almayı", "Çocuklardan para toplamayı", "Pazarda düdük satmayı"]],
      ["Hoca, akşam neden yalnızca bir çocuğa düdük verdi?", "Yalnızca o çocuk ona düdük parası verdiği için", ["O çocuk hepsinin en küçüğü olduğu için", "Pazarda tek bir düdük kaldığı için", "Öteki çocuklar onu yolda beklemediği için"]],
      ["\"Parayı veren düdüğü çalar.\" sözü bugün hangi anlamda kullanılır?", "Bir işin masrafını kim karşılarsa o işte söz sahibi odur.", ["Müzik öğrenmek isteyen önce para biriktirmelidir.", "Pazardan alışveriş yapan mutlaka pazarlık etmelidir.", "Borç alan kişi borcunu zamanında ödemelidir."]]
    ],
    "O Konuşursa Bu da Düşünür": [
      ["Hoca'nın pazarda gördüğü papağan kaç altına satılmıştı?", "100 altına", ["200 altına", "50 altına", "1000 altına"]],
      ["Hoca, satmak için pazara hangi hayvanı getirdi?", "Hindi", ["Horoz", "Kaz", "Papağan"]],
      ["Hoca, hindisinin 200 altın etmesi gerektiğini ilk önce neye dayandırdı?", "Hindinin, satılan papağanın iki katı büyüklükte olmasına", ["Hindinin papağandan daha güzel ötmesine", "Hindiyi çok uzak bir yerden getirmiş olmasına", "Hindinin papağandan daha yaşlı olmasına"]],
      ["Pazardakilere göre papağanı değerli yapan neydi?", "İnsanlar gibi konuşabilmesi", ["Rengârenk tüylerinin olması", "Çok uzun yaşaması", "Uzak bir ülkeden gelmesi"]],
      ["Bu fıkranın vermek istediği düşünce hangisidir?", "Düşünmek, çok konuşmaktan daha değerlidir.", ["Hayvanlar pazarda yüksek fiyata satılmalıdır.", "Papağan gibi kuşlar evde beslenmemelidir.", "Alışverişte her zaman pazarlık yapılmalıdır."]]
    ],
    "Beni Baş Aşağı Gömün": [
      ["Hoca, dostlarıyla bir mecliste konuşurken ne istedi?", "Öldüğünde baş aşağı gömülmeyi", ["Mezarının Akşehir'de olmasını", "Mezar taşına bir fıkra yazılmasını", "Eşeğinin de yanına gömülmesini"]],
      ["Fıkrada geçen \"vasiyet\" sözcüğünün anlamı hangisidir?", "Kişinin ölümünden sonra yapılmasını istediği şey", ["Bir kimseye verilen değerli hediye", "Dostlar arasında yapılan şakalaşma", "Bir sorunun hazır ve kısa cevabı"]],
      ["Dostları, Hoca'nın bu isteğini nasıl karşıladı?", "Garip buldular ve nedenini sordular.", ["Gülüp hemen kabul ettiler.", "Ona kızıp meclisten ayrıldılar.", "Hiç sesini çıkarmadan dinlediler."]],
      ["Hoca'ya göre kıyamet koptuğunda dünyaya ne olacaktı?", "Dünya altüst olacaktı.", ["Dünya tamamen kararacaktı.", "Dünya sulara gömülecekti.", "Dünya durup dönmeyecekti."]],
      ["Hoca neden baş aşağı gömülmek istiyordu?", "Dünya altüst olunca kendisinin dosdoğru kalkacağını düşündüğü için", ["Dostlarını şaşırtıp onlarla şakalaşmak istediği için", "Akşehir'de böyle bir gelenek olduğu için", "Mezarında daha rahat uyuyacağına inandığı için"]]
    ],
    "Çok Gezseydi Bizim Eve de Uğrardı": [
      ["Hoca'nın evine gelen komşu kadın ne söyledi?", "Hoca'nın karısının çok gezdiğini", ["Hoca'nın eşeğinin kaybolduğunu", "Hoca'nın çok geç saatte eve döndüğünü", "Kendi kocasının hiç evde durmadığını"]],
      ["Komşu kadın, söylediğinin doğru olduğunu neye dayandırdı?", "Bunu kendi gözleriyle gördüğüne", ["Bunu mahalledekilerden duyduğuna", "Hoca'nın karısının ona anlattığına", "Bunu rüyasında gördüğüne"]],
      ["Hoca, kadının sözüne önce ne cevap verdi?", "\"Yanlışın var.\" dedi.", ["\"Haklısın.\" dedi.", "\"Bana ne!\" dedi.", "\"Sonra konuşalım.\" dedi."]],
      ["Hoca'nın son sözüyle aslında anlatmak istediği nedir?", "Karısının, evine bile uğramayacak kadar çok gezdiğini", ["Karısının evden hiç dışarı çıkmadığını", "Komşu kadının yalan söylediğini", "Karısının evde çok çalıştığını"]],
      ["Bu fıkrayı güldüren nokta hangisidir?", "Hoca'nın kadına itiraz eder gibi görünüp onu fazlasıyla doğrulaması", ["Kadının Hoca'nın evine habersiz gelmesi", "Hoca'nın kadını hiç dinlememesi", "Kadının sözünden hemen vazgeçmesi"]]
    ],
    "Allah Versin": [
      ["Dilenci seslendiğinde Hoca ne yapıyordu?", "Damda çalışıyordu.", ["Pazarda alışveriş yapıyordu.", "Eşeğine binmiş yolda gidiyordu.", "Evinde kitap okuyordu."]],
      ["Dilenci, Hoca'yı aşağı indirdikten sonra ne istedi?", "Allah rızası için sadaka", ["Bir gece kalacak yer", "Damı onarmak için iş", "Gideceği yolun tarifini"]],
      ["Hoca, dilencinin isteğini duyunca ne yaptı?", "Onu dama çıkarıp orada \"Allah versin!\" dedi.", ["Ona hemen bir miktar para verdi.", "Onu evine alıp yemek yedirdi.", "Hiç konuşmadan yeniden dama çıktı."]],
      ["Hoca'nın \"Allah versin!\" sözü burada ne anlama gelir?", "Kendisinin verecek bir şeyi olmadığı, isteği geri çevirdiği", ["Dilenciye bol para vereceği", "Dilenciyle birlikte dua etmek istediği", "Dilencinin kendisine yardım etmesini istediği"]],
      ["Hoca, cevabını vermek için dilenciyi neden yukarı çıkardı?", "Kendisini boş yere aşağı indirdiği için ona aynı şekilde karşılık vermek istediğinden", ["Damda ona bir iş vermek istediğinden", "Aşağıda kimsenin onları duymasını istemediğinden", "Yukarıdan pazarı göstermek istediğinden"]]
    ],
    "Küçük Asker": [
      ["Şiirde vatan kime benzetiliyor?", "Nineye", ["Anneye", "Öğretmene", "Kardeşe"]],
      ["Şiire göre vatan için emek çekmek kimin borcudur?", "Herkesin", ["Yalnızca askerlerin", "Yalnızca büyüklerin", "Yalnızca çocukların"]],
      ["Şair, \"Vatan için ölmek de var\" dedikten sonra küçük askerin asıl borcunun ne olduğunu söylüyor?", "Yaşamak", ["Savaşmak", "Silah taşımak", "Nöbet tutmak"]],
      ["\"Tüfek değil, vatan yarın / O omuza yüklenecek\" dizeleriyle anlatılmak istenen nedir?", "Bugünün çocukları büyüyünce vatanın sorumluluğunu taşıyacaktır.", ["Çocuklar küçük yaşta ağır yük taşımamalıdır.", "Askerlik yalnızca güçlü omuzları olanların işidir.", "Tüfek taşımak vatanı korumaktan daha zordur."]],
      ["Şaire göre küçük asker kılıcını ve kurşununu ne için saklamalıdır?", "Haksızlığa karşı durmak için", ["Av mevsimine çıkmak için", "Bayram törenlerinde atmak için", "Arkadaşlarına göstermek için"]]
    ],
    "Ağustos Böceği ile Karınca": [
      ["Şair, karıncanın hangi özelliğini kusur olarak görüyor?", "Bencil (hodgam) olmasını", ["Çok çalışkan olmasını", "Tutumlu olmasını", "Minimini olmasını"]],
      ["Ağustos böceği neden aç kalmıştı?", "Yaz boyunca çalışmayıp ötüp eğlendiği için", ["Yiyeceklerini karınca çaldığı için", "Kış çok erken bastırdığı için", "Hastalanıp yuvasından çıkamadığı için"]],
      ["Ağustos böceği karıncadan ne istedi?", "Bir lokma yiyecek", ["Kışı geçirecek bir yuva", "Yeni bir saz", "Yaz için bir iş"]],
      ["Karınca, yardım isteyen ağustos böceğine nasıl davrandı?", "Sert davrandı, onunla alay edip yardım etmedi.", ["Acıyıp yiyeceğini onunla paylaştı.", "Onu çalışması için öğüt verip evine aldı.", "Hiçbir şey söylemeden kapıyı kapattı."]],
      ["Karıncanın son sözü olan \"Yazın çalan kışın oynar.\" ne anlatır?", "Zamanında çalışmayıp eğlenen, sonra sıkıntı çeker.", ["Yazın müzik öğrenen, kışın dans etmeyi de öğrenir.", "Her mevsimin kendine göre bir eğlencesi vardır.", "Çok çalışan, kışın dinlenmeyi de hak eder."]]
    ],
    // Mehmet Âkif Ersoy (öl. 1936) ve Orhan Veli Kanık (öl. 1950) şiirleri; sorular Vikikaynak metni okunarak yazıldı (2026-12-19).
    "Küfe": [
      ["Hasan, sokaktaki küfeye neden tekme attı?", "Babası o küfenin altında çalışırken öldüğü için", ["Küfe yolunu kapatıp onu düşürdüğü için", "Annesi küfe yüzünden onu azarladığı için", "Küfe çok eskiyip kırıldığı için"]],
      ["Annesi, Hasan'ın küfeyle ne yapmasını istiyordu?", "Çalışıp annesine ve kardeşine bakmasını", ["Küfeyi satıp okul parası bulmasını", "Küfeyi babasının hatırası diye saklamasını", "Küfeyi komşunun geline vermesini"]],
      ["Anlatıcıya göre asıl ayıp olan hangisidir?", "Eli ayağı tutarken dilencilik etmek", ["Küçük yaşta yük taşımak", "Hamallık yapıp para kazanmak", "Babasının işini sürdürmek"]],
      ["Hasan, hamal olmak yerine ne yapmak istiyordu?", "Okula gitmek", ["Asker olmak", "Dayısının yanında çalışmak", "Başka bir şehre gitmek"]],
      ["Şiirin sonunda, okuldan çıkan çocukların yanından küfesiyle geçen Hasan'ı görmek anlatıcıya ne hissettirir?", "Okuyamayan yetim çocuk için derin bir acıma", ["Hasan'ın çalışkanlığı için büyük bir sevinç", "Okuldan çıkan çocuklara karşı bir öfke", "Sözünü dinlemeyen Hasan'a karşı kızgınlık"]]
    ],
    "Seyfi Baba": [
      ["Anlatıcı, Seyfi Baba'nın hasta olduğunu nasıl öğrendi?", "Oğlu sabah geçerken eve haber vermişti.", ["Komşu kadın akşam kapıya gelip söyledi.", "Yolda karşılaştığı bekçiden duydu.", "Seyfi Baba ona bir mektup yollamıştı."]],
      ["Anlatıcının Seyfi Baba'ya gittiği gece hava ve yol nasıldı?", "Yağmur yağıyordu, yol çamurlu ve karanlıktı.", ["Kar yağıyordu, bütün yollar buz tutmuş ve kaygandı.", "Hava açıktı, ay yolu aydınlatıyordu.", "Rüzgâr esiyordu ama yol kupkuruydu."]],
      ["Seyfi Baba nasıl hastalanmıştı?", "Mehmed Ağa'nın akan damını aktarırken soğuk alarak", ["Pazardan ağır yük taşırken düşüp yaralanarak", "Oğlunu ararken gece yağmurda yolda kalıp üşüyerek", "Komşusunun evinde bozuk yemek yiyerek"]],
      ["Seyfi Baba, yetmiş beşini geçtiği hâlde neden çalışmak istiyor?", "Kimseye el açmadan ekmeğini kendisi kazanmak için", ["Doktor ona çalışmasını söylediği için", "Evde oturmaktan çok sıkıldığı için", "Mehmed Ağa'ya olan borcunu ödemek için"]],
      ["Şiirin son dizesi \"Ya hamiyyetsiz olaydım, ya param olsa idi!\" ne anlatır?", "Yardım etmek isteyip de parası olmamanın acısını", ["Para biriktirmediği için yaşlılığında kendine kızdığını", "Seyfi Baba'nın ona teşekkür etmediğine kırıldığını", "Bir daha kimseye yardım etmeyeceğini"]]
    ],
    "Bedava": [
      ["Şiire göre aşağıdakilerden hangisi bedava DEĞİLDİR?", "Peynir ekmek", ["Hava", "Bulut", "Yağmur çamur"]],
      ["Şiir hangi dizeyle başlayıp aynı dizeyle biter?", "Bedava yaşıyoruz, bedava.", ["Hava bedava, bulut bedava;", "Dere tepe bedava;", "Esirlik bedava;"]],
      ["\"Otomobillerin dışı, / Sinemaların kapısı, / Camekânlar bedava\" dizeleri neyi anlatır?", "Yoksul insan bunlara ancak dışarıdan bakabilir.", ["Otomobiller ve sinemalar şehirde herkese ücretsizdir.", "Camekânlardaki her şey çok ucuza satılır.", "Şehirde gezmek için para gerekmez."]],
      ["\"Peynir ekmek değil ama / Acı su bedava\" dizeleriyle ne vurgulanıyor?", "En temel yiyecek bile parayla alınır.", ["Peynir ekmek sağlığa zararlıdır.", "Su içmek, peynir ekmek yemekten daha sağlıklıdır.", "Herkesin evinde peynir ekmek vardır."]],
      ["\"Kelle fiyatına hürriyet, / Esirlik bedava\" dizeleri ne anlatır?", "Özgürlük çok pahalıya, esaret kolayca gelir.", ["Hürriyet her yerde ucuza satılır.", "Esir olmak insana kolayca para ve rahatlık kazandırır.", "Hayvan pazarında fiyatlar yüksektir."]]
    ],
    "Gemilerim": [
      ["Şairin gemileri nerededir?", "Elifbasının yapraklarında", ["Boğaz'da, Kız Kulesi'nin hemen önünde", "Limanda, demir atmış", "Bir resim çerçevesinde"]],
      ["Gemiler neyle çizilmiştir?", "Kurşun kalemle", ["Sulu boyayla", "Mürekkepli kalemle", "Tebeşirle"]],
      ["Şiire göre gemiler nereye gider?", "Yamyamların memleketlerine", ["Kız Kulesi'ne", "Okyanusun ortasındaki ıssız bir adaya", "Kuzey kutbuna"]],
      ["Şiirdeki \"elifba\" sözcüğü ne demektir?", "Okumayı öğreten alfabe kitabı", ["Gemilerin yük boşalttığı büyük bir liman", "Yelkenli bir gemi türü", "Bir çeşit kırmızı bayrak"]],
      ["Bu şiir en çok neyi anlatır?", "Bir çocuğun defterine çizdiği gemilerle hayal kurmasını", ["Bir denizcinin uzak ülkelere yaptığı uzun ve zor yolculuğu", "Kız Kulesi'nin nasıl yapıldığını", "Savaşa giden gemilerin hikâyesini"]]
    ],
    "Deniz": [
      ["Şair, geçen kayıkların ne yüklü olduğunu söylüyor?", "Karpuz", ["Balık", "Odun", "Kavun"]],
      ["Şairin kayıklara \"pencereye hiç bakmadan\" ne taşıdıklarını bilmesi neyi gösterir?", "Bu yeri ve oradaki hayatı çok iyi tanıdığını", ["Kayıkçılarla her sabah iskelede uzun uzun konuştuğunu", "Gözlerinin iyi görmediğini", "Denizi hiç sevmediğini"]],
      ["Denizin \"aynasını odamın tavanında dolaştırması\" aslında nedir?", "Sudan yansıyan ışığın tavanda oynaşması", ["Odadaki aynanın düşüp kırılması", "Tavandan yağmur suyu damlaması", "Kayıkların gölgesinin odanın duvarına vurması"]],
      ["Şiirde denize insana ait hangi özellik verilmiştir?", "Birini kızdırmaktan hoşlanması", ["Kayıklara karpuz yükleyip kıyıya taşıması", "Yosun gibi kokması", "Sahile dalyan direkleri çekmesi"]],
      ["Yosun kokusu ve dalyan direkleri sahilde yaşayan çocuklara neden hiçbir şey hatırlatmaz?", "Bunların içinde yaşadıkları için onlara alışkındırlar.", ["Çocuklar o sahile ilk kez geldikleri için denizi tanımazlar.", "Yosun kokusu çocuklara hoş gelmez.", "Dalyan direkleri çok uzaktadır."]]
    ],
    "Anlatamıyorum": [
      ["Şair, ağlarsa sesinin nerede duyulup duyulmayacağını soruyor?", "Mısralarında", ["Şarkılarında", "Mektuplarında", "Odasında"]],
      ["Şiirdeki \"kifayetsiz\" sözcüğü ne demektir?", "Yetersiz", ["Güzel", "Gereksiz", "Sessiz"]],
      ["Şair, \"bu derde düşmeden önce\" neyi bilmiyordu?", "Şarkıların güzel, kelimelerin yetersiz olduğunu", ["Gözyaşlarının ellerle silinebildiğini", "Mısra yazmanın şarkı söylemekten kolay olduğunu", "Kimsenin onu dinlemediğini"]],
      ["\"Bir yer var, biliyorum; / Her şeyi söylemek mümkün; / Epeyce yaklaşmışım\" dizeleri neyi anlatır?", "Söylemek istediğine çok yaklaştığını ama varamadığını", ["Aradığı yeri sonunda bulup oraya vardığını", "Artık her şeyi anlatabildiğini", "Bir yolculuğa çıkmaya karar verdiğini"]],
      ["Şiirin ana duygusu hangisidir?", "Duygularını sözle tam anlatamamanın çaresizliği", ["Yeni bir şarkı öğrenmenin verdiği büyük sevinç ve coşku", "Uzak bir yere duyulan merak", "Haksızlığa uğramanın verdiği öfke"]]
    ],
    // Tevfik Fikret (öl. 1915); sorular Vikikaynak metni okunarak yazıldı (2026-12-23).
    "Han-ı Yağma": [
      ["Şiirin başlığındaki \"Han-ı Yağma\" sözüne en yakın anlam hangisidir?", "Yağma sofrası", ["Yolcu hanı", "Bayram yemeği", "Hasat zamanı"]],
      ["Şair, \"Yiyin efendiler yiyin\" diye kimlere sesleniyor?", "Ülkenin varlığını kendi çıkarı için tüketenlere", ["Sofraya davet ettiği aç ve yoksul insanlara", "Düğüne gelen konuklara", "Çalışıp emeğiyle kazananlara"]],
      ["Şair \"Yiyin, doyunca, tıksırınca, çatlayıncaya kadar yiyin!\" derken ne yapıyor?", "Alay ederek onları eleştiriyor.", ["Onlara gerçekten afiyet diliyor.", "Onları cömertlikleri için övüyor.", "Kendisini de sofraya çağırmalarını istiyor."]],
      ["\"Hemen yutun düşünmeyin haramını, helalini\" dizesinde eleştirilen davranış hangisidir?", "Hak hukuk gözetmeden her şeye el koymak", ["Yemeği çok hızlı yemek", "Sofrada konuşmadan oturmak", "Misafire yemek ikram etmemek"]],
      ["\"Yarın bakarsınız söner bugün çıtırdayan ocak!\" dizesi neyi anlatır?", "Bu yağma düzeninin sonsuza dek sürmeyeceğini", ["Kışın odunun hızla tükendiğini", "Yemeğin soğumadan yenmesi gerektiğini", "Ocağı yakmanın tehlikeli olduğunu"]]
    ],
    // Ahmet Haşim (öl. 1933); sorular Vikikaynak metni okunarak yazıldı (2026-12-28).
    "Merdiven": [
      ["Şiirde merdivenden nasıl çıkılacağı söyleniyor?", "Ağır ağır", ["Koşarak ve sevinçle", "Şarkı söyleyerek", "Hiç durmadan, hızla"]],
      ["Şiirde iki kez tekrarlanan \"Kızıl havaları seyret ki akşam olmakta\" dizesi hangi zamanı anlatır?", "Gün batımını, akşamın gelişini", ["Sabahın erken saatlerini", "Gece yarısının karanlığını ve sessizliğini", "Öğle vaktini"]],
      ["\"Eteklerinde güneş rengi bir yığın yaprak\" dizesine göre şiirde hangi mevsimin havası sezilir?", "Sonbahar", ["İlkbahar", "Yaz", "Kış"]],
      ["\"Sular sarardı\", \"kanlı bülbüller\", \"Neden tunca benziyor mermer?\" gibi dizelerde şair en çok neyi kullanıyor?", "Akşam ışığının renklerini", ["Kahramanların konuşmalarını", "Bir savaşın olaylarını", "Şehrin seslerini"]],
      ["\"Bu bir lisân-ı hafîdir ki ruha dolmakta\" dizesine göre akşam insana nasıl seslenir?", "Sözsüz, gizli bir dille ruha seslenir.", ["Yüksek sesle bağırarak insanları uyarır.", "Mektuplar ve yazılar gönderir.", "Hiçbir duygu uyandırmaz."]]
    ],
    "Bir Günün Sonunda Arzu": [
      ["Şiirin ilk bölümünde şair, yorgun gözlerinin önünde neyin göründüğünü söylüyor?", "Güller gibi beliren şafağın", ["Denizde batan bir geminin", "Karla kaplı dağların", "Kalabalık ve gürültülü bir şehrin"]],
      ["\"Gün doğdu yazık arkalarından!\" dizesinde şairin duygusu nedir?", "Günün doğmasından üzüntü duyar.", ["Güneşin doğuşuna çok sevinir.", "Gün doğunca rahatlar ve güler.", "Sabahı sabırsızlıkla bekler."]],
      ["\"Altın kulelerden yine kuşlar / Tekrârını ömrün eder i'lân\" dizelerinde kuşların her gün yeniden görünmesi neyi duyurur?", "Hayatın aynı biçimde tekrarlanıp durduğunu", ["Baharın geldiğini ve kışın artık bittiğini", "Bir savaşın bittiğini", "Kuşların göç ettiğini"]],
      ["Son bölümde \"Akşam, yine akşam, yine akşam\" dizesinin tekrar edilmesi neyi vurgular?", "Akşamın şair için büyüleyici ve vazgeçilmez oluşunu", ["Şairin akşamdan korkup ondan kaçmak istemesini", "Günlerin çok kısa geçtiğini", "Akşam yemeğinin geciktiğini"]],
      ["Şiirin başlığındaki \"arzu\" son dizede söylenir. Şairin isteği nedir?", "Akşamüstü göllerde bir kamış olmak", ["Altın bir kulede yaşamak", "Kuşlar gibi uzak ülkelere uçup gitmek", "Sabahı uyanık karşılamak"]]
    ],
    // Mehmet Âkif Ersoy (öl. 1936); sorular Vikikaynak metni (Sayfa: …pdf) okunarak yazıldı (2026-12-30).
    "Çanakkale Şehitlerine": [
      ["Şiirin başındaki \"«Âsım»dan bir parça\" notu neyi gösterir?", "Âsım adlı uzun eserden alındığını", ["Şiiri Âsım adlı bir askerin yazdığını", "Şiirin Âsım adlı bir köyde geçtiğini", "Şiirin yarım kalmış bir taslak olduğunu"]],
      ["\"Eski dünyâ, yeni dünyâ, bütün akvâm-ı beşer, / Kaynıyor kum gibi\" dizelerinde anlatılan nedir?", "Dünyanın dört bir yanından gelen kalabalık düşman orduları", ["Boğaz'dan geçen ticaret gemileri", "Kumsalda dinlenen yorgun askerler", "Mehmetçiğe yardıma koşan dost milletler"]],
      ["\"Alınır kal'a mı göğsündeki kat kat iman?\" dizesine göre Mehmetçiği yenilmez kılan nedir?", "Göğsündeki sarsılmaz iman", ["Çelik tabyaları ve siperleri", "Sayısız uçağı ve topu", "Denizdeki büyük donanması"]],
      ["\"Bir hilâl uğruna yâ Rab, ne güneşler batıyor!\" dizesinde \"güneşler\" kimleri anlatır?", "Şehit düşen genç askerleri", ["Akşam batan güneşi", "Gökteki parlak yıldızları", "Düşman ordusunun komutanlarını"]],
      ["\"'Gömelim gel seni tarihe.' desem, sığmazsın.\" dizesiyle şair ne söylemek istiyor?", "Şehidin büyüklüğünü tarih bile anlatmaya yetmez.", ["Şehitlerin adları tarih kitaplarında yazılı değildir.", "Çanakkale'de şehitlere yetecek mezar yeri yoktur.", "Tarih bu savaşı zamanla unutup gidecektir."]]
    ],
    // Mehmet Âkif Ersoy (öl. 1936): Kocakarı ile Ömer ve Bayram (Safahat, Birinci Kitap, 1911); sorular Vikikaynak metni okunarak yazıldı (2027-01-02).
    "Kocakarı ile Ömer": [
      ["Şiirde olayı anlatan kişi kimdir?", "Halife Ömer'le birlikte gezen sahabi Abbas", ["Çadırdaki yaşlı kadının küçük torunu", "Medine'deki zahire ambarının yaşlı bekçisi", "Şiirin ithaf edildiği Ali Ekrem Bey"]],
      ["Yaşlı kadının ocaktaki çömleğinde ne kaynıyordu?", "Yalnızca su ile çakıl taşları", ["Komşulardan aldığı bir avuç un", "Tarladan topladığı otlar ve kökler", "Son kalan tavuğun eti"]],
      ["Abbas un çuvalını taşımak isteyince Ömer neden kabul etmez?", "Halkın sorumluluğu halife olarak kendisine ait olduğu için", ["Abbas'ın yorgun olduğunu ve dinlenmesi gerektiğini düşündüğü için", "Çuvalın aslında hiç de ağır olmadığını düşündüğü için", "Kadının kendisini tanıyıp teşekkür etmesini istediği için"]],
      ["\"Kenâr-ı Dicle'de bir kurt aşırsa bir koyunu, / Gelir de adl-i İlâhî sorar Ömer'den onu!\" dizelerinde anlatılan düşünce hangisidir?", "Yönetici, ülkesindeki en küçük haksızlıktan da sorumludur.", ["Dicle kıyısındaki kurtlar halka büyük zarar vermektedir.", "Çobanlar koyunlarını gece boyunca iyi korumamaktadır.", "Ömer'in Dicle kıyısında büyük bir koyun sürüsü vardır."]],
      ["Şiirin sonunda yaşlı kadın için ne yapılır?", "Her ay gelip alacağı bir nafaka bağlanır.", ["Medine'de büyük bir ev hediye edilir.", "Torunları saraya hizmetçi olarak alınır.", "Halifeye beddua ettiği için cezalandırılır."]]
    ],
    "Bayram": [
      ["Şiire göre bayramın birinci günü hava nasıldı?", "Biraz bozuk, elverişsizdi.", ["Güneşli ve çok sıcaktı.", "Karlı ve fırtınalıydı.", "Tam bir bahar havasıydı."]],
      ["Fatih'teki kocaman çadırın önünde çoluk çocuk ne için sıra bekler?", "İnsan suratlı bir canavarı görmek için", ["Ünlü bir hokkabazın gösterisini izlemek için", "Bedava dağıtılan bayram şekerini almak için", "Bayram namazı için camiye girmek için"]],
      ["Şaire göre bayram yerindeki eğlence en çok kimlerin tarafındaydı?", "Çocukların", ["Dedelerin ve ninelerin", "Satıcıların ve esnafın", "Kömür çeken devecilerin"]],
      ["Yaşlı kadının koltuğundaki kız neden ağlıyordu?", "Yetim olduğu ve salıncağa binmek istediği için", ["Kalabalıkta annesini kaybettiği için", "Yeni bayramlığı kirlenip yırtıldığı için", "Salıncaktan düşüp bir yeri acıdığı için"]],
      ["Şiirin sonu en çok hangi düşünceyi öne çıkarır?", "Yetim bir çocuğu sevindirmenin güzelliğini", ["Bayram yerlerinin çocuklar için tehlikeli olduğunu", "Salıncakçıların yalnızca para peşinde koştuğunu", "Kalabalıktan uzak durmanın gerekli olduğunu"]]
    ],
    "Bülbül (Mehmet Âkif Ersoy)": [
      ["Şiirin başında şair nasıl bir ruh hâlindedir?", "Dünyaya küskün, bunalmış", ["Neşeli ve umut dolu", "Yorgun ama çok mutlu", "Meraklı ve heyecanlı"]],
      ["Issız ve karanlık vadide şairin daldığı derin sessizliği ne bozar?", "Bir bülbülün yanık ötüşü", ["Bir çobanın kaval sesi", "Köyden gelen çocuk sesleri", "Bir derenin şırıltısı"]],
      ["Şair bülbüle \"Kıyametler koparmak neydi, ey bülbül, nedir derdin?\" diye neden sorar?", "Her şeyi olan bülbülün neden ağladığını anlamaz.", ["Bülbülün sesi köylüleri uyandırdığı için ona kızar.", "Bülbülün bir kafeste tutsak olduğunu düşünür.", "Bülbülün kış gelince göç edeceğini bilir."]],
      ["Şaire göre matem kimin hakkıdır?", "Şairin; çünkü yurdu çiğnenmiştir.", ["Bülbülün; çünkü eşini kaybetmiştir.", "Köylülerin; çünkü ürünleri kurumuştur.", "Hiç kimsenin; çünkü her şey yolundadır."]],
      ["\"Bugün bir hân u mansız serseriyim öz diyarımda!\" dizesiyle şair ne anlatıyor?", "Vatanında yurtsuz kalmış gibi olduğunu", ["Uzak ülkeleri gezmek istediğini", "Köyde rahat bir ev bulduğunu", "Şehirde çok sayıda evi olduğunu"]]
    ],
    // İbrahim Şinâsî (öl. 1871) ve Ziya Paşa (öl. 1880); sorular Vikikaynak metni okunarak yazıldı (2026-12-31).
    "Münâcât (İbrahim Şinâsî)": [
      ["Şiirin başlığına ve beyitlerine göre şair ne yapıyor?", "Allah'a yakarıyor, O'nun yüceliğini anlatıyor", ["Bir hükümdarın zaferlerini övüyor", "Uzaktaki sevgilisine özlemini anlatıyor", "Vatanın kurtuluşu için savaşa çağırıyor"]],
      ["\"Varlığın bilme ne hâcet küre-i âlem ile / Yeter isbâtına halk ettiği bir zerre bile\" beytine göre hangisi doğrudur?", "Allah'ın varlığını anlamaya yarattığı en küçük şey bile yeter.", ["Allah'ın varlığını anlamak için bütün dünyayı gezmek gerekir.", "Küçük şeyler önemsizdir, yalnızca büyüklere bakılmalıdır.", "Evrendeki bütün zerreleri saymak insanın asıl görevidir."]],
      ["\"Göremez zâtını mahlûkunun âdî nazarı / Hisseder nûrunu amma ki basiret basarı\" beytinde ne anlatılıyor?", "Allah sıradan gözle görülmez ama gönül gözüyle hissedilir.", ["Allah'ı her insan kendi gözüyle açıkça görebilir.", "Işık yalnızca güneşten gelir, başka bir kaynağı yoktur.", "Gönül gözü olanlar bile hiçbir şeyi hissedemez."]],
      ["\"Ey Şinâsî içimi havf-ı İlâhî dağlar / Sûretim gerçi güler kalb gözüm kan ağlar\" beytinde şair hangi duygusunu anlatıyor?", "Yüzü gülse de içinin Allah korkusuyla yandığını", ["Her şeyden memnun ve çok mutlu olduğunu", "Arkadaşlarına duyduğu öfkeyi gizlediğini", "Gözündeki bir hastalık yüzünden acı çektiğini"]],
      ["Şiirin son beyitlerinde (\"Beni afvetmeğe fazl-ı ilâhîsi yeter\") şair hangi düşünceye varıyor?", "Günahı çok olsa da Allah'ın affından umut kesmiyor.", ["Günahlarının asla affedilmeyeceğine inanıyor.", "Tövbe etmenin hiçbir işe yaramadığını söylüyor.", "Allah'ın cömertliğinin bir gün biteceğini düşünüyor."]]
    ],
    "Şiir ve İnşâ": [
      ["Yazara göre Necâtî, Bâkî ve Nef'î divanlarındaki kaside ve gazeller neden \"Osmanlı şiiri\" değildir?", "İran ve Arap şiirini taklit eden melez eserler oldukları için", ["Aruz yerine hece ölçüsüyle yazıldıkları için", "İçlerinde hiç kafiye kullanılmadığı için", "Yalnızca musiki eşliğinde okunabildikleri için"]],
      ["Yazara göre \"bizim tabiî olan şiirimiz\" nerede yaşamaktadır?", "Halk arasında: deyiş, üçleme, kayabaşı gibi nazımlarda", ["Saray şairlerinin divanlarında ve kasidelerinde", "Fransız şairlerinden yapılan çevirilerde", "Medreselerde okutulan Arapça kitaplarda"]],
      ["Düstûr'u Arapçaya çevirmeye çalışan kişinin başından geçenlerle yazar neyi göstermek istiyor?", "Resmî yazıların dili, bilenlerin bile anlayamayacağı kadar ağırdır.", ["Arapça, Türkçeden çok daha zor öğrenilen bir dildir.", "Tunus'un o yıllarda kanunlara hiç ihtiyacı yoktu.", "Çevirmenler işlerini çoğu zaman özensiz yaparlar."]],
      ["Yazara göre Fransa ve İngiltere'de halk, kanuna aykırı davranan memurdan neden hemen davacı olabiliyor?", "Kanunlar halkın anladığı dilde yazılıp duyurulduğu için", ["Orada memur sayısı çok az olduğu için", "Halkın hepsi hukuk eğitimi aldığı için", "Memurlar halka karşı daha sert olduğu için"]],
      ["Yazının sonunda yazar, şiir ve yazıdaki bu kötülüğü gidermek için ne öneriyor?", "Tabiata uymayı, yani doğal ve rahat yazmayı", ["Arapça ve Farsçayı daha çok öğrenmeyi", "Her mektubu birkaç kez temize çekmeyi", "Yazıları yalnızca kâtiplere yazdırmayı"]]
    ],
    // Tevfik Fikret (öl. 1915); sorular Vikikaynak metni okunarak yazıldı (2026-12-29).
    "Ramazan Sadakası": [
      ["Şiirin \"Köprü'de\" alt başlığına göre olay nerede geçer?", "Bir köprünün üzerinde", ["Bir caminin avlusunda", "Kalabalık bir pazar yerinde", "Bir okulun bahçesinde"]],
      ["Dilenen çocuk geçenlerden yardım isterken hangi zamanı hatırlatır?", "Mübarek bir ramazan akşamı olduğunu", ["Bayram sabahı olduğunu", "Kendi doğum günü olduğunu", "Okulların o gün açıldığını"]],
      ["Varlıklı ve itibarlı kişiler çocuğa nasıl davranır?", "Kirli, yırtık sesinden tiksinip geçip giderler.", ["Durup ona sıcak bir yemek ve biraz para verirler.", "Onu kendi evlerine götürüp ısıtırlar.", "Onunla birlikte köprüde beklerler."]],
      ["Şiirde tekrar edilen \"Soğuk, soğuk...\" sözü neyi vurgular?", "Çocuğun bu soğukta harap olacağını", ["Geçenlerin buz gibi bir içecek istediğini", "Kışın sevinçle beklendiğini", "Denizin buz tutup donduğunu"]],
      ["Son bölümde şair, \"verin, susturun şu hasta sesi!\" diyerek kime ne söyler?", "Varlıklılara, artık çalışamayacak bu çocuğa yardım etmelerini", ["Çocuğa, köprüden hemen gidip evine dönmesini", "Yağmura ve rüzgâra, biraz olsun dinmelerini", "Gemicilere, köprüyü kalabalıktan kurtarmalarını"]]
    ],
    // Tevfik Fikret (öl. 1915): Öksüz ve Verin Zavallılara!; sorular Vikikaynak metni okunarak yazıldı (2027-01-01).
    "Öksüz": [
      ["Çocuk, \"Öksüz nedir?\" sorusunu neden sorar?", "Hocası derste öksüz kalacak bir çocuktan söz ettiği için", ["Bir kitapta bu sözcüğü okuyup anlamadığı için", "Arkadaşları ona bu sözcükle takıldığı için", "Annesi ona bir masal anlattığı için"]],
      ["Hocaefendi derste öğrencilerden ne yapmalarını ister?", "Hasta kadın ve çocuğu için dua etmelerini", ["Kadının kulübesini onarmalarını", "Çocuğa oyuncak götürmelerini", "Okul yolunu değiştirmelerini"]],
      ["Çocukla konuşan kişi kimdir?", "Onu annesi gibi büyüten halası", ["Uzaklardan dönen babası", "Okuldaki hocaefendi", "Komşudaki hasta kadın"]],
      ["Şiire göre çocuğun babası neden yanında değildir?", "Asker olduğu için uzak yerlerde", ["Başka bir şehirde çalıştığı için", "Hastanede yattığı için", "Denize açılan bir gemide olduğu için"]],
      ["Şiirin sonundaki \"Vatan, öksüzler anası\" sözüyle ne anlatılıyor?", "Vatan, kimsesiz kalanları da bağrına basan bir anadır.", ["Öksüz çocuklar başka ülkelere gönderilmelidir.", "Vatan, yalnızca anası babası olanları korur.", "Öksüzler büyüyünce mutlaka asker olmalıdır."]]
    ],
    "Rübâb-ı Şikeste/Verin Zavallılara!": [
      ["Şiirin başında nasıl bir manzara anlatılıyor?", "Depremle yıkılmış, çatıları çökmüş bir köy", ["Selde sular altında kalmış bir kasaba", "Savaşta yakılmış büyük bir şehir", "Kuraklıktan kurumuş tarlalar"]],
      ["Şaire göre bu acı manzarayı görünce hangi yürek sızlamaz?", "Hiçbiri; kaba ve inançsız olanınki bile sızlar.", ["Yalnızca o köyde yaşamamış olanlarınki", "Yalnızca zengin ve rahat insanlarınki", "Depremi daha önce görmüş olanlarınki"]],
      ["Şair, okuyucudan bu manzarayı nasıl düşünmesini ister?", "Vatanın soğuk bir köşesinde, karla örtülmüş olarak", ["Sıcak bir yaz gününde, güneş altında", "Uzak ve yabancı bir ülkede olmuş gibi", "Yıllar önce olmuş ve unutulmuş gibi"]],
      ["\"Yabancı gözlere göstermesin sefâletini\" dizesi felaketzedeler hakkında ne söylüyor?", "Acılarını içlerinde saklayıp dışarıya belli etmezler.", ["Yabancılardan yardım almak için beklerler.", "Köylerini bırakıp uzaklara göç ederler.", "Yaşadıkları felaketi çabucak unuturlar."]],
      ["Şiirin sonunda şair okuyucudan ne istiyor?", "Dullara, yetimlere ve yıkımdan kurtulanlara yardım etmesini", ["Depremin nedenlerini araştırıp öğrenmesini", "Köyü terk edip şehre yerleşmesini", "Bu acıyı hiç düşünmeden yaşamasını"]]
    ],
    "Ferdâ": [
      ["Şiirin alt başlığına göre şair kime sesleniyor?", "Bugünün gençlerine", ["Yaşlı dedelere", "Savaştaki askerlere", "Okulun öğretmenlerine"]],
      ["Şair \"Zümrüd bakışlı, inci şetâretli kızcağız\" diye kimi anlatıyor?", "Vatanı", ["Kendi küçük kızını", "Bir masal kahramanını", "Sınıftaki bir öğrenciyi"]],
      ["\"Bir şey senin değil, sana ferdâ vedîadır\" dizesiyle şair ne demek istiyor?", "Gelecek gençlere bir emanettir, bunun hesabı sorulacaktır.", ["Gençler her şeye sahiptir, istediklerini yapabilir.", "Geçmiş tümüyle unutulmalı, geleceğin önemi yoktur.", "Gençlerin hiçbir sorumluluğu yoktur, yalnızca eğlenmelidir."]],
      ["\"Yükselmeyen düşer: ya terakkî, ya inhitât!\" dizesine göre hangisi doğrudur?", "İlerlemeyen geriler, yerinde saymak olmaz.", ["En güvenli yol yerinde durmaktır.", "Düşmek kaçınılmazdır, çalışmak boşunadır.", "Yalnızca göğe bakmak yeterlidir."]],
      ["Şiirin son dizesinde gençlere verilen öğüt nedir?", "Durmadan çalışmak", ["Dinlenip beklemek", "Geçmişi özlemek", "Başkalarının işini izlemek"]]
    ],
    // Namık Kemal (öl. 1888); sorular Vikikaynak metni okunarak yazıldı (2026-12-27).
    "Vatan Şarkısı": [
      ["\"Âmâlimiz efkârımız ikbâl-i vatandır\" dizesine göre şiirdeki \"biz\"in en büyük amacı nedir?", "Vatanın yükselmesi ve mutluluğu", ["Savaştan uzak, sakin bir hayat sürmek", "Uzak ülkeleri gezip görmek", "Çok zengin olup rahat yaşamak"]],
      ["\"Serhadimize kal'a bizim hâk-i bedendir\" dizesinde anlatılmak istenen hangisidir?", "Sınırın kalesi, vatan için feda edilen bedenlerimizdir.", ["Sınırlara taştan, yüksek ve sağlam kaleler yapılmalıdır.", "Sınır boylarındaki boş topraklar mutlaka işlenmelidir.", "Kalelerde asker yerine köylüler yerleşip oturmalıdır."]],
      ["Her bölümün sonunda tekrarlanan \"Gavgâda şehâdetle bütün kâm alırız biz\" dizesi neyi vurgular?", "Vatan için canını vermekten çekinmemeyi", ["Savaşın bir an önce bitmesini istemeyi", "Sorunları kavga etmeden, konuşarak çözmeyi", "Yalnızca ganimet için savaşa girmeyi"]],
      ["\"Fıtrat değişir sanma! Bu kan yine o kandır\" dizesiyle şair ne söylemek istiyor?", "Bugünkü neslin de atalarının cesaretini taşıdığını", ["İnsanların zamanla huy ve karakterce tamamen değiştiğini", "Ataların yaptıklarının artık tamamen unutulduğunu", "Savaşlarda her zaman çok kan döküldüğünü"]],
      ["\"Dünyâda ne bulduk ki ölümden de kaçılsın\" dizesinde hangi duygu baskındır?", "Vatan uğruna ölümden korkmama", ["Ölümden korkup saklanma isteği", "Dünyanın güzelliklerine hayranlık", "Savaşın bitmesine duyulan sevinç"]]
    ],
    "Hürriyet Kasidesi": [
      ["İlk beyitte (\"Görüp ahkâm-ı asrı münharif sıdk u selametten / Çekildik izzet ü ikbal ile bab-ı hükûmetten\") şair neyi anlatıyor?", "Yönetimi doğruluktan sapmış bulup onuruyla görevden çekildiğini", ["Devlette yüksek bir göreve atanıp bundan büyük onur duyduğunu", "Hükûmetin adaletinden ve doğruluğundan çok memnun olduğunu", "Ticaret yapmak için ailesiyle uzak bir yola çıktığını"]],
      ["\"Hakir olduysa millet şanına noksan gelir sanma / Yere düşmekle cevher sakıt olmaz kadr ü kıymetten\" beytinde millet neye benzetiliyor?", "Yere düşse de değerini yitirmeyen değerli bir taşa", ["Yuvasını ve yavrularını kaybetmiş bir kuşa", "Kökü kurumuş, yaprakları dökülmüş yaşlı bir ağaca", "Sönmek üzere olan soğuk bir ocağa"]],
      ["\"Cihangirâne bir devlet çıkardık bir aşiretten\" dizesiyle şair neyi hatırlatıyor?", "Küçük bir aşiretten dünyaya hükmeden bir devlet kurulduğunu", ["Aşiretlerin her zaman devletten daha güçlü olduğunu", "Devletin bir gün yeniden küçük bir aşirete döneceğini", "Göçebe hayatın şehir hayatından daha iyi olduğunu"]],
      ["\"Ne mümkün zulm ile bidâd ile imhâ-yı hürriyet / Çalış idrâki kaldır muktedirsen âdemiyetten\" beytine göre özgürlük neden yok edilemez?", "İnsandan anlayış (idrak) koparılamadığı için", ["Özgürlük kanunlarla sonsuza dek güvence altına alındığı için", "Zalimler halka göre sayıca çok az olduğu için", "Özgürlük yalnızca savaş meydanında kazanılabildiği için"]],
      ["Son beyitte \"Uyan ey yâreli şîr-i jeyân bu hâb-ı gafletten\" diye uyanmaya çağrılan kimdir?", "Millet", ["Padişah", "Şairin kendisi", "Avcılar"]]
    ]
  };
  const KITAP_SORU = Object.assign({}, YEREL_SORU, VK_SORU, window.KITAP_SORU || {});
  const KART_SORU = {
    Şiir: ["Şiir neyi anlatıyor? (konusu)", "En çok beğendiğin dize hangisi? Neden?", "Şiir sende hangi duyguyu uyandırdı?"],
    Fıkra: ["Fıkrada kimler var, olay nerede geçiyor?", "Fıkrayı güldüren nokta ne?", "Bu fıkra bize hangi dersi veriyor?"],
    _: ["Olay nerede geçiyor, kimler var?", "En önemli olay neydi, sonunda ne oldu?", "Yazar bize ne anlatmak istiyor? (ana fikir)", "Sen kahramanın yerinde olsaydın ne yapardın? (isteğe bağlı)"]
  };
  const OZ = [["😕", "Pek anlamadım"], ["🙂", "Çoğunu anladım"], ["😃", "Tamamen anladım"]];
  const anlamaOzet = (d) => d.anlama != null ? `🧠 Anlama: %${d.anlama}` : d.kart ? `📝 Okuma kartı dolu · ${OZ[(d.kart.oz || 2) - 1][0]} ${OZ[(d.kart.oz || 2) - 1][1]}` : "";
  function anlamaAc(t, geri) {
    const k = vkv(), d = k.vk[t], e = katalog[t] || { ad: t, yazar: "" }; if (!d) return geri();
    const Q = KITAP_SORU[t];
    if (Q && Q.length && d.anlama == null) return ac((el) => anlamaTesti(el, t, geri), "Anladım mı?", geri);
    ac((el) => okumaKarti(el, t, geri), "Okuma kartı", geri);
  }
  function anlamaTesti(el, t, geri) {
    const k = vkv(), d = k.vk[t], e = katalog[t] || { ad: t }, Q = karistir(KITAP_SORU[t]).slice(0, 5).map(([s, dg, y]) => ({ s, dg, sec: karistir([dg, ...y]) }));
    let n = 0, dog = 0; const yanlis = [];
    el.innerHTML = `<h3>🧠 ${esc(e.ad)} — Anladım mı?</h3><p class="oa-not">Esere geri bakmadan cevapla.</p><div id="vkQ"></div>`;
    const soru = () => {
      const kutu = el.querySelector("#vkQ"); if (!kutu) return;
      if (n >= Q.length) {
        d.anlama = Math.round((dog / Q.length) * 100); d.anlamaT = bugun(); kaydet();
        kutu.innerHTML = `<div class="oa-sonuc"><div style="font-size:46px">${d.anlama >= 80 ? "🌟" : d.anlama >= 60 ? "👍" : "📖"}</div><p style="font-size:20px">${dog} / ${Q.length} doğru · anlama <b>%${d.anlama}</b></p>
          <p>${d.anlama >= 80 ? "Harika! Eseri dikkatle okumuşsun." : d.anlama >= 60 ? "İyi! Kaçırdığın ayrıntılar var; aşağıya bak." : "Bazı yerler kaçmış. Kısa bir eserse bir kez daha okumak anlamayı en çok artıran yoldur."}</p>
          ${yanlis.length ? `<div class="kt-kitap" style="text-align:left"><b>Doğru cevaplar</b>${yanlis.map(([s, dg]) => `<small>• ${esc(s)} → <b>${esc(dg)}</b></small>`).join("")}</div>` : ""}
          <div class="vk-karar-dug"><button class="oa-btn" id="vkKartA">📝 Okuma kartını da doldur</button><button class="oa-btn ik" id="vkGeri">Tamam</button></div></div>`;
        kutu.querySelector("#vkKartA").onclick = () => ac((x) => okumaKarti(x, t, geri), "Okuma kartı", geri);
        kutu.querySelector("#vkGeri").onclick = geri; return;
      }
      const q = Q[n];
      kutu.innerHTML = `<p style="font-size:20px"><b>${n + 1}/${Q.length}.</b> ${esc(q.s)}</p><div class="oa-sec" style="grid-template-columns:1fr">${q.sec.map((x) => `<button>${esc(x)}</button>`).join("")}</div>`;
      kutu.querySelectorAll("button").forEach((b) => (b.onclick = () => {
        const ok = b.textContent === String(q.dg); if (ok) dog++; else yanlis.push([q.s, q.dg]);
        kutu.querySelectorAll("button").forEach((y) => { y.disabled = true; if (y.textContent === String(q.dg)) y.classList.add("d"); }); if (!ok) b.classList.add("y");
        n++; zam.push(setTimeout(soru, ok ? 800 : 1600));
      }));
    };
    soru();
  }
  function okumaKarti(el, t, geri) {
    const k = vkv(), d = k.vk[t], e = katalog[t] || { ad: t }, S = KART_SORU[e.tur] || KART_SORU._, eski = (d.kart && d.kart.c) || [];
    let oz = (d.kart && d.kart.oz) || 0;
    el.innerHTML = `<div class="kt-kitap"><b>📝 ${esc(e.ad)} — Okuma kartı</b><small>Esere bakmadan, kendi cümlelerinle kısaca yaz. Anlatabildiğin şeyi gerçekten anlamışsındır.</small>
      ${S.map((s, i) => `<label>${i + 1}. ${esc(s)}<textarea class="kt-in" data-k="${i}" rows="2">${esc(eski[i] || "")}</textarea></label>`).join("")}
      <p style="margin:10px 0 4px"><b>Ne kadar anladım?</b></p><div class="kt-row" id="vkOz">${OZ.map(([i, a], j) => `<button class="kt-chip ${oz === j + 1 ? "on" : ""}" data-oz="${j + 1}">${i} ${a}</button>`).join("")}</div>
      <p class="oa-not" id="vkKartU"></p><div class="kt-row"><button id="vkKartK">💾 Kaydet</button></div></div>`;
    el.querySelectorAll("[data-oz]").forEach((b) => (b.onclick = () => { oz = +b.dataset.oz; el.querySelectorAll("[data-oz]").forEach((x) => x.classList.toggle("on", x === b)); }));
    el.querySelector("#vkKartK").onclick = () => {
      const c = [...el.querySelectorAll("[data-k]")].map((x) => x.value.trim()), zorunlu = Math.min(3, S.length), u = el.querySelector("#vkKartU");
      const eksik = c.slice(0, zorunlu).findIndex((x) => wc(x) < 2);
      if (eksik >= 0) { u.textContent = `${eksik + 1}. soruya en az birkaç kelimelik bir cevap yaz.`; el.querySelectorAll("[data-k]")[eksik].focus(); return; }
      if (!oz) { u.textContent = "Son olarak ne kadar anladığını seç."; return; }
      d.kart = { c, oz, t: bugun() };
      const l = k.liste.find((x) => x.vk === t); if (l) { l.defter = l.defter || {}; if (!l.defter.tema) l.defter.tema = c[S === KART_SORU._ ? 2 : 0]; }
      isaretle(); kaydet();
      el.innerHTML = `<div class="oa-sonuc"><div style="font-size:46px">${oz === 1 ? "📖" : "🌟"}</div><p style="font-size:20px">Okuma kartın kaydedildi.</p>
        <p>${oz === 1 ? "Sorun değil! Anlamadığın yerleri bir kez daha okumak, bilmediğin kelimeleri seçip sözlükte bakmak çok işe yarar. İstersen bu eseri bir büyüğünle de konuşabilirsin." : oz === 2 ? "Güzel! Bir sonraki eserde zor yerlerde biraz yavaşlamayı dene." : "Harika! Okuduğunu kendi cümlelerinle anlatabiliyorsun."}</p>
        <div class="vk-karar-dug">${oz === 1 ? `<button class="oa-btn" id="vkTekrarOku">📖 Yeniden oku</button>` : ""}<button class="oa-btn ${oz === 1 ? "ik" : ""}" id="vkGeri">Tamam</button></div></div>`;
      const yo = el.querySelector("#vkTekrarOku"); if (yo) yo.onclick = () => { d.bitti = false; d.tekrar = (d.tekrar || 0) + 1; d.parca = 0; d.y = 0; d.yuzde = 0; kaydet(); okuyucu(t, 0, 0); };
      el.querySelector("#vkGeri").onclick = geri;
    };
  }

  // ---- Kitaplık ekranı: arama, devam edenler, raflar ----
  function kitaplik(el, ilkRaf) {
    const k = vkv(); let raf = ilkRaf || "secki", ara = "";
    const satir = (t) => {
      const e = katalog[t] || { ad: t, yazar: "" }, d = k.vk[t];
      const dur = d ? (d.bitti ? "✔ Okundu" : d.yuzde ? `%${d.yuzde}` : "") : "";
      return `<button class="vk-sat" data-ac="${esc(t)}"><span class="vk-ad">${esc(e.ad)}</span><small>${esc(e.yazar || "")}${e.tur ? " · " + esc(e.tur) : ""}${d && d.kel ? " · " + dkMetin(d.kel) : ""}${e.sinif > NO ? ` · <span class="vk-ileri">📌 ${e.sinif}. sınıftan itibaren önerilir</span>` : ""}${agirKonu(t) ? ` · <span class="vk-ileri">⚠️ ağır konu</span>` : ""}</small>${dur ? `<em class="${d.bitti ? "ok" : ""}">${dur}</em>` : ""}</button>`;
    };
    const ciz = async () => {
      const devam = devamEdenler().slice(0, 3);
      el.innerHTML = `<div class="vk-ara"><input class="kt-in" id="vkAra" type="search" placeholder="🔎 Eser ya da yazar ara…" value="${esc(ara)}" autocomplete="off"></div>
        ${devam.length && !ara ? `<h3>▶️ Okumaya devam et</h3>${devam.map(([t, x]) => `<button class="vk-devam" data-ac="${esc(t)}"><b>${esc(x.ad)}</b><small>${esc(x.yazar || "")} · %${x.yuzde} okundu</small><div class="kt-bar"><i style="width:${x.yuzde}%"></i></div></button>`).join("")}` : ""}
        <div class="vk-raflar">${[["secki", "⭐ Öne çıkanlar"], ...RAFLAR.map((r) => [r.id, r.ikon + " " + r.ad])].map(([id, ad]) => `<button class="kt-chip ${id === raf && !ara ? "on" : ""}" data-raf="${id}">${esc(ad)}</button>`).join("")}</div>
        <div id="vkListe" class="vk-liste"><p class="oa-not">Yükleniyor…</p></div>
        <p style="text-align:center"><button class="oa-btn ik" id="vkZar">🎲 Bana bir eser seç</button></p>
        <p class="oa-not">Metinler <a href="${VK}" target="_blank" rel="noopener">Vikikaynak</a>'tan (özgür kütüphane) alınır; telifi serbest eserlerdir. Açmak için internet gerekir; bir kez açtığın eser bu cihazda saklanır, sonra internetsiz de okunur. Eski yazımlı eserlerde bazı kelimeler bugünkünden farklı yazılmış olabilir. Dede Korkut hikâyeleri sitemizde sadeleştirilmiştir ve internetsiz de açılır.</p>`;
      const liste = el.querySelector("#vkListe"), inp = el.querySelector("#vkAra");
      inp.oninput = () => { ara = inp.value; clearTimeout(inp._z); inp._z = setTimeout(() => { listele(); el.querySelectorAll("[data-raf]").forEach((b) => b.classList.toggle("on", !ara && b.dataset.raf === raf)); }, 200); };
      el.querySelectorAll("[data-raf]").forEach((b) => (b.onclick = () => { raf = b.dataset.raf; ara = ""; ciz(); }));
      el.querySelector("#vkZar").onclick = async () => { const tum = await tumEserler(); const l = tum.filter((t) => !(k.vk[t] && k.vk[t].bitti)), lu = l.filter(sinifUygun); if (lu.length || l.length) eserAc(pick(lu.length ? lu : l)); };
      el.querySelectorAll("[data-ac]").forEach((b) => (b.onclick = () => eserAc(b.dataset.ac)));
      const listele = async () => {
        if (ara.trim()) {
          const q = trNorm(ara.trim()), tum = await tumEserler();
          const l = tum.filter((t) => { const e = katalog[t] || {}; return trNorm(e.ad + " " + t).includes(q) || trNorm(e.yazar).includes(q); }).slice(0, 80);
          liste.innerHTML = (l.length ? l.map(satir).join("") : `<p class="oa-not">Kitaplıkta "${esc(ara)}" bulunamadı.</p>`) + `<p style="text-align:center"><button class="oa-btn" id="vkUzak">🌐 Vikikaynak'ın tamamında ara</button></p><div id="vkUzakL"></div>`;
          liste.querySelector("#vkUzak").onclick = () => uzakAra(ara.trim(), liste.querySelector("#vkUzakL"));
        } else if (raf === "secki") {
          const gr = {}; SECKI.forEach((x) => (gr[x[2]] = gr[x[2]] || []).push(x[0]));
          // 🎯 Sınıfına önerilenler: okunmamış, önerilen sınıfı gelmiş eserler; sınıfına en yakın olanlar önce, türler karışık
          const oner = SECKI.map((x, i) => ({ t: x[0], s: x[3], tur: x[2], i })).filter((x) => x.s <= NO && !agirKonu(x.t) && !(k.vk[x.t] && k.vk[x.t].bitti) && !(k.bos && k.bos[x.t]))
            .sort((a, b) => (b.s - a.s) || (a.i - b.i));
          const secilen = []; const turSay = {};
          oner.forEach((x) => { if (secilen.length < 6 && (turSay[x.tur] || 0) < 3) { secilen.push(x.t); turSay[x.tur] = (turSay[x.tur] || 0) + 1; } });
          liste.innerHTML = (secilen.length ? `<h3>🎯 ${NO}. sınıfa önerilenler</h3><p class="oa-not">Sınıfına ve yaşına uygun, henüz okumadığın eserler. Diğer eserleri de açabilirsin; 📌 işaretliler biraz daha büyük okurlar için önerilir.</p>${secilen.map(satir).join("")}` : "") + Object.entries(gr).map(([tur, l]) => `<h3>${{ Roman: "📗 Romanlar ve uzun hikâyeler", Hikâye: "📕 Hikâyeler", Fıkra: "😄 Fıkralar", Şiir: "✒️ Şiirler" }[tur] || tur}</h3>${l.filter((t) => !(k.bos && k.bos[t])).map(satir).join("")}`).join("");
        } else {
          const r = RAFLAR.find((x) => x.id === raf);
          try {
            let l = rafEserleri(r, await rafYukle(r));
            if (!r.hepsi) { const s = new Set(SECKI.map((x) => x[0])); l = l.filter((t) => s.has(t)); }
            l.sort((a, b) => ((katalog[a].sira ?? 1e4) - (katalog[b].sira ?? 1e4)) || katalog[a].ad.localeCompare(katalog[b].ad, "tr"));
            liste.innerHTML = `<p class="oa-not">${l.length} eser</p>` + l.map(satir).join("");
          } catch (e) { liste.innerHTML = `<p class="oa-not">⚠️ Liste alınamadı (internet bağlantını kontrol et). <button class="kt-chip" id="vkTekrar">Tekrar dene</button></p>`; liste.querySelector("#vkTekrar").onclick = listele; }
        }
        liste.querySelectorAll("[data-ac]").forEach((b) => (b.onclick = () => eserAc(b.dataset.ac)));
      };
      listele();
    };
    ciz();
  }
  async function tumEserler() {
    const s = new Set(SECKI.map((x) => x[0]));
    for (const r of RAFLAR) { try { let l = rafEserleri(r, await rafYukle(r)); if (!r.hepsi) l = l.filter((t) => katalog[t] && katalog[t].sira !== undefined); l.forEach((t) => s.add(t)); } catch (e) {} }
    return [...s].filter((t) => !(vkv().bos && vkv().bos[t]));
  }
  async function uzakAra(q, kutu) {
    kutu.innerHTML = '<p class="oa-not">Aranıyor…</p>';
    try {
      const j = await vkApi({ action: "query", list: "search", srsearch: q, srnamespace: "0", srlimit: "25", srprop: "snippet" });
      const l = (j.query && j.query.search) || [];
      kutu.innerHTML = l.length ? `<p class="oa-not">Vikikaynak'taki her metin bir kitap değildir (mektup, belge, kanun da çıkabilir); açınca okuyabilirsin.</p>` + l.map((r) => `<button class="vk-sat" data-ac="${esc(r.title)}"><span class="vk-ad">${esc(r.title)}</span><small>${esc(String(r.snippet || "").replace(/<[^>]+>/g, "").slice(0, 110))}…</small></button>`).join("") : '<p class="oa-not">Sonuç bulunamadı.</p>';
      kutu.querySelectorAll("[data-ac]").forEach((b) => (b.onclick = () => { const t = b.dataset.ac; katalog[t] = katalog[t] || { ad: t, yazar: "", tur: "" }; eserAc(t); }));
    } catch (e) { kutu.innerHTML = '<p class="oa-not">⚠️ Vikikaynak\'a ulaşılamadı. İnternet bağlantını kontrol et.</p>'; }
  }

  // ---- Eseri aç: kaldığın yerden devam / baştan başla ----
  const geriKitaplik = () => ac(kitaplik, "Kitaplık", () => ac(kitap, "Kitap Okuma"));
  function eserAc(t) {
    const k = vkv(), d = k.vk[t], e = katalog[t] || { ad: t, yazar: "" };
    if (d && (d.yuzde > 0 || d.bitti)) {
      return ac((el) => {
        el.innerHTML = `<div class="vk-karar"><div style="font-size:44px">${d.bitti ? "🏆" : "📖"}</div><h2>${esc(e.ad)}</h2><p class="oa-not">${esc(e.yazar || "")}</p>
          ${d.bitti ? `<p>Bu eseri ${esc(d.bitis || "")} tarihinde bitirdin.</p><p>${anlamaOzet(d) ? esc(anlamaOzet(d)) + " · " : ""}<button class="kt-chip" id="vkAnla">${anlamaOzet(d) ? "📝 Okuma kartım" : "🧠 Anladım mı? Okuma kartını doldur"}</button></p>` : `<p>Kaldığın yer: <b>%${d.yuzde}</b>${d.top > 1 ? ` · ${d.parca + 1}. bölüm / ${d.top}` : ""}</p><div class="kt-bar" style="max-width:320px;margin:0 auto 14px"><i style="width:${d.yuzde}%"></i></div>`}
          <div class="vk-karar-dug">${d.bitti ? "" : `<button class="oa-btn" id="vkDevam">▶️ Kaldığın yerden devam et</button>`}<button class="oa-btn ik" id="vkBas">⏮️ ${d.bitti ? "Yeniden oku" : "Baştan başla"}</button></div></div>`;
        const dv = el.querySelector("#vkDevam"); if (dv) dv.onclick = () => okuyucu(t, d.parca || 0, d.y || 0);
        const an = el.querySelector("#vkAnla"); if (an) an.onclick = () => anlamaAc(t, () => eserAc(t));
        el.querySelector("#vkBas").onclick = () => { if (d.bitti) { d.bitti = false; d.tekrar = (d.tekrar || 0) + 1; } d.parca = 0; d.y = 0; d.yuzde = 0; kaydet(); okuyucu(t, 0, 0); };
      }, e.ad, geriKitaplik);
    }
    okuyucu(t, 0, 0);
  }

  // ---- Okuyucu ----
  function okuyucu(t, parcaNo, yKonum) {
    const k = vkv(), e = katalog[t] || { ad: t, yazar: "" };
    ac(async (el) => {
      el.innerHTML = `<div class="vk-yuk"><div class="vk-donen"></div><p id="vkYukM">“${esc(e.ad)}” açılıyor…</p></div>`;
      let eser;
      try { eser = await eserGetir(t, (i, n) => { const m = el.querySelector("#vkYukM"); if (m) m.textContent = `Bölümler yükleniyor: ${i} / ${n}`; }); }
      catch (err) {
        el.innerHTML = `<div class="vk-karar"><div style="font-size:40px">📡</div><p>Eser açılamadı. İnternet bağlantını kontrol et; bir kez açılan eserler sonra internetsiz de okunur.</p><div class="vk-karar-dug"><button class="oa-btn" id="vkTek">🔄 Tekrar dene</button><a class="oa-btn ik" href="${vkAdres(t)}" target="_blank" rel="noopener">Vikikaynak'ta aç</a></div></div>`;
        el.querySelector("#vkTek").onclick = () => okuyucu(t, parcaNo, yKonum); return;
      }
      const P = parcala(eser), top = P.reduce((a, p) => a + p.kel, 0);
      if (top < 8) {
        k.bos = k.bos || {}; k.bos[t] = 1; kaydet();
        el.innerHTML = `<div class="vk-karar"><div style="font-size:40px">📭</div><p>Bu eserin metni Vikikaynak'ta henüz eklenmemiş görünüyor. Listeden çıkardık; başka bir eser seç.</p><button class="oa-btn" id="vkG">📚 Kitaplığa dön</button></div>`;
        el.querySelector("#vkG").onclick = geriKitaplik; return;
      }
      const d = (k.vk[t] = k.vk[t] || { ad: e.ad, yazar: e.yazar, tur: e.tur, bas: bugun(), sure: 0, kelime: 0 });
      d.kel = top; d.top = P.length; d.son = Date.now();
      let no = Math.max(0, Math.min(P.length - 1, parcaNo || 0)), enUzak = 0, oncekiKel = 0, sessiz = 0, kayitZ = 0;
      const kat_ = el.closest(".oa-kat"), A = k.ayar;
      const temaUygula = () => { kat_.classList.remove("vk-acik", "vk-sepya", "vk-koyu"); kat_.classList.add("vk-" + A.tema, "vk-okur"); };
      temaUygula();
      const parcaCiz = (y) => {
        const p = P[no], sonP = no === P.length - 1;
        el.innerHTML = `<div class="vk-bilgi"><div class="kt-bar"><i id="vkBar"></i></div><div class="vk-bilgi-s"><span id="vkYuzde"></span><span id="vkKalan"></span><button id="vkAa" aria-label="Yazı ayarları">Aa</button></div>
            <div class="vk-ayar" id="vkAyar" hidden>
              <div><span>Yazı boyu</span><button data-a="boy-">A−</button><b>${A.boy}</b><button data-a="boy+">A+</button></div>
              <div><span>Satır aralığı</span><button data-a="ar-">−</button><b>${A.aralik.toFixed(2)}</b><button data-a="ar+">+</button></div>
              <div><span>Yazı tipi</span><button data-a="f-serif" class="${A.font === "serif" ? "on" : ""}" style="font-family:Georgia,serif">Tırnaklı</button><button data-a="f-sans" class="${A.font === "sans" ? "on" : ""}">Düz</button></div>
              <div><span>Görünüm</span><button data-a="t-acik" class="${A.tema === "acik" ? "on" : ""}">☀️ Açık</button><button data-a="t-sepya" class="${A.tema === "sepya" ? "on" : ""}">📜 Sepya</button><button data-a="t-koyu" class="${A.tema === "koyu" ? "on" : ""}">🌙 Koyu</button></div>
            </div></div>
          ${eser.eksik ? `<p class="vk-uyari">⚠️ Vikikaynak'ta bu eserin metninin eksik olabileceği belirtilmiş.</p>` : ""}
          ${no === 0 && ESER_NOTU[t] ? `<p class="vk-uyari">${agirKonu(t) ? "⚠️" : "ℹ️"} ${esc(ESER_NOTU[t].not)}</p>` : ""}
          <article class="vk-metin ${A.font}" lang="tr" style="font-size:${A.boy}px;line-height:${A.aralik}">
            ${no === 0 ? `<div class="vk-bas"><h1>${esc(e.ad)}</h1><p>${esc(e.yazar || "")}</p>${e.kaynak ? `<p class="vk-kaynak" style="font-size:.7em;opacity:.75;line-height:1.45">📜 ${esc(e.kaynak)}</p>` : ""}</div>` : ""}
            ${p.ad && (no === 0 || P[no - 1].bol !== p.bol) ? `<h2>${esc(p.ad)}</h2>` : ""}
            ${p.par.map((x) => `<p>${esc(x)}</p>`).join("")}
          </article>
          <div class="vk-alt">${no > 0 ? `<button class="oa-btn ik" id="vkOnc">← Önceki bölüm</button>` : "<span></span>"}
            ${sonP ? `<button class="oa-btn" id="vkBit" style="background:#16a34a">🏁 Bitirdim</button>` : `<button class="oa-btn" id="vkSon">Sonraki bölüm →</button>`}</div>
          <p class="oa-not" style="text-align:center">Bir kelimeyi ya da cümleyi seçersen sözlükte bakabilir, alıntı olarak kaydedebilirsin.</p>`;
        const metin = el.querySelector(".vk-metin");
        el.querySelector("#vkAa").onclick = () => { const a = el.querySelector("#vkAyar"); a.hidden = !a.hidden; };
        el.querySelectorAll("[data-a]").forEach((b) => (b.onclick = () => {
          const v = b.dataset.a, oran = konum();
          if (v === "boy-") A.boy = Math.max(14, A.boy - 1); else if (v === "boy+") A.boy = Math.min(34, A.boy + 1);
          else if (v === "ar-") A.aralik = Math.max(1.3, +(A.aralik - 0.15).toFixed(2)); else if (v === "ar+") A.aralik = Math.min(2.4, +(A.aralik + 0.15).toFixed(2));
          else if (v.startsWith("f-")) A.font = v.slice(2); else if (v.startsWith("t-")) { A.tema = v.slice(2); temaUygula(); }
          kaydet(); parcaCiz(oran); el.querySelector("#vkAyar").hidden = false;
        }));
        const onc = el.querySelector("#vkOnc"); if (onc) onc.onclick = () => { kaydetKonum(); no--; parcaCiz(0); };
        const son = el.querySelector("#vkSon"); if (son) son.onclick = () => { ilerleKaydet(1); no++; enUzak = 0; parcaCiz(0); };
        const bit = el.querySelector("#vkBit"); if (bit) bit.onclick = () => { ilerleKaydet(1); bitir(); };
        enUzak = Math.max(enUzak, y || 0); if (y) oncekiKel = Math.max(oncekiKel, Math.round(P[no].kel * y));
        clearTimeout(kayitZ); sessiz = Date.now() + 400;
        const yerles = () => { kat_.scrollTop = y ? metin.offsetTop + (metin.offsetHeight * y) - kat_.clientHeight * 0.25 : 0; guncelle(); };
        yerles(); requestAnimationFrame(yerles);
      };
      const konum = () => { const m = el.querySelector(".vk-metin"); if (!m) return 0; return Math.max(0, Math.min(1, (kat_.scrollTop + kat_.clientHeight * 0.25 - m.offsetTop) / Math.max(1, m.offsetHeight))); };
      const ilerleKaydet = (oran) => { // okunan kelime: bu parçada ulaşılan en uzak nokta
        enUzak = Math.max(enUzak, oran); const kel = Math.round(P[no].kel * enUzak), fark = Math.max(0, kel - oncekiKel);
        if (fark) { d.kelime = (d.kelime || 0) + fark; sayfaEkle(fark); oncekiKel = kel; }
        if (oran >= 1) oncekiKel = 0;
        kaydetKonum(oran >= 1 ? 1 : undefined);
      };
      const kaydetKonum = (zorla) => {
        const y = zorla === 1 ? 0 : konum(), nn = zorla === 1 ? Math.min(no + 1, P.length - 1) : no;
        const okunan = P.slice(0, no).reduce((a, p) => a + p.kel, 0) + P[no].kel * (zorla === 1 ? 1 : y);
        d.parca = nn; d.y = y; d.yuzde = Math.min(zorla === 1 && no === P.length - 1 ? 100 : 99, Math.max(d.bitti ? 100 : 0, Math.round((okunan / top) * 100))); d.son = Date.now(); kaydet();
      };
      const guncelle = () => {
        const y = konum(), okunan = P.slice(0, no).reduce((a, p) => a + p.kel, 0) + P[no].kel * y, yz = Math.round((okunan / top) * 100);
        const bar = el.querySelector("#vkBar"); if (!bar) return;
        bar.style.width = yz + "%"; el.querySelector("#vkYuzde").textContent = `%${yz}${P.length > 1 ? ` · Bölüm ${no + 1}/${P.length}` : ""}`;
        el.querySelector("#vkKalan").textContent = `Bu bölümde ${dkMetin(P[no].kel * (1 - y))} kaldı`;
      };
      let sonHareket = Date.now();
      const kaydir = () => { if (!document.body.contains(el) || !el.querySelector(".vk-metin")) return; sonHareket = Date.now(); if (Date.now() < sessiz) return; enUzak = Math.max(enUzak, konum()); guncelle(); clearTimeout(kayitZ); kayitZ = setTimeout(() => { if (document.body.contains(el) && el.querySelector(".vk-metin")) ilerleKaydet(konum()); }, 800); };
      kat_.addEventListener("scroll", kaydir, { passive: true });
      ["touchstart", "keydown", "mousemove"].forEach((o) => kat_.addEventListener(o, () => (sonHareket = Date.now()), { passive: true }));
      // Okuma süresi: sekme açık ve son 2 dakikada hareket varsa sayılır
      const zz = setInterval(() => {
        if (!document.body.contains(el)) { clearInterval(zz); kat_.removeEventListener("scroll", kaydir); return; }
        if (document.visibilityState === "visible" && Date.now() - sonHareket < 120000) { d.sure = (d.sure || 0) + 5; k.dk[bugun()] = (k.dk[bugun()] || 0) + 5 / 60; if (!d._isaret) { d._isaret = 1; isaretle(); } }
      }, 5000); zam.push(zz);
      // Seçim araç çubuğu: sözlük ve alıntı
      const cubuk = document.createElement("div"); cubuk.className = "vk-secim"; cubuk.hidden = true;
      cubuk.innerHTML = `<button data-s="soz">📘 Sözlükte bak</button><button data-s="al">💬 Alıntı kaydet</button>`; kat_.appendChild(cubuk);
      const secimMetni = () => { const s = window.getSelection(); if (!s || s.isCollapsed) return ""; const m = el.querySelector(".vk-metin"); return m && m.contains(s.anchorNode) ? String(s).trim() : ""; };
      const secimDinle = () => { if (!document.body.contains(cubuk)) return document.removeEventListener("selectionchange", secimDinle); cubuk.hidden = !secimMetni(); };
      document.addEventListener("selectionchange", secimDinle);
      cubuk.querySelector('[data-s="soz"]').onclick = () => { const s = secimMetni().split(/\s+/)[0].replace(/[^\p{L}'-]/gu, ""); if (s) window.open("https://tr.wiktionary.org/wiki/" + encodeURIComponent(s.toLocaleLowerCase("tr")), "_blank", "noopener"); };
      cubuk.querySelector('[data-s="al"]').onclick = () => { const s = secimMetni(); if (!s) return; k.alinti.unshift({ m: s.slice(0, 600), ad: e.ad, yazar: e.yazar || "", t: bugun() }); kaydet(); window.getSelection().removeAllRanges(); cubuk.hidden = true; bildir("💬 Alıntı kaydedildi"); };
      const bildir = (m) => { const b = document.createElement("div"); b.className = "vk-bildir"; b.textContent = m; kat_.appendChild(b); setTimeout(() => b.remove(), 1800); };
      const bitir = () => {
        const ilk = !d.bitti; d.bitti = true; d.bitis = bugun(); d.yuzde = 100; d.parca = 0; d.y = 0;
        if (ilk) { const l = k.liste.find((x) => x.vk === t); if (!l) k.liste.push({ ad: e.ad, yazar: e.yazar || "", tur: e.tur || "", vk: t, bitti: true, bitis: bugun(), okunan: Math.max(1, Math.round(top / KELIME_SAYFA)), toplam: Math.max(1, Math.round(top / KELIME_SAYFA)) }); }
        kaydet(); cubuk.remove(); kat_.classList.remove("vk-okur");
        const o = oneri(t), oe = o && (katalog[o] || { ad: o, yazar: "" });
        el.innerHTML = `<div class="vk-karar"><div style="font-size:56px">🏆</div><h2>${esc(e.ad)} bitti!</h2>
          <p>Bu, bitirdiğin <b>${bitenSay()}.</b> eser. ${d.sure ? `Toplam ${Math.max(1, Math.round(d.sure / 60))} dakika okudun.` : ""}</p>
          <div class="vk-oneri vk-anla"><b>🧠 Anladım mı?</b><span>${anlamaOzet(d) || (KITAP_SORU[t] ? `${Math.min(5, KITAP_SORU[t].length)} kısa soruyla kendini dene.` : "Okuma kartını doldur: okuduğunu kendi cümlelerinle anlat.")}</span>
            <div class="vk-karar-dug"><button class="oa-btn" id="vkAnla">${anlamaOzet(d) ? "📝 Kartıma bak" : KITAP_SORU[t] ? "🧠 Sorulara geç" : "📝 Okuma kartı"}</button></div></div>
          <p>Nasıl buldun?</p><div class="vk-yildiz">${[1, 2, 3, 4, 5].map((i) => `<button data-p="${i}" aria-label="${i} yıldız">${i <= (d.puan || 0) ? "⭐" : "☆"}</button>`).join("")}</div>
          ${oe ? `<div class="vk-oneri"><small>${oe.yazar === e.yazar && e.yazar ? `${esc(e.yazar)}'in çok okunan bir eseri daha var` : "Sıradaki için önerimiz"}</small><b>📖 ${esc(oe.ad)}</b><span>${esc(oe.yazar || "")}${oe.tur ? " · " + esc(oe.tur) : ""}</span><p>Bunu okumak ister misin?</p>
            <div class="vk-karar-dug"><button class="oa-btn" id="vkOneri">Evet, aç</button><button class="oa-btn ik" id="vkKit">Kitaplığa dön</button></div></div>` : `<div class="vk-karar-dug"><button class="oa-btn" id="vkKit">📚 Kitaplığa dön</button></div>`}
          <p><button class="kt-chip" id="vkPaylas">📤 Arkadaşına öner</button></p></div>`;
        el.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { d.puan = +b.dataset.p; const l = k.liste.find((x) => x.vk === t); if (l) l.puan = d.puan; kaydet(); el.querySelectorAll("[data-p]").forEach((x) => (x.textContent = +x.dataset.p <= d.puan ? "⭐" : "☆")); }));
        el.querySelector("#vkAnla").onclick = () => anlamaAc(t, geriKitaplik);
        const on = el.querySelector("#vkOneri"); if (on) on.onclick = () => eserAc(o);
        el.querySelector("#vkKit").onclick = geriKitaplik;
        el.querySelector("#vkPaylas").onclick = () => paylas(`${e.ad}${e.yazar ? " — " + e.yazar : ""} okudum${d.puan ? " " + "⭐".repeat(d.puan) : ""}. Sen de ücretsiz oku: ${e.yerel ? location.origin + location.pathname : vkAdres(t)}`);
      };
      parcaCiz(yKonum || 0);
    }, e.ad, () => { const s = document.querySelector(".vk-secim"); if (s) s.remove(); geriKitaplik(); });
  }
  const paylas = (m) => { if (navigator.share) navigator.share({ text: m }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(m).then(() => alert("Panoya kopyalandı, istediğin yere yapıştırabilirsin.")); };
  function alintilar(el) {
    const k = vkv();
    el.innerHTML = k.alinti.length ? k.alinti.map((a, i) => `<div class="kt-kitap vk-alinti"><p>“${esc(a.m)}”</p><small>— ${esc(a.yazar)}${a.yazar ? ", " : ""}${esc(a.ad)} · ${esc(a.t)}</small><div class="kt-row"><button data-pay="${i}">📤 Paylaş</button><button data-sil="${i}">🗑️</button></div></div>`).join("")
      : '<p class="oa-not">Henüz alıntın yok. Okurken beğendiğin bir cümleyi seç, “💬 Alıntı kaydet”e bas.</p>';
    el.querySelectorAll("[data-pay]").forEach((b) => (b.onclick = () => { const a = k.alinti[+b.dataset.pay]; paylas(`“${a.m}” — ${a.yazar}${a.yazar ? ", " : ""}${a.ad}`); }));
    el.querySelectorAll("[data-sil]").forEach((b) => (b.onclick = () => { k.alinti.splice(+b.dataset.sil, 1); kaydet(); alintilar(el); }));
  }

  window.KITAP_OKUMA_AC = KITAP_VAR ? () => ac(kitap, "Kitap Okuma") : null;

  // ---------- Menü ----------
  function menu(el) {
    const son = veri.okuma.slice(-1)[0], seri = (() => { let n = 0; const d = new Date(); for (let i = 0; i < 60; i++) { const k = new Date(d - i * 864e5); const s = k.getFullYear() + "-" + String(k.getMonth() + 1).padStart(2, "0") + "-" + String(k.getDate()).padStart(2, "0"); if (veri.gun[s]) n++; else if (i > 0) break; } return n; })();
    el.innerHTML = `
      ${ozetSerit()}
      <div class="oa-menu">
        ${KITAP_VAR ? `<button class="oa-kart kitap" data-g="kitap"><span class="i">📚</span><b>Kitap Okuma</b><small>${kitapAlt()}</small></button>` : ""}
        ${KOC_VAR ? `<button class="oa-kart koc" data-g="koc"><span class="i">🎤</span><b>Sesli Okuma Koçu</b><small>${(() => { const k = veri.koc.slice(-1)[0]; return k ? `Son: %${k.dogruluk} doğru okuma · ${k.hiz} kelime/dk` : "Metni sesli oku; doğru okuduğun kelimeler yeşil olsun, zorlandıklarını birlikte çalışalım."; })()}</small></button>` : ""}
        <button class="oa-kart ana olc" data-g="olc"><span class="i">⏱️</span><b>Okuma Hızımı Ölç</b><small>${olcumAlt()}</small></button>
        ${ANTRENMAN_VAR ? `<button class="oa-kart ana" data-g="gunluk"><span class="i">🏋️</span><b>Günlük Antrenman</b><small>Göz egzersizi → Schultz → Kelime flaşı → İşaretçili okuma · ~8 dk${seri ? ` · 🔥 ${seri} gün` : ""}</small></button>` : ""}
        <button class="oa-kart" data-g="okuma"><span class="i">👉</span><b>İşaretçili Okuma</b><small>Metin seçtiğin hızda vurgulanır, sonra anlama soruları${son ? ` · son: ${son.hiz} k/dk, %${son.anlama}` : ""}</small></button>
        <button class="oa-kart" data-g="flas"><span class="i">⚡</span><b>Kelime Flaşı</b><small>${NO <= 2 ? "Kelimeyi bir bakışta tanı" : "Kelime gruplarını bir bakışta oku"}${veri.flas.ms ? ` · ${veri.flas.ms} ms` : ""}</small></button>
        <button class="oa-kart" data-g="schultz"><span class="i">🔢</span><b>Schultz Tablosu</b><small>Gözünü ortada tut, sayıları sırayla bul${veri.schultz.length ? ` · en iyi: ${Math.min(...veri.schultz.map((x) => x.sn))} sn` : ""}</small></button>
        <button class="oa-kart" data-g="kamera"><span class="i">📸</span><b>Kamera Zihni</b><small>Kısa süre göreni hatırla</small></button>
        <button class="oa-kart" data-g="goz"><span class="i">👀</span><b>Göz Egzersizi</b><small>Başını kıpırdatmadan topu gözünle izle · 30 sn</small></button>
        <button class="oa-kart" data-g="gelisim"><span class="i">📈</span><b>Gelişimim</b><small>Okuma hızı, anlama ve egzersiz sonuçların</small></button>
      </div>
      <p class="oa-not">${NO}. sınıf için yaklaşık akıcı okuma hedefi: dakikada <b>${hedef[0]}–${hedef[1]}</b> kelime, anlama en az %80. Her çocuğun hızı farklıdır; önemli olan kendi gelişimin.</p>`;
    const G = { kitap: [kitap, "Kitap Okuma"], koc: [koc, "Sesli Okuma Koçu"], olc: [olc, "Okuma Hızımı Ölç"], okuma: [isaretci, "İşaretçili Okuma"], flas: [flas, "Kelime Flaşı"], schultz: [schultz, "Schultz Tablosu"], kamera: [kamera, "Kamera Zihni"], goz: [goz, "Göz Egzersizi"], gelisim: [gelisim, "Gelişimim"] };
    el.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => {
      if (b.dataset.g === "gunluk") { adimlar = [[schultz, "Schultz Tablosu"], [flas, "Kelime Flaşı"], [isaretci, "İşaretçili Okuma"]]; return ac(goz, "Göz Egzersizi"); }
      ac(...G[b.dataset.g]);
    }));
  }

  // ---------- Göz egzersizi ----------
  function goz(el) {
    el.innerHTML = `<p>Başını kıpırdatma, kırmızı topu yalnızca <b>gözlerinle</b> izle. 30 saniye sürer.</p><div class="oa-goz"><i></i></div><p class="oa-not" id="oaGozS" style="text-align:center">Başlıyor…</p>`;
    const top = el.querySelector("i"), alan = el.querySelector(".oa-goz"), bas = Date.now(), SURE = window.__hizliTest ? 1500 : 30000;
    const yollar = [(t) => [0.5 + 0.42 * Math.sin(t * 2), 0.5], (t) => [0.5, 0.5 + 0.4 * Math.sin(t * 2)], (t) => [0.5 + 0.4 * Math.cos(t * 1.6), 0.5 + 0.38 * Math.sin(t * 1.6)], (t) => [0.5 + 0.42 * Math.sin(t * 1.5), 0.5 + 0.38 * Math.sin(t * 3)]];
    const z = setInterval(() => {
      const gecen = Date.now() - bas, t = gecen / 1000, y = yollar[Math.min(3, Math.floor(gecen / (SURE / 4)))](t);
      top.style.left = y[0] * alan.clientWidth + "px"; top.style.top = y[1] * alan.clientHeight + "px";
      const s = el.querySelector("#oaGozS"); if (s) s.textContent = `${Math.max(0, Math.ceil((SURE - gecen) / 1000))} sn`;
      if (gecen >= SURE) { clearInterval(z); s.textContent = "✅ Aferin! Gözlerini birkaç kez kırpıştır ve dinlendir."; sonraki(el); }
    }, 30); zam.push(z);
  }

  // ---------- Schultz tablosu ----------
  function schultz(el) {
    const n = SCH * SCH, dizi = karistir([...Array(n)].map((_, i) => i + 1)); let sira = 1, hata = 0, bas = null;
    el.innerHTML = `<p>Gözünü ortadaki <b style="color:#ef4444">kırmızı noktada</b> tut. Sayıları <b>1'den ${n}'e</b> kadar sırayla bul ve dokun. Gözünü noktadan ayırmamaya çalış; çevreyi görmeyi öğreneceksin.</p>
      <div class="oa-hiz"><b id="oaSchHedef">Bul: 1</b> · <span id="oaSchSure">0.0 sn</span></div>
      <div class="oa-sch" style="grid-template-columns:repeat(${SCH},1fr)">${dizi.map((x) => `<button data-x="${x}">${x}</button>`).join("")}</div>`;
    const t = setInterval(() => { if (bas) el.querySelector("#oaSchSure").textContent = ((Date.now() - bas) / 1000).toFixed(1) + " sn"; }, 100); zam.push(t);
    el.querySelectorAll("[data-x]").forEach((b) => (b.onclick = () => {
      if (!bas) bas = Date.now();
      if (+b.dataset.x !== sira) { hata++; b.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], 200); return; }
      b.classList.add("ok"); sira++;
      if (sira > n) {
        clearInterval(t); const sn = +((Date.now() - bas) / 1000).toFixed(1), eniyi = veri.schultz.length ? Math.min(...veri.schultz.map((x) => x.sn)) : null;
        veri.schultz.push({ t: bugun(), sn, n, hata }); veri.schultz = veri.schultz.slice(-60); kaydet();
        el.querySelector(".oa-hiz").innerHTML = `✅ <b>${sn} sn</b> · ${hata} hata ${eniyi && sn < eniyi ? "· 🏆 Yeni rekor!" : eniyi ? `· en iyin ${eniyi} sn` : ""}`;
        sonraki(el);
      } else el.querySelector("#oaSchHedef").textContent = "Bul: " + sira;
    }));
  }

  // ---------- Kelime flaşı (uyarlanan süre) ----------
  function flas(el) {
    const grup = NO <= 2 ? 1 : NO <= 4 ? 2 : NO <= 8 ? 3 : 4;
    const havuz = grup === 1 ? kelimeHavuzu().filter((w) => w.length <= (NO === 1 ? 5 : 7)) : grupHavuzu(grup);
    if (havuz.length < 8) { el.innerHTML = "<p>Bu sınıfta henüz yeterli metin yok.</p>"; return sonraki(el); }
    let ms = veri.flas.ms || (NO <= 2 ? 900 : NO <= 5 ? 700 : 550), tur = 0, dogru = 0; const TUR = 10;
    el.innerHTML = `<p>${grup === 1 ? "Kelime" : "Kelime grubu"} ekranda <b>çok kısa</b> görünecek. Gördüğünü aşağıdan seç. Doğru bildikçe hızlanır, yanlışta yavaşlar.</p><div class="oa-hiz">Süre: <b id="oaMs">${ms}</b> ms · <span id="oaTur">1/${TUR}</span></div><div class="oa-flas" id="oaF">Hazır…</div><div class="oa-sec" id="oaS"></div>`;
    const turBasla = () => {
      if (tur >= TUR) {
        veri.flas.ms = ms; veri.flas.gecmis.push({ t: bugun(), ms, dogru }); veri.flas.gecmis = veri.flas.gecmis.slice(-60); kaydet();
        el.querySelector("#oaF").innerHTML = `✅ ${dogru}/${TUR} doğru · yeni süren <b>${ms} ms</b>`; el.querySelector("#oaS").innerHTML = ""; return sonraki(el);
      }
      tur++; el.querySelector("#oaTur").textContent = `${tur}/${TUR}`; el.querySelector("#oaS").innerHTML = "";
      const d = pick(havuz), benzer = karistir(havuz.filter((x) => x !== d && Math.abs(x.length - d.length) <= 4)).slice(0, 3);
      const f = el.querySelector("#oaF"); f.textContent = "＋";
      zam.push(setTimeout(() => { f.textContent = d; zam.push(setTimeout(() => {
        f.textContent = "❓"; const s = el.querySelector("#oaS");
        karistir([d, ...benzer]).forEach((x) => { const b = document.createElement("button"); b.textContent = x; b.onclick = () => {
          const ok = x === d; s.querySelectorAll("button").forEach((y) => { y.disabled = true; if (y.textContent === d) y.classList.add("d"); }); if (!ok) b.classList.add("y");
          if (ok) { dogru++; ms = Math.max(120, Math.round(ms * 0.88)); } else ms = Math.min(1500, Math.round(ms * 1.15));
          el.querySelector("#oaMs").textContent = ms; zam.push(setTimeout(turBasla, 650));
        }; s.appendChild(b); });
      }, ms)); }, 600));
    };
    turBasla();
  }

  // ---------- İşaretçili okuma + anlama ----------
  function isaretci(el) {
    const p = okumaParcasi(); if (!p) { el.innerHTML = "<p>Bu sınıfta okunacak metin bulunamadı.</p>"; return sonraki(el); }
    const sonHiz = veri.okuma.length ? veri.okuma[veri.okuma.length - 1].oneri : null;
    let hiz = sonHiz || hedef[0], i = 0, calis = false, bas = 0, z = null;
    const grup = NO <= 2 ? 1 : NO <= 5 ? 2 : 3;
    const w = p.kelimeler, kelime = w.filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
    el.innerHTML = `<h3 style="margin:4px 0">${esc(p.baslik)}</h3>
      <p class="oa-not">Sarı vurgu metinde ilerleyecek; gözünle onu takip et ve dikkatle oku. Sonunda ${p.sorular.length} anlama sorusu var. <b>${kelime}</b> kelime.</p>
      <div class="oa-hiz"><button data-h="-10" aria-label="Yavaş">🐢</button><span>Hız: <b id="oaH">${hiz}</b> kelime/dk</span><button data-h="10" aria-label="Hızlı">🐇</button></div>
      <p style="text-align:center"><button class="oa-btn" id="oaBas">▶ Başla</button></p>
      <div class="oa-metin">${w.map((x, k) => `<span data-k="${k}">${esc(x)}</span>`).join(" ")}</div>`;
    const sp = el.querySelectorAll(".oa-metin span");
    el.querySelectorAll("[data-h]").forEach((b) => (b.onclick = () => { hiz = Math.max(20, Math.min(400, hiz + +b.dataset.h)); el.querySelector("#oaH").textContent = hiz; if (calis) { clearInterval(z); z = setInterval(adim, 60000 / hiz * grup); zam.push(z); } }));
    const adim = () => {
      for (let k = i - grup; k < i; k++) if (sp[k]) { sp[k].classList.remove("on"); sp[k].classList.add("gecti"); }
      if (i >= sp.length) { clearInterval(z); return bitti(); }
      for (let k = i; k < i + grup && k < sp.length; k++) sp[k].classList.add("on");
      if (sp[i] && sp[i].offsetTop - kat.scrollTop > kat.clientHeight * 0.7) kat.scrollTo({ top: sp[i].offsetTop - kat.clientHeight * 0.35, behavior: "smooth" });
      i += grup;
    };
    el.querySelector("#oaBas").onclick = (e) => { if (calis) return; calis = true; e.target.style.display = "none"; bas = Date.now(); adim(); z = setInterval(adim, 60000 / hiz * grup); zam.push(z); };
    const bitti = () => {
      const dk = (Date.now() - bas) / 60000, gercek = Math.round(kelime / Math.max(dk, 0.05));
      if (!p.sorular.length) { veri.okuma.push({ t: bugun(), hiz: gercek, anlama: null, oneri: hiz }); kaydet(); el.insertAdjacentHTML("beforeend", `<p>✅ Okuma tamam: ${gercek} kelime/dk</p>`); return sonraki(el); }
      kat.scrollTop = 0; let n = 0, d = 0;
      el.innerHTML = `<h3>Anlama soruları</h3><p class="oa-not">Metne geri bakmadan cevapla.</p><div id="oaQ"></div>`;
      const soru = () => {
        if (n >= p.sorular.length) {
          const yuzde = Math.round((d / p.sorular.length) * 100), oneri = yuzde >= 80 ? hiz + 10 : yuzde >= 60 ? hiz : Math.max(20, hiz - 10);
          veri.okuma.push({ t: bugun(), hiz: gercek, anlama: yuzde, oneri }); veri.okuma = veri.okuma.slice(-80); seviyeGuncelle(yuzde); kaydet();
          el.innerHTML = `<div class="oa-metin" style="text-align:center"><div style="font-size:42px">${yuzde >= 80 ? "🌟" : yuzde >= 60 ? "👍" : "📘"}</div>
            <p>Okuma hızın: <b>${gercek}</b> kelime/dk · Anlama: <b>%${yuzde}</b></p>
            <p class="oa-not">${yuzde >= 80 ? `Harika! Hem hızlı hem anlayarak okudun. Bir dahaki okumada hızı <b>${oneri}</b> kelime/dk'ya çıkaracağız.` : yuzde >= 60 ? "İyi! Aynı hızda biraz daha pratik yapalım; anlama %80'i geçince hızlanacağız." : `Hızlı okuyunca anlamak zorlaştı. Bir dahaki okumada hızı <b>${oneri}</b> kelime/dk'ya indireceğiz. Anlamak, hızdan önemlidir.`}</p></div>`;
          return sonraki(el);
        }
        const q = p.sorular[n], k = el.querySelector("#oaQ");
        k.innerHTML = `<p style="font-size:20px"><b>${n + 1}.</b> ${esc(q.soru)}</p><div class="oa-sec" style="grid-template-columns:1fr">${q.secenek.map((s) => `<button>${esc(s)}</button>`).join("")}</div>`;
        k.querySelectorAll("button").forEach((b) => (b.onclick = () => { const ok = b.textContent === String(q.dogru); if (ok) d++; k.querySelectorAll("button").forEach((y) => { y.disabled = true; if (y.textContent === String(q.dogru)) y.classList.add("d"); }); if (!ok) b.classList.add("y"); n++; zam.push(setTimeout(soru, 900)); }));
      };
      soru();
    };
  }

  // ---------- Kamera zihni ----------
  const EMO = ["🐶", "🐱", "🍎", "🚗", "⚽", "🌙", "⭐", "🌳", "🏠", "🎈", "📚", "🐟", "🍌", "✏️", "🔑", "🎁", "🐝", "🌸", "☂️", "🚲"];
  function kamera(el) {
    const n = NO <= 2 ? 4 : NO <= 5 ? 6 : NO <= 8 ? 8 : 9, sut = n <= 4 ? 2 : 3, sure = NO <= 2 ? 3500 : NO <= 5 ? 3000 : 2500;
    let tur = 0, dogru = 0; const TUR = 5;
    el.innerHTML = `<p>Resimler <b>${sure / 1000} saniye</b> görünecek, sonra kaybolacak. Gördüklerini hatırla!</p><div class="oa-hiz" id="oaKT"></div><div class="oa-kam" id="oaK" style="grid-template-columns:repeat(${sut},1fr)"></div><div id="oaKS"></div>`;
    const turBasla = () => {
      if (tur >= TUR) { veri.kamera.push({ t: bugun(), dogru, toplam: TUR }); veri.kamera = veri.kamera.slice(-60); kaydet(); el.querySelector("#oaKS").innerHTML = `<p style="text-align:center;font-size:20px">✅ ${dogru}/${TUR} doğru</p>`; el.querySelector("#oaK").innerHTML = ""; return sonraki(el); }
      tur++; el.querySelector("#oaKT").textContent = `Tur ${tur}/${TUR}`;
      const gos = karistir(EMO).slice(0, n), k = el.querySelector("#oaK"), s = el.querySelector("#oaKS"); s.innerHTML = "";
      k.innerHTML = gos.map((e) => `<div>${e}</div>`).join("");
      zam.push(setTimeout(() => {
        k.innerHTML = gos.map(() => "<div>❔</div>").join("");
        const tip = Math.random() < 0.5 && NO > 2;
        const dogruC = tip ? pick(EMO.filter((e) => !gos.includes(e))) : pick(gos), digerleri = tip ? karistir(gos).slice(0, 3) : karistir(EMO.filter((e) => !gos.includes(e))).slice(0, 3);
        s.innerHTML = `<p style="font-size:19px;text-align:center">${tip ? "Hangisi <b>yoktu</b>?" : "Hangisi <b>vardı</b>?"}</p><div class="oa-sec" style="grid-template-columns:repeat(4,1fr)">${karistir([dogruC, ...digerleri]).map((e) => `<button style="font-size:34px">${e}</button>`).join("")}</div>`;
        s.querySelectorAll("button").forEach((b) => (b.onclick = () => { const ok = b.textContent === dogruC; if (ok) dogru++; s.querySelectorAll("button").forEach((y) => { y.disabled = true; if (y.textContent === dogruC) y.classList.add("d"); }); if (!ok) b.classList.add("y"); k.innerHTML = gos.map((e) => `<div>${e}</div>`).join(""); zam.push(setTimeout(turBasla, 1300)); }));
      }, sure));
    };
    turBasla();
  }

  // ---------- Gelişim ----------
  function gelisim(el) {
    const ok = veri.okuma.slice(-12), enCok = Math.max(hedef[1], ...ok.map((x) => x.hiz), 1);
    const sch = veri.schultz.slice(-12), schMax = Math.max(1, ...sch.map((x) => x.sn));
    const go = gecerliOlcum(), ol = go.slice(-12), olMax = Math.max(hedef[1], ...ol.map((x) => x.hiz), 1), ilk = go[0], son = go.slice(-1)[0];
    el.innerHTML = `
      <h3>⏱️ Okuma ölçümlerim</h3>
      ${ol.length ? `<div class="oa-karolar"><div><small>Son hız</small><b>${son.hiz}</b><small>kelime/dk</small></div><div><small>Son anlama</small><b>%${son.anlama}</b></div><div><small>Rekor (etkili)</small><b>${rekor()}</b></div>${go.length > 1 ? `<div><small>İlk ölçümden beri</small><b>${son.hiz - ilk.hiz >= 0 ? "+" : ""}${son.hiz - ilk.hiz}</b><small>kelime/dk</small></div>` : ""}</div>
        <div class="oa-graf">${ol.map((x) => `<div><small>${x.hiz}</small><i style="height:${Math.round((x.hiz / olMax) * 100)}%;background:${x.anlama >= 80 ? "#22c55e" : x.anlama >= 60 ? "#f59e0b" : "#ef4444"}"></i><small>%${x.anlama}</small></div>`).join("")}</div>
        <p class="oa-hedefcizgi">Sütun: kelime/dk · altı: anlama. Yeşil %80+, turuncu %60–79, kırmızı %60 altı.</p>` : '<p class="oa-not">Henüz ölçüm yapmadın. "Okuma Hızımı Ölç" ile başla.</p>'}
      <h3>👉 İşaretçili okuma</h3>
      ${ok.length ? `<div class="oa-graf">${ok.map((x) => `<div><small>${x.hiz}</small><i style="height:${Math.round((x.hiz / enCok) * 100)}%;background:${x.anlama == null ? "#94a3b8" : x.anlama >= 80 ? "#22c55e" : x.anlama >= 60 ? "#f59e0b" : "#ef4444"}"></i><small>${x.anlama == null ? "–" : "%" + x.anlama}</small></div>`).join("")}</div>
        <p class="oa-hedefcizgi">Sütun: kelime/dk · altındaki yüzde: anlama. Yeşil %80+, turuncu %60–79, kırmızı %60 altı. Hedef: ${hedef[0]}–${hedef[1]} kelime/dk.</p>` : '<p class="oa-not">Henüz işaretçili okuma yapmadın.</p>'}
      <h3>🔢 Schultz tablosu süren</h3>
      ${sch.length ? `<div class="oa-graf">${sch.map((x) => `<div><small>${x.sn}</small><i style="height:${Math.round((x.sn / schMax) * 100)}%;background:#6366f1"></i></div>`).join("")}</div><p class="oa-hedefcizgi">Sütunlar kısaldıkça gözün daha hızlı tarıyor demektir.</p>` : '<p class="oa-not">Henüz Schultz tablosu yapmadın.</p>'}
      <h3>⚡ Kelime flaşı</h3><p>${veri.flas.ms ? `Şu anki süren: <b>${veri.flas.ms} ms</b> (ne kadar kısa, o kadar iyi). Son: ${veri.flas.gecmis.slice(-5).map((x) => x.ms + " ms").join(" → ")}` : '<span class="oa-not">Henüz kelime flaşı yapmadın.</span>'}</p>
      <h3>📸 Kamera zihni</h3><p>${veri.kamera.length ? veri.kamera.slice(-6).map((x) => `${x.dogru}/${x.toplam}`).join(" · ") : '<span class="oa-not">Henüz yapmadın.</span>'}</p>
      <p class="oa-not">Antrenman yapılan gün: <b>${Object.keys(veri.gun).length}</b>. Sonuçlar yalnızca bu cihazda saklanır.</p>`;
    sonraki(el);
  }

  // ---------- Giriş noktaları ----------
  window.OKUMA_ATOLYESI_AC = () => ac(menu);
  if (window.ANA_KARTLAR) {
    window.ANA_KARTLAR.push((kutu) => {
      const b = document.createElement("button"); b.className = "ozel-kart"; b.style.background = "linear-gradient(135deg,#0ea5e9,#6366f1)";
      const son = veri.okuma.slice(-1)[0];
      b.innerHTML = `<span class="ikon">📖</span><span><b>Okuma Atölyesi</b><small>${son ? `Son okuma: ${son.hiz} kelime/dk · anlama %${son.anlama ?? "–"}` : "Hızlı ve anlayarak okuma egzersizleri"}</small></span>`;
      b.onclick = () => ac(menu); kutu.appendChild(b);
      if (KITAP_VAR) {
        const c = document.createElement("button"); c.className = "ozel-kart"; c.style.background = "linear-gradient(135deg,#7c3aed,#db2777)";
        c.innerHTML = `<span class="ikon">📚</span><span><b>Kitap Okuma</b><small>${kitapAlt()}</small></span>`;
        c.onclick = () => ac(kitap, "Kitap Okuma"); kutu.appendChild(c);
      }
    });
    if (window.ANA_YENILE) window.ANA_YENILE();
  } else {
    // 1–4. sınıf: ana menüdeki "Hikâye Kitaplığı" düğmesinin yanına ekle
    const ekle = () => {
      const ek = document.getElementById("ekran"); if (!ek || ek.querySelector("[data-oa]")) return;
      const kit = [...ek.querySelectorAll("button")].find((b) => /Kitaplığı/.test(b.textContent)); if (!kit) return;
      const b = kit.cloneNode(false); b.dataset.oa = "1"; b.innerHTML = "<span>📖</span>Okuma Atölyesi"; b.onclick = () => ac(menu);
      kit.parentNode.insertBefore(b, kit.nextSibling);
    };
    new MutationObserver(ekle).observe(document.body, { childList: true, subtree: true }); ekle();
  }
})();
