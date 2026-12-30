// C4c (2026-12-30): sorusu 8'in altında kalan 27 YKS konusuna sınav tarzı özgün sorular.
// S(ders, konu, zorluk, soru, [DOĞRU şık, 4 çeldirici], [çözüm adımları], denetim). Matematikte denetim cevabı bağımsız hesaplar.
module.exports = ({ S, R }) => {
const M = (...a) => S("tyt-mat", ...a), G = (...a) => S("tyt-geo", ...a), AM = (...a) => S("ayt-mat", ...a);
const top = (l) => l.reduce((a, b) => a + b, 0);
/* ---- TYT Matematik ---- */
M("Mutlak Değer", 2, "|2x − 5| &lt; 7<br>eşitsizliğini sağlayan x tam sayılarının toplamı kaçtır?", ["15", "10", "14", "20", "21"],
 ["|2x − 5| &lt; 7 ise −7 &lt; 2x − 5 &lt; 7 olur.", "Her tarafa 5 ekleyip 2’ye bölersek −1 &lt; x &lt; 6.", "Tam sayılar 0, 1, 2, 3, 4, 5; toplamı <b>15</b>."],
 () => top(R(-50, 50).filter((x) => Math.abs(2 * x - 5) < 7)));
M("Mutlak Değer", 2, "x &lt; 0 &lt; y olmak üzere<br>|x − y| + |y| − |x|<br>ifadesinin eşiti aşağıdakilerden hangisidir?", ["2y", "2x", "0", "−2x", "2y − 2x"],
 ["x − y negatiftir (negatiften pozitif çıkıyor), bu yüzden |x − y| = y − x.", "|y| = y ve |x| = −x’tir.", "(y − x) + y − (−x) = <b>2y</b>."],
 () => { for (const x of [-1, -3, -7]) for (const y of [2, 5, 9]) if (Math.abs(x - y) + Math.abs(y) - Math.abs(x) !== 2 * y) return "?"; return "2y"; });
M("Mutlak Değer", 2, "Sayı doğrusunda −4 ve 10 sayılarına eşit uzaklıktaki noktayı bulmak için<br>|x + 4| = |x − 10|<br>denklemi kuruluyor. Buna göre x kaçtır?", ["3", "7", "−3", "6", "14"],
 ["|x + 4|, x’in −4’e; |x − 10|, x’in 10’a uzaklığıdır.", "İki noktaya eşit uzaklıktaki nokta orta noktadır: (−4 + 10) / 2.", "x = <b>3</b>."],
 () => R(-50, 50).find((x) => Math.abs(x + 4) == Math.abs(x - 10)));
M("Yaş Problemleri", 2, "Bir babanın yaşı oğlunun yaşının 4 katıdır. 6 yıl sonra babanın yaşı oğlunun yaşının 3 katı olacaktır.<br>Babanın bugünkü yaşı kaçtır?", ["48", "36", "40", "44", "52"],
 ["Oğul x ise baba 4x’tir. 6 yıl sonra: 4x + 6 = 3(x + 6).", "4x + 6 = 3x + 18 → x = 12.", "Baba 4 · 12 = <b>48</b> yaşındadır."],
 () => 4 * R(1, 40).find((x) => 4 * x + 6 == 3 * (x + 6)));
M("Yaş Problemleri", 2, "Üç kardeşin bugünkü yaşları toplamı 36’dır.<br>Üçü de doğmuş olmak koşuluyla, kaç yıl önce yaşları toplamı 15 idi?", ["7", "5", "6", "8", "21"],
 ["Her yıl geriye gidildiğinde üç kişinin yaşı birer azalır; toplam 3 azalır.", "36 − 3t = 15 → 3t = 21.", "t = <b>7</b>. (21, toplamdaki azalmadır; yıl sayısı değildir.)"],
 () => R(0, 20).find((t) => 36 - 3 * t == 15));
M("Yaş Problemleri", 3, "Ali’nin yaşının Ayşe’nin yaşına oranı 3/5’tir. 8 yıl sonra bu oran 5/7 olacaktır.<br>Ayşe bugün kaç yaşındadır?", ["20", "12", "16", "24", "28"],
 ["Ali 3k, Ayşe 5k yaşında olsun. 8 yıl sonra (3k + 8) / (5k + 8) = 5/7.", "7(3k + 8) = 5(5k + 8) → 21k + 56 = 25k + 40 → 4k = 16 → k = 4.", "Ayşe 5 · 4 = <b>20</b> yaşındadır. Kontrol: 12/20 = 3/5, 20/28 = 5/7."],
 () => 5 * R(1, 30).find((k) => 7 * (3 * k + 8) == 5 * (5 * k + 8)));
M("Hareket Problemleri", 1, "Aralarında 420 km bulunan iki şehirden, saatteki hızları 65 km ve 75 km olan iki araç aynı anda birbirine doğru hareket ediyor.<br>Araçlar kaç saat sonra karşılaşır?", ["3", "2", "4", "3,5", "6"],
 ["Birbirine doğru giden araçlar arasındaki mesafe her saat 65 + 75 = 140 km azalır.", "Süre = 420 / 140 = <b>3</b> saat."],
 () => 420 / (65 + 75));
M("Hareket Problemleri", 2, "Bir bisikletli A kentinden B kentine saatte 15 km hızla gidip hiç durmadan saatte 10 km hızla geri dönüyor. Gidiş-dönüş toplam 5 saat sürüyor.<br>A ile B arası kaç km’dir?", ["30", "25", "35", "40", "50"],
 ["Yol d km olsun: gidiş d/15, dönüş d/10 saat.", "d/15 + d/10 = 5 → (2d + 3d)/30 = 5 → 5d = 150.", "d = <b>30</b> km. Kontrol: 2 + 3 = 5 saat."],
 () => R(1, 200).find((d) => Math.abs(d / 15 + d / 10 - 5) < 1e-9));
M("Hareket Problemleri", 2, "Saatteki hızı 60 km olan bir araç A noktasından yola çıkıyor. 2 saat sonra aynı noktadan aynı yöne, saatteki hızı 80 km olan ikinci bir araç hareket ediyor.<br>İkinci araç, hareketinden kaç saat sonra birinci araca yetişir?", ["6", "4", "5", "8", "3"],
 ["İkinci araç yola çıktığında aradaki mesafe 2 · 60 = 120 km’dir.", "Aynı yöne giden araçlarda mesafe her saat 80 − 60 = 20 km kapanır.", "Süre = 120 / 20 = <b>6</b> saat."],
 () => R(1, 30).find((t) => 80 * t == 60 * (t + 2)));
M("İşçi ve Havuz Problemleri", 1, "Bir işi Ahmet tek başına 12 günde, Mehmet tek başına 6 günde bitirebiliyor.<br>İkisi birlikte çalışırsa bu işi kaç günde bitirirler?", ["4", "3", "5", "6", "9"],
 ["Ahmet bir günde işin 1/12’sini, Mehmet 1/6’sını yapar.", "Birlikte bir günde 1/12 + 2/12 = 3/12 = 1/4’ünü yaparlar.", "İş <b>4</b> günde biter."],
 () => 1 / (1 / 12 + 1 / 6));
M("İşçi ve Havuz Problemleri", 2, "Bir havuzu A musluğu tek başına 8 saatte dolduruyor; B musluğu ise dolu havuzu 12 saatte boşaltıyor.<br>Boş havuzda iki musluk birlikte açılırsa havuz kaç saatte dolar?", ["24", "20", "4,8", "10", "16"],
 ["A saatte havuzun 1/8’ini doldurur, B 1/12’sini boşaltır.", "Birlikte saatte 1/8 − 1/12 = 3/24 − 2/24 = 1/24’ü dolar.", "Havuz <b>24</b> saatte dolar. (4,8, iki musluğun da doldurduğu durumun cevabıdır.)"],
 () => 1 / (1 / 8 - 1 / 12));
M("İşçi ve Havuz Problemleri", 3, "Aynı hızda çalışan 4 işçi bir işin 1/3’ünü 6 günde yapıyor.<br>İşin kalanını aynı hızda çalışan 8 işçi kaç günde bitirir?", ["6", "3", "4", "8", "12"],
 ["İşin 1/3’ü 4 · 6 = 24 işçi-gün tutar; bütün iş 72 işçi-gündür.", "Kalan iş 72 − 24 = 48 işçi-gündür.", "8 işçi bunu 48 / 8 = <b>6</b> günde bitirir."],
 () => (3 * 4 * 6 - 4 * 6) / 8);
M("Karışım Problemleri", 2, "Şeker oranı %20 olan 400 gram şekerli suya 100 gram şeker ekleniyor.<br>Yeni karışımın şeker oranı yüzde kaçtır?", ["36", "30", "40", "25", "45"],
 ["Başta 400 · 20/100 = 80 g şeker vardır.", "Ekleme sonrası şeker 80 + 100 = 180 g, karışım 400 + 100 = 500 g olur.", "Oran 180/500 = 36/100, yani yüzde <b>36</b>."],
 () => (400 * 0.2 + 100) / 500 * 100);
M("Karışım Problemleri", 2, "Tuz oranı %30 olan 200 gram tuzlu suya kaç gram su eklenirse tuz oranı %20 olur?", ["100", "50", "80", "120", "150"],
 ["Tuz miktarı değişmez: 200 · 30/100 = 60 g.", "x gram su eklenirse 60 / (200 + x) = 20/100 → 200 + x = 300.", "x = <b>100</b> gram."],
 () => R(1, 500).find((x) => Math.abs(60 / (200 + x) - 0.2) < 1e-9));
M("Karışım Problemleri", 3, "Meyve suyu oranı %40 olan 300 mL içecek ile meyve suyu oranı %10 olan bir içecek karıştırılıyor. Elde edilen karışımın meyve suyu oranı %20 oluyor.<br>%10’luk içecekten kaç mL kullanılmıştır?", ["600", "300", "450", "500", "900"],
 ["%10’luk içecekten x mL kullanılsın. Meyve suyu: 300 · 0,4 + 0,1x = 120 + 0,1x.", "120 + 0,1x = 0,2 · (300 + x) = 60 + 0,2x → 60 = 0,1x.", "x = <b>600</b> mL."],
 () => R(1, 2000).find((x) => Math.abs(120 + 0.1 * x - 0.2 * (300 + x)) < 1e-9));
/* ---- TYT Geometri ---- */
G("İkizkenar ve Eşkenar Üçgen", 1, "Bir ikizkenar üçgenin tepe açısı 40°’dir.<br>Bu üçgenin taban açılarından birinin ölçüsü kaç derecedir?", ["70", "40", "50", "60", "140"],
 ["İkizkenar üçgende taban açıları eşittir.", "Taban açılarının toplamı 180° − 40° = 140°’dir.", "Her biri 140° / 2 = <b>70</b>°’dir."],
 () => (180 - 40) / 2);
/* ---- AYT Matematik ---- */
AM("Eşitsizlikler", 1, "x² − 5x + 6 &lt; 0<br>eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?", ["(2, 3)", "(−∞, 2)", "(3, ∞)", "[2, 3]", "(−∞, 2) ∪ (3, ∞)"],
 ["x² − 5x + 6 = (x − 2)(x − 3); kökler 2 ve 3.", "Baş katsayı pozitif olduğundan ifade kökler arasında negatiftir.", "Eşitsizlik kesin (&lt;) olduğu için kökler dahil değildir: <b>(2, 3)</b>."],
 () => { const f = (x) => x * x - 5 * x + 6 < 0; return f(2.5) && !f(2) && !f(3) && !f(1) && !f(4) ? "(2, 3)" : "?"; });
AM("Eşitsizlikler", 2, "(x − 1)(x + 4) ≤ 0<br>eşitsizliğini sağlayan kaç tane x tam sayısı vardır?", ["6", "4", "5", "7", "3"],
 ["Kökler −4 ve 1’dir; çarpım kökler arasında negatif, köklerde sıfırdır.", "Çözüm kümesi [−4, 1].", "Tam sayılar −4, −3, −2, −1, 0, 1: <b>6</b> tane."],
 () => R(-50, 50).filter((x) => (x - 1) * (x + 4) <= 0).length);
AM("Eşitsizlikler", 2, "x² − 2x − 8 ≥ 0<br>eşitsizliğini sağlamayan x tam sayılarının toplamı kaçtır?", ["5", "4", "6", "9", "3"],
 ["x² − 2x − 8 = (x − 4)(x + 2); kökler −2 ve 4.", "Eşitsizliği sağlamayanlar ifadenin negatif olduğu (−2, 4) aralığıdır.", "Tam sayılar −1, 0, 1, 2, 3; toplamı <b>5</b>."],
 () => top(R(-50, 50).filter((x) => !(x * x - 2 * x - 8 >= 0))));
/* ---- Sözel ve Fen (çözümler kavram açıklamalıdır) ---- */
const C = (...a) => S("tyt-cog", ...a), F = (...a) => S("tyt-fel", ...a), D = (...a) => S("tyt-din", ...a), B = (...a) => S("tyt-bio", ...a);
const AB = (...a) => S("ayt-bio", ...a), AT = (...a) => S("ayt-tar", ...a), AC = (...a) => S("ayt-cog", ...a), AF = (...a) => S("ayt-fel", ...a), AD = (...a) => S("ayt-din", ...a);
C("Doğa ve İnsan", 1, "Aşağıdakilerden hangisi insanın doğal ortamı değiştirmesine örnektir?", ["Akarsu üzerine baraj kurularak gölet oluşturulması", "Volkanik patlama sonucu yeni bir ada oluşması", "Rüzgârın kum taneciklerini taşıyarak kumul oluşturması", "Depremle fay hattı boyunca yer kabuğunun kırılması", "Akarsuyun zamanla derin bir vadi aşındırması"],
 ["Baraj, insanın akarsu ve çevresine yaptığı bir müdahaledir.", "Diğerleri iç ve dış kuvvetlerin (volkanizma, rüzgâr, deprem, akarsu) doğal sonuçlarıdır.", "Cevap: <b>Akarsu üzerine baraj kurularak gölet oluşturulması</b>."], null);
C("Doğa ve İnsan", 2, "Aşağıdakilerden hangisi doğal ortamın insan yaşamını etkilemesine örnektir?", ["Dağlık ve engebeli alanlarda nüfusun seyrek olması", "Tarım alanlarına sanayi tesisi kurulması", "Bataklıkların kurutularak tarıma açılması", "Ormanların kesilerek tarla açılması", "Tünel açılarak ulaşımın kolaylaştırılması"],
 ["Yer şekillerinin engebeli olması yerleşmeyi, tarımı ve ulaşımı zorlaştırır; bu yüzden nüfus seyrek kalır. Burada etkileyen doğadır.", "Sanayi tesisi, bataklık kurutma, orman kesme ve tünel insanın doğal ortamı değiştirmesidir.", "Cevap: <b>Dağlık ve engebeli alanlarda nüfusun seyrek olması</b>."], null);
C("Türkiye’nin Yer Şekilleri", 2, "Türkiye’de karstik şekillerin (lapya, dolin, polye, mağara) en yaygın görüldüğü bölge aşağıdakilerden hangisidir?", ["Akdeniz Bölgesi", "Karadeniz Bölgesi", "İç Anadolu Bölgesi", "Ege Bölgesi", "Doğu Anadolu Bölgesi"],
 ["Karstik şekiller kireç taşı gibi kolay çözünen kayaçların bulunduğu yerlerde oluşur.", "Akdeniz Bölgesi’ndeki Teke ve Taşeli platoları kireç taşından oluştuğu için karstik şekiller en çok burada görülür.", "Cevap: <b>Akdeniz Bölgesi</b>."], null);
C("Ekonomik Faaliyetler", 1, "Aşağıdakilerden hangisi üçüncül (hizmet) ekonomik faaliyetlerdendir?", ["Turizm", "Madencilik", "Balıkçılık", "Ormancılık", "Tarım"],
 ["Doğal kaynakları doğrudan kullanan tarım, ormancılık, balıkçılık ve madencilik birincil faaliyetlerdir.", "Turizm, ulaşım, eğitim, sağlık ve ticaret hizmet sektörüdür.", "Cevap: <b>Turizm</b>."], null);
C("Bölgeler ve Uluslararası Ulaşım Hatları", 2, "Akdeniz ile Kızıldeniz’i birbirine bağlayarak Avrupa ile Asya arasındaki deniz yolunu kısaltan kanal aşağıdakilerden hangisidir?", ["Süveyş Kanalı", "Panama Kanalı", "Kiel Kanalı", "Korint Kanalı", "İstanbul Boğazı"],
 ["Süveyş Kanalı Mısır’dadır; gemiler Afrika’nın güneyini dolaşmadan Akdeniz’den Hint Okyanusu’na geçer.", "Panama Kanalı Atlas ve Büyük okyanusları, Kiel Kanalı Kuzey Denizi ile Baltık’ı bağlar; İstanbul Boğazı ise doğal bir su yoludur.", "Cevap: <b>Süveyş Kanalı</b>."], null);
F("Sanat Felsefesi", 1, "Güzelliğin ne olduğunu, sanatın ve sanat eserinin değerini inceleyen felsefe alanı aşağıdakilerden hangisidir?", ["Estetik", "Etik", "Epistemoloji", "Ontoloji", "Mantık"],
 ["Sanat felsefesinin bir diğer adı estetiktir (güzellik ve sanat).", "Etik ahlakı, epistemoloji bilgiyi, ontoloji varlığı, mantık doğru düşünmenin kurallarını inceler.", "Cevap: <b>Estetik</b>."], null);
F("Din Felsefesi", 2, "Tanrı’nın evreni yarattığını kabul eden ancak O’nun evrene ve insan hayatına müdahale etmediğini savunan görüş aşağıdakilerden hangisidir?", ["Deizm", "Teizm", "Ateizm", "Agnostisizm", "Panteizm"],
 ["Deizmde Tanrı yaratıcıdır ama evreni kendi yasalarına bırakmıştır; vahiy kabul edilmez.", "Teizm Tanrı’nın evreni yönetmeyi sürdürdüğünü, ateizm Tanrı’nın olmadığını, agnostisizm bunun bilinemeyeceğini, panteizm Tanrı ile evrenin bir olduğunu savunur.", "Cevap: <b>Deizm</b>."], null);
F("Bilim Felsefesi", 2, "Bilimsel bir kuramın yanlışlanabilir olması gerektiğini; kuramların doğrulanarak değil, yanlışlanma girişimlerine dayanarak sınandığını savunan düşünür aşağıdakilerden hangisidir?", ["Karl Popper", "Thomas Kuhn", "Auguste Comte", "Francis Bacon", "René Descartes"],
 ["Yanlışlanabilirlik ölçütü Karl Popper’a aittir.", "Kuhn paradigma değişimini, Comte pozitivizmi, Bacon tümevarım yöntemini, Descartes yöntemli şüpheyi öne çıkarır.", "Cevap: <b>Karl Popper</b>."], null);
F("Bilim Felsefesi", 2, "Bilimin birikerek değil, bir paradigmanın yerini yenisine bıraktığı bilimsel devrimlerle ilerlediğini savunan düşünür aşağıdakilerden hangisidir?", ["Thomas Kuhn", "Karl Popper", "Auguste Comte", "Francis Bacon", "John Locke"],
 ["\"Paradigma\" ve \"bilimsel devrim\" kavramları Thomas Kuhn’un Bilimsel Devrimlerin Yapısı adlı eserindendir.", "Popper yanlışlanabilirliği, Comte pozitivizmi, Bacon tümevarımı, Locke deneyciliği savunur.", "Cevap: <b>Thomas Kuhn</b>."], null);
D("Vahiy ve Akıl: Kur’an Yorumları", 1, "Kur’an-ı Kerim ayetlerini açıklayan ve yorumlayan ilim dalı aşağıdakilerden hangisidir?", ["Tefsir", "Fıkıh", "Kelam", "Hadis", "Siyer"],
 ["Tefsir, Kur’an’ı anlamak için ayetleri açıklayan ilimdir.", "Fıkıh İslam hukukunu, kelam inanç esaslarını, hadis Hz. Peygamber’in söz ve davranışlarını, siyer onun hayatını inceler.", "Cevap: <b>Tefsir</b>."], null);
D("Vahiy ve Akıl: Kur’an Yorumları", 2, "Ayetlerin Hz. Peygamber’in, sahabenin ve tabiinin açıklamalarına dayanarak yorumlandığı tefsir türü aşağıdakilerden hangisidir?", ["Rivayet tefsiri", "Dirayet tefsiri", "İşari tefsir", "Konulu tefsir", "Bilimsel tefsir"],
 ["Rivayet tefsiri, ayetleri nakle (aktarılan açıklamalara) dayanarak yorumlar.", "Dirayet tefsiri aklı ve dil bilgisini öne çıkarır; işari tefsir tasavvufi iç anlamlara işaret eder.", "Cevap: <b>Rivayet tefsiri</b>."], null);
D("Vahiy ve Akıl: Kur’an Yorumları", 2, "Ayetlerin tasavvufi bakış açısıyla, açık anlamlarının ötesindeki iç anlamlara işaret edilerek yorumlandığı tefsir türü aşağıdakilerden hangisidir?", ["İşari tefsir", "Rivayet tefsiri", "Dirayet tefsiri", "Konulu tefsir", "Fıkhi tefsir"],
 ["İşari tefsir, ayetlerin zahirî (açık) anlamını kabul ederek tasavvufi iç anlamlara işaret eder.", "Rivayet tefsiri nakle, dirayet tefsiri akla ve dile dayanır; konulu tefsir bir konudaki ayetleri bir arada inceler.", "Cevap: <b>İşari tefsir</b>."], null);
D("İslam Düşüncesinde Yorumlar (Mezhepler)", 1, "Aşağıdakilerden hangisi fıkhi (ameli) mezheplerden biri DEĞİLDİR?", ["Maturidilik", "Hanefilik", "Şafiilik", "Malikilik", "Hanbelilik"],
 ["Hanefilik, Şafiilik, Malikilik ve Hanbelilik ibadet ve hukuk konularındaki fıkhi mezheplerdir.", "Maturidilik inanç konularıyla ilgilenen itikadi bir mezheptir.", "Cevap: <b>Maturidilik</b>."], null);
D("İslam Düşüncesinde Yorumlar (Mezhepler)", 2, "Ehl-i sünnetin itikadi mezheplerinden olan ve kurucusu Ebu Mansur el-Maturidi olan mezhep aşağıdakilerden hangisidir?", ["Maturidilik", "Eş’arilik", "Hanefilik", "Caferilik", "Mutezile"],
 ["Ehl-i sünnetin iki itikadi mezhebi Maturidilik ve Eş’ariliktir; Eş’ariliğin kurucusu Ebu’l-Hasan el-Eş’ari’dir.", "Hanefilik ve Caferilik fıkhi mezheplerdir; Mutezile Ehl-i sünnet dışında kalan itikadi bir ekoldür.", "Cevap: <b>Maturidilik</b>."], null);
B("Hücre Zarından Madde Geçişi", 1, "Hücre zarından madde geçişlerinden hangisinde ATP harcanır?", ["Aktif taşıma", "Basit difüzyon", "Osmoz", "Kolaylaştırılmış difüzyon", "Diyaliz"],
 ["Aktif taşımada madde az yoğun ortamdan çok yoğun ortama, taşıyıcı protein ve ATP kullanılarak taşınır.", "Difüzyon, osmoz, kolaylaştırılmış difüzyon ve diyaliz pasif taşımadır; enerji harcanmaz.", "Cevap: <b>Aktif taşıma</b>."], null);
B("Hücre Zarından Madde Geçişi", 2, "Bir hayvan hücresi saf suya konulduğunda aşağıdakilerden hangisi gerçekleşir?", ["Osmozla su alarak şişer ve parçalanabilir.", "Osmozla su kaybederek büzülür.", "Hücre hacmi hiç değişmez.", "Plazmoliz gerçekleşir.", "Hücre duvarı sayesinde patlamaz."],
 ["Saf su hücre içine göre hipotoniktir; su osmozla hücreye girer.", "Hayvan hücresinde hücre duvarı yoktur, bu yüzden hücre şişip parçalanabilir (hemoliz). Plazmoliz su kaybında olur.", "Cevap: <b>Osmozla su alarak şişer ve parçalanabilir.</b>"], null);
AB("Endokrin Sistem", 2, "Kandaki glikoz miktarını düşüren hormon ve salgılandığı bez aşağıdakilerin hangisinde birlikte doğru verilmiştir?", ["İnsülin – pankreas", "Glukagon – pankreas", "Tiroksin – tiroit", "Adrenalin – böbrek üstü bezi", "Kalsitonin – tiroit"],
 ["Pankreasın Langerhans adacıklarından salgılanan insülin, glikozun hücrelere alınmasını ve karaciğerde glikojen olarak depolanmasını sağlar; kan şekerini düşürür.", "Glukagon kan şekerini yükseltir; tiroksin metabolizmayı hızlandırır, kalsitonin kandaki kalsiyumu düşürür.", "Cevap: <b>İnsülin – pankreas</b>."], null);
AT("Toplumsal Devrim Çağında Dünya ve Türkiye (Yumuşama)", 2, "Soğuk Savaş’ta ABD ile SSCB arasındaki gerginliğin azaldığı Yumuşama (Detant) Dönemi’nde stratejik nükleer silahların sınırlandırılmasına yönelik imzalanan antlaşmalar aşağıdakilerden hangisidir?", ["SALT antlaşmaları", "Varşova Paktı", "Truman Doktrini", "Marshall Planı", "NATO’nun kuruluş antlaşması"],
 ["SALT (Stratejik Silahların Sınırlandırılması Görüşmeleri) antlaşmaları Yumuşama Dönemi’nin simgesidir.", "Truman Doktrini, Marshall Planı, NATO ve Varşova Paktı bloklaşmanın sertleştiği dönemin ürünleridir.", "Cevap: <b>SALT antlaşmaları</b>."], null);
AT("XXI. Yüzyılın Eşiğinde Türkiye ve Dünya", 1, "1991’de dağılması, Türkiye’nin Kafkasya ve Orta Asya’daki Türk cumhuriyetleriyle ilişkilerinin hızla gelişmesine yol açan devlet aşağıdakilerden hangisidir?", ["SSCB", "Yugoslavya", "Çekoslovakya", "Doğu Almanya", "Romanya"],
 ["SSCB’nin dağılmasıyla Azerbaycan, Kazakistan, Kırgızistan, Özbekistan ve Türkmenistan bağımsızlığını ilan etti.", "Türkiye bu cumhuriyetlerle siyasi, ekonomik ve kültürel ilişkiler kurdu.", "Cevap: <b>SSCB</b>."], null);
AC("İşlevsel Bölgeler ve Kalkınma Projeleri", 1, "Güneydoğu Anadolu Projesi (GAP) kapsamında Fırat Nehri üzerinde kurulan, Türkiye’nin en büyük barajı aşağıdakilerden hangisidir?", ["Atatürk Barajı", "Keban Barajı", "Ilısu Barajı", "Karakaya Barajı", "Hirfanlı Barajı"],
 ["Atatürk Barajı Şanlıurfa–Adıyaman sınırında, Fırat üzerindedir; Şanlıurfa Tünelleri ile Harran Ovası’nı sular.", "Ilısu Dicle üzerindedir; Hirfanlı Kızılırmak üzerindedir. Keban ve Karakaya da Fırat üzerindedir ama Atatürk Barajı’ndan küçüktür.", "Cevap: <b>Atatürk Barajı</b>."], null);
AC("İşlevsel Bölgeler ve Kalkınma Projeleri", 2, "GAP, DAP (Doğu Anadolu Projesi) ve DOKAP (Doğu Karadeniz Projesi) gibi bölgesel kalkınma projelerinin ortak amacı aşağıdakilerden hangisidir?", ["Bölgeler arasındaki gelişmişlik farkını azaltmak", "Yalnızca turizm gelirini artırmak", "Nüfusu büyük şehirlere taşımak", "Tarım alanlarını azaltmak", "Dış ticareti sınırlamak"],
 ["Bölgesel kalkınma projeleri, geri kalmış bölgelerde tarım, sanayi, altyapı, eğitim ve sağlığı geliştirmeyi hedefler.", "Böylece göç azalır ve bölgeler arası dengesizlik giderilir.", "Cevap: <b>Bölgeler arasındaki gelişmişlik farkını azaltmak</b>."], null);
AC("Küresel ve Bölgesel Örgütler", 1, "Petrol üreten ve ihraç eden ülkelerin, petrol politikalarını birlikte belirlemek amacıyla kurduğu örgüt aşağıdakilerden hangisidir?", ["OPEC", "NATO", "OECD", "Avrupa Birliği", "Türk Devletleri Teşkilatı"],
 ["OPEC, Petrol İhraç Eden Ülkeler Örgütü’dür (1960).", "NATO askerî, OECD ekonomik iş birliği ve kalkınma, AB siyasi-ekonomik birlik, Türk Devletleri Teşkilatı Türk dünyası iş birliği örgütüdür.", "Cevap: <b>OPEC</b>."], null);
AC("Küresel ve Bölgesel Örgütler", 2, "Türkiye’nin 1952’de üye olduğu askerî savunma örgütü aşağıdakilerden hangisidir?", ["NATO", "Varşova Paktı", "OPEC", "Şanghay İşbirliği Örgütü", "ASEAN"],
 ["Türkiye, Kore Savaşı’na asker göndermesinin ardından 1952’de NATO’ya üye oldu.", "Varşova Paktı Doğu Bloku’nun askerî örgütüydü; OPEC petrol, ASEAN Güneydoğu Asya örgütüdür.", "Cevap: <b>NATO</b>."], null);
AF("Psikolojinin Temel Süreçleri", 1, "Duyu organlarıyla alınan uyarıcıların beyin tarafından seçilip örgütlenerek anlamlandırılmasına ne ad verilir?", ["Algı", "Duyum", "Dikkat", "Bellek", "Öğrenme"],
 ["Duyum, uyarıcının duyu organlarıyla alınmasıdır; algı, bu uyarıcının anlamlandırılmasıdır.", "Dikkat bilinci bir uyarıcıya yöneltmek, bellek bilgiyi saklamak, öğrenme davranışta kalıcı değişikliktir.", "Cevap: <b>Algı</b>."], null);
AF("Psikolojinin Temel Süreçleri", 2, "Bilginin kodlanması, depolanması ve gerektiğinde geri getirilmesi sürecine ne ad verilir?", ["Bellek", "Algı", "Duyum", "Güdü", "Dikkat"],
 ["Bellek kodlama, depolama ve geri getirme aşamalarından oluşur.", "Güdü davranışı başlatan ve yönlendiren iç güçtür.", "Cevap: <b>Bellek</b>."], null);
AF("Mantık ve Dil", 2, "\"Su 100 °C’de kaynar.\" cümlesinde dil, aşağıdaki işlevlerin hangisiyle kullanılmıştır?", ["Bilgi verici (bildirici) işlev", "Duygusal (heyecana dayalı) işlev", "Yönetici (emir verici) işlev", "Törensel işlev", "Sanatsal işlev"],
 ["Cümle bir olguyu bildirir; doğru ya da yanlış olabilir.", "Mantık, doğruluk değeri taşıyan bilgi verici dille ilgilenir; duygu, emir ve tören bildiren cümlelerin doğruluk değeri yoktur.", "Cevap: <b>Bilgi verici (bildirici) işlev</b>."], null);
AF("Sembolik Mantık", 2, "p önermesi doğru, q önermesi yanlış olduğuna göre aşağıdaki bileşik önermelerden hangisi doğrudur?", ["p ∨ q", "p ∧ q", "p → q", "p ↔ q", "¬p"],
 ["p ∨ q (veya): önermelerden biri doğru olduğu için doğrudur.", "p ∧ q: biri yanlış olduğu için yanlış; p → q: doğrudan yanlışa koşul yanlış; p ↔ q: doğruluk değerleri farklı olduğu için yanlış; ¬p: yanlış.", "Cevap: <b>p ∨ q</b>."], null);
AD("Dünya ve Ahiret", 1, "Ölümden kıyametin kopmasına kadar geçen hayata ne ad verilir?", ["Berzah (kabir hayatı)", "Haşir", "Mizan", "Sırat", "Ba’s"],
 ["Berzah, dünya ile ahiret arasındaki kabir hayatıdır.", "Ba's yeniden diriliş, haşir toplanma, mizan amellerin tartılması, sırat cehennem üzerindeki geçittir.", "Cevap: <b>Berzah (kabir hayatı)</b>."], null);
AD("Dünya ve Ahiret", 2, "Ahiret hayatıyla ilgili olayların oluş sırası aşağıdakilerin hangisinde doğru verilmiştir?", ["Kıyamet, ba’s, haşir, mizan", "Ba’s, kıyamet, mizan, haşir", "Haşir, kıyamet, ba’s, mizan", "Mizan, haşir, ba’s, kıyamet", "Kıyamet, mizan, ba’s, haşir"],
 ["Önce kıyamet kopar, sonra bütün insanlar yeniden diriltilir (ba’s).", "Diriltilenler hesap için bir araya toplanır (haşir), ardından ameller tartılır (mizan).", "Cevap: <b>Kıyamet, ba’s, haşir, mizan</b>."], null);
AD("Dünya ve Ahiret", 1, "İnsanların dünyada yaptıklarının tartılacağı ilahi adalet ölçüsüne ne ad verilir?", ["Mizan", "Sırat", "Haşir", "Ba’s", "Şefaat"],
 ["Mizan, amellerin tartıldığı ilahi adalet ölçüsüdür.", "Şefaat, Allah’ın izniyle peygamberlerin ve salih kulların bağışlanma dilemesidir.", "Cevap: <b>Mizan</b>."], null);
AD("Kur’an’da Bazı Kavramlar", 1, "Kur’an’da geçen \"hidayet\" kavramının anlamı aşağıdakilerden hangisidir?", ["Doğru yolu bulma, doğru yola ulaşma", "Doğru yoldan sapma", "Allah’ı ve dinin esaslarını inkâr etme", "İnanmadığı hâlde inanmış görünme", "Allah’a ortak koşma"],
 ["Hidayet, Allah’ın gösterdiği doğru yolu bulmaktır.", "Doğru yoldan sapma dalalet, inkâr küfür, ikiyüzlülük nifak, Allah’a ortak koşma şirktir.", "Cevap: <b>Doğru yolu bulma, doğru yola ulaşma</b>."], null);
};
