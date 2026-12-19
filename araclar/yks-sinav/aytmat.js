// AYT Matematik ve Geometri: sınav tarzı özgün sorular (2026-12-19). Her cevap bağımsız bir hesapla denetlenir.
module.exports = ({ S, K, R }) => {
const M = (...a) => S("ayt-mat", ...a), G = (...a) => S("ayt-geo", ...a);
const X = (t) => `<sup>${t}</sup>`, yak = (v, l) => l.find((s) => Math.abs(eval(s.replace("−", "-")) - v) < 1e-9);
/* ---- Fonksiyonlar ---- */
const FN = "Fonksiyonlar (Bileşke, Ters, Grafik)";
M(FN, 2, "f(x) = 2x + 3 ve g(x) = x² − 1 fonksiyonları veriliyor.<br>Buna göre (f∘g)(2) + (g∘f)(−1) toplamı kaçtır?", ["9", "5", "7", "11", "13"],
 ["(f∘g)(2) = f(g(2)) = f(3) = 2 · 3 + 3 = 9.", "(g∘f)(−1) = g(f(−1)) = g(1) = 1 − 1 = 0.", "Toplam 9 + 0 = <b>9</b>. Bileşkede içteki fonksiyon önce uygulanır."], () => { const f = (x) => 2 * x + 3, g = (x) => x * x - 1; return f(g(2)) + g(f(-1)); });
M(FN, 3, `f(x) = ${K("3x − 1", "x + 2")} olduğuna göre f${X("−1")}(2) kaçtır?`, ["5", "1", "3", "7", "9"],
 ["f⁻¹(2) = a ise f(a) = 2’dir; ters fonksiyonu tamamen bulmaya gerek yoktur.", `${K("3a − 1", "a + 2")} = 2 → 3a − 1 = 2a + 4.`, "a = <b>5</b>. Kontrol: f(5) = 14 / 7 = 2."], () => R(-50, 50).find((a) => a != -2 && (3 * a - 1) / (a + 2) == 2));
/* ---- Polinomlar ---- */
M("Polinomlar", 3, "P(x) = x³ + ax² + bx − 6 polinomu x − 1 ve x + 2 ile tam bölünebilmektedir.<br>Buna göre a · b çarpımı kaçtır?", ["4", "2", "3", "6", "8"],
 ["Tam bölünme: P(1) = 0 ve P(−2) = 0.", "P(1) = 1 + a + b − 6 = 0 → a + b = 5.", "P(−2) = −8 + 4a − 2b − 6 = 0 → 2a − b = 7.", "Taraf tarafa toplanırsa 3a = 12 → a = 4, b = 1. a · b = <b>4</b>."], () => { for (const a of R(-20, 20)) for (const b of R(-20, 20)) if (1 + a + b - 6 == 0 && -8 + 4 * a - 2 * b - 6 == 0) return a * b; });
{ const F = new Map([["x + 4", (x) => x + 4], ["x + 3", (x) => x + 3], ["2x + 3", (x) => 2 * x + 3], ["4", () => 4], ["x − 4", (x) => x - 4]]);
M("Polinomlar", 3, `P(x) = x${X(20)} + x${X(5)} + 3 polinomunun x² − 1 ile bölümünden kalan aşağıdakilerden hangisidir?`, [...F.keys()],
 ["Bölen ikinci dereceden olduğundan kalan K(x) = mx + n biçimindedir.", `x² = 1 yazılabilir: x${X(20)} = (x²)${X(10)} = 1 ve x${X(5)} = (x²)² · x = x.`, "Kalan: 1 + x + 3 = <b>x + 4</b>. Kontrol: P(1) = 5 ve P(−1) = 3 değerlerini x + 4 de verir."],
 () => [...F.keys()].filter((k) => F.get(k)(1) == 1 + 1 + 3 && F.get(k)(-1) == 1 - 1 + 3).join()); }
/* ---- İkinci derece ve karmaşık sayılar ---- */
M("İkinci Dereceden Denklemler", 3, "x² − (m − 1)x + m + 2 = 0<br>denkleminin birbirine eşit iki gerçel kökü olduğuna göre m’nin alabileceği değerlerin çarpımı kaçtır?", ["−7", "−6", "1", "6", "7"],
 ["Eşit iki kök için diskriminant sıfırdır: Δ = (m − 1)² − 4(m + 2) = 0.", "m² − 2m + 1 − 4m − 8 = 0 → m² − 6m − 7 = 0.", "(m − 7)(m + 1) = 0 → m = 7 veya m = −1. Çarpım <b>−7</b>."], () => R(-50, 50).filter((m) => (m - 1) ** 2 - 4 * (m + 2) == 0).reduce((a, b) => a * b, 1));
M("İkinci Dereceden Denklemler", 2, `i² = −1 olmak üzere i${X(2027)} + i${X(2026)} ifadesinin değeri aşağıdakilerden hangisidir?`, ["−1 − i", "1 + i", "−1 + i", "1 − i", "0"],
 ["i’nin kuvvetleri 4’te bir tekrar eder: i¹ = i, i² = −1, i³ = −i, i⁴ = 1.", "2027 = 4 · 506 + 3 → i³ = −i. 2026 = 4 · 506 + 2 → i² = −1.", "Toplam: −i + (−1) = <b>−1 − i</b>."], () => { const p = [[1, 0], [0, 1], [-1, 0], [0, -1]], a = p[2027 % 4], b = p[2026 % 4], s = [a[0] + b[0], a[1] + b[1]]; return s[0] == -1 && s[1] == -1 ? "−1 − i" : "?"; });
/* ---- Eşitsizlikler ---- */
M("Eşitsizlikler", 3, `${K("(x − 3)(x + 1)", "x − 5")} ≤ 0<br>eşitsizliğini sağlayan pozitif tam sayıların toplamı kaçtır?`, ["7", "3", "4", "9", "12"],
 ["Pay kökleri −1 ve 3 (eşitlik olduğu için dâhil), payda kökü 5 (tanımsız, dâhil değil).", "İşaret tablosu sağdan + ile başlar: x &gt; 5 için +, 3 &lt; x &lt; 5 için −, −1 &lt; x &lt; 3 için +, x &lt; −1 için −.", "Çözüm: (−∞, −1] ∪ [3, 5). Pozitif tam sayılar 3 ve 4.", "Toplam <b>7</b>."], () => R(1, 60).filter((x) => x != 5 && (x - 3) * (x + 1) / (x - 5) <= 0).reduce((a, b) => a + b, 0));
M("Eşitsizlikler", 2, "x² − 4x + m &gt; 0<br>eşitsizliği her x gerçel sayısı için sağlandığına göre m’nin alabileceği en küçük tam sayı değeri kaçtır?", ["5", "3", "4", "6", "8"],
 ["Başkatsayısı pozitif bir ikinci derece ifadenin her zaman pozitif olması için Δ &lt; 0 olmalıdır.", "Δ = 16 − 4m &lt; 0 → m &gt; 4.", "m = 4’te ifade x = 2 için sıfır olur; en küçük tam sayı <b>5</b>."], () => R(-20, 20).find((m) => R(-400, 400).every((t) => { const x = t / 20; return x * x - 4 * x + m > 0; })));
/* ---- Parabol ---- */
M("Parabol", 2, "y = x² − 6x + 5 parabolünün tepe noktasının koordinatları toplamı kaçtır?", ["−1", "−4", "1", "3", "5"],
 ["Tepe noktasının apsisi r = −b / (2a) = 6 / 2 = 3.", "Ordinatı k = f(3) = 9 − 18 + 5 = −4.", "Tepe (3, −4); koordinatlar toplamı <b>−1</b>."], () => { const r = 3; return r + (r * r - 6 * r + 5); });
M("Parabol", 3, "y = x² − 2x + k parabolü ile y = 4x − 5 doğrusu birbirine teğettir.<br>Buna göre k kaçtır?", ["4", "2", "3", "5", "9"],
 ["Ortak nokta için eşitlenir: x² − 2x + k = 4x − 5 → x² − 6x + k + 5 = 0.", "Teğetlikte tek ortak nokta vardır: Δ = 36 − 4(k + 5) = 0.", "k + 5 = 9 → k = <b>4</b>. Değme noktası x = 3."], () => R(-20, 20).find((k) => 36 - 4 * (k + 5) == 0));
/* ---- Perm, Komb, Binom ---- */
const PKB = "Permütasyon, Kombinasyon ve Binom", C = (n, r) => r < 0 || r > n ? 0 : R(1, r).reduce((a, i) => a * (n - r + i) / i, 1);
M(PKB, 3, "(2x − 1)⁶ ifadesinin açılımında x⁴’lü terimin katsayısı kaçtır?", ["240", "60", "120", "160", "480"],
 ["Genel terim: C(6, r) · (2x)<sup>6 − r</sup> · (−1)<sup>r</sup>.", "x⁴ için 6 − r = 4 → r = 2.", "C(6, 2) · 2⁴ · (−1)² = 15 · 16 · 1 = <b>240</b>."], () => C(6, 2) * 16);
M(PKB, 2, "Düzlemde herhangi üçü doğrusal olmayan 5 nokta ile bunlardan farklı, aynı doğru üzerinde bulunan 4 nokta vardır.<br>Bu 9 noktadan herhangi üçü köşe olmak üzere kaç üçgen çizilebilir? (Doğrusal 4 nokta ile diğer 5 noktanın hiçbiri aynı doğru üzerinde değildir.)", ["80", "76", "84", "88", "126"],
 ["9 noktadan 3 nokta seçme: C(9, 3) = 84.", "Aynı doğrudaki 4 noktadan seçilen üçlüler üçgen oluşturmaz: C(4, 3) = 4.", "84 − 4 = <b>80</b>."], () => C(9, 3) - C(4, 3));
/* ---- Olasılık ---- */
M("Olasılık", 3, "İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının 8 olduğu bilindiğine göre zarlardan birinin 3 gelmiş olma olasılığı kaçtır?", ["2/5", "1/5", "1/3", "1/2", "3/5"],
 ["Koşullu olasılıkta örnek uzay, toplamı 8 olan durumlardır: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) → 5 durum.", "Bunlardan birinde 3 olanlar: (3, 5) ve (5, 3) → 2 durum.", `Olasılık ${K(2, 5)} = <b>2/5</b>.`], () => { let t = 0, u = 0; for (const a of R(1, 6)) for (const b of R(1, 6)) if (a + b == 8) { t++; if (a == 3 || b == 3) u++; } return u / t; });
M("Olasılık", 2, `Hedefe atış yapan Ali’nin isabet olasılığı ${K(2, 3)}, Burak’ın ${K(3, 4)}’tür. İkisi birbirinden bağımsız olarak birer atış yapıyor.<br>Hedefin en az bir kez vurulma olasılığı kaçtır?`, ["11/12", "1/12", "1/2", "7/12", "5/6"],
 ["“En az bir” sorularında tümleyen kullanılır: hiç vurulmama olasılığı bulunur.", `Ali’nin ıskalaması ${K(1, 3)}, Burak’ın ${K(1, 4)}; bağımsız olduklarından ikisinin ıskalaması ${K(1, 12)}.`, `1 − ${K(1, 12)} = <b>11/12</b>.`], () => 1 - (1 / 3) * (1 / 4));
/* ---- Trigonometri ---- */
M("Trigonometri", 3, `sin x + cos x = ${K(7, 5)} olduğuna göre sin x · cos x çarpımı kaçtır?`, ["12/25", "1/5", "6/25", "7/25", "24/25"],
 [`Her iki tarafın karesi alınır: sin²x + 2 sin x cos x + cos²x = ${K(49, 25)}.`, `sin²x + cos²x = 1 olduğundan 2 sin x cos x = ${K(49, 25)} − 1 = ${K(24, 25)}.`, `sin x · cos x = <b>12/25</b>.`], () => { const x = R(0, 9000).map((i) => i / 10000 * Math.PI / 2).find((x) => Math.abs(Math.sin(x) + Math.cos(x) - 1.4) < 1e-4); return Math.round(Math.sin(x) * Math.cos(x) * 25 * 100) / 100 / 25; });
M("Trigonometri", 2, "cos 75° · cos 15° çarpımının değeri kaçtır?", ["1/4", "1/8", "1/2", "3/4", "1"],
 ["cos 75° = sin 15° olduğundan çarpım sin 15° · cos 15° olur (tümler açılar).", "2 sin a cos a = sin 2a → sin 15° · cos 15° = ½ · sin 30°.", "½ · ½ = <b>1/4</b>."], () => Math.round(Math.cos(75 * Math.PI / 180) * Math.cos(15 * Math.PI / 180) * 1e9) / 1e9);
/* ---- Logaritma ---- */
M("Logaritma", 2, "log₂(x − 1) + log₂(x + 1) = 3<br>denklemini sağlayan x değeri kaçtır?", ["3", "2", "4", "5", "9"],
 ["Toplam, çarpımın logaritmasıdır: log₂[(x − 1)(x + 1)] = 3 → x² − 1 = 8.", "x² = 9 → x = 3 ya da x = −3.", "Logaritmanın içi pozitif olmalı (x − 1 &gt; 0); x = −3 olmaz. Cevap <b>3</b>."], () => R(-20, 20).find((x) => x > 1 && Math.abs(Math.log2(x - 1) + Math.log2(x + 1) - 3) < 1e-9));
{ const a = Math.log10(2), b = Math.log10(3), F = { "3a + 2b": 3 * a + 2 * b, "2a + 3b": 2 * a + 3 * b, "a + 2b": a + 2 * b, "3a + b": 3 * a + b, "6ab": 6 * a * b };
M("Logaritma", 2, "log 2 = a ve log 3 = b olduğuna göre log 72’nin a ve b türünden değeri aşağıdakilerden hangisidir?", Object.keys(F),
 ["72 asal çarpanlarına ayrılır: 72 = 8 · 9 = 2³ · 3².", "log 72 = log 2³ + log 3² = 3 log 2 + 2 log 3.", "Sonuç <b>3a + 2b</b>."], () => Object.keys(F).filter((k) => Math.abs(F[k] - Math.log10(72)) < 1e-12).join()); }
/* ---- Diziler ---- */
M("Diziler", 2, "Bir aritmetik dizide a₃ = 7 ve a₈ = 22’dir.<br>Buna göre a₂₀ kaçtır?", ["58", "55", "61", "64", "67"],
 ["a₈ − a₃ = 5d = 15 → ortak fark d = 3.", "a₃ = a₁ + 2d → a₁ = 7 − 6 = 1.", "a₂₀ = a₁ + 19d = 1 + 57 = <b>58</b>."], () => { const d = (22 - 7) / 5, a1 = 7 - 2 * d; return a1 + 19 * d; });
M("Diziler", 3, "Terimleri pozitif bir geometrik dizide a₂ = 6 ve a₅ = 48’dir.<br>Buna göre dizinin ilk 6 teriminin toplamı kaçtır?", ["189", "93", "186", "192", "381"],
 ["a₅ / a₂ = r³ = 8 → ortak çarpan r = 2.", "a₁ = 6 / 2 = 3.", `İlk n terim toplamı a₁ · ${K("rⁿ − 1", "r − 1")} = 3 · (64 − 1) = <b>189</b>.`], () => { let t = 0, a = 3; for (let i = 0; i < 6; i++) { t += a; a *= 2; } return t; });
/* ---- Limit ve süreklilik ---- */
M("Limit ve Süreklilik", 2, `lim<sub>x→2</sub> ${K("x² − 4", "x² − 3x + 2")}<br>limitinin değeri kaçtır?`, ["4", "0", "1", "2", "8"],
 ["x = 2 yazılınca 0/0 belirsizliği çıkar; çarpanlara ayrılır.", `${K("(x − 2)(x + 2)", "(x − 2)(x − 1)")} = ${K("x + 2", "x − 1")} (x ≠ 2).`, "x = 2 için 4 / 1 = <b>4</b>."], () => { const x = 2 + 1e-7; return Math.round((x * x - 4) / (x * x - 3 * x + 2) * 1e4) / 1e4; });
M("Limit ve Süreklilik", 3, "f(x) = ax + 1 (x &lt; 2 için) ve f(x) = x² − a (x ≥ 2 için) biçiminde tanımlanan f fonksiyonu her x gerçel sayısında süreklidir.<br>Buna göre a kaçtır?", ["1", "0", "2", "3", "5"],
 ["Parçalı fonksiyon yalnız x = 2’de kopabilir; orada soldan ve sağdan limitler eşit olmalıdır.", "Soldan: 2a + 1. Sağdan ve f(2): 4 − a.", "2a + 1 = 4 − a → 3a = 3 → a = <b>1</b>."], () => R(-20, 20).find((a) => 2 * a + 1 == 4 - a));
/* ---- Türev ---- */
M("Türev", 2, "f(x) = x³ − 3x² + 5 fonksiyonunun yerel minimum değeri kaçtır?", ["1", "−1", "2", "3", "5"],
 ["f′(x) = 3x² − 6x = 3x(x − 2) = 0 → x = 0 veya x = 2.", "f′ işareti: x &lt; 0 için +, 0 &lt; x &lt; 2 için −, x &gt; 2 için +. x = 0 yerel maksimum, x = 2 yerel minimum.", "Yerel minimum değeri f(2) = 8 − 12 + 5 = <b>1</b>."], () => { const f = (x) => x ** 3 - 3 * x * x + 5; return f(2) < f(1.99) && f(2) < f(2.01) ? f(2) : "?"; });
M("Türev", 2, "y = x² + 3x eğrisine x = 1 apsisli noktasından çizilen teğet doğrusu y eksenini hangi ordinatlı noktada keser?", ["−1", "−4", "1", "4", "5"],
 ["Teğet noktası: x = 1 için y = 4 → (1, 4).", "Eğim y′ = 2x + 3 → x = 1’de eğim 5.", "Teğet: y − 4 = 5(x − 1) → y = 5x − 1. x = 0 için y = <b>−1</b>."], () => 4 - 5 * 1);
M("Türev", 3, "Bir kenarı nehir kıyısı olan dikdörtgen biçimindeki bir tarlanın diğer üç kenarı 600 m uzunluğundaki tel ile çevrilecektir.<br>Buna göre tarlanın alanı en çok kaç m² olabilir?", ["45000", "22500", "30000", "40000", "90000"],
 ["Nehre dik kenarlar x, nehre paralel kenar 600 − 2x olsun: A(x) = x(600 − 2x) = 600x − 2x².", "A′(x) = 600 − 4x = 0 → x = 150 m.", "Kenarlar 150 m ve 300 m; en büyük alan 150 · 300 = <b>45000</b> m²."], () => Math.max(...R(0, 300).map((x) => x * (600 - 2 * x))));
/* ---- İntegral ---- */
M("İntegral", 2, "∫₀² (3x² − 2x) dx integralinin değeri kaçtır?", ["4", "2", "6", "8", "12"],
 ["Belirsiz integral: x³ − x².", "Sınırlar yerine yazılır: (8 − 4) − (0 − 0).", "Sonuç <b>4</b>."], () => { let s = 0; const n = 20000; for (let i = 0; i < n; i++) { const x = (i + 0.5) * 2 / n; s += (3 * x * x - 2 * x) * 2 / n; } return Math.round(s * 1e6) / 1e6; });
M("İntegral", 3, "y = x² parabolü ile y = 2x doğrusu arasında kalan kapalı bölgenin alanı kaç birimkaredir?", ["4/3", "2/3", "1", "5/3", "8/3"],
 ["Kesişim noktaları: x² = 2x → x = 0 ve x = 2.", "Bu aralıkta doğru parabolün üstündedir: alan = ∫₀² (2x − x²) dx.", `[x² − ${K("x³", 3)}]₀² = 4 − ${K(8, 3)} = <b>4/3</b>.`], () => { let s = 0; const n = 20000; for (let i = 0; i < n; i++) { const x = (i + 0.5) * 2 / n; s += (2 * x - x * x) * 2 / n; } return Math.round(s * 3e6) / 3e6; });
/* ================= AYT GEOMETRİ ================= */
G("Üçgenler (TYT konuları)", 2, "Dik kenarları 6 cm ve 8 cm olan bir dik üçgende hipotenüse ait yüksekliğin uzunluğu kaç cm’dir?", ["4,8", "4", "5", "5,6", "6"],
 ["Hipotenüs: √(36 + 64) = 10 cm.", "Alan iki yoldan yazılır: 6 · 8 / 2 = 10 · h / 2.", "h = 48 / 10 = <b>4,8</b> cm."], () => 6 * 8 / Math.hypot(6, 8));
G("Çokgenler ve Dörtgenler", 2, "ABCD paralelkenarında |AB| = 10 cm, |AD| = 6 cm ve m(DAB) = 30°’dir.<br>Buna göre ABCD paralelkenarının alanı kaç cm²’dir?", ["30", "15", "24", "48", "60"],
 ["Paralelkenarın alanı = iki komşu kenar · aralarındaki açının sinüsü.", "10 · 6 · sin 30° = 60 · ½.", "Alan <b>30</b> cm². (D’den AB’ye inen yükseklik 6 · ½ = 3 cm’dir.)"], () => Math.round(10 * 6 * Math.sin(Math.PI / 6) * 1e9) / 1e9);
G("Çemberde Açı ve Uzunluk", 2, "Bir çemberin dışındaki P noktasından çembere çizilen iki teğet arasındaki açı 50°’dir.<br>Buna göre teğetlerin değme noktaları arasındaki küçük yayın ölçüsü kaç derecedir?", ["130", "50", "65", "100", "140"],
 ["Merkez O, değme noktaları A ve B olsun. Yarıçap teğete diktir: m(OAP) = m(OBP) = 90°.", "OAPB dörtgeninde m(AOB) = 360 − 90 − 90 − 50 = 130°.", "Merkez açı gördüğü yaya eşittir: küçük AB yayı <b>130</b>°."], () => 360 - 180 - 50);
G("Çemberde Açı ve Uzunluk", 3, "Bir çemberin dışındaki P noktasından çizilen kesen çemberi sırasıyla A ve B noktalarında, teğet ise T noktasında kesmektedir.<br>|PA| = 4 cm ve |AB| = 5 cm olduğuna göre |PT| kaç cm’dir?", ["6", "4", "5", "8", "9"],
 ["Noktanın çembere göre kuvveti: |PT|² = |PA| · |PB|.", "|PB| = 4 + 5 = 9 cm.", "|PT|² = 4 · 9 = 36 → |PT| = <b>6</b> cm."], () => Math.sqrt(4 * 9));
G("Dairede Alan", 2, "Yarıçapı 6 cm olan bir dairede merkez açısı 120° olan daire diliminin alanı kaç cm²’dir?", ["12π", "6π", "9π", "18π", "24π"],
 ["Daire diliminin alanı, dairenin alanının merkez açı oranı kadarıdır: π r² · α / 360.", "π · 36 · 120 / 360 = π · 36 / 3.", "Alan <b>12π</b> cm²."], () => 36 * 120 / 360 + "π");
G("Noktanın ve Doğrunun Analitiği", 2, "A(1, 2) noktasının 3x + 4y − 1 = 0 doğrusuna uzaklığı kaç birimdir?", ["2", "1", "3", "4", "5"],
 [`Noktanın doğruya uzaklığı ${K("|ax₀ + by₀ + c|", "√(a² + b²)")}’dir.`, "|3 · 1 + 4 · 2 − 1| / √(9 + 16) = 10 / 5.", "Uzaklık <b>2</b> birim."], () => Math.abs(3 + 8 - 1) / 5);
G("Dönüşüm Geometrisi", 2, "Dik koordinat düzleminde A(3, −2) noktası orijin etrafında pozitif yönde (saat yönünün tersine) 90° döndürülüyor.<br>Elde edilen noktanın koordinatları aşağıdakilerden hangisidir?", ["(2, 3)", "(−2, −3)", "(−3, 2)", "(3, 2)", "(−2, 3)"],
 ["Orijin etrafında pozitif yönde 90° dönmede (x, y) noktası (−y, x) noktasına gider.", "(3, −2) → (−(−2), 3).", "Sonuç <b>(2, 3)</b>. Kontrol: iki noktanın orijine uzaklığı da √13’tür."], () => { const t = Math.PI / 2, x = 3, y = -2, p = [Math.round(x * Math.cos(t) - y * Math.sin(t)), Math.round(x * Math.sin(t) + y * Math.cos(t))]; return `(${p[0]}, ${p[1]})`.replace(/-/g, "−"); });
G("Çemberin Analitik İncelenmesi", 2, "x² + y² − 6x + 8y = 0 denklemiyle verilen çemberin yarıçapı kaç birimdir?", ["5", "3", "4", "7", "25"],
 ["Tam kareye tamamlanır: (x² − 6x + 9) + (y² + 8y + 16) = 9 + 16.", "(x − 3)² + (y + 4)² = 25 → merkez (3, −4).", "Yarıçap √25 = <b>5</b> birim. (25 yarıçapın karesidir.)"], () => Math.sqrt(9 + 16));
G("Katı Cisimler", 3, "Taban yarıçapı 3 cm, yüksekliği 4 cm olan bir dik dairesel koninin bütün alanı kaç cm²’dir?", ["24π", "12π", "15π", "33π", "36π"],
 ["Ana doğru: l = √(3² + 4²) = 5 cm.", "Yanal alan π r l = 15π, taban alanı π r² = 9π.", "Bütün alan 15π + 9π = <b>24π</b> cm². (12π koninin hacmidir.)"], () => 3 * 3 + 3 * Math.hypot(3, 4) + "π");
G("Trigonometri ile Geometri (Sinüs ve Kosinüs Teoremi)", 2, "Bir ABC üçgeninde |AB| = 5 cm, |AC| = 8 cm ve m(A) = 60°’dir.<br>Buna göre |BC| kaç cm’dir?", ["7", "6", "8", "9", "10"],
 ["Kosinüs teoremi: a² = b² + c² − 2bc · cos A.", "|BC|² = 64 + 25 − 2 · 8 · 5 · ½ = 89 − 40 = 49.", "|BC| = <b>7</b> cm."], () => Math.round(Math.sqrt(64 + 25 - 80 * Math.cos(Math.PI / 3)) * 1e9) / 1e9);
G("Trigonometri ile Geometri (Sinüs ve Kosinüs Teoremi)", 3, "Bir ABC üçgeninde m(A) = 30° ve |BC| = 6 cm’dir.<br>Buna göre ABC üçgeninin çevrel çemberinin yarıçapı kaç cm’dir?", ["6", "3", "4", "9", "12"],
 [`Sinüs teoremi: ${K("a", "sin A")} = 2R.`, `${K(6, "sin 30°")} = ${K(6, "1/2")} = 12 = 2R.`, "R = <b>6</b> cm."], () => Math.round(6 / Math.sin(Math.PI / 6) / 2 * 1e9) / 1e9);
};
