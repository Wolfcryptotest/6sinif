// 🌟 Ustalık yıldızları (Minik–4. sınıf; aynı dosya minik, 1sinif, 2sinif, 3sinif, 4sinif klasörlerinde aynen durur).
// Bir turdaki en iyi sonuç değil, konunun ne kadar kalıcı öğrenildiği ölçülür:
//   ⭐      Tanıştı  — konu en az bir kez oynandı
//   ⭐⭐    Öğrendi  — bir turda soruların en az %80'i doğru
//   ⭐⭐⭐ 👑 Usta   — başka bir günde yine en az %80 (öğrendiğini unutmadı)
// Usta olunan konu 7, 14, 30, 60 gün sonra "tekrar zamanı" 🔔 olur; o gün yine %80 yapılırsa aralık uzar.
// Bir turda %50'nin altına düşülürse bir yıldız geri gider (kalıcı olmayan bilgi tekrar edilsin diye).
// Veri: K.usta = { konuId: { s: 0-3, g: "öğrendiği gün", u: "usta olduğu gün", z: "tekrar günü", a: aralık sırası } } — yalnızca cihazda.
(function () {
  const ARALIK = [7, 14, 30, 60];
  const iki = (n) => String(n).padStart(2, "0");
  const tarih = (d) => { d = d || new Date(); return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`; };
  const ekle = (gun) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + gun); return tarih(d); };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const AD = ["Başlamadı", "Tanıştı", "Öğrendi", "Usta"];

  // boş yıldızlar her yerde soluk görünsün (önceden yalnızca sonuç ekranında soluktu)
  try {
    const st = document.createElement("style");
    st.textContent = ".yildiz-bos{filter:grayscale(1);opacity:.35}.usta-tac{margin-left:2px}.usta-zil{font-size:.85em;margin-left:2px}.usta-not{font-size:16px;line-height:1.4;margin:6px auto 0;max-width:420px}";
    document.head.appendChild(st);
  } catch (e) {}

  // Kayıt yoksa eski oyun istatistiğinden tahmin edilir (yazılmaz; ilk turda kalıcı olur).
  function kayit(K, id) {
    const u = (K.usta || {})[id];
    if (u) return u;
    const k = (K.konu || {})[id];
    if (!k || !k.oyna) return { s: 0 };
    return { s: k.t && k.d / k.t >= 0.8 && (k.en || 0) >= 2 ? 2 : 1, g: "" };
  }
  function durum(K, id) {
    const u = kayit(K, id), bugun = tarih();
    const tazele = (u.s === 3 && u.z && u.z <= bugun) || (u.s === 2 && (u.g || "") < bugun);
    return { s: u.s, tazele, ad: AD[u.s], u };
  }

  // Bir konuda n soruluk bir tur bitti, d tanesi doğru. Değişikliği döndürür.
  function isle(K, id, d, n) {
    if (!n) return null;
    K.usta = K.usta || {};
    const once = kayit(K, id), u = Object.assign({}, once), bugun = tarih(), oran = d / n;
    const eski = u.s;
    if (u.s < 1) u.s = 1;
    if (oran >= 0.8) {
      if (u.s < 2) { u.s = 2; u.g = bugun; }
      else if (u.s === 2 && (u.g || "") < bugun) { u.s = 3; u.u = bugun; u.a = 0; u.z = ekle(ARALIK[0]); }
      else if (u.s === 3 && u.z && u.z <= bugun) { u.a = Math.min((u.a || 0) + 1, ARALIK.length - 1); u.z = ekle(ARALIK[u.a]); }
    } else if (oran < 0.5 && u.s >= 2) {
      u.s -= 1;
      if (u.s === 2) u.g = bugun; // usta düştü: öğrendi seviyesine, yarın yeniden usta olabilir
      delete u.u; delete u.z; delete u.a;
    }
    K.usta[id] = u;
    return { once: eski, sonra: u.s, oran, gerekli: Math.ceil(0.8 * n - 1e-9), n, u };
  }

  // Tema yarışı gibi karışık turlar: her konuda en az 3 soru varsa o konu ayrıca işlenir.
  function isleGorevler(K, gorevler, yanlislar) {
    const yan = new Set(yanlislar || []), say = {};
    (gorevler || []).forEach((g) => { if (!g || !g.konu || g.konu === "hikaye") return; const x = say[g.konu] || (say[g.konu] = [0, 0]); x[1]++; if (!yan.has(g)) x[0]++; });
    const sonuc = [];
    Object.entries(say).forEach(([id, [d, n]]) => { if (n >= 3) { const r = isle(K, id, d, n); if (r) sonuc.push([id, r]); } });
    return sonuc;
  }

  function yaz(K, id, boyut) {
    const o = durum(K, id);
    return `<span class="yildizlar" ${boyut ? `style="font-size:${boyut}px"` : ""} title="Ustalık: ${o.ad}">${[0, 1, 2].map((i) => i < o.s ? "⭐" : `<span class="yildiz-bos">⭐</span>`).join("")}${o.s === 3 ? `<span class="usta-tac">👑</span>` : ""}${o.tazele ? `<span class="usta-zil">🔔</span>` : ""}</span>`;
  }

  // Konu sayfasında yıldızların altındaki kısa açıklama (çocuğa)
  function konuNotu(K, id) {
    const o = durum(K, id);
    if (o.s === 0) return "Oyna, ilk yıldızını kazan!";
    if (o.s === 1) return "⭐ Tanıştın! Bir turda neredeyse hepsini doğru yaparsan 2. yıldız gelir.";
    if (o.s === 2) return o.tazele ? "🔔 Tekrar zamanı! Bugün de çok iyi oynarsan ustalık tacını 👑 kazanırsın." : "⭐⭐ Öğrendin! Yarın tekrar oyna, unutmadığını göster, 👑 kazan.";
    return o.tazele ? "🔔 Ustalık tacını parlatma zamanı! Bir tur oyna, unutmadığını göster." : "👑 Bu konunun ustasısın!";
  }

  // Tur sonu mesajı (çocuğa)
  function sonucNotu(r) {
    if (!r) return "";
    if (r.sonra > r.once) return r.sonra === 3 ? "👑 Tebrikler! Bu konunun ustası oldun. Öğrendiğini unutmadın!" : r.sonra === 2 ? "⭐⭐ Bu konuyu öğrendin! Yarın yine oyna, ustalık tacını 👑 kazan." : "⭐ Yeni konuyla tanıştın!";
    if (r.sonra < r.once) return "Bu konuyu biraz unutmuşuz. Birkaç kez daha oynayınca yıldızın geri gelir!";
    if (r.sonra === 3) return r.oran >= 0.8 && r.u.z ? "👑 Hâlâ ustasın! Harika." : "👑 Ustasın! Biraz daha dikkatle oynayalım.";
    if (r.sonra === 2) return r.oran >= 0.8 ? "Ustalık tacı 👑 için yarın tekrar gel!" : `Ustalık tacı 👑 için başka bir gün ${r.n} sorudan ${r.gerekli} tanesini doğru yap.`;
    return `2. yıldız için ${r.n} sorudan en az ${r.gerekli} tanesini doğru yap!`;
  }

  // Bütün konular: [{ d, k }] → ders ders sayılar ve tekrar zamanı gelenler
  function ozet(K, liste) {
    const dersler = {}, tazele = [], buHafta = [];
    const pzt = new Date(); pzt.setHours(0, 0, 0, 0); pzt.setDate(pzt.getDate() - ((pzt.getDay() + 6) % 7));
    const haftaBas = tarih(pzt);
    (liste || []).forEach(({ d, k }) => {
      const o = durum(K, k.id), x = dersler[d] || (dersler[d] = [0, 0, 0, 0]);
      x[o.s]++;
      if (o.tazele) tazele.push({ d, k, s: o.s });
      if (o.s === 3 && o.u.u && o.u.u >= haftaBas) buHafta.push({ d, k });
    });
    const top = [0, 0, 0, 0]; Object.values(dersler).forEach((x) => x.forEach((v, i) => (top[i] += v)));
    return { dersler, top, tazele, buHafta };
  }

  // Veli Köşesi paneli
  function veliHtml(K, liste, DERS, SIRA) {
    const o = ozet(K, liste);
    let h = `<div class="panel"><h3>🌟 Ustalık yıldızları</h3>
      <div style="font-size:17px;margin-bottom:8px">👑 Usta: <b>${o.top[3]}</b> · ⭐⭐ Öğrendi: <b>${o.top[2]}</b> · ⭐ Tanıştı: <b>${o.top[1]}</b> · Başlamadı: <b>${o.top[0]}</b></div>`;
    (SIRA || Object.keys(o.dersler)).forEach((id) => {
      const x = o.dersler[id], D = DERS[id]; if (!x || !D) return;
      const hep = x[0] + x[1] + x[2] + x[3];
      const w = (n) => (hep ? (100 * n) / hep : 0);
      h += `<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;gap:8px;font-size:16px"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${D.ikon} ${esc(D.ad)}</span><span style="white-space:nowrap;font-size:15px">👑${x[3]} ⭐⭐${x[2]} ⭐${x[1]} / ${hep}</span></div>
        <div style="display:flex;height:12px;border-radius:8px;overflow:hidden;background:color-mix(in srgb,currentColor 12%,transparent)"><i style="width:${w(x[3])}%;background:#f59e0b"></i><i style="width:${w(x[2])}%;background:${D.renk || "#22c55e"}"></i><i style="width:${w(x[1])}%;background:color-mix(in srgb,${D.renk || "#22c55e"} 40%,#fff)"></i></div></div>`;
    });
    if (o.buHafta.length) h += `<div style="margin-top:10px">🏅 Bu hafta usta olduğu konular: ${o.buHafta.map((x) => `${DERS[x.d].ikon} ${esc(x.k.ad)}`).join(", ")}</div>`;
    h += `<div style="margin-top:10px"><b>🔔 Tekrar zamanı gelen konular</b><br>${o.tazele.length ? o.tazele.slice(0, 8).map((x) => `• ${DERS[x.d].ikon} ${esc(x.k.ad)} ${x.s === 3 ? "(usta — unutmasın diye)" : "(öğrendi — ustalık için)"}`).join("<br>") + (o.tazele.length > 8 ? `<br>… ve ${o.tazele.length - 8} konu daha` : "") : "Şimdilik yok 👍"}</div>`;
    h += hataVeliHtml(K, liste, DERS);
    h += `<div class="not" style="margin-top:8px">⭐ konuyu oynadı · ⭐⭐ bir turda en az %80 doğru · ⭐⭐⭐ 👑 başka bir günde yine en az %80 (kalıcı öğrendi). Usta olunan konular 7, 14, 30 ve 60 gün sonra tekrar sorulur; %50'nin altına düşülürse bir yıldız geri gider.</div></div>`;
    return h;
  }

  // 🔍 Basit hata türü (sade): yanlış cevap ya "👀 dikkat" ya "📖 henüz bilmiyor" sayılır.
  //   dikkat: soru gösterildikten sonra 2,5 saniyeden kısa sürede cevaplandı (acele) ya da konu zaten ⭐⭐/👑 (biliyordu, kaçırdı)
  //   bilmiyor: diğer yanlışlar (konu henüz öğreniliyor)
  // Veri: K.hataTur = { konuId: { d, b } } ve K.gunluk[gün].hd / .hb — yalnızca cihazda. Kayıt tur sonunda kaydedilir.
  const ACELE_MS = 2500;
  function hataTuru(g, sureMs) {
    const A = window.APP_TEST, K = A && A.K && A.K();
    if (!K || !g) return null;
    const acele = sureMs > 0 && sureMs < ACELE_MS;
    const biliyor = !!(g.konu && g.konu !== "hikaye" && durum(K, g.konu).s >= 2);
    const tur = acele || biliyor ? "d" : "b";
    try {
      if (g.konu && g.konu !== "hikaye") { K.hataTur = K.hataTur || {}; const x = K.hataTur[g.konu] || (K.hataTur[g.konu] = { d: 0, b: 0 }); x[tur]++; }
      if (A.gun) { const gn = A.gun(); gn[tur === "d" ? "hd" : "hb"] = (gn[tur === "d" ? "hd" : "hb"] || 0) + 1; }
    } catch (e) {}
    const not = tur === "b" ? "📖 Bunu yeni öğreniyoruz. Doğru cevabı aklında tut, sonra yine soracağım."
      : acele ? "👀 Çok hızlı seçtin! Önce soruyu dinle, sonra dikkatle seç." : "👀 Sen bunu biliyorsun! Biraz dikkat, gerisi kolay.";
    return { tur, acele, not };
  }
  // Son n günün dikkat / bilmiyor sayıları (K.gunluk'tan)
  function hataGunler(K, n, bitis) {
    let d = 0, b = 0;
    const son = bitis ? new Date(bitis) : new Date();
    for (let i = 0; i < n; i++) { const t = new Date(son); t.setDate(t.getDate() - i); const g = (K.gunluk || {})[tarih(t)]; if (g) { d += g.hd || 0; b += g.hb || 0; } }
    return { d, b };
  }
  // Veli için kısa yorum
  function hataYorum(d, b) {
    if (!d && !b) return "";
    if (d > b) return "Yanlışlarının çoğu acele ya da dikkat dağınıklığından. Soruyu sonuna kadar dinlemesini, sonra seçmesini hatırlatın.";
    if (b > d) return "Yanlışlarının çoğu yeni öğrendiği konularda; bu normaldir. Konunun bilgi kartlarını birlikte açıp kısa tekrarlar yapmak yeterli.";
    return "Dikkat ve öğrenme kaynaklı yanlışlar dengede. Kısa ve sakin tekrarlar iyi gelir.";
  }
  function hataVeliHtml(K, liste, DERS) {
    const s = hataGunler(K, 7);
    const ht = K.hataTur || {}, adi = {};
    (liste || []).forEach(({ d, k }) => (adi[k.id] = [DERS[d] ? DERS[d].ikon : "", k.ad]));
    const sirala = (al) => Object.entries(ht).filter(([id, x]) => adi[id] && x[al] >= 2).sort((a, b) => b[1][al] - a[1][al]).slice(0, 3).map(([id, x]) => `${adi[id][0]} ${esc(adi[id][1])} (${x[al]})`);
    const dk = sirala("d"), bk = sirala("b");
    let h = `<div style="margin-top:12px"><b>🔍 Yanlışların türü (son 7 gün)</b><br>`;
    if (!s.d && !s.b) h += "Bu hafta yanlış yok ya da henüz oynanmadı 👍";
    else {
      const top = s.d + s.b, w = (100 * s.d) / top;
      h += `<div style="font-size:16px;margin:4px 0">👀 Dikkat: <b>${s.d}</b> · 📖 Henüz bilmiyor: <b>${s.b}</b></div>
        <div style="display:flex;height:12px;border-radius:8px;overflow:hidden;background:#60a5fa"><i style="width:${w}%;background:#f59e0b"></i></div>
        <div style="margin-top:6px">${esc(hataYorum(s.d, s.b))}</div>`;
    }
    if (bk.length) h += `<div style="margin-top:6px">📖 En çok öğrenmekte zorlandığı: ${bk.join(", ")}</div>`;
    if (dk.length) h += `<div style="margin-top:4px">👀 En çok dikkat hatası: ${dk.join(", ")}</div>`;
    h += `<div class="not" style="margin-top:6px">👀 dikkat: 2,5 saniyeden hızlı verilen ya da zaten öğrendiği (⭐⭐) konudaki yanlış cevap · 📖 henüz bilmiyor: öğrenmekte olduğu konudaki yanlış cevap.</div></div>`;
    return h;
  }

  window.USTA = { durum, isle, isleGorevler, yaz, konuNotu, sonucNotu, ozet, veliHtml, AD, hataTuru, hataGunler, hataYorum, hataVeliHtml };
})();
