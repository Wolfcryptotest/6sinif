// yks/yks-sinav.js dosyasını üretir: node araclar/yks-sinav/uret.js
// Her soruda şık sayısı, tekrar, çözümün cevabı içermesi ve (matematikte) bağımsız hesapla aynı sonuç denetlenir; biri tutmazsa dosya yazılmaz.
const fs = require("fs"), path = require("path");
const L = [], H = [];
const K = (a, b) => `<span class="kes"><i>${a}</i><s>/</s><i>${b}</i></span>`;
const R = (a, b) => { const l = []; for (let i = a; i <= b; i++) l.push(i); return l; };
const ebob = (a, b) => b ? ebob(b, a % b) : a, ekok = (a, b) => a * b / ebob(a, b);
const AD = ["I", "II", "III"];
const sek = (ok) => { const l = AD.filter((_, i) => ok[i]); return l.length == 1 ? "Yalnız " + l[0] : l.length == 2 ? l.join(" ve ") : "I, II ve III"; };
const sayi = (t) => { t = t.replace("−", "-").replace(",", "."); const m = t.match(/^(-?\d+)\/(\d+)$/); return m ? m[1] / m[2] : /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN; };
const ROMA = ["I", "II", "III", "IV", "V"];
const duz = (t) => t.replace(/<[^>]+>/g, "");
function S(ders, konu, z, q, o, adim, dene) {
  const yer = `${konu}: ${duz(q).slice(0, 60)}`, dogru = o[0];
  if (o.length != 5 || new Set(o).size != 5) H.push(yer + " → 5 farklı şık yok");
  if (!adim.length || !adim.some((x) => x.includes("<b>"))) H.push(yer + " → çözümde kalın cevap yok");
  if (/\b[A-E] (şıkk|seçene)/.test(adim.join(" "))) H.push(yer + " → çözüm şık harfine bağlı");
  if (dene) { const v = dene(), s = sayi(dogru), ok = typeof v == "number" ? Math.abs(v - s) < 1e-6 : String(v) === dogru; if (!ok) H.push(`${yer} → anahtar ${dogru}, hesap ${v}`); if (!isNaN(s)) { const b = duz(adim[adim.length - 1]); if (!b.includes(dogru)) H.push(yer + " → son adımda cevap yok"); } }
  else if (dene === undefined && ders != "tyt-tur") H.push(yer + " → denetim işlevi yok");
  // Sınavdaki sıra: sayılar küçükten büyüğe, I-II-III ifadeleri ve numaralı cümleler sabit sırada; diğerlerini sayfa karıştırır
  let sabit = 0;
  if (o.every((x) => !isNaN(sayi(x)))) { o = [...o].sort((a, b) => sayi(a) - sayi(b)); sabit = 1; }
  else if (o.every((x) => ROMA.includes(x))) { o = [...o].sort((a, b) => ROMA.indexOf(a) - ROMA.indexOf(b)); sabit = 1; }
  else if (o.every((x) => /^(Yalnız )?I/.test(x))) { const a = (x) => x.replace("Yalnız ", "").split(/, | ve /); o = [...o].sort((x, y) => a(x).length - a(y).length || a(x).map((r) => ROMA.indexOf(r)).join().localeCompare(a(y).map((r) => ROMA.indexOf(r)).join())); sabit = 1; }
  else if (o.every((x) => /^\d\d\.\d\d$/.test(x))) { o = [...o].sort(); sabit = 1; }
  L.push([ders, konu, z, q, o, o.indexOf(dogru), adim.length > 1 ? `<ol class="adim">${adim.map((x) => `<li>${x}</li>`).join("")}</ol>` : adim[0], sabit]);
}
for (const f of ["mat.js", "tur.js", "tur2.js", "fen.js", "sos.js", "sos2.js", "aytmat.js", "aytfen.js", "aytsoz.js", "vmat.js", "c4c.js", "edb1.js", "p2tur.js", "p2fiz.js", "p2fel.js", "p2bio.js", "p2cog.js", "p2kim.js", "p2tar.js", "p2mat.js", "p2din.js"]) if (fs.existsSync(path.join(__dirname, f))) require("./" + f)({ S, K, sek, R, ebob, ekok });
// Konu adları sitedeki müfredatla birebir aynı olmalı; yoksa soru sayfada görünmez
{ const h = fs.readFileSync(path.join(__dirname, "../../yks/index.html"), "utf8"), i = h.indexOf("const MUF=["), j = h.indexOf("\n];", i);
  const MUF = Function("return " + h.slice(i + 10, j + 3))(); L.forEach((x) => { const m = MUF.find((y) => y.id == x[0]); if (!m || !m.k.some((k) => k[0] == x[1])) H.push(`müfredatta yok: ${x[0]} / ${x[1]}`); }); }
const q = new Set(); L.forEach((x) => { if (q.has(x[3])) H.push("aynı soru: " + x[3].slice(0, 50)); q.add(x[3]); });
const say = {}; L.forEach((x) => { say[x[0]] = (say[x[0]] || 0) + 1; });
console.log(L.length + " soru", JSON.stringify(say));
if (H.length) { console.log(H.join("\n")); process.exit(1); }
fs.writeFileSync(path.join(__dirname, "../../yks/yks-sinav.js"), "// Otomatik üretilir (node araclar/yks-sinav/uret.js). Elle düzenlemeyin; kaynak: araclar/yks-sinav/\n// [ders, konu, zorluk, soru, şıklar, doğru şıkkın sırası, çözüm, şık sırası sabit mi]\nwindow.YKS_SINAV=[\n" + L.map((x) => JSON.stringify(x)).join(",\n") + "\n];\n");
console.log("yks/yks-sinav.js yazıldı");
