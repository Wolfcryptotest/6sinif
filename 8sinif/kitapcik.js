// 📄 Resmî LGS kitapçıklarıyla ders ders çalışma (8. sınıf).
// Sorular KOPYALANMAZ: kitapçığın MEB'deki kendi PDF'si açılır (MEB ÖDSGM kitapçıkları yazılı izin olmadan çoğaltılamaz).
// Öğrenci cevabını burada işaretler; resmî cevap anahtarıyla puanlanır, Matematik/Fen'de yanlışlar konuya bağlanır.
// Her ders 10'ar soruluk kısa setlere bölünür (Adem'in isteği: telefonda 2 saatlik deneme çözülmez).
// Veri: anahtar = resmî "A" kitapçığı cevap anahtarı; sayfa = sorunun PDF sayfası; konu = sınıf konu kimliği (yoksa null).
// lgs.js ekranındaki #kitapcikAlan'a KITAPCIK_CIZ ile çizilir. Kayıt: kayit.kitapcik[setId] = { c: [...], t, d, y, b, bitti }.
(function () {
  if (typeof kayit === "undefined" || !window.ICERIK) return;
  const m = (s) => s.split(" ").map((x) => (x === "-" ? null : "mat" + x));
  const f = (s) => s.split(" ").map((x) => (x === "-" ? null : "fen" + x));
  const KITAPCIK = [
    { yil: 2025, kaynak: "MEB ÖDSGM, 15 Haziran 2025 LGS, A kitapçığı", bolumler: [
      { ad: "Sayısal", url: "https://cdn.eba.gov.tr/yardimcikaynaklar/2025/06/lgss/2025sayisal.pdf", dersler: [
        { k: "matematik", anahtar: "DCCBADABDDBCCBBDACBA",
          sayfa: [3, 3, 3, 3, 4, 5, 6, 7, 7, 8, 8, 9, 9, 10, 11, 12, 13, 14, 15, 16],
          konu: m("3k2 3k2 8k1 3k2 10k2 6k1 8k1 7k1 7k2 6k2 1k2 7k2 10k1 2k2 9k2 9k1 5k1 3k2 11k1 4k1") },
        { k: "fen", anahtar: "ACDCBDADBCCBADACBCAD",
          sayfa: [17, 18, 18, 19, 19, 20, 21, 21, 22, 23, 24, 25, 26, 27, 28, 28, 29, 29, 30, 30],
          konu: f("2k1 2k1 2k2 6k1 6k1 6k2 6k2 3k1 3k1 1k1 5k1 5k1 7k1 7k1 7k1 4k1 4k3 4k3 4k3 4k3") }
      ] },
      { ad: "Sözel", url: "https://cdn.eba.gov.tr/yardimcikaynaklar/2025/06/lgs/2025sozel.pdf", dersler: [
        { k: "turkce", anahtar: "BACDCDBDCADCDABCCBAB", sayfa: [3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 12, 13, 13, 14, 14] },
        { k: "inkilap", anahtar: "CADBADCBBD", sayfa: [15, 15, 15, 16, 17, 17, 18, 18, 19, 19] },
        { k: "din", anahtar: "CDBBADBCAA", sayfa: [20, 20, 21, 21, 22, 22, 23, 23, 24, 24] },
        { k: "ingilizce", anahtar: "ACDBCACDDB", sayfa: [25, 25, 26, 26, 27, 27, 28, 29, 29, 30] }
      ] }
    ] }
  ];
  window.KITAPCIK = KITAPCIK;
  kayit.kitapcik = kayit.kitapcik || {};
  const DAD = { matematik: "Matematik", fen: "Fen Bilimleri", turkce: "Türkçe", inkilap: "İnkılap Tarihi", din: "Din Kültürü", ingilizce: "İngilizce" };
  const dersAd = (k) => (ICERIK[k] ? ICERIK[k].ad : DAD[k] || k);
  const ikon = (k) => (ICERIK[k] && ICERIK[k].ikon) || "📘";
  const H = "ABCD";

  // Bütün setler: { id, yil, bolum, ders, bas, son (1 tabanlı), url, kaynak }
  const setler = [];
  for (const y of KITAPCIK) for (const b of y.bolumler) for (const d of b.dersler)
    for (let i = 0; i < d.anahtar.length; i += 10) setler.push({ id: `${y.yil}-${d.k}-${i / 10 + 1}`, yil: y.yil, bolum: b, ders: d, bas: i, son: Math.min(i + 10, d.anahtar.length), no: i / 10 + 1, adet: Math.ceil(d.anahtar.length / 10), url: b.url, kaynak: y.kaynak });
  const setAd = (s) => `${s.yil} LGS · ${dersAd(s.ders.k)}${s.adet > 1 ? ` · ${s.no}. set` : ""} (${s.bas + 1}–${s.son})`;

  window.KITAPCIK_CIZ = function (kutu) {
    if (!kutu) return;
    const yillar = KITAPCIK.map((y) => y.yil);
    kutu.innerHTML = `<h2>📄 Resmî LGS Kitapçıkları</h2>
      <p class="not">Gerçek LGS sorularını ders ders, 10'ar soruluk kısa setlerle çöz. Kitapçık MEB'in kendi sitesinde açılır; cevaplarını burada işaretlersin, resmî cevap anahtarıyla netini ve eksik konularını görürsün.</p>
      ${yillar.map((yil) => {
        const ds = {};
        setler.filter((s) => s.yil === yil).forEach((s) => (ds[s.ders.k] = ds[s.ders.k] || []).push(s));
        return `<div class="izgara">${Object.entries(ds).map(([k, l]) => {
          const biten = l.filter((s) => (kayit.kitapcik[s.id] || {}).bitti).length;
          return `<button class="kart ders" data-kd="${yil}|${k}"><span class="ikon">${ikon(k)}</span><b>${yil} · ${esc(dersAd(k))}</b><span class="rozet">${l.length} set · ${biten ? `${biten} / ${l.length} set bitti` : "henüz başlanmadı"}</span></button>`;
        }).join("")}</div>`;
      }).join("")}`;
    kutu.querySelectorAll("[data-kd]").forEach((b) => (b.onclick = () => { const [y, k] = b.dataset.kd.split("|"); git(() => dersEkran(+y, k), `📄 ${y} · ${dersAd(k)}`); }));
  };

  function dersEkran(yil, k) {
    const l = setler.filter((s) => s.yil === yil && s.ders.k === k);
    ekran.innerHTML = `<p class="not">Her set yaklaşık 15 dakika. Kitapçık PDF'si yeni sekmede açılır; soruyu oradan oku, cevabını burada işaretle.</p>
      <div class="izgara">${l.map((s) => { const r = kayit.kitapcik[s.id] || {}; const dolu = (r.c || []).filter((x) => x != null).length;
        return `<button class="kart oyun-mod" data-s="${s.id}"><span class="ikon">${r.bitti ? "✅" : dolu ? "⏳" : "📝"}</span><b>${esc(setAd(s))}</b><span class="rozet">${r.bitti ? `Net ${netYaz(r.d - r.y / 3)} · ${r.d} doğru, ${r.y} yanlış, ${r.b} boş` : dolu ? `${dolu} / ${s.son - s.bas} işaretlendi · devam et` : `${s.son - s.bas} soru · kitapçık s. ${s.ders.sayfa[s.bas]}–${s.ders.sayfa[s.son - 1]}`}</span></button>`; }).join("")}</div>
      <p class="not">Kaynak: ${esc(l[0].kaynak)}. Sorular ve kitapçığın hakları MEB'e aittir; burada yalnızca cevap anahtarı kullanılır.</p>`;
    ekran.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => { const s = setler.find((x) => x.id === b.dataset.s); const r = kayit.kitapcik[s.id]; git(() => (r && r.bitti ? sonuc(s) : setEkran(s)), "📝 " + setAd(s)); }));
  }

  const netYaz = (n) => (Math.round(n * 100) / 100).toLocaleString("tr-TR");
  const pdf = (s, p) => `${s.url}#page=${p}`;

  function setEkran(s) {
    const r = kayit.kitapcik[s.id] = kayit.kitapcik[s.id] && !kayit.kitapcik[s.id].bitti ? kayit.kitapcik[s.id] : { c: [], t0: Date.now() };
    const n = s.son - s.bas;
    ekran.innerHTML = `
      <a class="btn" href="${esc(pdf(s, s.ders.sayfa[s.bas]))}" target="_blank" rel="noopener" style="display:block;text-align:center;margin-bottom:10px">📄 Kitapçığı aç (s. ${s.ders.sayfa[s.bas]}–${s.ders.sayfa[s.son - 1]})</a>
      <p class="not">${esc(s.bolum.ad)} bölüm kitapçığı, ${esc(dersAd(s.ders.k))} ${s.bas + 1}–${s.son}. sorular. Emin olmadığın soruyu boş bırakabilirsin; 3 yanlış 1 doğruyu götürür.</p>
      <div id="kcSorular"></div>
      <button class="btn" id="kcBitir" style="width:100%;margin-top:12px">Bitir ve kontrol et</button>`;
    const alan = $("kcSorular");
    for (let i = 0; i < n; i++) {
      const no = s.bas + i + 1, p = s.ders.sayfa[s.bas + i];
      const sat = document.createElement("div");
      sat.className = "kc-satir";
      sat.style.cssText = "display:flex;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid rgba(127,127,127,.2)";
      sat.innerHTML = `<a href="${esc(pdf(s, p))}" target="_blank" rel="noopener" style="min-width:64px;text-decoration:none"><b>${no}.</b> <small>s. ${p}</small></a>` +
        H.split("").map((h, j) => `<button class="secenek" data-i="${i}" data-j="${j}" style="flex:1;min-width:0;margin:0;padding:10px 0;text-align:center">${h}</button>`).join("");
      alan.appendChild(sat);
    }
    const boya = () => alan.querySelectorAll("[data-i]").forEach((b) => {
      const sec = r.c[+b.dataset.i] === +b.dataset.j;
      b.classList.toggle("secili", sec);
      b.style.background = sec ? "var(--vurgu, #4f7cff)" : "";
      b.style.color = sec ? "#fff" : "";
    });
    alan.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => {
      const i = +b.dataset.i, j = +b.dataset.j;
      r.c[i] = r.c[i] === j ? null : j; // aynı harfe yeniden basınca boş bırakılır
      kaydet(); boya();
    }));
    boya();
    $("kcBitir").onclick = () => {
      const bos = Array.from({ length: n }, (_, i) => r.c[i]).filter((x) => x == null).length;
      if (bos && !confirm(`${bos} soru boş. Yine de bitirilsin mi?`)) return;
      let d = 0, y = 0, b = 0;
      const sn = Math.min(120, ((Date.now() - (r.t0 || Date.now())) / 1000) / n);
      for (let i = 0; i < n; i++) {
        const c = r.c[i], dogru = H.indexOf(s.ders.anahtar[s.bas + i]);
        if (c == null) { b++; continue; }
        const ok = c === dogru;
        ok ? d++ : y++;
        const konu = s.ders.konu && s.ders.konu[s.bas + i];
        if (konu) soruKaydet(konu, ok, sn);
      }
      Object.assign(r, { t: Date.now(), d, y, b, bitti: true });
      kayit.denemeler = kayit.denemeler || [];
      kayit.denemeler.push({ t: Date.now(), ad: setAd(s), dersler: { [s.ders.k]: { d, y, b } } });
      kaydet();
      git(() => sonuc(s), "📝 " + setAd(s), false);
    };
  }

  function sonuc(s) {
    const r = kayit.kitapcik[s.id], n = s.son - s.bas;
    const eksik = {};
    for (let i = 0; i < n; i++) {
      const c = r.c[i], dogru = H.indexOf(s.ders.anahtar[s.bas + i]), konu = s.ders.konu && s.ders.konu[s.bas + i];
      if (konu && c !== dogru) (eksik[konu] = eksik[konu] || []).push(s.bas + i + 1);
    }
    const sonraki = setler.find((x) => x.yil === s.yil && x.ders.k === s.ders.k && x.no === s.no + 1);
    ekran.innerHTML = `
      <div class="duyuru"><b>Net: ${netYaz(r.d - r.y / 3)}</b>${r.d} doğru · ${r.y} yanlış · ${r.b} boş</div>
      <table class="tablo"><tr><th>Soru</th><th>Senin</th><th>Doğru</th></tr>${Array.from({ length: n }, (_, i) => {
        const c = r.c[i], dg = s.ders.anahtar[s.bas + i], ok = c != null && H[c] === dg, p = s.ders.sayfa[s.bas + i];
        return `<tr><td><a href="${esc(pdf(s, p))}" target="_blank" rel="noopener">${s.bas + i + 1}. soru (s. ${p})</a></td><td>${c == null ? "—" : H[c]}</td><td>${ok ? "✅" : c == null ? "⬜" : "❌"} ${dg}</td></tr>`;
      }).join("")}</table>
      ${Object.keys(eksik).length ? `<h2>🔍 Çalışman gereken konular</h2><div class="izgara">${Object.entries(eksik).map(([id, nolar]) => { const kb = konuBul(id); return kb ? `<button class="kart oyun-mod" data-k="${id}"><span class="ikon">📚</span><b>${esc(kb.konu.ad)}</b><span class="rozet">${nolar.join(", ")}. soru · konuyu tekrar et</span></button>` : ""; }).join("")}</div>` : r.d === n ? `<p class="not">🎉 Hepsi doğru!</p>` : ""}
      <p class="not">Yanlış ve boş bıraktığın soruları kitapçıkta tekrar çöz: önce cevabı görmeden, sonra doğru şıkla karşılaştırarak.</p>
      ${sonraki ? `<button class="btn" id="kcSonraki" style="width:100%;margin-top:8px">Sıradaki set: ${esc(setAd(sonraki))} →</button>` : ""}
      <button class="btn ikincil" id="kcYeniden" style="width:100%;margin-top:8px">Bu seti yeniden çöz</button>`;
    ekran.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { const k = konuBul(b.dataset.k).konu; git(() => konuSayfa(k), k.ad); }));
    if ($("kcSonraki")) $("kcSonraki").onclick = () => git(() => { const rr = kayit.kitapcik[sonraki.id]; rr && rr.bitti ? sonuc(sonraki) : setEkran(sonraki); }, "📝 " + setAd(sonraki));
    $("kcYeniden").onclick = () => { delete kayit.kitapcik[s.id]; kaydet(); git(() => setEkran(s), "📝 " + setAd(s), false); };
  }
})();
