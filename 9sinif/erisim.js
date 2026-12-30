// Erişilebilirlik (D2): yazı boyutu ve renk körlüğüne uygun doğru/yanlış renkleri.
// Ana kopya kökte; 5, 7–12 ve v2'ye aynen kopyalanır. app.js'ten ÖNCE yüklenir. Ayar cihazda kalır (localStorage "erisim").
(function () {
  const ANAHTAR = "erisim";
  const BOYLAR = [[1, "Normal"], [1.15, "Büyük"], [1.3, "Çok büyük"]];
  const oku = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } };
  const yaz = (a) => { try { localStorage.setItem(ANAHTAR, JSON.stringify(a)); } catch (e) {} };
  // Renk körlüğü: Okabe-Ito paletinden mavi (doğru) ve turuncu (yanlış); renge ek olarak ✓ / ✗ işareti.
  const css = document.createElement("style");
  css.textContent = `html.rk{--yesil:#0072b2;--kirmizi:#d55e00}
html.rk .secenek.dogru::before{content:"✓ ";font-weight:700}
html.rk .secenek.yanlis::before{content:"✗ ";font-weight:700}
.er-satir{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}`;
  document.head.appendChild(css);
  function uygula() {
    const a = oku(), h = document.documentElement;
    h.style.zoom = a.boy && a.boy !== 1 ? String(a.boy) : "";
    h.classList.toggle("rk", !!a.rk);
  }
  uygula();
  window.ERISIM = {
    ayarHTML() {
      const a = oku(), boy = a.boy || 1;
      return `<div class="er-satir"><span>🔠 Yazı boyutu:</span>${BOYLAR.map(([v, ad]) => `<button class="cip ${v === boy ? "secili" : ""}" data-erboy="${v}">${ad}</button>`).join("")}</div>
        <div class="er-satir"><span>🎨 Doğru/yanlış renkleri:</span><button class="cip ${!a.rk ? "secili" : ""}" data-errk="0">Yeşil / kırmızı</button><button class="cip ${a.rk ? "secili" : ""}" data-errk="1">Mavi / turuncu ✓✗</button></div>`;
    },
    bagla(el) {
      el.querySelectorAll("[data-erboy]").forEach((b) => (b.onclick = () => { const a = oku(); a.boy = +b.dataset.erboy; yaz(a); uygula(); el.innerHTML = window.ERISIM.ayarHTML(); window.ERISIM.bagla(el); }));
      el.querySelectorAll("[data-errk]").forEach((b) => (b.onclick = () => { const a = oku(); a.rk = b.dataset.errk === "1"; yaz(a); uygula(); el.innerHTML = window.ERISIM.ayarHTML(); window.ERISIM.bagla(el); }));
    }
  };
})();
