// Matematik (AYT + TYT): soru artırma 2. parti (2027-01-02). Özgün sorular; doğru şık ilk yazılır.
// Kalıplar döngüyle farklı sayılarla varyant üretir; her varyantın cevabı ayrıca kaba kuvvet ya da sayısal türev/integral ile denetlenir.
module.exports = ({ S, K, sek, R, ebob, ekok }) => {
const AM = (k, z, q, o, a, d) => S("ayt-mat", k, z, q, o, a, d === undefined ? null : d);
const TM = (k, z, q, o, a, d) => S("tyt-mat", k, z, q, o, a, d === undefined ? null : d);
const f = (n) => String(Math.round(n * 1e4) / 1e4).replace(".", ",").replace("-", "−");
const O = (d, ...c) => { const l = [f(d)]; for (const x of c) { const s = f(x); if (!l.includes(s)) l.push(s); } let k = 1; while (l.length < 5) { for (const s of [f(d + k), f(d - k)]) if (l.length < 5 && !l.includes(s)) l.push(s); k++; } return l.slice(0, 5); };
const tam = (x, m) => { if (!Number.isFinite(x) || Math.abs(x - Math.round(x)) > 1e-9) throw new Error("p2mat: tam sayı değil (" + m + "): " + x); return Math.round(x); };
const Fr = (n, d) => { n = tam(n, "pay"); d = tam(d, "payda"); if (d === 0) throw new Error("p2mat: payda sıfır"); if (d < 0) { n = -n; d = -d; } const g = ebob(Math.abs(n), d) || 1; n /= g; d /= g; return (n < 0 ? "−" : "") + Math.abs(n) + (d == 1 ? "" : "/" + d); };
const Ol = (...l) => { const u = [...new Set(l)]; if (u.length < 5) throw new Error("p2mat: 5 farklı şık yok: " + l.join(" | ")); return u.slice(0, 5); };
const alt = (n) => String(n).split("").map((c) => "₀₁₂₃₄₅₆₇₈₉"[c]).join("");
const U = (t) => `<sup>${t}</sup>`;
const I = (a, b) => `∫<sub>${a}</sub>${U(b)}`;
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const integ = (g, a, b, n = 20000) => { let s = 0; for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * (b - a) / n); return s * (b - a) / n; };
const tur = (g, x) => (g(x + 1e-5) - g(x - 1e-5)) / 2e-5;
const FN = "Fonksiyonlar (Bileşke, Ters, Grafik)";

/* ================= AYT — TRİGONOMETRİ ================= */
// tan x verilip sin 2x
for (const [a, b, z] of [[3, 4, 2], [5, 12, 2]]) { const c = tam(Math.hypot(a, b), "hipotenüs");
 AM("Trigonometri", z, `x dar açı olmak üzere tan x = ${K(a, b)} olduğuna göre sin 2x kaçtır?`, Ol(Fr(2 * a * b, c * c), Fr(b * b - a * a, c * c), Fr(a * b, c * c), Fr(2 * a, c), Fr(2 * a * b, b * b - a * a)),
  [`Karşı dik kenarı ${a}, komşu dik kenarı ${b} olan bir dik üçgen çizilir; hipotenüs √(${a}² + ${b}²) = ${c}.`, `sin x = ${K(a, c)}, cos x = ${K(b, c)}.`, `sin 2x = 2 · sin x · cos x = 2 · ${K(a, c)} · ${K(b, c)} = <b>${Fr(2 * a * b, c * c)}</b>.`],
  () => Math.sin(2 * Math.atan(a / b))); }
// ikinci bölgede sin x verilip tan 2x
for (const [a, c] of [[3, 5], [5, 13]]) { const b = tam(Math.sqrt(c * c - a * a), "komşu kenar"); if (a == b) throw new Error("p2mat: tan 2x tanımsız");
 AM("Trigonometri", 3, `x ∈ (${K("π", 2)}, π) ve sin x = ${K(a, c)} olduğuna göre tan 2x kaçtır?`, Ol(Fr(-2 * a * b, b * b - a * a), Fr(2 * a * b, b * b - a * a), Fr(-2 * a * b, c * c), Fr(b * b - a * a, c * c), Fr(-2 * a, b)),
  [`cos²x = 1 − ${K(a * a, c * c)} = ${K(b * b, c * c)}; x ikinci bölgede olduğundan cos x = −${K(b, c)}.`, `tan x = sin x / cos x = −${K(a, b)}.`, `tan 2x = ${K("2 tan x", "1 − tan²x")} = (−${2 * a}/${b}) / (1 − ${a * a}/${b * b}) = <b>${Fr(-2 * a * b, b * b - a * a)}</b>.`],
  () => Math.tan(2 * (Math.PI - Math.asin(a / c)))); }
// trigonometrik denklemin [0°, 360°) aralığındaki köklerinin toplamı
{ const SIN = { "1": [90], "-1": [270], "0.5": [30, 150], "-0.5": [210, 330], "0": [0, 180] }, COS = { "1": [0], "-1": [180], "0.5": [60, 300], "-0.5": [120, 240], "0": [90, 270] };
 for (const [fn, A, B, C, txt, car, dis, z] of [["sin", 2, -1, -1, "2sin²x − sin x − 1 = 0", "(2t + 1)(t − 1) = 0", [450, 90, 540, 60], 2], ["cos", 2, 1, -1, "2cos²x + cos x − 1 = 0", "(2t − 1)(t + 1) = 0", [360, 180, 240, 60], 3]]) {
  const s = tam(Math.sqrt(B * B - 4 * A * C), "diskriminant"), ts = [(-B + s) / (2 * A), (-B - s) / (2 * A)], T = fn == "sin" ? SIN : COS;
  const ac = ts.flatMap((t) => { if (Math.abs(t) > 1) return []; if (!T[String(t)]) throw new Error("p2mat: özel açı değil " + t); return T[String(t)]; }), v = ac.reduce((x, y) => x + y, 0);
  AM("Trigonometri", z, `${txt}<br>denkleminin [0°, 360°) aralığındaki köklerinin toplamı kaç derecedir?`, O(v, ...dis),
   [`t = ${fn} x denirse ${A}t² ${B < 0 ? "−" : "+"} ${Math.abs(B) == 1 ? "" : Math.abs(B)}t − ${-C} = 0 → ${car}.`, `${fn} x = ${ts.map(f).join(" ya da " + fn + " x = ")}.`, `Bu değerleri veren açılar: ${ac.join("°, ")}°. Her değerin aralıktaki bütün açıları alınmalıdır.`, `Toplam <b>${v}</b>°.`],
   () => R(0, 359).filter((d) => { const t = Math[fn](d * Math.PI / 180); return Math.abs(A * t * t + B * t + C) < 1e-9; }).reduce((x, y) => x + y, 0)); } }
// a sin x + b cos x + c ifadesinin en büyük değeri
for (const [a, b, c, z] of [[3, 4, 2, 1], [5, -12, -3, 2]]) { const r = tam(Math.hypot(a, b), "genlik"), v = r + c;
 AM("Trigonometri", z, `x bir gerçel sayı olmak üzere<br>f(x) = ${a} sin x ${b < 0 ? "−" : "+"} ${Math.abs(b)} cos x ${c < 0 ? "−" : "+"} ${Math.abs(c)}<br>fonksiyonunun alabileceği en büyük değer kaçtır?`, O(v, a + Math.abs(b) + c, r, -r + c, a + b + c),
  [`a sin x + b cos x ifadesinin değer aralığı [−√(a² + b²), √(a² + b²)] olur.`, `√(${a}² + ${Math.abs(b)}²) = ${r}; buna göre ${a} sin x ${b < 0 ? "−" : "+"} ${Math.abs(b)} cos x en çok ${r} olur. (sin x ve cos x aynı anda en büyük değerini alamaz; katsayılar doğrudan toplanmaz.)`, `En büyük değer ${r} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = <b>${f(v)}</b>.`],
  () => { let m = -1e9; for (let i = 0; i < 200000; i++) { const x = i * 2 * Math.PI / 200000; m = Math.max(m, a * Math.sin(x) + b * Math.cos(x) + c); } return yuv(m); }); }

/* ================= AYT — İNTEGRAL ================= */
// parabol ile x ekseni arasındaki alan
for (const k of [3, 6]) { const v = k ** 3 / 6;
 AM("İntegral", 2, `y = x² − ${k}x parabolü ile x ekseni arasında kalan kapalı bölgenin alanı kaç birimkaredir?`, O(v, -v, k ** 3 / 3, 2 * k ** 3 / 3, k ** 3 / 2),
  [`Parabol x eksenini x = 0 ve x = ${k} noktalarında keser; bu aralıkta eğri eksenin altındadır.`, `${I(0, k)} (x² − ${k}x) dx = [x³/3 − ${k}x²/2] = ${f(k ** 3 / 3)} − ${f(k ** 3 / 2)} = ${f(-v)}.`, `Alan negatif olamaz; integralin mutlak değeri alınır: <b>${f(v)}</b>.`],
  () => yuv(integ((x) => Math.max(0, -(x * x - k * x)), -1, k + 1, 60000))); }
// türevi ve bir değeri verilen fonksiyon
for (const [fp, fps, F, Fs, a, fa, b, z] of [[(x) => 6 * x * x - 2 * x, "6x² − 2x", (x) => 2 * x ** 3 - x * x, "2x³ − x²", 1, 5, 2, 1], [(x) => 4 * x ** 3 + 3, "4x³ + 3", (x) => x ** 4 + 3 * x, "x⁴ + 3x", 1, 3, 2, 2], [(x) => 3 * x * x - 4 * x + 1, "3x² − 4x + 1", (x) => x ** 3 - 2 * x * x + x, "x³ − 2x² + x", 2, 5, 3, 2]]) {
 const c = fa - F(a), v = F(b) + c;
 AM("İntegral", z, `f′(x) = ${fps} ve f(${a}) = ${fa}<br>olduğuna göre f(${b}) kaçtır?`, O(v, F(b), fp(b), F(b) - F(a), F(b) + fa),
  [`f(x) = ∫ (${fps}) dx = ${Fs} + c.`, `f(${a}) = ${f(F(a))} + c = ${fa} → c = ${f(c)}. (Sabit terim unutulmamalıdır.)`, `f(${b}) = ${f(F(b))} ${c < 0 ? "−" : "+"} ${f(Math.abs(c))} = <b>${f(v)}</b>.`],
  () => yuv(fa + integ(fp, a, b))); }
// değişken değiştirme: ∫ m·x·(x² + p)^n dx
for (const [m, p, n, a, b, z] of [[2, 1, 3, 0, 1, 2], [6, 1, 2, 0, 1, 2], [4, -1, 3, 0, 2, 3]]) {
 const Uf = (x) => (x * x + p) ** (n + 1), df = Uf(b) - Uf(a), ic = `x² ${p < 0 ? "−" : "+"} ${Math.abs(p)}`;
 AM("İntegral", z, `${I(a, b)} ${m}x(${ic})${U(n)} dx<br>integralinin değeri kaçtır?`, Ol(Fr(m * df, 2 * (n + 1)), Fr(m * df, n + 1), Fr(m * df, 4 * (n + 1)), Fr(m * Uf(b), 2 * (n + 1)), Fr(m * df, 2)),
  [`u = ${ic} denirse du = 2x dx, yani ${m}x dx = ${m == 2 ? "" : f(m / 2) + " "}du.`, `∫ ${m == 2 ? "" : f(m / 2) + " "}u${U(n)} du = ${K(f(m / 2), n + 1)} u${U(n + 1)}; sınırlar x = ${a} için u = ${f(a * a + p)}, x = ${b} için u = ${f(b * b + p)}.`, `${K(m, 2 * (n + 1))} · (${f(Uf(b))} − ${f(Uf(a))}) = <b>${Fr(m * df, 2 * (n + 1))}</b>.`],
  () => integ((x) => m * x * (x * x + p) ** n, a, b, 40000)); }

/* ================= AYT — TÜREV ================= */
// çarpımın türevi: (x² + a)(bx − 1)
for (const [a, b, c] of [[3, 2, 1], [-1, 3, 2]]) { const g = (x) => (x * x + a) * (b * x - 1), v = 2 * c * (b * c - 1) + b * (c * c + a);
 AM("Türev", 1, `f(x) = (x² ${a < 0 ? "−" : "+"} ${Math.abs(a)})(${b}x − 1)<br>olduğuna göre f′(${c}) kaçtır?`, O(v, 2 * c * b, 2 * c * (b * c - 1), b * (c * c + a), 2 * c * (b * c - 1) - b * (c * c + a)),
  [`Çarpımın türevi: f′(x) = 2x · (${b}x − 1) + (x² ${a < 0 ? "−" : "+"} ${Math.abs(a)}) · ${b}. (Çarpanların türevleri ayrı ayrı çarpılmaz.)`, `x = ${c}: 2 · ${c} · ${b * c - 1} + ${c * c + a} · ${b} = ${2 * c * (b * c - 1)} + ${b * (c * c + a)}.`, `f′(${c}) = <b>${f(v)}</b>.`],
  () => yuv(tur(g, c))); }
// bölümün türevi: (ax + b)/(x + c)
for (const [a, b, c, k] of [[2, 3, 1, 1], [3, -1, 2, 0]]) { if (k + c == 0) throw new Error("p2mat: payda sıfır"); const g = (x) => (a * x + b) / (x + c), d2 = (k + c) ** 2;
 AM("Türev", 2, `f(x) = ${K(`${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`, `x + ${c}`)}<br>olduğuna göre f′(${k}) kaçtır?`, Ol(Fr(a * c - b, d2), Fr(b - a * c, d2), Fr(a, 1), Fr(a * c - b, k + c), Fr(a * k + b, k + c)),
  [`Bölümün türevi: f′(x) = ${K(`${a} · (x + ${c}) − (${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}) · 1`, "(x + " + c + ")²")} = ${K(f(a * c - b), "(x + " + c + ")²")}.`, `Payda karesiyle yazılır; pay ile paydanın türevleri ayrı ayrı bölünmez.`, `f′(${k}) = ${K(f(a * c - b), d2)} = <b>${Fr(a * c - b, d2)}</b>.`],
  () => tur(g, k)); }
// zincir kuralı: (x² + p)^n
for (const [p, n, c, z] of [[-3, 4, 2, 1], [-7, 3, 3, 2]]) { const g = (x) => (x * x + p) ** n, t = c * c + p, v = n * t ** (n - 1) * 2 * c;
 AM("Türev", z, `f(x) = (x² − ${-p})${U(n)}<br>olduğuna göre f′(${c}) kaçtır?`, O(v, n * t ** (n - 1), n * t ** (n - 1) * 2, t ** n, n * (2 * c) ** (n - 1)),
  [`Zincir kuralı: f′(x) = ${n}(x² − ${-p})${U(n - 1)} · 2x. (İçteki fonksiyonun türevi 2x ile çarpılmalıdır.)`, `x = ${c}: x² − ${-p} = ${t}; f′(${c}) = ${n} · ${t}${U(n - 1)} · ${2 * c}.`, `f′(${c}) = <b>${f(v)}</b>.`],
  () => yuv(tur(g, c))); }
// yerel ekstremum noktalarından katsayı bulma
{ const [x1, x2] = [1, 3], a = tam(3 * (x1 + x2) / 2, "a"), b = 3 * x1 * x2;
 AM("Türev", 3, `f(x) = x³ − ax² + bx + 2 fonksiyonunun x = ${x1} ve x = ${x2} apsisli noktalarında yerel ekstremumu vardır.<br>Buna göre a + b toplamı kaçtır?`, O(a + b, 3 * (x1 + x2) + b, b, a, x1 + x2 + x1 * x2),
  [`Yerel ekstremum noktalarında f′(x) = 3x² − 2ax + b = 0 olur; x = ${x1} ve x = ${x2} bu denklemin kökleridir.`, `Kökler toplamı ${K("2a", 3)} = ${x1 + x2} → a = ${a}; kökler çarpımı ${K("b", 3)} = ${x1 * x2} → b = ${b}.`, `a + b = <b>${a + b}</b>.`],
  () => { for (const A of R(-50, 50)) for (const B of R(-50, 50)) { const d = (x) => 3 * x * x - 2 * A * x + B; if (d(x1) == 0 && d(x2) == 0 && d(x1 - 0.1) * d(x1 + 0.1) < 0 && d(x2 - 0.1) * d(x2 + 0.1) < 0) return A + B; } }); }

/* ================= AYT — LOGARİTMA ================= */
// taban değiştirme zinciri
for (const [p, q, r, N] of [[2, 3, 5, 32], [3, 7, 2, 81]]) { const v = tam(Math.log(N) / Math.log(p), "log");
 AM("Logaritma", 1, `log${alt(p)}${q} · log${alt(q)}${r} · log${alt(r)}${N}<br>çarpımının değeri kaçtır?`, O(v, N / p, 2 * v, v + 1, v - 1),
  [`Taban değiştirme: log${alt(p)}${q} · log${alt(q)}${r} = log${alt(p)}${r}.`, `Aynı kural bir kez daha: log${alt(p)}${r} · log${alt(r)}${N} = log${alt(p)}${N}.`, `${N} = ${p}${U(v)} olduğundan sonuç <b>${v}</b>.`],
  () => yuv(Math.log(q) / Math.log(p) * Math.log(r) / Math.log(q) * Math.log(N) / Math.log(r))); }
// üstel denklem ve logaritma
{ AM("Logaritma", 2, `2${U("x")} = 5 olduğuna göre 4${U("x + 1")} ifadesinin değeri kaçtır?`, O(100, 20, 25, 29, 10),
  ["4<sup>x + 1</sup> = 4 · 4<sup>x</sup> = 4 · (2<sup>x</sup>)².", "2<sup>x</sup> = 5 yazılırsa 4 · 5² = 4 · 25. (Üssün toplanması çarpmaya dönüşür; 4<sup>x</sup> + 4 yazılmaz.)", "Sonuç <b>100</b>."],
  () => yuv(4 ** (Math.log(5) / Math.log(2) + 1)));
 AM("Logaritma", 2, `x = log${alt(3)}2 olduğuna göre 9${U("x − 1")} ifadesinin değeri kaçtır?`, Ol(Fr(4, 9), "4", Fr(2, 9), "−5", Fr(4, 3)),
  ["x = log₃2 ise 3<sup>x</sup> = 2 olur.", "9<sup>x − 1</sup> = 9<sup>x</sup> / 9 = (3<sup>x</sup>)² / 9 = 2² / 9.", `Sonuç <b>${Fr(4, 9)}</b>.`],
  () => 9 ** (Math.log(2) / Math.log(3) - 1)); }
// logaritmalı denklem
{ AM("Logaritma", 2, "log₂(x + 6) − log₂(x − 1) = 3<br>denklemini sağlayan x değeri kaçtır?", O(2, 1, 4.5, 14, 7),
  ["Farkın logaritması bölümün logaritmasıdır: log₂[(x + 6) / (x − 1)] = 3.", "(x + 6) / (x − 1) = 2³ = 8 → x + 6 = 8x − 8 → 7x = 14.", "x = 2 için x − 1 = 1 > 0 ve x + 6 = 8 > 0, tanım koşulu sağlanır. Cevap <b>2</b>."],
  () => R(2, 1000).map((i) => i / 10).find((x) => Math.abs(Math.log2(x + 6) - Math.log2(x - 1) - 3) < 1e-9)); }

/* ================= AYT — FONKSİYONLAR ================= */
// (f⁻¹ ∘ g)(a)
for (const [m, n, fs, g, gs, a] of [[2, -6, "2x − 6", (x) => x * x + 2, "x² + 2", 4], [3, 2, "3x + 2", (x) => x * x - x, "x² − x", 5]]) { const y = g(a), v = tam((y - n) / m, "ters"), fi = (t) => (t - n) / m;
 AM(FN, 2, `f(x) = ${fs} ve g(x) = ${gs} fonksiyonları veriliyor.<br>Buna göre (f${U("−1")}∘g)(${a}) kaçtır?`, O(v, m * y + n, y, tam(g(fi(a)), "yan"), fi(a)),
  [`Önce içteki fonksiyon: g(${a}) = ${y}.`, `f${U("−1")}(${y}) = t ise f(t) = ${y}: ${m}t ${n < 0 ? "−" : "+"} ${Math.abs(n)} = ${y}.`, `t = <b>${v}</b>. (f${U("−1")} değeri, f(${y}) ya da 1 / f(${y}) ile karıştırılmamalıdır.)`],
  () => R(-500, 500).find((t) => (t * m + n) === g(a))); }
// f(iç ifade) verilip f⁻¹ değeri
{ const ic = (x) => 3 * x - 2, dis = (x) => 6 * x + 1, hedef = 13, x0 = tam((hedef - 1) / 6, "x0"), v = ic(x0);
 AM(FN, 2, `f(3x − 2) = 6x + 1<br>olduğuna göre f${U("−1")}(${hedef}) kaçtır?`, O(v, x0, 2 * hedef + 5, 3 * hedef - 2, hedef - 2),
  [`f${U("−1")}(${hedef}) = t ise f(t) = ${hedef} olmalıdır.`, `6x + 1 = ${hedef} → x = ${x0}; bu x için parantezin içi 3 · ${x0} − 2 = ${v}.`, `f(${v}) = ${hedef} olduğundan f${U("−1")}(${hedef}) = <b>${v}</b>.`],
  () => { const x = R(-1000, 1000).map((i) => i / 10).find((x) => Math.abs(dis(x) - hedef) < 1e-9); return ic(x); }); }
// tablo ile verilen birebir fonksiyon
for (const [tb, b, y, z] of [[[2, 4, 1, 0, 3], 0, 4, 1], [[3, 0, 4, 1, 2], 1, 1, 2]]) { if (new Set(tb).size != 5) throw new Error("p2mat: tablo birebir değil");
 const F = (x) => tb[x], fi = (t) => tb.indexOf(t), c2 = F(F(b)), c3 = F(c2), v = c3 + fi(y);
 const tablo = `<table><tr><th>x</th>${tb.map((_, i) => `<td>${i}</td>`).join("")}</tr><tr><th>f(x)</th>${tb.map((t) => `<td>${t}</td>`).join("")}</tr></table>`;
 AM(FN, z, `f: {0, 1, 2, 3, 4} → {0, 1, 2, 3, 4} birebir ve örten fonksiyonu aşağıdaki tabloyla veriliyor.${tablo}Buna göre (f∘f∘f)(${b}) + f${U("−1")}(${y}) toplamı kaçtır?`, O(v, c3 + F(y), c2 + fi(y), c3 + y, F(b) + fi(y)),
  [`İçten dışa: f(${b}) = ${F(b)}, f(${F(b)}) = ${c2}, f(${c2}) = ${c3}.`, `f${U("−1")}(${y}) için tablonun alt satırında ${y} aranır: f(${fi(y)}) = ${y}, yani f${U("−1")}(${y}) = ${fi(y)}.`, `Toplam ${c3} + ${fi(y)} = <b>${v}</b>.`],
  () => { const P = tb.map((t, i) => [i, t]), ap = (x) => P.find((p) => p[0] == x)[1]; return ap(ap(ap(b))) + P.find((p) => p[1] == y)[0]; }); }

/* ================= AYT — LİMİT VE SÜREKLİLİK ================= */
// süreklilik koşulundan parametre
for (const [g, gs, x0, L, al, be, ds] of [[(x) => (x * x + x - 6) / (x - 2), ["x² + x − 6", "x − 2"], 2, 5, 1, 1, "a + 1"], [(x) => (x ** 3 - 1) / (x - 1), ["x³ − 1", "x − 1"], 1, 3, 2, -1, "2a − 1"]]) {
 const a = tam((L - be) / al, "a");
 AM("Limit ve Süreklilik", 2, `f(x) = ${K(gs[0], gs[1])} (x ≠ ${x0} için) ve f(${x0}) = ${ds}<br>biçiminde tanımlanan f fonksiyonu x = ${x0} noktasında sürekli olduğuna göre a kaçtır?`, O(a, L, -be / al, L + be, a + 2),
  [`Süreklilik için lim<sub>x→${x0}</sub> f(x) = f(${x0}) olmalıdır.`, `x = ${x0} yazılınca 0/0 çıkar; pay çarpanlarına ayrılıp (x − ${x0}) sadeleşince limit ${L} bulunur.`, `${ds} = ${L} → a = <b>${a}</b>.`],
  () => { const Lm = g(x0 + 1e-7); return R(-500, 500).map((i) => i / 10).find((t) => Math.abs(al * t + be - Lm) < 1e-4); }); }
// eşlenikle çarpma
for (const [p, r] of [[1, 2], [4, 3]]) { const c = r * r - p, g = (x) => (Math.sqrt(x + p) - r) / (x - c);
 AM("Limit ve Süreklilik", 3, `lim<sub>x→${c}</sub> ${K(`√(x + ${p}) − ${r}`, `x − ${c}`)}<br>limitinin değeri kaçtır?`, Ol(Fr(1, 2 * r), Fr(1, r), "0", Fr(2 * r, 1), Fr(1, 4 * r)),
  [`x = ${c} yazılınca 0/0 belirsizliği çıkar; pay ve payda √(x + ${p}) + ${r} ile çarpılır.`, `Pay (x + ${p}) − ${r * r} = x − ${c} olur ve paydadaki x − ${c} ile sadeleşir: ${K(1, `√(x + ${p}) + ${r}`)}.`, `x = ${c} için ${K(1, `${r} + ${r}`)} = <b>${Fr(1, 2 * r)}</b>.`],
  () => yuv(g(c + 1e-6))); }

/* ================= TYT — TEMEL KAVRAMLAR ================= */
for (const [n, toplam, tek] of [[5, 130, 0], [7, 133, 1]]) { const orta = tam(toplam / n, "orta"); if (Math.abs(orta % 2) != tek) throw new Error("p2mat: ardışık parite"); const en = orta + (n - 1), kuc = orta - (n - 1);
 TM("Temel Kavramlar", 1, `Ardışık ${n} ${tek ? "tek" : "çift"} sayının toplamı ${toplam} olduğuna göre bu sayıların en büyüğü kaçtır?`, O(en, orta, kuc, en - 2, en + 2),
  [`Ardışık ${tek ? "tek" : "çift"} sayılar eşit aralıklıdır; ortadaki sayı ortalamaya eşittir: ${toplam} / ${n} = ${orta}.`, `Ortadan sonra ${(n - 1) / 2} sayı daha vardır ve her biri 2 artar: ${orta} + ${n - 1}.`, `En büyük sayı <b>${en}</b>.`],
  () => { for (const s of R(-200, 200)) if (Math.abs(s % 2) == tek) { const l = R(0, n - 1).map((i) => s + 2 * i); if (l.reduce((x, y) => x + y, 0) == toplam) return l[n - 1]; } }); }
{ TM("Temel Kavramlar", 2, "a, b ve c birbirinden farklı rakamlardır.<br>Buna göre 2a + 3b − c ifadesinin alabileceği en büyük değer kaçtır?", O(43, 45, 42, 44, 40),
  ["İfadeyi büyütmek için katsayısı büyük olan b’ye en büyük rakam verilir: b = 9.", "a kalan rakamların en büyüğü olur: a = 8. c çıkarıldığı için en küçük rakam seçilir: c = 0.", "2 · 8 + 3 · 9 − 0 = <b>43</b>."],
  () => { let m = -1e9; for (const a of R(0, 9)) for (const b of R(0, 9)) for (const c of R(0, 9)) if (a != b && b != c && a != c) m = Math.max(m, 2 * a + 3 * b - c); return m; });
 TM("Temel Kavramlar", 2, "a, b ve c birbirinden farklı pozitif rakamlardır.<br>Buna göre a · b − c ifadesinin alabileceği en küçük değer kaçtır?", O(-7, -8, -9, -6, -5),
  ["Çıkarılan c en büyük olmalıdır: c = 9.", "a · b çarpımı en küçük olmalıdır; rakamlar pozitif ve farklı olduğundan a · b = 1 · 2 = 2 (0 ve a = b kullanılamaz).", "2 − 9 = <b>−7</b>."],
  () => { let m = 1e9; for (const a of R(1, 9)) for (const b of R(1, 9)) for (const c of R(1, 9)) if (a != b && b != c && a != c) m = Math.min(m, a * b - c); return m; }); }
{ const asal = (n) => n > 1 && R(2, n - 1).every((d) => n % d); const coz = [];
 for (const a of R(1, 50)) for (const b of R(1, 50)) if (3 * a + 5 * b == 43 && asal(a) && asal(b)) coz.push(a + b); if (coz.length != 1) throw new Error("p2mat: asal sorusu tek çözümlü değil");
 TM("Temel Kavramlar", 2, "a ve b asal sayılardır.<br>3a + 5b = 43<br>olduğuna göre a + b toplamı kaçtır?", O(coz[0], 11, 9, 14, 12),
  ["5b < 43 olduğundan b ≤ 8; ayrıca 3a = 43 − 5b sayısı 3’e bölünmelidir. Bu koşulları b = 2, 5 ve 8 sağlar; bunlardan asal olanlar 2 ve 5’tir.", "b = 5 için a = 6 asal değildir. b = 2 için 3a = 33 → a = 11 asaldır. (1 asal sayı olmadığından a = 1, b = 8 çözümü de geçersizdir.)", `a + b = 11 + 2 = <b>${coz[0]}</b>.`],
  () => { for (const b of [2, 3, 5, 7, 11, 13]) for (const a of [2, 3, 5, 7, 11, 13, 17, 19, 23]) if (3 * a + 5 * b == 43) return a + b; }); }

/* ================= TYT — SAYI VE KESİR PROBLEMLERİ ================= */
for (const [p1, q1, m1, p2, q2, m2, z] of [[2, 5, 26, 3, 4, 40, 2], [1, 3, 14, 5, 6, 29, 3]]) { const W = tam((m2 - m1) / (p2 / q2 - p1 / q1), "su"), B = tam(m1 - W * p1 / q1, "bidon");
 TM("Sayı ve Kesir Problemleri", z, `Bir bidonun ${K(p1, q1)}’${p1 == 2 ? "si" : "i"} suyla doluyken bidonun toplam kütlesi ${m1} kg, ${K(p2, q2)}’${p2 == 3 ? "ü" : "i"} doluyken ${m2} kg gelmektedir.<br>Buna göre boş bidonun kütlesi kaç kg’dır?`, O(B, W, m2 - m1, W * p1 / q1, B + W),
  [`İki durum arasındaki fark yalnız sudan gelir: bidonun ${K(p2, q2)} − ${K(p1, q1)} = ${K((p2 * q1 - p1 * q2) / ebob(p2 * q1 - p1 * q2, q1 * q2), q1 * q2 / ebob(p2 * q1 - p1 * q2, q1 * q2))}’lik kısmındaki su ${m2 - m1} kg.`, `Bidonu tamamen dolduran su ${m2 - m1} ÷ ${K((p2 * q1 - p1 * q2) / ebob(p2 * q1 - p1 * q2, q1 * q2), q1 * q2 / ebob(p2 * q1 - p1 * q2, q1 * q2))} = ${W} kg; ${K(p1, q1)}’lik kısım ${f(W * p1 / q1)} kg.`, `Boş bidon ${m1} − ${f(W * p1 / q1)} = <b>${B}</b> kg.`],
  () => { for (const b of R(0, 300)) for (const w of R(1, 600)) if (Math.abs(b + w * p1 / q1 - m1) < 1e-9 && Math.abs(b + w * p2 / q2 - m2) < 1e-9) return b; }); }
{ const N = 40, T = 130, oto = tam((T - 2 * N) / 2, "oto"), mot = N - oto;
 TM("Sayı ve Kesir Problemleri", 1, `Bir otoparkta yalnız otomobil ve motosiklet bulunmaktadır. Araçların sayısı ${N}, tekerleklerinin toplam sayısı ${T}’dur.<br>Buna göre otoparktaki otomobil sayısı, motosiklet sayısından kaç fazladır?`, O(oto - mot, oto, mot, 20, 5),
  [`Bütün araçlar motosiklet olsaydı ${2 * N} tekerlek olurdu; fazla ${T - 2 * N} tekerlek otomobillerden gelir.`, `Her otomobil 2 tekerlek fazla getirir: ${T - 2 * N} / 2 = ${oto} otomobil, ${N} − ${oto} = ${mot} motosiklet.`, `Fark ${oto} − ${mot} = <b>${oto - mot}</b>.`],
  () => { for (const o of R(0, N)) if (4 * o + 2 * (N - o) == T) return 2 * o - N; }); }
{ const rk = 522, n = 99 + tam((rk - 189) / 3, "sayfa");
 TM("Sayı ve Kesir Problemleri", 3, `Bir kitabın sayfaları 1’den başlanarak ardışık doğal sayılarla numaralandırılmıştır. Sayfa numaralarını yazmak için toplam ${rk} rakam kullanılmıştır.<br>Buna göre kitap kaç sayfadır?`, O(n, rk / 3, n + 1, n - 1, 189 + (rk - 189) / 3),
  ["1–9 arası sayfalar 9 rakam, 10–99 arası 90 sayfa 180 rakam kullanır: toplam 189 rakam.", `Kalan ${rk} − 189 = ${rk - 189} rakam üç basamaklı sayfalara aittir: ${rk - 189} / 3 = ${(rk - 189) / 3} sayfa.`, `Sayfa sayısı 99 + ${(rk - 189) / 3} = <b>${n}</b>.`],
  () => { let s = 0; for (let p = 1; p < 5000; p++) { s += String(p).length; if (s == rk) return p; } }); }

/* ================= TYT — YÜZDE, KÂR - ZARAR ================= */
{ TM("Yüzde, Kâr - Zarar Problemleri", 1, "Bir ürün %25 kârla 300 TL’ye satılmaktadır.<br>Buna göre ürünün maliyeti kaç TL’dir?", O(240, 225, 275, 375, 60),
  ["Kâr yüzdesi maliyet üzerinden hesaplanır: satış fiyatı maliyetin %125’idir.", "Maliyet · 1,25 = 300 → maliyet = 300 / 1,25. (300’ün %25’ini çıkarmak yanlıştır; çünkü %25 satış fiyatının değil maliyetin yüzdesidir.)", "Maliyet <b>240</b> TL."],
  () => R(1, 1000).find((c) => c * 125 == 300 * 100));
 TM("Yüzde, Kâr - Zarar Problemleri", 2, "Bir ürünün fiyatına önce %25 zam yapılıyor. Ardından yeni fiyat üzerinden yüzde x indirim yapıldığında ürünün son fiyatı, ilk fiyatından %5 fazla oluyor.<br>Buna göre x kaçtır?", O(16, 20, 30, 84, 25),
  ["İlk fiyat 100 birim olsun. Zamlı fiyat 125, son fiyat 105 birimdir.", "İndirim miktarı 125 − 105 = 20 birim; bu miktar 125 birimin yüzdesi olarak hesaplanır.", "x = 20 / 125 · 100 = <b>16</b>. (Yüzdeler doğrudan çıkarılamaz; 25 − 5 = 20 yanlıştır.)"],
  () => R(0, 100).find((x) => Math.abs(1.25 * (1 - x / 100) - 1.05) < 1e-9)); }
{ const fk = 12, kg = 50, cur = 10, kar = 20, v = fk * kg * (1 + kar / 100) / (kg - cur);
 TM("Yüzde, Kâr - Zarar Problemleri", 2, `Bir manav kilogramı ${fk} TL’den ${kg} kg domates alıyor. Domateslerin ${cur} kg’ı çürüdüğü için atılıyor.<br>Manav, kalan domatesleri kilogramı kaç TL’den satarsa toplamda %${kar} kâr eder?`, O(v, fk * (1 + kar / 100), fk * kg / (kg - cur), v * (1 + kar / 100), fk * (1 + kar / 100) * kg / (kg - cur) + 1),
  [`Toplam maliyet ${fk} · ${kg} = ${fk * kg} TL; %${kar} kâr için gelir ${fk * kg} · ${f(1 + kar / 100)} = ${f(fk * kg * (1 + kar / 100))} TL olmalıdır.`, `Satılabilecek domates ${kg} − ${cur} = ${kg - cur} kg.`, `Kilogram fiyatı ${f(fk * kg * (1 + kar / 100))} / ${kg - cur} = <b>${f(v)}</b> TL.`],
  () => R(1, 10000).map((i) => i / 10).find((p) => Math.abs(p * (kg - cur) - fk * kg * (1 + kar / 100)) < 1e-6)); }
{ TM("Yüzde, Kâr - Zarar Problemleri", 3, "Bir satıcı iki ürünü aynı fiyata satıyor. Ürünlerden birini %25 kârla, diğerini %25 zararla satmıştır.<br>Buna göre satıcı bu iki satıştan toplamda yüzde kaç zarar etmiştir?", O(6.25, 0, 12.5, 25, 5),
  ["Satış fiyatı 300 TL olsun. Kârlı ürünün maliyeti 300 / 1,25 = 240 TL, zararlı ürününki 300 / 0,75 = 400 TL.", "Toplam maliyet 640 TL, toplam gelir 600 TL; zarar 40 TL. (Maliyetler eşit olmadığı için %25’ler birbirini götürmez.)", "Zarar yüzdesi maliyet üzerinden: 40 / 640 · 100 = <b>6,25</b>."],
  () => { const S2 = 300, c1 = R(1, 1000).find((c) => c * 125 == S2 * 100), c2 = R(1, 1000).find((c) => c * 75 == S2 * 100); return (c1 + c2 - 2 * S2) / (c1 + c2) * 100; }); }
};
