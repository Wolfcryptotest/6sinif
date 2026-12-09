// 🎬 Animasyonlu Ders (1–4): sahne sahne ilerleyen, anlatımla eş zamanlı hareketli ders + "Durdur, sen dene" soruları.
// app.js'ten ÖNCE ya da sonra yüklenebilir; konu sayfası window.ANIM_DERS[konuId] varsa "🎬 Animasyonlu Ders" düğmesini gösterir.
// Sahne: { ses: anlatım metni (altyazı da odur), ciz(el): sahnenin görselini kurar, soru?: { metin, sec: [..], dogru: i, ipucu, cozum }, sure?: en az ms }
// Ses şimdilik tarayıcının Türkçe sesidir (APP.konus). İleride her sahneye kayıtlı ses (sahne.mp3) eklenebilir; o zaman o çalınır.
(function () {
  const ANIM = (window.ANIM_DERS = window.ANIM_DERS || {});
  const HARF = { I: "ı", V: "ve", X: "iks" };
  const goster_ = (m) => String(m).replace(/\[([IVX]+)\]/g, "$1"); // ekranda: IV
  const soyle_ = (m) => String(m).replace(/\[([IVX]+)\]/g, (_, r) => r.split("").map((c) => HARF[c]).join(", ")); // seste: ı, ve
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  document.head.insertAdjacentHTML("beforeend", `<style>
.ad-sahne{position:relative;background:linear-gradient(160deg,#fffaf0,#fff3d6);border:3px solid #f4d38a;border-radius:24px;min-height:330px;padding:16px 12px 12px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#3b2a12}
html.koyu .ad-sahne,body.koyu .ad-sahne{background:linear-gradient(160deg,#2a2418,#3a2f1a);border-color:#7a6230;color:#fdf3dc}
.ad-alt{background:var(--kart,#fff);border:2px solid var(--sinir,#e5e7eb);border-radius:16px;padding:10px 14px;margin:10px 0 6px;font-size:19px;line-height:1.45;min-height:60px}
.ad-alt span{opacity:.15;transition:opacity .25s}.ad-alt span.on{opacity:1}
.ad-bar{height:8px;border-radius:8px;background:#0001;overflow:hidden;margin:4px 0 8px}.ad-bar i{display:block;height:100%;width:0;background:var(--renk,#ff8a00);transition:width .5s}
.ad-say{font-size:14px;opacity:.7;text-align:center}
.ad-r{font-family:Georgia,"Times New Roman",serif;font-weight:700;letter-spacing:2px;line-height:1}
.ad-gir{animation:adGir .6s cubic-bezier(.2,1.4,.4,1) both}.ad-sol{animation:adSol .6s ease both}.ad-sag{animation:adSag .6s ease both}.ad-yuk{animation:adYuk .6s ease both}
.ad-nabiz{animation:adNabiz 1.2s ease-in-out infinite}
@keyframes adGir{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
@keyframes adSol{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:none}}
@keyframes adSag{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:none}}
@keyframes adYuk{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes adNabiz{50%{transform:scale(1.08)}}
.ad-satir{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
.ad-kart{background:#fff;border:3px solid #f0c061;border-radius:18px;padding:10px 14px;text-align:center;min-width:84px;box-shadow:0 3px 0 #f0c06155}
html.koyu .ad-kart,body.koyu .ad-kart{background:#1f1a10}
.ad-kart small{display:block;font-size:15px;font-weight:700;opacity:.8;margin-top:4px}
.ad-esit{font-size:30px;font-weight:900;color:#e07a00}
.ad-artı{color:#16a34a}.ad-eksi{color:#dc2626}
.ad-ok{font-size:15px;font-weight:800;padding:2px 8px;border-radius:10px;display:inline-block}
.ad-tablo{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:420px}
.ad-tablo div{background:#fff;border:2px solid #f0c061;border-radius:10px;text-align:center;padding:4px 2px;font-size:13px;font-weight:700}
html.koyu .ad-tablo div,body.koyu .ad-tablo div{background:#1f1a10}
.ad-tablo b{display:block;font-family:Georgia,serif;font-size:20px;color:#b45309}
.ad-sec{display:grid;gap:10px;margin:10px 0}.ad-sec button{font-size:24px;font-weight:800;padding:14px;border-radius:16px;border:3px solid var(--sinir,#e5e7eb);background:var(--kart,#fff);color:inherit;cursor:pointer}
.ad-sec button.dogru{background:#dcfce7;border-color:#16a34a;color:#14532d}.ad-sec button.yanlis{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
.ad-not{font-size:17px;padding:10px 12px;border-radius:14px;background:#fef9c3;color:#713f12;margin:6px 0}
.ad-baslik{font-size:22px;font-weight:900;text-align:center}
</style>`);

  // ---------- Motor ----------
  function oynat(k, ekran, bitince) {
    const D = ANIM[k.id]; if (!D) return;
    const sahneler = D.sahneler;
    ekran.insertAdjacentHTML("beforeend", `<div class="ad-bar"><i></i></div><div class="ad-sahne"></div><div class="ad-alt" aria-live="polite"></div><div class="ad-soru"></div><div class="satir ad-tus"></div><div class="ad-say"></div>`);
    const bar = ekran.querySelector(".ad-bar i"), sahne = ekran.querySelector(".ad-sahne"), alt = ekran.querySelector(".ad-alt"), soruK = ekran.querySelector(".ad-soru"), tus = ekran.querySelector(".ad-tus"), say = ekran.querySelector(".ad-say");
    let i = 0, durdu = false, zaman = [], nesil = 0;
    const temizle = () => { zaman.forEach(clearTimeout); zaman = []; nesil++; };
    const sonra = (f, ms) => { const n = nesil; zaman.push(setTimeout(() => { if (sahne.isConnected && n === nesil) f(); }, ms)); };
    const dur = () => { try { APP.sesDur(); } catch (e) {} };
    const konus = (m, s) => { try { APP.konus(soyle_(m), s, true); } catch (e) { if (s) s(); } };
    const btn = (m, f, ana) => { const b = document.createElement("button"); b.className = "buyukbtn" + (ana ? "" : " ikincil"); b.innerHTML = m; b.onclick = f; return b; };
    function tuslar(son) {
      tus.innerHTML = "";
      if (son) { tus.append(btn("🔁 Baştan izle", () => { i = 0; durdu = false; goster(); }), btn("🎮 Şimdi Oyna!", () => { temizle(); dur(); bitince(); }, true)); return; }
      tus.append(btn("⏮", () => { temizle(); dur(); i = Math.max(0, i - 1); durdu = false; goster(); }));
      tus.append(btn(durdu ? "▶ Devam" : "⏸ Durdur", () => { durdu = !durdu; if (durdu) { temizle(); dur(); tuslar(); } else goster(); }));
      tus.append(btn("⏭", () => { temizle(); dur(); i = Math.min(sahneler.length, i + 1); durdu = false; goster(); }));
    }
    // Altyazı: kelimeler konuşma ilerledikçe belirginleşir (ses yoksa okuma hızında)
    function altyazi(metin, ms) {
      const w = goster_(metin).split(/\s+/); alt.innerHTML = w.map((x) => `<span>${esc(x)}</span>`).join(" ");
      const sp = alt.querySelectorAll("span"), adim = ms / Math.max(1, w.length);
      sp.forEach((s, n) => sonra(() => s.classList.add("on"), n * adim));
    }
    function goster() {
      temizle(); soruK.innerHTML = "";
      if (i >= sahneler.length) {
        bar.style.width = "100%"; sahne.innerHTML = `<div class="ad-gir" style="font-size:80px">🎉</div><div class="ad-baslik ad-yuk">${esc(D.bitis || "Harika! Dersi bitirdin.")}</div>`;
        alt.textContent = D.bitis || ""; konus(D.bitis || "Harika! Dersi bitirdin."); say.textContent = ""; tuslar(true); try { APP.konfeti(); } catch (e) {} return;
      }
      const s = sahneler[i]; bar.style.width = (i / sahneler.length) * 100 + "%"; say.textContent = `${i + 1} / ${sahneler.length}`;
      sahne.innerHTML = ""; s.ciz(sahne, sonra); tuslar();
      const kelime = s.ses.split(/\s+/).length, enAz = s.sure || 1500 + kelime * 360;
      altyazi(s.ses, kelime * 330);
      let sesBitti = false, sureDoldu = false;
      const ilerle = () => { if (!sesBitti || !sureDoldu || durdu) return; if (s.soru) soruSor(s.soru); else sonra(() => { i++; goster(); }, 900); };
      sonra(() => { sureDoldu = true; ilerle(); }, enAz);
      sonra(() => { sesBitti = true; ilerle(); }, 9000 + kelime * 700); // ses takılırsa yedek
      sonra(() => konus(s.ses, () => { sesBitti = true; ilerle(); }), 300);
    }
    function soruSor(q) {
      let hak = 0; tuslar(); durdu = false;
      soruK.innerHTML = `<div class="ad-not">⏸️ <b>Durdur, sen dene!</b> ${esc(goster_(q.metin))}</div><div class="ad-sec">${q.sec.map((x, n) => `<button data-n="${n}">${esc(x)}</button>`).join("")}</div><div class="ad-geri"></div>`;
      const geri = soruK.querySelector(".ad-geri");
      try { soruK.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
      konus(q.metin);
      soruK.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => {
        const n = +b.dataset.n;
        if (n === q.dogru) {
          b.classList.add("dogru"); soruK.querySelectorAll("[data-n]").forEach((x) => (x.disabled = true));
          try { APP.efekt("dogru"); } catch (e) {}
          const m = (hak ? "Şimdi doğru! " : "Aferin, doğru! ") + q.cozum; geri.innerHTML = `<div class="ad-not">✅ ${esc(goster_(m))}</div>`;
          konus(m, () => sonra(() => { i++; goster(); }, 1200));
        } else {
          b.classList.add("yanlis"); b.disabled = true; hak++; try { APP.efekt("yanlis"); } catch (e) {}
          const m = hak === 1 ? "Bir daha düşün. İpucu: " + q.ipucu : "Doğru cevap " + q.sec[q.dogru] + ". " + q.cozum;
          geri.innerHTML = `<div class="ad-not">${hak === 1 ? "🤔" : "💡"} ${esc(goster_(m))}</div>`;
          if (hak > 1) { const d = soruK.querySelector(`[data-n="${q.dogru}"]`); d.classList.add("dogru"); soruK.querySelectorAll("[data-n]").forEach((x) => (x.disabled = true)); konus(m, () => sonra(() => { i++; goster(); }, 1500)); }
          else konus(m);
        }
      }));
    }
    goster();
  }
  window.ANIM_DERS_OYNAT = oynat;

  // ---------- Görsel yardımcılar ----------
  const h = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };
  const gec = (ms) => `animation-delay:${ms}ms`;
  // Romen rakamlı analog saat (SVG). rakamGecikme: rakamlar sırayla belirir (ms); akrep/yelkovan açıları dışarıdan döndürülebilir.
  function saat({ saat: sa = 3, dakika = 0, romen = true, sirali = 0, boyut = 230, dort = "IV" } = {}) {
    const R = (n) => (n === 4 ? dort : window.ROMEN ? ROMEN(n) : String(n));
    let rakam = "";
    for (let n = 1; n <= 12; n++) {
      const a = (n * 30 * Math.PI) / 180, x = 100 + 72 * Math.sin(a), y = 100 - 72 * Math.cos(a) + 6;
      rakam += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${romen ? 15 : 18}" fill="#3b2a12" class="ad-gir" style="${gec(sirali * n)}">${romen ? R(n) : n}</text>`;
    }
    let cizgi = ""; for (let n = 0; n < 60; n++) { const a = (n * 6 * Math.PI) / 180, r1 = n % 5 ? 90 : 86; cizgi += `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + 94 * Math.sin(a)).toFixed(1)}" y2="${(100 - 94 * Math.cos(a)).toFixed(1)}" stroke="#7c5a20" stroke-width="${n % 5 ? 1 : 2.5}"/>`; }
    const ak = ((sa % 12) + dakika / 60) * 30, ye = dakika * 6;
    return `<svg viewBox="0 0 200 200" width="${boyut}" height="${boyut}" role="img" aria-label="Romen rakamlı saat"><circle cx="100" cy="100" r="97" fill="#fffdf7" stroke="#b07a1e" stroke-width="5"/>${cizgi}${rakam}
      <g class="akrep" style="transform-origin:100px 100px;transform:rotate(${ak}deg);transition:transform 1.6s ease"><line x1="100" y1="100" x2="100" y2="56" stroke="#1f2937" stroke-width="7" stroke-linecap="round"/></g>
      <g class="yelkovan" style="transform-origin:100px 100px;transform:rotate(${ye}deg);transition:transform 1.6s ease"><line x1="100" y1="100" x2="100" y2="34" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/></g>
      <circle cx="100" cy="100" r="6" fill="#1f2937"/></svg>`;
  }
  const kart = (r, alt, cls, ms, boyut) => `<div class="ad-kart ${cls || "ad-gir"}" style="${gec(ms || 0)}"><div class="ad-r" style="font-size:${boyut || 48}px">${r}</div>${alt != null ? `<small>${alt}</small>` : ""}</div>`;

  // ---------- 3. sınıf Matematik: Romen Rakamları (m20) ----------
  // Kaynak: MEB TYMM İlkokul Matematik 3. sınıf, MAT.3.1.13 öğrenme-öğretme uygulamaları (Romen rakamlarının tarihsel kullanımı, saatlerde ve
  // diğer derslerde kullanımı, 1'den 24'e kadar yazma, Romen rakamlı analog saat tasarlama). Kurallar standart Romen rakamı yazımıdır.
  ANIM.m20 = {
    bitis: "Harika! Artık Romen rakamlarının gizli kodunu biliyorsun. Şimdi oyunda kendini dene!",
    sahneler: [
      { ses: "Merhaba! Şu saate bir bak. Üzerinde bildiğimiz rakamlar yok. Onların yerine [I], [V], [X] gibi işaretler var. Bunlara Romen rakamları denir. Bugün bu gizli kodu birlikte çözeceğiz. Dersin sonunda bu saati sen de okuyabileceksin!",
        ciz: (el) => { el.append(h(`<div class="ad-gir">${saat({ saat: 3, sirali: 120 })}</div>`), h(`<div class="ad-baslik ad-yuk" style="${gec(1700)}">Bu rakamlar neden farklı? 🤔</div>`)); } },
      { ses: "Romen rakamlarını çok eski zamanlarda Roma'da yaşayan insanlar kullanırdı. Sayıları harflere benzeyen işaretlerle yazarlardı. Bu rakamları bugün de görürüz: bazı saatlerde, kitapların bölüm numaralarında ve yüzyılların yazılışında. Örneğin içinde yaşadığımız yüzyıl, yirmi birinci yüzyıldır ve [XXI] diye yazılır.",
        ciz: (el) => { el.append(h(`<div class="ad-gir" style="font-size:70px">🏛️</div>`), h(`<div class="ad-baslik ad-yuk" style="${gec(400)}">Eski Roma'dan bugüne</div>`),
          h(`<div class="ad-satir">${kart("🕰️", "Saatler", "ad-yuk", 4200, 40)}${kart("📖", "I. Bölüm", "ad-yuk", 5200, 40)}${kart("XXI.", "yüzyıl", "ad-yuk", 6600, 34)}</div>`)); } },
      { ses: "Önce üç temel işareti tanıyalım. Birincisi [I]. Bir çubuğa benzer, değeri birdir. Parmağını kaldır, işte bir tane [I]!",
        ciz: (el) => { el.append(h(`<div class="ad-satir"><div class="ad-sol" style="font-size:90px">☝️</div><div class="ad-esit ad-gir" style="${gec(900)}">→</div>${kart("I", "bir", "ad-gir", 1300, 90)}</div>`), h(`<div class="ad-baslik ad-yuk" style="${gec(2200)}">I = 1</div>`)); } },
      { ses: "İkinci işaret [V], değeri beştir. Elini aç ve başparmağınla işaret parmağına bak: bir [V] şekli görürsün. Bir elde beş parmak var; [V] de beştir. Bu, aklında tutman için küçük bir ipucu.",
        ciz: (el) => { el.append(h(`<div class="ad-satir"><div class="ad-sol" style="font-size:90px">🖐️</div><div class="ad-esit ad-gir" style="${gec(900)}">→</div>${kart("V", "beş", "ad-gir", 1300, 90)}</div>`), h(`<div class="ad-baslik ad-yuk" style="${gec(2200)}">V = 5</div>`)); } },
      { ses: "Üçüncü işaret [X], değeri ondur. İki tane [V] işaretini uç uca koy, birini ters çevir: bir [X] olur. İki el, on parmak. [X] eşittir on.",
        ciz: (el) => { el.append(h(`<div class="ad-satir">${kart("V", null, "ad-sol", 300, 70)}${kart('<span style="display:inline-block;transform:rotate(180deg)">V</span>', null, "ad-sag", 900, 70)}<div class="ad-esit ad-gir" style="${gec(1700)}">→</div>${kart("X", "on", "ad-gir", 2200, 90)}</div>`), h(`<div class="ad-baslik ad-yuk" style="${gec(3000)}">X = 10</div>`)); } },
      { ses: "Hadi bakalım, aklında kaldı mı?",
        soru: { metin: "Hangisinin değeri beştir?", sec: ["I", "V", "X"], dogru: 1, ipucu: "Bir elde kaç parmak var? O işaret el şekline benziyordu.", cozum: "V, beştir." },
        ciz: (el) => { el.append(h(`<div class="ad-satir">${kart("I", "?", "ad-gir", 0)}${kart("V", "?", "ad-gir", 200)}${kart("X", "?", "ad-gir", 400)}</div>`)); } },
      { ses: "Şimdi ilk kural. Aynı işaret yan yana gelince değerleri toplanır. [II], bir artı bir, iki eder. [III], üç eder. [XX] ise yirmidir. Ama dikkat: bir işaret en fazla üç kez yan yana yazılır. [V] ise hiç tekrar edilmez; on için [VV] değil, [X] yazarız.",
        ciz: (el) => { el.append(h(`<div class="ad-baslik ad-gir">1. kural: Aynı işaretler toplanır</div>`), h(`<div class="ad-satir">${kart("II", "1 + 1 = 2", "ad-yuk", 1800)}${kart("III", "1 + 1 + 1 = 3", "ad-yuk", 3200)}${kart("XX", "10 + 10 = 20", "ad-yuk", 4600)}</div>`),
          h(`<div class="ad-not ad-yuk" style="${gec(7000)}">⚠️ En fazla <b>3 kez</b> yan yana: <b>IIII</b> yazılmaz. <b>VV</b> de yazılmaz, 10 = X.</div>`)); } },
      { ses: "İkinci kural. Büyük bir işaretin sağına küçük bir işaret gelirse ekleriz. [V] işaretinin sağına [I] gelirse, beş artı bir, altı olur: [VI]. Bir [I] daha eklersek yedi. Bir tane daha eklersek sekiz. [X] işaretinin sağına [I] gelirse on bir olur.",
        ciz: (el) => { el.append(h(`<div class="ad-baslik ad-gir">2. kural: Sağdaki küçük işaret <span class="ad-artı">eklenir</span> 👉</div>`), h(`<div class="ad-satir">${kart("VI", "5 + 1 = 6", "ad-sag", 2600)}${kart("VII", "5 + 2 = 7", "ad-sag", 4000)}${kart("VIII", "5 + 3 = 8", "ad-sag", 5000)}${kart("XI", "10 + 1 = 11", "ad-sag", 6400)}</div>`)); } },
      { ses: "Peki dört nasıl yazılır? Dört tane [I] yazamayız, çünkü bir işaret en fazla üç kez yan yana gelir. Bunun yerine küçük işareti büyüğün soluna koyar ve çıkarırız. [IV]: beşten bir eksik, yani dört. [IX]: ondan bir eksik, yani dokuz.",
        ciz: (el) => { el.append(h(`<div class="ad-baslik ad-gir">3. kural: Soldaki küçük işaret <span class="ad-eksi">çıkarılır</span> 👈</div>`), h(`<div class="ad-satir">${kart('<s style="opacity:.5">IIII</s>', "yazılmaz", "ad-gir", 1500, 40)}${kart("IV", "5 − 1 = 4", "ad-sol", 4800)}${kart("IX", "10 − 1 = 9", "ad-sol", 7200)}</div>`)); } },
      { ses: "Sağ mı, sol mu? İşte en önemli nokta. Küçük işaret sağdaysa ekle, soldaysa çıkar. [VI] altıdır, [IV] dörttür. [XI] on birdir, [IX] dokuzdur.",
        ciz: (el) => { el.append(h(`<div class="ad-satir">${kart("VI", '<span class="ad-ok ad-artı">sağda → 6</span>', "ad-gir", 800)}${kart("IV", '<span class="ad-ok ad-eksi">solda → 4</span>', "ad-gir", 2000)}</div>`), h(`<div class="ad-satir">${kart("XI", '<span class="ad-ok ad-artı">sağda → 11</span>', "ad-gir", 3600)}${kart("IX", '<span class="ad-ok ad-eksi">solda → 9</span>', "ad-gir", 4800)}</div>`)); } },
      { ses: "Şimdi sıra sende.",
        soru: { metin: "[XI] kaçtır?", sec: ["9", "11", "12"], dogru: 1, ipucu: "[I], [X] işaretinin sağında mı, solunda mı? Sağdaysa ekliyorduk.", cozum: "[I], [X] işaretinin sağında: on artı bir, on bir." },
        ciz: (el) => { el.append(h(`<div class="ad-satir">${kart("XI", "= ?", "ad-gir ad-nabiz", 0, 80)}</div>`)); } },
      { ses: "Büyük sayıları parçalara ayırırsak işimiz kolaylaşır. On dört, on artı dört demektir. On [X], dört [IV]. Yan yana yazınca [XIV] olur. On dokuz, on artı dokuz: [XIX]. Yirmi dört, yirmi artı dört: [XXIV].",
        ciz: (el) => { el.append(h(`<div class="ad-baslik ad-gir">Parçala ve yaz 🧩</div>`),
          h(`<div class="ad-satir">${kart("14", null, "ad-gir", 500, 34)}<span class="ad-esit">=</span>${kart("X", "10", "ad-yuk", 1500, 34)}<span class="ad-esit">+</span>${kart("IV", "4", "ad-yuk", 2300, 34)}<span class="ad-esit">→</span>${kart("XIV", null, "ad-gir", 3300, 40)}</div>`),
          h(`<div class="ad-satir">${kart("19", null, "ad-gir", 5600, 30)}<span class="ad-esit">→</span>${kart("XIX", "X + IX", "ad-gir", 6400, 34)}${kart("24", null, "ad-gir", 8200, 30)}<span class="ad-esit">→</span>${kart("XXIV", "XX + IV", "ad-gir", 9000, 34)}</div>`)); } },
      { ses: "Bir soru daha.",
        soru: { metin: "On dokuz Romen rakamıyla nasıl yazılır?", sec: ["XVIIII", "XIX", "IXX"], dogru: 1, ipucu: "On dokuzu on artı dokuz diye parçala. Dokuz nasıl yazılıyordu? Unutma, aynı işaret dört kez yan yana gelmez.", cozum: "On, [X]; dokuz, [IX]. Birlikte [XIX]." },
        ciz: (el) => { el.append(h(`<div class="ad-satir">${kart("19", "= ?", "ad-gir ad-nabiz", 0, 70)}</div>`)); } },
      { ses: "Şimdi birden yirmi dörde kadar bütün sayılara bakalım. Desene dikkat et: on birden yirmiye kadar, birden ona kadar olan sayıların başına bir [X] gelir. Yirmi birden sonra başta iki [X] vardır.",
        sure: 12500,
        ciz: (el, sonra) => { const t = h(`<div class="ad-tablo"></div>`); for (let n = 1; n <= 24; n++) t.insertAdjacentHTML("beforeend", `<div class="ad-gir" style="${gec(250 * n)}${n > 10 ? ";border-color:#60a5fa" : ""}${n > 20 ? ";border-color:#a78bfa" : ""}"><b>${ROMEN(n)}</b>${n}</div>`); el.append(t); } },
      { ses: "Saatlerde birden on ikiye kadar Romen rakamları kullanılır. Akrep [IX] rakamını, yelkovan [XII] rakamını gösteriyorsa saat tam dokuzdur. Küçük bir merak notu: Bazı eski saatlerde dört, [IV] yerine dört çubukla yazılmıştır. Bu, saat yapanların eski bir geleneğidir. Biz sayı yazarken her zaman [IV] yazarız.",
        ciz: (el, sonra) => { const s = h(`<div class="ad-gir">${saat({ saat: 12, dakika: 0, sirali: 60 })}</div>`); el.append(s, h(`<div class="ad-baslik ad-yuk" style="${gec(4500)}">Akrep IX'da → saat 9</div>`));
          sonra(() => { const a = s.querySelector(".akrep"); if (a) a.style.transform = "rotate(270deg)"; }, 3000); } },
      { ses: "Saati sen oku.",
        soru: { metin: "Akrep [VII] rakamını, yelkovan [XII] rakamını gösteriyor. Saat kaç?", sec: ["Saat 7", "Saat 12", "Saat 6"], dogru: 0, ipucu: "Saati akrep gösterir. [VII]: beş artı iki.", cozum: "[VII], yedidir. Saat tam yedi." },
        ciz: (el) => { el.append(h(`<div class="ad-gir">${saat({ saat: 7, dakika: 0 })}</div>`)); } },
      { ses: "Bugün çok şey öğrendik. Üç işaret: [I] bir, [V] beş, [X] on. Ve üç kural: Aynı işaret en fazla üç kez yan yana yazılır. Büyüğün sağındaki küçük eklenir. Büyüğün solundaki küçük çıkarılır. Evde bir kâğıda daire çiz, saatin rakamlarını [I] rakamından [XII] rakamına kadar Romen rakamlarıyla yerleştir ve kendi saatini tasarla!",
        sure: 16000,
        ciz: (el) => { el.append(h(`<div class="ad-satir">${kart("I", "1", "ad-gir", 300, 40)}${kart("V", "5", "ad-gir", 900, 40)}${kart("X", "10", "ad-gir", 1500, 40)}</div>`),
          h(`<div class="ad-not ad-yuk" style="${gec(4500)}">1️⃣ En fazla 3 kez yan yana &nbsp; 2️⃣ Sağdaki küçük <b class="ad-artı">+</b> &nbsp; 3️⃣ Soldaki küçük <b class="ad-eksi">−</b></div>`),
          h(`<div class="ad-baslik ad-yuk" style="${gec(11500)}">✂️ Kendi Romen saatini tasarla!</div>`)); } }
    ]
  };
})();
