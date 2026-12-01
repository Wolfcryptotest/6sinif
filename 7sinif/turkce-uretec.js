// 7. sınıf (6. sınıfla ortak bankalar) Türkçe soru üreteçleri (ortak-uretec.js'ten sonra yüklenir)
(function () {
  const U = window.URETEC, { r, pick, karistir, buyuk, soru, Y, tiplerden, eslestir, siniflandir, ifadeler } = window.UR;

  // ---------- Yanılgı etiketleri (A4) ----------
  // KAR("edat", "bağlaç") → "k:bağlaç ile edat karıştırıldı" (sıra sabit, karnede aynı yanılgı tek satırda toplanır)
  const KAR = (a, b) => `k:${[a, b].sort((p, q) => p.localeCompare(q, "tr")).join(" ile ")} karıştırıldı`;
  // siniflandir bankasındaki her öğeye, sorulan gruba göre "<sorulan> ile <kendi grubu> karıştırıldı" etiketi
  const grupla = (gruplar, ad = (g) => g) => Object.fromEntries(Object.entries(gruplar).map(([g, l]) => [g, l.map((v) => Y(v, (sorulan) => KAR(ad(sorulan), ad(g))))]));
  const tumu = (liste, e) => liste.map((v) => Y(v, e));

  // ---------- Gerçek / mecaz / terim ----------
  // [cümle, sözcük, tür]
  const ANLAM = [
    ["Kışın ellerim çok soğuk oluyor.", "soğuk", "gerçek"], ["Bana karşı çok soğuk davrandı.", "soğuk", "mecaz"],
    ["Fırından çıkan tatlı pastayı yedik.", "tatlı", "gerçek"], ["Annemin tatlı sesiyle uyandım.", "tatlı", "mecaz"],
    ["Ağır çantayı zorlukla taşıdı.", "ağır", "gerçek"], ["Arkadaşına çok ağır sözler söyledi.", "ağır", "mecaz"],
    ["Keskin bıçakla ekmeği dilimledi.", "keskin", "gerçek"], ["Keskin zekâsıyla herkesi şaşırttı.", "keskin", "mecaz"],
    ["Sıcak çorba içimizi ısıttı.", "sıcak", "gerçek"], ["Bizi çok sıcak bir şekilde karşıladılar.", "sıcak", "mecaz"],
    ["Yere düşen bardak kırıldı.", "kırıldı", "gerçek"], ["Söylediklerine çok kırıldım.", "kırıldım", "mecaz"],
    ["Bahçedeki kuyu çok derindi.", "derin", "gerçek"], ["Yorgunluktan derin bir uykuya daldı.", "derin", "mecaz"],
    ["Acı biberi yiyince gözlerim yaşardı.", "acı", "gerçek"], ["Acı haberi duyunca hepimiz üzüldük.", "acı", "mecaz"],
    ["Taş duvar yıllara meydan okuyordu.", "taş", "gerçek"], ["O kadar taş kalpli ki kimseye acımaz.", "taş", "mecaz"],
    ["Bu sabah çok erken kalktım.", "kalktım", "gerçek"], ["Kardeşim yemekten sonra masadan kalktı.", "kalktı", "gerçek"],
    ["Bu haber hepimizi derinden sarstı.", "sarstı", "mecaz"], ["Deprem bütün binayı sarstı.", "sarstı", "gerçek"],
    ["Üçgenin iç açıları toplamı 180 derecedir.", "açı", "terim"], ["Hücre, canlıların en küçük yapı birimidir.", "hücre", "terim"],
    ["Oyuncu penaltıyı gole çevirdi.", "penaltı", "terim"], ["Cümlenin öznesini bulunuz.", "özne", "terim"],
    ["Kesrin paydası sıfır olamaz.", "payda", "terim"], ["Mıknatısın iki kutbu vardır.", "kutup", "terim"],
    ["Paragrafın ana düşüncesini yazınız.", "ana düşünce", "terim"], ["Ressam tuvaline önce astar boya sürdü.", "astar", "terim"]
  ];
  const ANLAM_AD = { gerçek: "gerçek anlamda", mecaz: "mecaz anlamda", terim: "terim anlamda" };
  U.tr1k1 = tiplerden([
    () => { const [c, s, t] = pick(ANLAM); return soru(`"${c}" cümlesinde "${s}" sözcüğü hangi anlamda kullanılmıştır?`, buyuk(ANLAM_AD[t].replace("anlamda", "anlam")), [...["gerçek", "mecaz", "terim"].filter((x) => x !== t).map((x) => Y(buyuk(x) + " anlam", KAR(t + " anlam", x + " anlam"))), ...tumu(["Zıt anlam", "Eş anlam"], "k:sözcüğün cümledeki anlamı ile sözcükler arası anlam ilişkisi (eş/zıt anlam) karıştırıldı")], `"${s}" sözcüğü bu cümlede ${ANLAM_AD[t]} kullanılmıştır.`); },
    () => { const isaretle = (c, s) => c.replace(new RegExp(s, "i"), '"$&"'); const t = pick(["gerçek", "mecaz", "terim"]), [c, s] = pick(ANLAM.filter((x) => x[2] === t)); return soru(`Hangi cümlede tırnak içindeki sözcük ${ANLAM_AD[t]} kullanılmıştır?`, isaretle(c, s), ANLAM.filter((x) => x[2] !== t).map(([c2, s2, t2]) => Y(isaretle(c2, s2), KAR(t + " anlam", t2 + " anlam"))), `"${s}" sözcüğü bu cümlede ${ANLAM_AD[t]} kullanılmıştır.`); }
  ]);

  // ---------- Eş / zıt / eş sesli ----------
  const ES = [["siyah", "kara"], ["beyaz", "ak"], ["kırmızı", "al"], ["yaşlı", "ihtiyar"], ["cevap", "yanıt"], ["okul", "mektep"], ["soru", "sual"], ["sınav", "imtihan"], ["misafir", "konuk"], ["ırmak", "nehir"], ["doktor", "hekim"], ["yurt", "vatan"], ["hediye", "armağan"], ["akıl", "us"], ["şehir", "kent"], ["yıl", "sene"], ["örnek", "misal"], ["özgür", "hür"], ["fakir", "yoksul"], ["kalp", "yürek"], ["istek", "arzu"], ["rüya", "düş"], ["neden", "sebep"], ["sözcük", "kelime"], ["isim", "ad"], ["ihtiyaç", "gereksinim"], ["ayrıntı", "detay"], ["olanak", "imkân"], ["anı", "hatıra"], ["çaba", "gayret"], ["kural", "kaide"], ["savaş", "harp"], ["ilgi", "alaka"], ["deneme", "tecrübe"]];
  const ZIT = [["büyük", "küçük"], ["uzun", "kısa"], ["sıcak", "soğuk"], ["açık", "kapalı"], ["iyi", "kötü"], ["gelmek", "gitmek"], ["almak", "vermek"], ["aşağı", "yukarı"], ["ön", "arka"], ["erken", "geç"], ["kolay", "zor"], ["hızlı", "yavaş"], ["ağır", "hafif"], ["eski", "yeni"], ["genç", "yaşlı"], ["dolu", "boş"], ["ince", "kalın"], ["zengin", "fakir"], ["gündüz", "gece"], ["ıslak", "kuru"], ["doğru", "yanlış"], ["güzel", "çirkin"], ["yakın", "uzak"], ["sevinç", "üzüntü"], ["cesur", "korkak"], ["alçak", "yüksek"], ["girmek", "çıkmak"], ["ileri", "geri"], ["tembel", "çalışkan"], ["kirli", "temiz"], ["acı", "tatlı"], ["sert", "yumuşak"], ["karanlık", "aydınlık"]];
  const ESSES = [
    ["yüz", [["sayı", "Kitabın yüz sayfasını bir günde okudum."], ["insan yüzü", "Sabah kalkınca yüzümü yıkadım."], ["yüzmek eylemi", "Denizde biraz daha yüz, sonra çık."]]],
    ["çay", [["içecek", "Kahvaltıda bir bardak çay içtim."], ["küçük akarsu", "Çay kenarında piknik yaptık."]]],
    ["gül", [["çiçek", "Bahçede kırmızı bir gül açmış."], ["gülmek eylemi", "Biraz gül, her şey düzelecek."]]],
    ["dolu", [["yağış", "Gece yağan dolu arabaların camını kırdı."], ["boş olmayan", "Bardak ağzına kadar doluydu."]]],
    ["yaz", [["mevsim", "Bu yaz dedemin köyüne gideceğiz."], ["yazmak eylemi", "Adını defterin kapağına yaz."]]],    ["at", [["hayvan", "Çiftlikteki at çok hızlı koşuyordu."], ["atmak eylemi", "Çöpü çöp kutusuna at."]]],
    ["bin", [["sayı", "Kütüphanede bin kitap vardı."], ["binmek eylemi", "Otobüse bin, geç kalacaksın."]]],
    ["kır", [["doğa, kırsal alan", "Hafta sonu kırda çiçek topladık."], ["kırmak eylemi", "Cevizi taşla kır."]]],
    ["ekmek", [["yiyecek", "Fırından taze ekmek aldım."], ["toprağa tohum atmak", "Dedem tarlaya buğday ekmek istiyor."]]],
    ["ben", [["kişi zamiri", "Bu resmi ben çizdim."], ["deride bulunan leke", "Yanağında küçük bir ben var."]]]
  ];
  const ES_ZIT = "k:eş anlam ile zıt anlam karıştırıldı";
  // x'in öbür bankadaki eşi (ör. eş anlam sorusunda "yaşlı"nın zıt anlamlısı "genç") etiketli çeldirici olarak öne alınır
  const es = (banka, x) => banka.filter((p) => p.includes(x)).map((p) => p[0] === x ? p[1] : p[0]);
  const esHavuz = (x, y, oteki) => { const t = es(oteki, x).filter((w) => w !== y); return [...t.map((w) => Y(w, ES_ZIT)), ...karistir([...ZIT.flat(), ...ES.flat()].filter((w) => w !== x && w !== y && !t.includes(w))).slice(0, 5 - t.length)]; };
  U.tr1k2 = tiplerden([
    () => { const [a, b] = pick(ES), [x, y] = karistir([a, b]); return soru(`"${x}" sözcüğünün eş anlamlısı hangisidir?`, y, esHavuz(x, y, ZIT), `${x} – ${y} eş anlamlıdır.`); },
    () => { const [a, b] = pick(ZIT), [x, y] = karistir([a, b]); return soru(`"${x}" sözcüğünün zıt anlamlısı hangisidir?`, y, esHavuz(x, y, ES), `${x} – ${y} zıt anlamlıdır.`); },
    () => { const d = pick(ES); return soru("Hangisinde eş anlamlı sözcükler bir arada verilmiştir?", d.join(" – "), karistir(ZIT).slice(0, 5).map((z) => Y(z.join(" – "), ES_ZIT)), `${d.join(" – ")} aynı anlama gelir.`); },
    () => { const d = pick(ZIT); return soru("Hangisinde zıt anlamlı sözcükler bir arada verilmiştir?", d.join(" – "), karistir(ES).slice(0, 5).map((z) => Y(z.join(" – "), ES_ZIT)), `${d.join(" – ")} anlamca birbirinin karşıtıdır.`); },
    () => {
      const [k, an] = pick(ESSES), [anlam, cumle] = pick(an);
      const yan = [...an.filter((x) => x[0] !== anlam).map((x) => Y(x[0], "k:eş sesli sözcüğün bu cümledeki anlamına bakılmadı")), ...karistir(ESSES.filter((x) => x[0] !== k)).flatMap((x) => x[1].map((y) => y[0]))];
      return soru(`"${cumle}" cümlesinde "${k}" sözcüğü hangi anlamda kullanılmıştır?`, anlam, yan.slice(0, 5), `Bu cümlede "${k}": ${anlam}. "${k}" eş sesli bir sözcüktür; başka cümlelerde ${an.filter((x) => x[0] !== anlam).map((x) => x[0]).join(", ")} anlamına da gelir.`);
    }
  ]);

  // ---------- Deyim / atasözü ----------
  const DEYIM = [["göz atmak", "bir şeye kısaca bakmak"], ["kulak vermek", "söyleneni dikkatle dinlemek"], ["ağzı kulaklarına varmak", "çok sevinmek"], ["burnu havada olmak", "kendini beğenmiş olmak"], ["eli açık olmak", "cömert olmak"], ["dili tutulmak", "şaşkınlıktan konuşamamak"], ["kılı kırk yarmak", "bir işi çok titiz yapmak"], ["pabucu dama atılmak", "önemini yitirmek"], ["etekleri tutuşmak", "çok telaşlanmak"], ["göz yummak", "görmezden gelmek"], ["aklı başına gelmek", "doğru düşünmeye başlamak"], ["içi içine sığmamak", "sabırsızlanacak kadar heyecanlanmak"], ["ayağını denk almak", "dikkatli davranmak"], ["kulak asmamak", "söyleneni önemsememek"], ["yüzü kızarmak", "utanmak"], ["dört gözle beklemek", "sabırsızlıkla beklemek"], ["gözü tutmak", "beğenmek"], ["ateş pahası", "çok pahalı"], ["el ele vermek", "birlikte çalışmak"], ["ipe un sermek", "bahaneler uydurmak"], ["kafa yormak", "bir konu üzerinde çok düşünmek"], ["ağzında bakla ıslanmamak", "sır saklayamamak"], ["göze girmek", "sevgi ve güven kazanmak"], ["küplere binmek", "çok öfkelenmek"], ["etekleri zil çalmak", "sevinçten yerinde duramamak"], ["yerinde saymak", "hiç ilerleme kaydedememek"]];
  const ATA = [["Damlaya damlaya göl olur.", "Küçük birikimler zamanla büyür."], ["Sakla samanı, gelir zamanı.", "Gereksiz görünen bir şey bir gün işe yarayabilir."], ["Ağaç yaşken eğilir.", "Eğitim küçük yaşta verilmelidir."], ["Bir elin nesi var, iki elin sesi var.", "Birlikte çalışmak başarı getirir."], ["Üzüm üzüme baka baka kararır.", "İnsanlar arkadaşlarından etkilenir."], ["Ayağını yorganına göre uzat.", "Harcamalar gelire göre yapılmalıdır."], ["İşleyen demir ışıldar.", "Çalışan kişi gelişir ve parlar."], ["Bugünün işini yarına bırakma.", "İşler zamanında yapılmalıdır."], ["Dost kara günde belli olur.", "Gerçek dost zor zamanda anlaşılır."], ["Sabreden derviş muradına ermiş.", "Sabırlı olan isteğine kavuşur."], ["Tatlı dil yılanı deliğinden çıkarır.", "Güzel söz insanları ikna eder."], ["Acele işe şeytan karışır.", "Aceleyle yapılan iş hatalı olur."], ["Komşu komşunun külüne muhtaçtır.", "İnsanlar birbirine her zaman ihtiyaç duyar."], ["Ak akçe kara gün içindir.", "Zor günler için para biriktirilmelidir."], ["Söz gümüşse sükût altındır.", "Bazen susmak konuşmaktan daha değerlidir."]];
  U.tr1k3 = tiplerden([
    eslestir(DEYIM, (a) => `"${buyuk(a)}" deyiminin anlamı hangisidir?`, (b) => `"${buyuk(b)}" anlamına gelen deyim hangisidir?`, (a, b) => `${buyuk(a)}: ${b}.`),
    () => { const [a, b] = pick(ATA); return soru(`"${a}" atasözünün anlamı hangisidir?`, b, ATA.map((x) => x[1]).filter((x) => x !== b), `${a} → ${b}`); },
    () => { const [a] = pick(ATA); return soru("Hangisi bir atasözüdür?", a, DEYIM.map((x) => Y(buyuk(x[0]), "k:deyim ile atasözü karıştırıldı")), "Atasözleri öğüt verir ya da genel bir yargı bildirir; deyimler ise bir durumu anlatır."); },
    () => { const [a] = pick(DEYIM); return soru("Hangisi bir deyimdir?", buyuk(a), ATA.map((x) => Y(x[0], "k:deyim ile atasözü karıştırıldı")), "Deyimler bir durumu anlatır, öğüt vermez."); }
  ]);

  // ---------- İsimler ----------
  U.tr2k1 = tiplerden([
    siniflandir({ "soyut": tumu(["sevgi", "korku", "umut", "mutluluk", "akıl", "özlem", "cesaret", "düşünce", "merak", "hayal"], "k:soyut ve somut isimler karıştırıldı"), "somut": [...tumu(["masa", "su", "kalem", "ağaç", "ekmek"], "k:soyut ve somut isimler karıştırıldı"), ...tumu(["ses", "koku", "hava", "rüzgâr", "duman"], "k:görülmese de duyularla algılanan (ses, koku, hava) varlıkların somut olduğu bilinmedi")] }, (g) => `Hangisi ${g} bir isimdir?`, (d, g) => `${buyuk(d)} ${g === "soyut" ? "duyularla algılanamaz, soyut" : "duyularla algılanabilir, somut"} bir isimdir.`),
    siniflandir(grupla({ "özel": ["Ankara", "Elif", "Karadeniz", "Türkçe", "Fırat", "Ağrı Dağı", "Van Gölü", "Atatürk"], "cins": ["şehir", "kız", "deniz", "dil", "nehir", "dağ", "göl", "öğretmen"] }, (g) => g + " isim"), (g) => `Hangisi ${g} isimdir?`, (d, g) => `${buyuk(d)} ${g === "özel" ? "tek olan bir varlığın adıdır; özel isimdir" : "aynı türden varlıkların ortak adıdır; cins isimdir"}.`),
    siniflandir({ "topluluk": tumu(["ordu", "sürü", "takım", "aile", "koro", "millet", "kurul", "deste"], "k:topluluk isminin tekil hâlde de bir topluluğu anlattığı bilinmedi"), "topluluk olmayan": [...tumu(["asker", "koyun", "oyuncu", "anne", "şarkıcı", "ağaç"], "k:topluluğu oluşturan tek varlığın adı topluluk ismi sanıldı"), ...tumu(["kalemler", "çocuklar"], "k:çoğul isim ile topluluk ismi karıştırıldı")] }, (g) => g === "topluluk" ? "Hangisi bir topluluk ismidir?" : "Hangisi topluluk ismi değildir?", (d, g) => `${buyuk(d)} ${g === "topluluk" ? "birçok varlığı anlatır ama tekildir; topluluk ismidir" : "topluluk ismi değildir"}.`)
  ]);

  // ---------- Sıfatlar ----------
  // Her cümlede yalnızca o türden bir sıfat var. [cümle, sıfat, [sıfat olmayan sözcükler]]
  const SIFAT = {
    "niteleme sıfatı": [["Kırmızı elbiseyi çok beğendim.", "Kırmızı", ["elbiseyi", "beğendim", "çok"]], ["Uzun yolculuk bizi çok yordu.", "Uzun", ["yolculuk", "bizi", "yordu"]], ["Akıllı çocuk soruyu hemen çözdü.", "Akıllı", ["çocuk", "soruyu", "hemen"]], ["Sıcak çorba içimizi ısıttı.", "Sıcak", ["çorba", "içimizi", "ısıttı"]], ["Yeni ayakkabılarım ayağımı vurdu.", "Yeni", ["ayakkabılarım", "ayağımı", "vurdu"]], ["Annem bahçeye sarı çiçekler dikti.", "sarı", ["annem", "bahçeye", "dikti"]]],
    "işaret sıfatı": [["Bu kitabı dün aldım.", "Bu", ["kitabı", "dün", "aldım"]], ["Şu ağacın altında oturalım.", "Şu", ["ağacın", "altında", "oturalım"]], ["O ev yıllardır boş duruyor.", "O", ["ev", "yıllardır", "duruyor"]], ["Bu sokak gece çok sessizdir.", "Bu", ["sokak", "gece", "sessizdir"]]],
    "sayı sıfatı": [["Markete gidip üç kalem aldım.", "üç", ["markete", "kalem", "aldım"]], ["Yarışmada birinci takım ödül aldı.", "birinci", ["yarışmada", "takım", "ödül"]], ["Öğretmen öğrencilere ikişer kitap dağıttı.", "ikişer", ["öğretmen", "öğrencilere", "dağıttı"]], ["Kahvaltıda yarım ekmek yedim.", "yarım", ["kahvaltıda", "ekmek", "yedim"]], ["Sınıfımızda yirmi beş öğrenci var.", "yirmi beş", ["sınıfımızda", "öğrenci", "var"]]],
    "belgisiz sıfat": [["Bazı öğrenciler geziye katılmadı.", "Bazı", ["öğrenciler", "geziye", "katılmadı"]], ["Birkaç gün sonra döneceğim.", "Birkaç", ["gün", "sonra", "döneceğim"]], ["Babam her sabah erkenden kalkar.", "her", ["babam", "sabah", "kalkar"]], ["Hiçbir öğrenci derse geç kalmadı.", "Hiçbir", ["öğrenci", "derse", "kalmadı"]], ["Kütüphanede çok kitap var.", "çok", ["kütüphanede", "kitap", "var"]]],
    "soru sıfatı": [["Hangi kitabı okumak istersin?", "Hangi", ["kitabı", "okumak", "istersin"]], ["Bugün kaç soru çözdün?", "kaç", ["bugün", "soru", "çözdün"]], ["Yarın hangi müzeye gideceğiz?", "hangi", ["yarın", "müzeye", "gideceğiz"]], ["Sınıfta kaç sıra var?", "kaç", ["sınıfta", "sıra", "var"]]]
  };
  const SIFATLAR = Object.entries(SIFAT).flatMap(([t, l]) => l.map((x) => [...x, t]));
  U.tr2k2 = tiplerden([
    () => {
      const [c, s, diger] = pick(SIFATLAR), kel = c.replace(/[.,?!]/g, "").split(" "), i = kel.indexOf(s.split(" ").pop()), isim = (kel[i + 1] || "").toLocaleLowerCase("tr");
      return soru(`"${c}" cümlesindeki sıfat hangisidir?`, s.toLocaleLowerCase("tr"), diger.map((x) => x.toLocaleLowerCase("tr")).map((x) => (x === isim ? Y(x, "k:sıfat ile nitelediği (belirttiği) isim karıştırıldı") : x)), `"${s.toLocaleLowerCase("tr")}" sözcüğü kendinden sonraki ismi belirtiyor; sıfattır.`);
    },
    () => { const [c, s, , t] = pick(SIFATLAR); return soru(`"${c}" cümlesindeki "${s.toLocaleLowerCase("tr")}" sözcüğü hangi tür sıfattır?`, buyuk(t), Object.keys(SIFAT).filter((x) => x !== t).map((x) => Y(buyuk(x), KAR(t, x))), `"${s.toLocaleLowerCase("tr")}" ${t === "belgisiz sıfat" ? "belgisiz sıfattır" : t + "dır"}.`); },
    () => { const t = pick(Object.keys(SIFAT)), [c] = pick(SIFAT[t]); return soru(`Hangi cümlede ${t} vardır?`, c, SIFATLAR.filter((x) => x[3] !== t).map((x) => Y(x[0], KAR(t, x[3]))), `"${c}" cümlesinde ${t} kullanılmıştır.`); }
  ]);

  // ---------- Zamirler ----------
  const ZAMIR = {
    "kişi zamiri": ["Ben her sabah erkenden kalkarım.", "Onlar parkta oyun oynuyor.", "Biz yarın pikniğe gideceğiz.", "Sen çok güzel resim yapıyorsun.", "Siz de mi geliyorsunuz?"],
    "işaret zamiri": ["Bunu dikkatlice oku.", "Şunu masaya bırakır mısın?", "Orası çok kalabalıktı.", "Bunlar bahçeden toplandı.", "Şurası hiç değişmemiş."],
    "belgisiz zamir": ["Herkes derse zamanında geldi.", "Kimse bu soruyu çözemedi.", "Bazıları geziye katılmadı.", "Birisi kapıyı çalıyor.", "Hepsi çok güzel olmuş."],
    "soru zamiri": ["Kim kapıyı çaldı?", "Kimi arıyorsun?", "Neyi unuttun?", "Hangisini seçtin?", "Kaçını okudun?"]
  };
  const ISARET_SIFAT = ["Bu kitap çok güzel.", "Şu ağacın altında dinlenelim.", "O çocuk sınıfımıza yeni geldi.", "Bu sokak çok sessiz.", "Şu kalemi bana verir misin?"];
  const ISZ = "k:işaret sıfatı ile işaret zamiri karıştırıldı (ismin önündeyse sıfat, ismin yerindeyse zamirdir)";
  U.tr2k3 = tiplerden([
    () => { const t = pick(Object.keys(ZAMIR)), c = pick(ZAMIR[t]); return soru(`Hangi cümlede ${t} vardır?`, c, Object.keys(ZAMIR).filter((x) => x !== t).flatMap((x) => ZAMIR[x].map((y) => Y(y, KAR(t, x)))), `"${c}" cümlesinde ${t} kullanılmıştır.`); },
    () => { const t = pick(Object.keys(ZAMIR)), c = pick(ZAMIR[t]); return soru(`"${c}" cümlesindeki zamir hangi türdendir?`, buyuk(t), Object.keys(ZAMIR).filter((x) => x !== t).map((x) => Y(buyuk(x), KAR(t, x))), `Bu cümlede ${t} vardır.`); },
    () => { const c = pick(ZAMIR["işaret zamiri"]); return soru("Hangi cümlede işaret sözcüğü zamir olarak kullanılmıştır?", c, tumu(ISARET_SIFAT, ISZ), "'Bu, şu, o' bir ismin önünde ise sıfat, ismin yerine tek başına kullanılmışsa zamirdir."); },
    () => { const c = pick(ISARET_SIFAT); return soru("Hangi cümlede işaret sözcüğü sıfat olarak kullanılmıştır?", c, tumu(ZAMIR["işaret zamiri"], ISZ), "'Bu, şu, o' bir ismin önünde kullanılırsa işaret sıfatı olur."); }
  ]);

  // ---------- Edat, bağlaç, ünlem ----------
  U.tr2k4 = tiplerden([
    siniflandir(grupla({ "edat": ["gibi", "için", "kadar", "göre", "beri", "doğru", "üzere", "karşı"], "bağlaç": ["ve", "ama", "fakat", "çünkü", "veya", "ya da", "ancak", "yoksa"], "ünlem": ["Eyvah", "Yaşasın", "Ah", "Of", "Hey", "Aferin", "Vay"] }),
      (g) => `Hangisi ${g === "edat" ? "bir edattır" : g === "bağlaç" ? "bir bağlaçtır" : "bir ünlemdir"}?`, (d, g) => `"${d}" bir ${g}${g === "edat" ? "tır" : g === "bağlaç" ? "tır" : "dir"}.`),
    siniflandir(grupla({ "edat": ["Aslan gibi güçlüydü.", "Senin için çiçek aldım.", "Akşama kadar ders çalıştık.", "Sabahtan beri yağmur yağıyor.", "Bana göre en güzel mevsim bahar."], "bağlaç": ["Elma ve armut aldım.", "Çok çalıştı ama kazanamadı.", "Çay veya kahve içebilirsin.", "Gelemedim çünkü hastaydım.", "Ali de bizimle gelecek."], "ünlem": ["Eyvah, otobüsü kaçırdık!", "Yaşasın, tatil başladı!", "Of, bu sıcak çok bunalttı!", "Hey, buraya bak!"] }),
      (g) => `Hangi cümlede ${g} kullanılmıştır?`, (d, g) => `"${d}" cümlesinde ${g} vardır.`)
  ]);

  // ---------- Yapı ----------
  const KOK = [["gözlükçü", "göz", ["gözlük", "gö"]], ["kitaplık", "kitap", ["kita", "kitapl"]], ["simitçi", "simit", ["simi", "sim"]], ["tuzluk", "tuz", ["tuzlu", "tu"]], ["balıkçı", "balık", ["bal", "balıkç"]], ["yolcu", "yol", ["yo", "yolc"]], ["sevgi", "sev", ["se", "sevg"]], ["çiçekçi", "çiçek", ["çiçe", "çi"]], ["güneşli", "güneş", ["gün", "güne"]], ["kalemlik", "kalem", ["kale", "kal"]], ["arabacı", "araba", ["ara", "arab"]], ["dişçi", "diş", ["di", "dişç"]], ["sulu", "su", ["sul", "s"]], ["bilgi", "bil", ["bi", "bilg"]], ["temizlik", "temiz", ["tem", "temizl"]]];
  U.tr3k1 = tiplerden([
    () => { const [w, k, yan] = pick(KOK); return soru(`"${w}" sözcüğünün kökü hangisidir?`, k, [...yan, Y(w, "k:gövde (ek almış sözcük) ile kök karıştırıldı")], `Parçalanamayan, anlamlı en küçük kısım "${k}"dir. Diğer seçenekler ya anlamsızdır ya da gövdedir.`); },
    siniflandir(grupla({ "yapım eki": ["kitaplık", "gözlük", "tuzsuz", "simitçi", "sulu", "balıkçı", "yolcu", "bilgi", "sevgi", "çiçekçi", "güneşli", "kalemlik"], "çekim eki": ["kitaplar", "evde", "okuldan", "kalemim", "geldi", "kapının", "arabam", "bahçeye", "ağaçlar", "gördüm", "masada", "elmayı"] }),
      (g) => `Hangi sözcük ${g} almıştır?`, (d, g) => `"${d}" sözcüğündeki ek ${g === "yapım eki" ? "yeni bir sözcük türetmiştir; yapım ekidir" : "anlamı değiştirmemiştir; çekim ekidir"}.`)
  ]);

  // ---------- Cümlede anlam ----------
  const ILISKI = {
    "sebep-sonuç": ["Yağmur yağdığı için maç ertelendi.", "Çok çalıştığından sınavı kazandı.", "Hasta olduğu için okula gelmedi.", "Yol buzlu olduğundan kaza oldu.", "Geç kaldığı için otobüsü kaçırdı.", "Gürültüden uyuyamadım."],
    "amaç-sonuç": ["Sınavı kazanmak için çok çalıştı.", "Sağlıklı olmak için spor yapıyor.", "Otobüse yetişmek için koştu.", "Kitap almak için kütüphaneye gitti.", "Erken uyanmak için alarm kurdu.", "Kardeşine hediye almak üzere çarşıya çıktı."],
    "koşul": ["Çalışırsan başarılı olursun.", "Yağmur yağarsa pikniğe gitmeyiz.", "Erken kalkarsan kahvaltıya yetişirsin.", "Ödevini bitirirsen oyun oynayabilirsin.", "Kitabı okursan konuyu anlarsın."],
    "karşılaştırma": ["Ali, kardeşinden daha uzun.", "Bu yıl kış geçen yıldan daha soğuk geçti.", "Kedi, köpekten daha sessizdir.", "Matematik sınavı Türkçe sınavından daha zordu.", "Sınıfın en hızlı koşucusu Elif'tir."]
  };
  U.tr4k1 = tiplerden([
    siniflandir(grupla(ILISKI), (g) => `Hangi cümlede ${g} ilişkisi vardır?`, (d, g) => `"${d}" cümlesinde ${g} ilişkisi vardır.`),
    () => { const g = pick(Object.keys(ILISKI)), d = pick(ILISKI[g]); return soru(`"${d}" cümlesinde hangi anlam ilişkisi vardır?`, buyuk(g), Object.keys(ILISKI).filter((x) => x !== g).map((x) => Y(buyuk(x), KAR(g, x))), `"${d}" cümlesinde ${g} ilişkisi vardır.`); }
  ]);

  U.tr4k2 = siniflandir({
    "nesnel": tumu(["Türkiye'nin başkenti Ankara'dır.", "Su deniz seviyesinde 100 °C'de kaynar.", "Kitap 120 sayfadan oluşuyor.", "Bir yılda 12 ay vardır.", "Van Gölü Türkiye'nin en büyük gölüdür.", "Okulumuzda 24 sınıf var.", "Atatürk 1881 yılında doğdu.", "Bir hafta yedi gündür."], "k:kanıtlanabilen (nesnel) yargı kişisel görüş sanıldı"),
    "öznel": tumu(["Bu kitap okuduğum en güzel kitap.", "Kış mevsimi yazdan daha eğlencelidir.", "Bu film çok sıkıcıydı.", "Matematik en zevkli derstir.", "Ankara çok güzel bir şehir.", "Kırmızı en güzel renktir.", "Bu yemek harika olmuş.", "Bence en iyi spor futboldur."], "k:kişisel görüş bildiren (öznel) yargı kanıtlanabilir sanıldı")
  }, (g) => `Hangisi ${g} bir yargıdır?`, (d, g) => `"${d}" ${g === "nesnel" ? "kanıtlanabilir; nesnel yargıdır" : "kişisel görüş bildirir; öznel yargıdır"}.`);

  // ---------- Paragraf ----------
  // { p: paragraf, k: konu, a: ana düşünce, b: başlık, ky: yanlış konular, ay: yanlış ana düşünceler }
  const PARAGRAF = [
    { p: "Kahvaltı günün en önemli öğünüdür. Sabah kahvaltı yapan çocuklar derslere daha kolay odaklanır, gün boyu enerjik olur. Kahvaltıyı atlayanlar ise öğle saatlerinde çabuk yorulur.", k: "Kahvaltının önemi", a: "Güne enerjik başlamak için mutlaka kahvaltı yapmalıyız.", b: "Kahvaltıyı Atlama!", ky: ["Öğle yemeği", "Okul servisleri", "Gece uykusu"], ay: ["Öğle yemeği kahvaltıdan önemlidir.", "Çocuklar derste hep yorgundur.", "Sabahları erken kalkmak zordur."] },
    { p: "Kütüphaneler sadece kitap okunan yerler değildir. Orada sessiz bir ortamda ders çalışabilir, gazete ve dergileri inceleyebilir, bilgisayardan araştırma yapabiliriz. Üstelik bütün bunlar ücretsizdir.", k: "Kütüphanelerin faydaları", a: "Kütüphaneler pek çok ihtiyacımızı ücretsiz karşılayan değerli yerlerdir.", b: "Herkesin Kütüphanesi", ky: ["Bilgisayar oyunları", "Kitap fiyatları", "Gazetecilik mesleği"], ay: ["Kütüphanelerde sadece kitap okunur.", "Gazeteler kitaplardan daha faydalıdır.", "Bilgisayarlar kitapların yerini almıştır."] },
    { p: "Sokak hayvanları kışın soğuk ve açlıkla mücadele eder. Kapımızın önüne bırakacağımız bir kap su ve biraz mama onların hayatını kurtarabilir. Küçük bir iyilik, bir canlı için büyük bir umut olabilir.", k: "Sokak hayvanlarına yardım", a: "Küçük iyiliklerle sokak hayvanlarının hayatını kolaylaştırabiliriz.", b: "Bir Kap Su, Bir Umut", ky: ["Evcil hayvan bakımı", "Kış sporları", "Veteriner hekimlik"], ay: ["Sokak hayvanları kışın göç eder.", "Hayvanlar sadece yazın beslenmelidir.", "Kış mevsimi çok uzun sürer."] },
    { p: "Yeni bir dil öğrenmek insana farklı kapılar açar. Başka ülkelerden insanlarla konuşabilir, onların kitaplarını ve filmlerini anlayabiliriz. Dil öğrenmek için her gün az da olsa pratik yapmak gerekir.", k: "Yabancı dil öğrenmek", a: "Yabancı dil öğrenmek ufkumuzu genişletir; bunun için düzenli pratik gerekir.", b: "Dil Bilen Dünyayı Gezer", ky: ["Film izlemenin zararları", "Ülkelerin başkentleri", "Kitap yazma sanatı"], ay: ["Dil öğrenmek için yurt dışına gitmek şarttır.", "Yabancı filmler sıkıcıdır.", "Bir ayda her dil öğrenilebilir."] },
    { p: "Ekran başında çok uzun süre kalmak gözlerimizi yorar, uykumuzu bozar ve hareketsiz kalmamıza neden olur. Bu yüzden ekran süremizi sınırlamalı, boş zamanlarımızda dışarıda oyun oynamalı ve kitap okumalıyız.", k: "Ekran kullanımı", a: "Sağlığımız için ekran süremizi sınırlamalıyız.", b: "Ekranı Kapat, Hayata Katıl", ky: ["Göz hastalıkları", "Bilgisayar parçaları", "Uyku saatleri"], ay: ["Ekranlar gözlere hiç zarar vermez.", "Dışarıda oyun oynamak tehlikelidir.", "Kitap okumak gözleri yorar."] },
    { p: "Atatürk, çocukları çok severdi. 23 Nisan'ı bütün dünya çocuklarına armağan etti. Çocukların iyi yetişmesinin, ülkenin geleceği için çok önemli olduğuna inanıyordu.", k: "Atatürk'ün çocuk sevgisi", a: "Atatürk çocuklara büyük değer verir, onları ülkenin geleceği olarak görürdü.", b: "Geleceğin Büyükleri", ky: ["Kurtuluş Savaşı", "Cumhuriyet'in ilanı", "Dünya ülkeleri"], ay: ["23 Nisan sadece Türkiye'de kutlanır.", "Atatürk okulları sevmezdi.", "Çocuklar ülkeyi yönetmelidir."] },
    { p: "Geri dönüşüm, kullanılmış maddelerin yeniden işlenerek tekrar kullanılmasıdır. Kâğıt, cam, plastik ve metal atıkları ayrı kutulara atarak doğal kaynakları koruyabilir, çöp miktarını azaltabiliriz.", k: "Geri dönüşüm", a: "Atıkları ayrıştırıp geri dönüşüme göndererek doğayı korumalıyız.", b: "Atık Değil, Kaynak", ky: ["Çöp kamyonları", "Plastik oyuncaklar", "Kâğıt üretimi tarihi"], ay: ["Bütün atıklar aynı kutuya atılmalıdır.", "Cam geri dönüştürülemez.", "Çöp miktarının önemi yoktur."] },
    { p: "Arkadaşlık, birbirine güvenmek ve zor zamanda yanında olmaktır. İyi bir arkadaş sevincimizi paylaşır, üzüldüğümüzde bizi teselli eder. Arkadaşlarımıza değer vermeli, onları kırmamaya özen göstermeliyiz.", k: "Arkadaşlık", a: "İyi arkadaşlık güven ve değer vermeye dayanır.", b: "Gerçek Dost", ky: ["Okul gezileri", "Doğum günü partileri", "Takım sporları"], ay: ["Arkadaş sayısı ne kadar çoksa o kadar iyidir.", "Arkadaşlar sadece okulda edinilir.", "Zor zamanlarda yalnız kalmak gerekir."] },
    { p: "Bitkiler de bizim gibi canlıdır ve bakıma ihtiyaç duyar. Onları düzenli sulamak, güneş alan bir yere koymak ve yapraklarını temiz tutmak gerekir. Özenle bakılan bir bitki evimize hem güzellik hem de temiz hava katar.", k: "Bitki bakımı", a: "Bitkilere düzenli bakım yaparsak bize güzellik ve temiz hava sağlar.", b: "Yeşil Dostlarımız", ky: ["Çiçek satışı", "Orman yangınları", "Meyve ağaçları"], ay: ["Bitkilerin güneşe ihtiyacı yoktur.", "Bitkiler her gün saatlerce sulanmalıdır.", "Evde bitki beslemek zararlıdır."] },
    { p: "Trafik kuralları hepimizin güvenliği içindir. Karşıdan karşıya geçerken yaya geçidini kullanmalı, ışıkların yeşil yanmasını beklemeli ve iki yana bakmalıyız. Kurallara uymak hayat kurtarır.", k: "Trafik kuralları", a: "Trafik kurallarına uymak hayatımızı korur.", b: "Önce Can Güvenliği", ky: ["Araba modelleri", "Yol yapımı", "Sürücü kursları"], ay: ["Yayalar trafik kurallarına uymak zorunda değildir.", "Kırmızı ışıkta geçmek zaman kazandırır.", "Trafik ışıkları sadece arabalar içindir."] }
  ];
  U.tr4k3 = tiplerden([
    () => { const x = pick(PARAGRAF); return soru(`"${x.p}" Bu paragrafın konusu nedir?`, x.k, x.ky, `Paragrafta "${x.k.toLocaleLowerCase("tr")}" üzerinde durulmuştur.`); },
    () => { const x = pick(PARAGRAF); return soru(`"${x.p}" Bu paragrafın ana düşüncesi nedir?`, x.a, x.ay, `Paragrafın bütünü şu mesajı verir: ${x.a}`); },
    () => { const x = pick(PARAGRAF); return soru(`"${x.p}" Bu paragrafa en uygun başlık hangisidir?`, x.b, PARAGRAF.filter((y) => y !== x).map((y) => y.b), `Başlık konuyu yansıtmalıdır: "${x.b}".`); }
  ]);

  // ---------- Hikâye unsurları ----------
  const HIKAYE = [
    { m: "Bir kış sabahı Elif ile kardeşi Can, köydeki dedelerinin evinin önünde kardan adam yaptı. Dedeleri de onlara havuçtan bir burun getirdi.", yer: "Köydeki dedelerinin evinin önü", zaman: "Bir kış sabahı", kisi: "Elif, Can ve dedeleri" },
    { m: "Geçen bahar okul bahçesinde fidan dikme etkinliği yapıldı. Öğretmenimiz Ayşe Hanım her öğrenciye bir fidan verdi.", yer: "Okul bahçesi", zaman: "Geçen bahar", kisi: "Öğretmen Ayşe Hanım ve öğrenciler" },
    { m: "Akşamüstü sahilde yürüyen Mert, kumların arasında yaralı bir martı buldu. Martıyı hemen veterinere götürdü.", yer: "Sahil", zaman: "Akşamüstü", kisi: "Mert" },
    { m: "Pazar sabahı kütüphanede kitap okuyan Zeynep, rafların arasında eski bir mektup buldu. Kütüphaneci Hasan Bey mektubu dikkatle inceledi.", yer: "Kütüphane", zaman: "Pazar sabahı", kisi: "Zeynep ve Hasan Bey" },
    { m: "Yaz tatilinde kampa giden Kerem ve arkadaşları gece ormanın içinde ateş böceklerini izledi.", yer: "Orman", zaman: "Yaz tatilinde bir gece", kisi: "Kerem ve arkadaşları" },
    { m: "Bayram sabahı Defne, annesiyle birlikte komşuları ziyaret etti. Yaşlı komşuları Fatma Teyze onlara şeker ikram etti.", yer: "Komşuların evi", zaman: "Bayram sabahı", kisi: "Defne, annesi ve Fatma Teyze" },
    { m: "Öğle teneffüsünde Emre, sınıfta unuttuğu matarasını aramaya gitti. Nöbetçi öğretmen ona yardım etti.", yer: "Sınıf", zaman: "Öğle teneffüsü", kisi: "Emre ve nöbetçi öğretmen" },
    { m: "Sonbaharda bir gün Nehir, parkta yürürken bankın altında küçük bir kedi yavrusu gördü. Kediyi eve götürüp ona süt verdi.", yer: "Park", zaman: "Sonbaharda bir gün", kisi: "Nehir" }
  ];
  const UNSUR = { yer: "olayın geçtiği yer (mekân)", zaman: "olayın geçtiği zaman", kisi: "olaydaki kişiler" };
  U.tr4k4 = () => {
    const h = pick(HIKAYE), u = pick(Object.keys(UNSUR));
    return soru(`"${h.m}" Bu metinde ${UNSUR[u]} hangisidir?`, h[u], HIKAYE.filter((x) => x !== h).map((x) => x[u]), `Metinde ${UNSUR[u]}: ${h[u]}.`);
  };

  // ---------- Söz sanatları ----------
  // Konuşturma aynı zamanda kişileştirme sayıldığından ayrı sorulur
  const SANAT = {
    "benzetme": ["Bebeğin yanakları elma gibi kırmızıydı.", "Kar, pamuk gibi yağıyordu.", "Arkadaşım aslan gibi cesurdur.", "Gözleri deniz gibi maviydi.", "Sesi bülbül gibi güzeldi.", "Odası buz gibi soğuktu."],
    "kişileştirme": ["Rüzgâr öfkeyle pencereleri dövüyordu.", "Güneş bize gülümsüyordu.", "Ağaçlar soğuktan titriyordu.", "Çiçekler sabah uykusundan uyandı.", "Bulutlar hüzünle ağlamaya başladı.", "Yorgun sokak lambası gece boyunca nöbet tuttu."],
    "abartma": ["Sana bin kere söyledim.", "Öyle acıktım ki bir fil yiyebilirim.", "Gözyaşları sel olup aktı.", "Kahkahası dağları inletti.", "Bu çanta bir ton ağırlığında.", "Bir saattir değil, bir asırdır seni bekliyorum."]
  };
  const KONUSTURMA = ["\"Beni neden kopardın?\" dedi gül.", "Kedi, \"Bana biraz süt verir misin?\" diye sordu.", "Ağaç, \"Gölgemde dinlen.\" dedi yolcuya.", "Kalem, \"Bugün çok yoruldum.\" diye söylendi.", "Ay, yıldızlara \"Haydi uyuyalım.\" dedi."];
  const ucSanat = siniflandir(grupla(SANAT), (g) => `Hangi cümlede ${g} sanatı vardır?`, (d, g) => `"${d}" cümlesinde ${g} vardır.`);
  U.tr5k1 = tiplerden([
    ucSanat, ucSanat,
    () => { const c = pick(KONUSTURMA); return soru("Hangi cümlede konuşturma sanatı vardır?", c, [...SANAT.benzetme.map((x) => Y(x, KAR("konuşturma", "benzetme"))), ...SANAT.abartma.map((x) => Y(x, KAR("konuşturma", "abartma")))], `"${c}" cümlesinde insan dışındaki bir varlık konuşturulmuştur.`); },
    () => { const g = pick(Object.keys(SANAT)), c = pick(SANAT[g]); return soru(`"${c}" cümlesinde hangi söz sanatı vardır?`, buyuk(g), ["Benzetme", "Kişileştirme", "Abartma", "Konuşturma"].filter((x) => x !== buyuk(g) && !(g === "kişileştirme" && x === "Konuşturma")).map((x) => Y(x, KAR(g, x.toLocaleLowerCase("tr")))).concat(g === "kişileştirme" ? ["Tezat (karşıtlık)"] : []), `"${c}" cümlesinde ${g} vardır.`); }
  ]);

  // ---------- Yazım ----------
  const DE = "k:bağlaç olan \"de/da\" ayrı yazılır", KI = "k:sıfat yapan \"-ki\" eki bitişik yazılır (okuldaki, yarınki)", MI = "k:soru eki \"mi\" ayrı yazılır";
  U.tr6k1 = tiplerden([
    ifadeler(
      ["Ben de bu yaz Bursa'ya gideceğim.", "Okuldaki etkinlik çok güzeldi.", "Duydum ki yarın tatil olacakmış.", "Sen de mi geliyorsun?", "Bu kitabı bir kez okudum.", "Herkes sınıfa girdi.", "Yarınki maçı izleyeceğiz.", "Bize de anlatır mısın?", "Yarın Ankara'ya gideceğiz.", "Yalnız kalmak istemiyorum.", "Kitabı okudun mu?", "Ali de bizimle gelecek.", "Hiçbir şey olmamış gibi davrandı.", "Birkaç gün sonra döneceğim."],
      [Y("Bende seninle geleceğim.", DE), Y("Okulda ki kitaplar yenilendi.", KI), Y("Sende mi geliyorsun?", DE), Y("Annem bana kitapmı aldı?", MI), Y("Yarın ankara'ya gideceğiz.", "k:özel isimlerin büyük harfle başladığı bilinmedi"), Y("Herkez sınıfa girdi.", "k:sık yanlış yazılan sözcük: herkes"), Y("Yanlız kalmak istemiyorum.", "k:sık yanlış yazılan sözcük: yalnız"), Y("Bu kitabı birkez okudum.", "k:\"bir kez\" ayrı yazılır"), Y("Ali'de bizimle gelecek.", DE), Y("Yarın ki maçı izleyeceğiz.", KI), Y("Kitabı okudunmu?", MI), Y("Hiç bir şey olmamış gibi davrandı.", "k:\"hiçbir\" bitişik yazılır"), Y("Bir kaç gün sonra döneceğim.", "k:\"birkaç\" bitişik yazılır"), Y("Bizde onlara katıldık.", DE)],
      ""
    )
  ]);
  // ifadeler "doğru/yanlış" sorusunu yazım diline çevir
  const yazimTemel = U.tr6k1;
  U.tr6k1 = () => {
    const q = yazimTemel();
    if (!q) return q;
    q.soru = q.soru.includes("doğrudur") ? "Hangi cümlede yazım yanlışı yoktur?" : "Hangi cümlede yazım yanlışı vardır?";
    q.cozum = q.soru.includes("yoktur") ? `"${q.secenekler[0]}" cümlesi doğru yazılmıştır. Diğerlerinde de/da, ki, mi ya da büyük harf yanlışı vardır.` : `"${q.secenekler[0]}" cümlesinde yazım yanlışı vardır.`;
    return q;
  };

  // ---------- Noktalama ----------
  const ISARET = { ".": "Nokta (.)", ",": "Virgül (,)", "?": "Soru işareti (?)", "!": "Ünlem işareti (!)", ":": "İki nokta (:)" };
  const NOKTA = [
    ["Eyvah( ) Otobüsü kaçırdık.", "!"], ["Yarın okula gelecek misin( )", "?"], ["Pazardan elma( ) armut ve muz aldım.", ","], ["Türkiye'nin başkenti Ankara'dır( )", "."],
    ["Saat 10( )30'da buluşalım.", "."], ["Dr( ) Ahmet Bey bizi muayene etti.", "."], ["Defter( ) kalem ve silgi aldım.", ","], ["Hey( ) Buraya bak!", "!"],
    ["Neden geç kaldın( )", "?"], ["Yaşasın( ) Tatil başladı!", "!"], ["Çantama şunları koydum( ) kalem, defter, silgi.", ":"], ["Arkadaşlar( ) yarın geziye gidiyoruz.", ","],
    ["Bu yaz hangi şehre gideceksiniz( )", "?"], ["Bahçede kediler( ) köpekler ve kuşlar vardı.", ","], ["Dedem bize şunu söyledi( ) \"Hiç pes etmeyin.\"", ":"], ["Kitabımı bitirdim( )", "."]
  ];
  const N_SORU = "k:soru cümlesinin sonuna soru işareti konduğu bilinmedi", N_VIRGUL = "k:eş görevli sözcüklerin virgülle ayrıldığı bilinmedi", N_IKI = "k:açıklama, örnek ve alıntıdan önce iki nokta konduğu bilinmedi";
  // doğru işaret + seçilen işaret → yanılgı
  const NOKTA_ET = { "?.": N_SORU, ",.": N_VIRGUL, ":,": N_IKI, ":.": N_IKI, "!,": "d:sonraki sözcüğün büyük harfle başladığına dikkat edilmedi" };
  U.tr6k2 = tiplerden([
    () => { const [c, i] = pick(NOKTA); return soru(`"${c}" cümlesinde ayraç içine hangi noktalama işareti gelmelidir?`, ISARET[i], Object.keys(ISARET).filter((x) => x !== i).map((x) => { const e = i + x === ",." && !c.includes(" ve ") ? null : NOKTA_ET[i + x]; return e ? Y(ISARET[x], e) : ISARET[x]; }), `Ayraç içine ${ISARET[i]} gelmelidir.`); },
    ifadeler(["Soru cümlelerinin sonuna soru işareti konur.", "Eş görevli sözcükler virgülle ayrılır.", "Kısaltmalardan sonra nokta konabilir.", "Saat ve dakika arasına nokta konur.", "Özel isimlere gelen ekler kesme işaretiyle ayrılır.", "Açıklama yapılacak cümlenin sonuna iki nokta konur.", "Sevinç bildiren cümlelerin sonuna ünlem işareti konur."],
      [Y("Soru cümlelerinin sonuna nokta konur.", N_SORU), Y("Saat ve dakika arasına virgül konur.", "k:saat ile dakika arasına nokta konduğu bilinmedi"), Y("Cins isimlere gelen ekler kesme işaretiyle ayrılır.", "k:kesme işaretinin özel isimlere gelen ekleri ayırdığı bilinmedi"), Y("Eş görevli sözcükler noktayla ayrılır.", N_VIRGUL), Y("Her cümlenin sonuna ünlem işareti konur.", "k:ünlem işaretinin yalnızca duygu ve seslenme bildiren cümlelerde kullanıldığı bilinmedi"), Y("İki nokta yalnızca soru cümlelerinde kullanılır.", N_IKI), Y("Kesme işareti cümle sonuna konur.", "k:kesme işaretinin görevi bilinmedi")], "Noktalama işaretleri")
  ]);
})();


// ---------- 5. sınıfa özel Türkçe üreteçleri ----------
(function () {
  const U = window.URETEC, { r, pick, soru, Y, tiplerden, siniflandir, ifadeler, dir } = window.UR;
  // Yanılgı etiketleri (A4): KAR sıra sabit çift etiketi; grupla siniflandir öğelerine sorulan gruba göre etiket verir
  const KAR = (a, b) => `k:${[a, b].sort((p, q) => p.localeCompare(q, "tr")).join(" ile ")} karıştırıldı`;
  const grupla = (gruplar, ad = (g) => g) => Object.fromEntries(Object.entries(gruplar).map(([g, l]) => [g, l.map((v) => Y(v, (sorulan) => KAR(ad(sorulan), ad(g))))]));
  const B = (x) => x.charAt(0).toLocaleUpperCase("tr") + x.slice(1);
  // Seçenek listesinde aynı kümeden olanlara KAR etiketi; kümede olmayan (ör. "Koşul") etiketsiz kalır (bilmiyor)
  const kume = (dogru, liste, kum, ad = (g) => g) => liste.filter((x) => x.toLocaleLowerCase("tr") !== dogru).map((x) => kum.includes(x.toLocaleLowerCase("tr")) ? Y(x, KAR(ad(dogru), ad(x.toLocaleLowerCase("tr")))) : x);

  const KBO = {
    "karşılaştırma": ["Bu yıl geçen yıldan daha çok kitap okudum.", "Sınıfın en uzun öğrencisi Kerem'dir.", "Ankara, İzmir'e göre daha soğuktur.", "Kardeşim benden daha hızlı koşar.", "Bu soru öncekinden daha zordu.", "Dünyanın en büyük okyanusu Büyük Okyanus'tur.", "Annem babamdan daha erken kalkar.", "Bu film diğerlerinden daha eğlenceliydi."],
    "benzerlik": ["Bulutlar pamuk gibi yumuşacıktı.", "Kardeşim aslan kadar cesurdur.", "Gözleri deniz gibi masmaviydi.", "Çocukça bir sevinçle koştu.", "Sanki bütün kuşlar aynı anda şarkı söylüyordu.", "Dedem de babam gibi sabah erken kalkar.", "Dağ kadar ağır bir yük taşıyordu.", "Elleri buz gibi soğuktu."],
    "özetleme": ["Kısacası, düzenli çalışan başarıya ulaşır.", "Özetle, sağlıklı beslenmek bizim elimizde.", "Sözün özü, dostluk her şeyden değerlidir.", "Sonuç olarak herkes kendi sorumluluğunu üstlenmeli.", "Bir sözle, kitaplar en iyi arkadaşlarımızdır.", "Kısaca söylemek gerekirse, doğayı korumalıyız.", "Sonuçta emek veren kazanır.", "Özetle, zaman en değerli hazinemizdir."]
  };
  U.t5a = tiplerden([
    siniflandir(grupla(KBO, (g) => g + " anlamı"), (g) => `Hangi cümlede ${g} anlamı vardır?`, (d, g) => `"${d}" cümlesinde ${g} bildiren bir ifade vardır.`),
    () => { const g = pick(Object.keys(KBO)), c = pick(KBO[g]); return soru(`"${c}" cümlesinde hangi anlam ilişkisi vardır?`, g.charAt(0).toLocaleUpperCase("tr") + g.slice(1), kume(g, ["Karşılaştırma", "Benzerlik", "Özetleme", "Koşul"], Object.keys(KBO)), "Cümledeki ifadeye dikkat edilir: daha/en (karşılaştırma), gibi/kadar (benzerlik), kısacası/özetle (özetleme)."); },
    () => { const [s, g] = pick([["gibi", "benzerlik"], ["kadar", "benzerlik"], ["daha", "karşılaştırma"], ["en", "karşılaştırma"], ["kısacası", "özetleme"], ["özetle", "özetleme"], ["sözün özü", "özetleme"], ["sanki", "benzerlik"], ["sonuç olarak", "özetleme"]]); return soru(`"${s}" ifadesi genellikle hangi anlamı katar?`, g.charAt(0).toLocaleUpperCase("tr") + g.slice(1), kume(g, ["Karşılaştırma", "Benzerlik", "Özetleme", "Zaman"], Object.keys(KBO)), `"${s}" → ${g}`); }
  ]);

  const BOZUK = [
    ["Yaklaşık on kadar kişi geldi.", "yaklaşık / kadar", "gereksiz sözcük"], ["Kitabı geri iade etti.", "geri", "gereksiz sözcük"], ["Kesinlikle yarın gelebilir.", "kesinlikle / gelebilir", "anlamca çelişen sözcükler"],
    ["Toplantıya hemen hemen herkes katılmış olabilir mutlaka.", "hemen hemen / mutlaka", "anlamca çelişen sözcükler"], ["Bu sabah erken saatlerde sabahleyin yola çıktık.", "sabahleyin", "gereksiz sözcük"],
    ["Mutlaka bu akşam yağmur yağabilir.", "mutlaka / yağabilir", "anlamca çelişen sözcükler"], ["Yaşlı ihtiyar adam bankta oturuyordu.", "yaşlı / ihtiyar", "gereksiz sözcük"], ["Kesin olarak belki sınav ertelenir.", "kesin olarak / belki", "anlamca çelişen sözcükler"],
    ["Herkes hep birlikte şarkı söyledi.", "hep birlikte (herkes ile)", "gereksiz sözcük"], ["Aşağı yukarı yirmi civarında öğrenci vardı.", "aşağı yukarı / civarında", "gereksiz sözcük"], ["Şüphesiz o da bu yarışmaya katılabilir.", "şüphesiz / katılabilir", "anlamca çelişen sözcükler"], ["Birbirimize karşılıklı mektuplar yazdık.", "birbirimize / karşılıklı", "gereksiz sözcük"]
  ];
  const DUZGUN = ["Toplantıya yirmi kişi katıldı.", "Kitabı kütüphaneye iade etti.", "Yarın kesinlikle gelecek.", "Belki bu akşam yağmur yağar.", "Bankta yaşlı bir adam oturuyordu.", "Herkes şarkı söyledi.", "Yaklaşık yirmi öğrenci vardı.", "Birbirimize mektup yazdık.", "Bu sabah erken yola çıktık.", "Belki o da yarışmaya katılır.", "Sınav kesinlikle ertelenmeyecek.", "Okula her gün yürüyerek gidiyorum."];
  U.t5b = tiplerden([
    () => { const b = pick(BOZUK); return soru("Hangi cümlede anlatım bozukluğu vardır?", b[0], DUZGUN, `"${b[0]}" cümlesinde ${b[2]} vardır (${b[1]}).`); },
    () => { const b = pick(BOZUK); return soru(`"${b[0]}" cümlesindeki anlatım bozukluğunun nedeni nedir?`, b[2].charAt(0).toLocaleUpperCase("tr") + b[2].slice(1), [...kume(b[2], ["Gereksiz sözcük", "Anlamca çelişen sözcükler"], ["gereksiz sözcük", "anlamca çelişen sözcükler"]), ...["Yazım yanlışı", "Noktalama yanlışı"].map((x) => Y(x, "k:anlatım bozukluğu ile yazım-noktalama yanlışı karıştırıldı"))], `Sorun: ${b[1]}.`); },
    () => { const g = pick(BOZUK.filter((x) => x[2] === "gereksiz sözcük")); return soru("Hangi cümlede gereksiz sözcük kullanılmıştır?", g[0], [...DUZGUN, ...BOZUK.filter((x) => x[2] !== "gereksiz sözcük").map((x) => Y(x[0], KAR("gereksiz sözcük", "anlamca çelişen sözcükler")))], `${g[1]} aynı anlamı tekrar ediyor.`); }
  ]);

  const ANLATIM = {
    "betimleyici": ["Küçük evin kırmızı kiremitleri güneşte parlıyor, bahçedeki güller etrafa mis gibi kokular yayıyordu.", "Yaşlı adamın bembeyaz sakalı göğsüne kadar iniyor, mavi gözleri gülümsüyordu.", "Göl kıyısındaki söğütlerin dalları suya değiyor, kurbağaların sesi sessizliği bozuyordu.", "Pazar yeri rengârenk meyvelerle doluydu; portakallar turuncu bir dağ gibi yükseliyordu."],
    "öyküleyici": ["Sabah erkenden kalkan Ali, çantasını alıp otobüs durağına koştu. Otobüs tam kalkmak üzereyken yetişti.", "Geçen yaz dedemlerin köyüne gittik. İlk gün ahırdaki buzağıyı besledik, ertesi gün dereye yüzmeye gittik.", "Zil çalınca öğrenciler bahçeye çıktı. Elif top oynamak isteyen arkadaşlarına katıldı.", "Kedi önce masaya, sonra rafa sıçradı. Raftaki vazo yere düşüp kırıldı."],
    "bilgilendirici": ["Arılar, çiçeklerden topladıkları nektarı kovanda bala dönüştürür. Bir arı ömrü boyunca yaklaşık yarım çay kaşığı bal üretir.", "Ay, Dünya'nın tek doğal uydusudur. Kendi ışığı yoktur, Güneş'ten aldığı ışığı yansıtır.", "Türkiye'nin en uzun nehri Kızılırmak'tır. Uzunluğu yaklaşık 1355 kilometredir.", "Düzenli uyku, beynin gün içinde öğrendiklerini kalıcı hâle getirmesine yardımcı olur."]
  };
  const YOL = {
    "tanımlama": ["Fotosentez, bitkilerin güneş ışığını kullanarak besin üretmesidir.", "Deyim, gerçek anlamından uzaklaşmış kalıplaşmış söz öbeğidir.", "Kütüphane, kitapların düzenli biçimde saklandığı ve okunduğu yerdir."],
    "örneklendirme": ["Bazı hayvanlar kış uykusuna yatar; örneğin ayılar ve kirpiler kışı uyuyarak geçirir.", "Ülkemizde pek çok tarihî yapı vardır. Mesela Selimiye Camii ve Efes Antik Kenti bunlardandır.", "Geri dönüştürülebilen atıklara kâğıt, cam ve plastik örnek gösterilebilir."],
    "karşılaştırma": ["Köyde hayat sakin ve yavaştır; şehirde ise her şey hızlı ve kalabalıktır.", "Kediler bağımsızdır, köpekler ise sahibine daha çok bağlıdır.", "Yaz geceleri kısa, kış geceleri uzundur."],
    "tanık gösterme": ["Uzmanlara göre çocuklar günde en az dokuz saat uyumalıdır.", "Atatürk'ün dediği gibi: \"Hayatta en hakiki mürşit ilimdir.\"", "Ünlü bilim insanı Aziz Sancar, merakın bilimin anahtarı olduğunu söyler."],
    "sayısal verilerden yararlanma": ["Ülkemizde her yıl yaklaşık 2 milyon ton kâğıt tüketiliyor.", "Araştırmaya katılan öğrencilerin yüzde altmışı her gün kitap okuyor.", "Bir yetişkinin vücudunda yaklaşık 5 litre kan bulunur."]
  };
  U.t5c = tiplerden([
    siniflandir(grupla(ANLATIM, (g) => g + " anlatım"), (g) => `Hangisinde ${g} anlatım kullanılmıştır?`, (d, g) => `Bu metinde ${g} anlatım vardır.`),
    () => { const g = pick(Object.keys(ANLATIM)), m = pick(ANLATIM[g]); return soru(`"${m}" Bu parçada hangi anlatım biçimi kullanılmıştır?`, g.charAt(0).toLocaleUpperCase("tr") + g.slice(1), kume(g, ["Betimleyici", "Öyküleyici", "Bilgilendirici", "Tartışmacı"], Object.keys(ANLATIM), (x) => x + " anlatım"), g === "betimleyici" ? "Varlıkların görünüşü, rengi, sesi anlatılmış." : g === "öyküleyici" ? "Olaylar zaman sırasıyla anlatılmış." : "Okura bilgi verilmiş."); },
    () => { const g = pick(Object.keys(YOL)), m = pick(YOL[g]); return soru(`"${m}" cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?`, g.charAt(0).toLocaleUpperCase("tr") + g.slice(1), kume(g, Object.keys(YOL).map(B), Object.keys(YOL)), `Bu cümlede ${g} vardır.`); }
  ]);

  const GIRIS = ["Kitap okumak insanın hayal dünyasını zenginleştirir.", "Spor yapmak hem bedenimize hem ruhumuza iyi gelir.", "Su, canlıların yaşaması için vazgeçilmezdir.", "Ağaçlar doğanın akciğerleridir.", "Teknoloji hayatımızı büyük ölçüde değiştirdi.", "Dostluk, insanın en değerli hazinelerinden biridir.", "Düzenli uyumak sağlığımız için çok önemlidir."];
  const GIRIS_DEGIL = ["Bu yüzden her gün biraz kitap okumalıyız.", "Ama herkes bunun farkında değildir.", "Çünkü suyun yerini hiçbir şey tutamaz.", "Bunun için ağaç dikmeliyiz.", "O da bu düşünceye katıldı.", "Böylece sağlığımızı koruyabiliriz.", "Ayrıca spor yapmak arkadaşlıkları güçlendirir.", "Bunlardan biri de teknolojinin bağımlılık yapmasıdır.", "Kısacası dostlarımıza değer vermeliyiz."];
  const AKIS = [
    ["Arılar çiçeklerden nektar toplar.", "Topladıkları nektarı kovanda bala dönüştürür.", "Kelebeklerin kanatları çok renklidir.", "Bal hem lezzetli hem besleyicidir.", 3],
    ["Sabah kahvaltısı günün en önemli öğünüdür.", "Kahvaltı yapan öğrenciler derse daha iyi odaklanır.", "Akşam yemeğinde balık yemeyi severim.", "Bu nedenle kahvaltıyı asla atlamamalıyız.", 3],
    ["Kütüphaneler bilginin hazinesidir.", "Kütüphaneler bilgisayarla araştırma yapma imkânı da sunar.", "Futbol en sevdiğim spordur.", "Okuma alışkanlığı kazanmak için kütüphaneleri sık ziyaret etmeliyiz.", 3],
    ["Düzenli uyku büyüme için gereklidir.", "Uyku sırasında vücut kendini yeniler.", "Yaz tatilinde denize gitmek çok eğlencelidir.", "Bu yüzden her gece aynı saatte yatmalıyız.", 3],
    ["Geri dönüşüm doğayı korur.", "Kâğıtların geri dönüşümüyle ağaçların kesilmesi azalır.", "Cam şişeler de defalarca geri dönüştürülebilir.", "Okulumuzun bahçesi çok geniştir.", 4]
  ];
  U.t5d = tiplerden([
    () => soru("Hangisi bir paragrafın giriş cümlesi olabilir?", pick(GIRIS), GIRIS_DEGIL.map((x) => Y(x, "k:bağlayıcı ifadeyle (bu yüzden, ama, çünkü…) başlayan cümlenin giriş cümlesi olamayacağı bilinmedi")), "Bağlayıcı sözcükle başlamayan, kendi başına anlaşılan cümle giriş cümlesi olabilir."),
    () => soru("Hangisi bir paragrafın giriş cümlesi olamaz?", pick(GIRIS_DEGIL), GIRIS.map((x) => Y(x, "d:soru kökündeki \"olamaz\" gözden kaçırıldı")), "'Bu yüzden, ama, çünkü, böylece, ayrıca' gibi bağlayıcılar önceki bir cümleyi gerektirir."),
    () => { const a = pick(AKIS); return soru(`(1) ${a[0]} (2) ${a[1]} (3) ${a[2]} (4) ${a[3]} Numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?`, `${a[4]}`, ["1", "2", "3", "4"].filter((x) => x !== `${a[4]}`), `${a[4]} numaralı cümle konunun dışına çıkıyor.`); },
    () => { const c = pick(["Kısacası, sağlıklı yaşamak bizim elimizdedir.", "Sonuç olarak doğayı korumak hepimizin görevidir.", "Özetle, kitaplar en iyi dostlarımızdır.", "Bu yüzden zamanımızı iyi kullanmalıyız."]); return soru(`"${c}" cümlesi paragrafın hangi bölümünde yer almaya en uygundur?`, "Sonuç", [...["Giriş", "Gelişme"].map((x) => Y(x, "k:toparlayıcı ifadelerin (kısacası, sonuç olarak) sonuç bölümünü gösterdiği bilinmedi")), "Başlık"], "Toparlayıcı ifadeler sonuç bölümünü gösterir."); }
  ]);

  const TUR = [
    ["Fabl", "Hayvanların insan gibi konuştuğu ve sonunda ders verilen kısa metin"], ["Masal", "Olağanüstü olayların anlatıldığı, 'Bir varmış bir yokmuş' diye başlayan metin"], ["Hikâye", "Yaşanmış ya da yaşanabilecek olayların kişi, yer, zaman unsurlarıyla anlatıldığı metin"],
    ["Şiir", "Dize ve kıtalardan oluşan, ahenkli bir dille duyguların anlatıldığı metin"], ["Haber", "5N1K sorularına cevap veren, güncel bir olayı bildiren metin"], ["Anı", "Yazarın kendi yaşadıklarını geçmiş zaman kipiyle anlattığı metin"],
    ["Günlük", "Yazarın her gün tarih atarak yaşadıklarını yazdığı metin"], ["Biyografi", "Bir kişinin hayatının başka biri tarafından anlatıldığı metin"], ["Mektup", "Uzakta olan birine duygu ve düşüncelerimizi yazılı olarak ilettiğimiz metin"], ["Afiş", "Bir etkinliği duyurmak için resim ve kısa sözlerle hazırlanan metin"]
  ];
  const TUR_CIFT = [["Fabl", "Masal"], ["Hikâye", "Masal"], ["Anı", "Günlük"], ["Anı", "Biyografi"], ["Haber", "Hikâye"]];
  const turY = (a, b, v) => TUR_CIFT.some((c) => c.includes(a) && c.includes(b)) ? Y(v, KAR(a.toLocaleLowerCase("tr"), b.toLocaleLowerCase("tr"))) : v;
  U.t5e = tiplerden([
    () => { const [a, t] = pick(TUR); return soru(`${t} hangisidir?`, a, TUR.filter((x) => x[0] !== a).map((x) => turY(a, x[0], x[0])), `${a}: ${t.charAt(0).toLocaleLowerCase("tr") + t.slice(1)}.`); },
    () => { const [a, t] = pick(TUR); return soru(`${a} türünün özelliği hangisidir?`, t, TUR.filter((x) => x[0] !== a).map((x) => turY(a, x[0], x[1])), `${a}: ${t.charAt(0).toLocaleLowerCase("tr") + t.slice(1)}.`); },
    ifadeler(["Fabllarda genellikle hayvanlar konuşur.", "Masallarda olağanüstü olaylar bulunur.", "Haber metni 5N1K sorularına cevap verir.", "Günlükte tarih atılır.", "Şiir dizelerden oluşur.", "Anı türünde yazar kendi yaşadıklarını anlatır.", "Hikâyede olay, kişi, yer ve zaman unsurları vardır."], [Y("Fabllarda ders verilmez.", "k:fablın sonunda ders verildiği bilinmedi"), Y("Masallarda zaman ve yer kesin olarak bellidir.", "k:masalda zaman ve yerin belirsiz olduğu bilinmedi"), Y("Günlükte tarih atılmaz.", "k:günlüğe tarih atıldığı bilinmedi"), Y("Haber metinleri hayal ürünüdür.", "k:haberin gerçek ve güncel bir olayı bildirdiği bilinmedi"), Y("Biyografide kişi kendi hayatını anlatır.", "k:biyografi ile otobiyografi karıştırıldı"), Y("Şiirler paragraflardan oluşur.", "k:şiirin dize ve kıtalardan oluştuğu bilinmedi"), Y("Anılar gelecek zamanla yazılır.", "k:anının geçmişte yaşananları anlattığı bilinmedi")], "Metin türleri")
  ]);

  const ISIMLER = ["Ali", "Ece", "Can", "Elif", "Mert", "Defne", "Kerem", "Zeynep"];
  U.t5f = tiplerden([
    () => { const k = [...ISIMLER].sort(() => Math.random() - 0.5).slice(0, 4), v = k.map(() => r(60, 180)); const m = Math.max(...v); if (v.filter((x) => x === m).length > 1) return null; const i = v.indexOf(m); return soru(`Okunan sayfa sayıları: ${k.map((x, j) => `${x} ${v[j]}`).join(", ")}. Hangisi doğrudur?`, `En çok sayfayı ${k[i]} okumuştur.`, k.filter((_, j) => j !== i).map((x) => v[k.indexOf(x)] === Math.min(...v) ? Y(`En çok sayfayı ${x} okumuştur.`, "d:en çok yerine en az okuyan seçildi") : `En çok sayfayı ${x} okumuştur.`), `${m} en büyük değerdir.`); },
    () => { const k = [...ISIMLER].sort(() => Math.random() - 0.5).slice(0, 4), v = k.map(() => r(60, 180)); const top = v.reduce((a, b) => a + b); return soru(`Okunan sayfa sayıları: ${k.map((x, j) => `${x} ${v[j]}`).join(", ")}. Dört öğrenci toplam kaç sayfa okumuştur?`, String(top), [Y(String(top + 10), "d:toplama işleminde hesap hatası yapıldı"), Y(String(top - 20), "d:toplama işleminde hesap hatası yapıldı"), Y(String(Math.max(...v) * 4), "k:toplam yerine en büyük değer 4 ile çarpıldı")], `${v.join(" + ")} = ${top}`); },
    () => { const [a, b, c] = [...ISIMLER].sort(() => Math.random() - 0.5).slice(0, 3); const R = ["kırmızı", "mavi", "yeşil"].sort(() => Math.random() - 0.5); return soru(`${a}, ${b} ve ${c} birbirinden farklı renkte bere takıyor (${R.join(", ")}). ${b} ${R[0]} bere takıyor. ${a} ${R[1]} bere takmıyor. ${c} hangi renk bere takıyor?`, B(R[1]), [Y(B(R[0]), "d:o rengi başka birinin taktığı bilgisi gözden kaçırıldı"), Y(B(R[2]), "d:olumsuz bilgi (\"takmıyor\") ters okundu"), Y("Bilinemez", "k:eleme yoluyla sonuca ulaşılabileceği düşünülmedi")], `${R[0]} bereyi ${b} takıyor. ${a} ${R[1]} takmadığına göre ${R[2]} takar. Geriye kalan ${R[1]} bere ${c} için.`); }
  ]);
})();

// İsim-fiil ayrımı (5. sınıf) — 6. sınıf isim üretecine eklenir
(function () {
  const U = window.URETEC, { soru, Y, tiplerden, siniflandir, pick, dir } = window.UR;
  const IF0 = { "isim": ["kitap", "deniz", "sevgi", "okul", "kalem", "umut", "ağaç", "masa", "bulut", "dostluk", "şehir", "çiçek", "korku", "kapı", "rüzgâr"], "fiil": ["koşmak", "yazmak", "gülmek", "okumak", "uyumak", "düşünmek", "gelmek", "sevmek", "çizmek", "anlatmak", "büyümek", "sararmak", "beklemek", "dinlemek", "sormak"] };
  const IF = Object.fromEntries(Object.entries(IF0).map(([g, l]) => [g, l.map((v) => Y(v, "k:isim ile fiil karıştırıldı"))]));
  const CUM = [["Elif sabah erkenden okula gitti.", "gitti"], ["Kuşlar ağacın dalında ötüyor.", "ötüyor"], ["Annem bize kek yaptı.", "yaptı"], ["Kardeşim bahçede top oynuyor.", "oynuyor"], ["Dedem gazete okudu.", "okudu"], ["Rüzgâr pencereyi çarptı.", "çarptı"], ["Çocuklar parkta koştu.", "koştu"], ["Öğretmen soruyu tahtaya yazdı.", "yazdı"]];
  const eski = U.tr2k1;
  U.tr2k1 = tiplerden([eski, eski,
    siniflandir(IF, (g) => `Hangisi bir ${dir(g)}?`, (d, g) => `"${d}" bir ${dir(g)}. Fiillere -mek/-mak eklenebilir, isimler varlık ve kavramları karşılar.`),
    () => { const [c, f] = pick(CUM); const isimler = c.replace(/[.,]/g, "").split(" ").filter((w) => w !== f); return soru(`"${c}" cümlesindeki fiil (eylem) hangisidir?`, f, isimler, `"${f}" bir iş/hareket bildirir ve çekimlenmiştir.`); }
  ]);
})();


// ---------- 7. sınıfa özel Türkçe üreteçleri ----------
(function () {
  const U = window.URETEC, { r, pick, soru, Y, tiplerden, siniflandir, eslestir, ifadeler, dir } = window.UR;
  const B = (s) => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
  // Yanılgı etiketleri (A4)
  const KAR = (a, b) => `k:${[a, b].sort((p, q) => p.localeCompare(q, "tr")).join(" ile ")} karıştırıldı`;
  const grupla = (gruplar, ad = (g) => g) => Object.fromEntries(Object.entries(gruplar).map(([g, l]) => [g, l.map((v) => Y(v, (sorulan) => KAR(ad(sorulan), ad(g))))]));
  const tumu = (liste, e) => liste.map((v) => Y(v, e));

  const FIIL = { "iş fiili": ["yazmak", "okumak", "kesmek", "boyamak", "yıkamak", "atmak", "silmek", "toplamak", "dikmek", "kırmak", "taşımak", "ütülemek"], "durum fiili": ["uyumak", "oturmak", "gülmek", "ağlamak", "koşmak", "beklemek", "durmak", "yatmak", "susmak", "yürümek", "bakmak", "üzülmek"], "oluş fiili": ["büyümek", "sararmak", "kızarmak", "acıkmak", "yaşlanmak", "kararmak", "solmak", "uzamak", "paslanmak", "ağarmak", "kurumak", "ekşimek"] };
  const FCUM = [["Annem perdeleri yıkadı.", "yıkadı", "iş fiili"], ["Bebek mışıl mışıl uyuyor.", "uyuyor", "durum fiili"], ["Ağaçların yaprakları sarardı.", "sarardı", "oluş fiili"], ["Ali mektubu yazdı.", "yazdı", "iş fiili"], ["Çocuklar bahçede oturuyor.", "oturuyor", "durum fiili"], ["Dedemin saçları ağardı.", "ağardı", "oluş fiili"], ["Kardeşim bütün gün güldü.", "güldü", "durum fiili"], ["Ekmeği bıçakla kesti.", "kesti", "iş fiili"], ["Hava erkenden karardı.", "karardı", "oluş fiili"], ["Fidan çok çabuk büyüdü.", "büyüdü", "oluş fiili"]];
  U.t7a = tiplerden([
    siniflandir(grupla(FIIL), (g) => `Hangisi bir ${g}dir?`, (d, g) => `"${d}" bir ${g}dir.`, (d) => `"${d}" anlam bakımından hangi fiil türündendir?`),
    () => { const [c, f, t] = pick(FCUM); return soru(`"${c}" cümlesindeki "${f}" fiili anlam bakımından hangisidir?`, B(t), [...["iş fiili", "durum fiili", "oluş fiili"].filter((x) => x !== t).map((x) => Y(B(x), KAR(t, x))), Y("Ek fiil", "k:ek fiil ile anlamca fiil türleri karıştırıldı")], t === "iş fiili" ? "Nesne alır: onu ...-mak." : t === "oluş fiili" ? "Zamanla kendiliğinden gerçekleşen bir değişimdir." : "Nesne almaz, durum bildirir."); }
  ]);

  const KIP = [["di", "görülen geçmiş zaman", "geldi"], ["miş", "duyulan geçmiş zaman", "gelmiş"], ["iyor", "şimdiki zaman", "geliyor"], ["ecek", "gelecek zaman", "gelecek"], ["r", "geniş zaman", "gelir"], ["e", "istek kipi", "gele"], ["se", "şart kipi", "gelse"], ["meli", "gereklilik kipi", "gelmeli"]];
  const CEKIM = [["okuyorum", "şimdiki zaman", "1. tekil (ben)"], ["yazdın", "görülen geçmiş zaman", "2. tekil (sen)"], ["gelecekler", "gelecek zaman", "3. çoğul (onlar)"], ["koşmuşuz", "duyulan geçmiş zaman", "1. çoğul (biz)"], ["okumalısınız", "gereklilik kipi", "2. çoğul (siz)"], ["gitsem", "şart kipi", "1. tekil (ben)"], ["anlatır", "geniş zaman", "3. tekil (o)"], ["gelelim", "istek kipi", "1. çoğul (biz)"], ["çalışıyorsun", "şimdiki zaman", "2. tekil (sen)"], ["söylemişler", "duyulan geçmiş zaman", "3. çoğul (onlar)"], ["yazmalıyım", "gereklilik kipi", "1. tekil (ben)"], ["bekledik", "görülen geçmiş zaman", "1. çoğul (biz)"]];
  const HABER = ["görülen geçmiş zaman", "duyulan geçmiş zaman", "şimdiki zaman", "gelecek zaman", "geniş zaman"];
  const kipY = (k) => KIPLER.filter((x) => x !== k).map((x) => Y(B(x), HABER.includes(k) === HABER.includes(x) ? KAR(k, x) : "k:haber (bildirme) kipi ile dilek (tasarlama) kipi karıştırıldı"));
  const KISI = ["1. tekil (ben)", "2. tekil (sen)", "3. tekil (o)", "1. çoğul (biz)", "2. çoğul (siz)", "3. çoğul (onlar)"];
  const KIPLER = ["görülen geçmiş zaman", "duyulan geçmiş zaman", "şimdiki zaman", "gelecek zaman", "geniş zaman", "istek kipi", "şart kipi", "gereklilik kipi"];
  U.t7b = tiplerden([
    () => { const [f, k] = pick(CEKIM); return soru(`"${f}" fiili hangi kiple çekimlenmiştir?`, B(k), kipY(k), `${f}: ${k}.`); },
    () => { const [f, , ki] = pick(CEKIM); return soru(`"${f}" fiilinde hangi kişi eki vardır?`, ki, KISI.filter((x) => x !== ki).map((x) => x[0] === ki[0] ? Y(x, "k:tekil ile çoğul kişi eki karıştırıldı") : x), `${f}: ${ki}.`); },
    siniflandir({ "haber (bildirme) kipi": tumu(HABER, "k:haber (bildirme) kipi ile dilek (tasarlama) kipi karıştırıldı"), "dilek (tasarlama) kipi": tumu(["istek kipi", "şart kipi", "gereklilik kipi", "emir kipi"], "k:haber (bildirme) kipi ile dilek (tasarlama) kipi karıştırıldı") }, (g) => `Hangisi bir ${g}dir?`, (d, g) => `${B(d)} bir ${g}dir.`),
    () => { const [e, k, o] = pick(KIP); return soru(`"-${e}" eki hangi kipin ekidir? (örnek: ${o})`, B(k), kipY(k), `-${e}: ${k}.`); }
  ]);

  const EKF_ISIM = ["Dedem çok yaşlıydı.", "Hava bugün soğukmuş.", "Ben bu okulun öğrencisiyim.", "Kapı açıktı.", "O, iyi bir doktormuş.", "Bu kitap çok güzeldi.", "Bu çanta seninmiş.", "Annem öğretmendir."];
  const EKF_FIIL = ["Arkadaşım okula koşuyordu.", "Ödevini bitirmişti.", "Yarın gelecekmiş.", "Erken kalksaydı yetişirdi.", "Her sabah yürüyüş yapardı.", "Kitabı okuyormuş.", "Biz de gidecektik.", "Sen de görseydin."];
  const EKF_YOK = ["Dedem bahçeye gitti.", "Yarın sinemaya gideceğiz.", "Kardeşim kitap okuyor.", "Haftaya tatile çıkalım.", "Ödevlerini hemen bitir.", "Sabahları erken kalkarım."];
  const EK_IKI = "k:ek fiilin ismi yüklem yapması ile birleşik zamanlı fiil oluşturması karıştırıldı", EK_BASIT = "k:basit zamanlı fiilde ek fiil olduğu sanıldı";
  U.t7c = tiplerden([
    () => soru("Hangi cümlede ek fiil ismi yüklem yapmıştır?", pick(EKF_ISIM), [...tumu(EKF_FIIL, EK_IKI), ...tumu(EKF_YOK, EK_BASIT)], "Yüklem isim soylu bir sözcüktür ve ek fiille çekimlenmiştir."),
    () => soru("Hangi cümlede ek fiil birleşik zamanlı fiil oluşturmuştur?", pick(EKF_FIIL), [...tumu(EKF_ISIM, EK_IKI), ...tumu(EKF_YOK, EK_BASIT)], "Çekimli fiile -di, -miş, -se ek fiilleri gelmiştir."),
    () => soru("Hangi cümlede ek fiil kullanılmamıştır?", pick(EKF_YOK), [...tumu(EKF_ISIM, "k:isim cümlesindeki ek fiil fark edilmedi"), ...tumu(EKF_FIIL, "k:birleşik zamanlı fiildeki ek fiil fark edilmedi")], "Yüklem basit zamanlı bir fiildir."),
    ifadeler(["Ek fiilin dört kipi vardır: geniş zaman, hikâye, rivayet ve şart.", "Ek fiil isimleri yüklem yapabilir.", "İsim cümlelerinin olumsuzu 'değil' ile yapılır.", "'koşuyordu' sözcüğünde ek fiil vardır.", "Ek fiil birleşik zamanlı fiil oluşturabilir."], [Y("Ek fiilin gelecek zaman kipi vardır.", "k:ek fiilin kipleri (geniş zaman, hikâye, rivayet, şart) bilinmedi"), Y("Ek fiil yalnızca fiillere gelir.", "k:ek fiilin isimleri de yüklem yaptığı bilinmedi"), Y("İsim cümlelerinin olumsuzu '-me' ekiyle yapılır.", "k:isim cümlesinin olumsuzunun 'değil' ile yapıldığı bilinmedi"), Y("'geldi' sözcüğünde ek fiil vardır.", EK_BASIT), Y("Ek fiil kendi başına kullanılabilen bir sözcüktür.", "k:ek fiilin bağımsız bir sözcük değil, ek olduğu bilinmedi")], "Ek fiil")
  ]);

  const ZARF = [["Akşam parkta yürüyüş yaptık.", "Akşam", "zaman zarfı"], ["Dün okula erken gittim.", "Dün", "zaman zarfı"], ["Çocuklar sessizce oturdu.", "sessizce", "durum zarfı"], ["Yavaş yavaş merdivenleri çıktı.", "Yavaş yavaş", "durum zarfı"], ["Kedi yukarı çıktı.", "yukarı", "yer-yön zarfı"], ["Misafirler içeri girdi.", "içeri", "yer-yön zarfı"], ["Bu film çok eğlenceliydi.", "çok", "miktar zarfı"], ["En sevdiğim mevsim ilkbahardır.", "En", "miktar zarfı"], ["Nasıl bu kadar hızlı koştun?", "Nasıl", "soru zarfı"], ["Ne zaman döneceksin?", "Ne zaman", "soru zarfı"], ["Biraz dinlenmelisin.", "Biraz", "miktar zarfı"], ["Yarın tatile çıkıyoruz.", "Yarın", "zaman zarfı"], ["Hızlı hızlı yemeğini yedi.", "Hızlı hızlı", "durum zarfı"], ["Geri dönmeyi düşünmedi.", "Geri", "yer-yön zarfı"]];
  const ZTUR = ["durum zarfı", "zaman zarfı", "yer-yön zarfı", "miktar zarfı", "soru zarfı"];
  U.t7d = tiplerden([
    () => { const [c, z, t] = pick(ZARF); return soru(`"${c}" cümlesindeki "${z}" sözcüğü hangi tür zarftır?`, B(t), ZTUR.filter((x) => x !== t).map((x) => Y(B(x), KAR(t, x))), `${z}: ${t}.`); },
    () => { const t = pick(ZTUR); const d = pick(ZARF.filter((x) => x[2] === t)); return soru(`Hangi cümlede ${t} vardır?`, d[0], ZARF.filter((x) => x[2] !== t).map((x) => Y(x[0], KAR(t, x[2]))), `"${d[1]}" ${t}dır.`); },
    () => soru("Hangi cümlede yer-yön bildiren sözcük zarf DEĞİLDİR?", pick(["Dışarıya çıktı.", "Yukarıdan baktı.", "İçeride bekliyor.", "Geriye döndü."]), tumu(["Dışarı çıktı.", "Yukarı baktı.", "İçeri girdi.", "Geri döndü."], "k:yer-yön sözcüğünün ek alınca zarf değil isim olduğu bilinmedi"), "Yer-yön sözcükleri ek alırsa zarf değil isim olur.")
  ]);

  const YAPI = { "basit": ["yazmak", "gelmek", "okumak", "koşmak", "bakmak", "sevmek", "içmek", "uyumak"], "türemiş": ["sulamak", "gözlemek", "temizlemek", "yaşatmak", "güldürmek", "sevinmek", "başlamak", "kurutmak"], "birleşik": ["yardım etmek", "kabul olmak", "okuyabilmek", "yapıvermek", "düşeyazmak", "göz atmak", "kulak vermek", "bakakalmak"] };
  U.t7e = tiplerden([
    siniflandir(grupla(YAPI, (g) => g + " fiil"), (g) => `Hangisi yapı bakımından ${g} bir fiildir?`, (d, g) => `"${d}" ${g} bir fiildir.`, (d) => `"${d}" fiili yapı bakımından nasıldır?`),
    eslestir([["okuyabilmek", "yeterlilik fiili (-ebil)"], ["yapıvermek", "tezlik fiili (-iver)"], ["düşeyazmak", "yaklaşma fiili (-eyaz)"], ["bakakalmak", "sürerlik fiili (-akal)"], ["göz atmak", "deyim niteliğinde birleşik fiil"], ["yardım etmek", "yardımcı fiille kurulan birleşik fiil"]], (a) => `"${a}" nasıl bir birleşik fiildir?`, (b) => `"${b}" hangisidir?`, (a, b) => `${a}: ${b}.`)
  ]);

  const BOZ = [
    ["Toplantıya yaklaşık yirmi kadar kişi katıldı.", "gereksiz sözcük"], ["Kitabı kütüphaneye geri iade etti.", "gereksiz sözcük"], ["Sabahın erken saatlerinde sabahleyin yola çıktık.", "gereksiz sözcük"], ["Birbirimize karşılıklı mektup yazdık.", "gereksiz sözcük"],
    ["Kesinlikle yarın yağmur yağabilir.", "anlamca çelişen sözcükler"], ["Şüphesiz o da yarışmaya katılabilir.", "anlamca çelişen sözcükler"], ["Mutlaka bu akşam gelebilir.", "anlamca çelişen sözcükler"], ["Galiba kesin olarak kazanacağız.", "anlamca çelişen sözcükler"],
    ["Fiyatlar bu ay çok ucuzladı.", "sözcüğün yanlış anlamda kullanılması"], ["Konferansa gelen seyirciler konuşmacıyı dikkatle dinledi.", "sözcüğün yanlış anlamda kullanılması"], ["Kazada ölen yaralılar hastaneye kaldırıldı.", "mantık hatası"], ["Yazın kar yağdığı için okullar tatil edildi.", "mantık hatası"]
  ];
  const DOGRU = ["Toplantıya yaklaşık yirmi kişi katıldı.", "Kitabı kütüphaneye iade etti.", "Sabah erkenden yola çıktık.", "Birbirimize mektup yazdık.", "Belki yarın yağmur yağar.", "Kesinlikle yarın gelecek.", "Bu ay ürünler ucuzladı.", "Kazada yaralananlar hastaneye kaldırıldı.", "Kar yağdığı için okullar tatil edildi.", "Konferansa gelen dinleyiciler konuşmacıyı dikkatle dinledi."];
  U.t7f = tiplerden([
    () => { const b = pick(BOZ); return soru("Hangi cümlede anlatım bozukluğu vardır?", b[0], DOGRU, `"${b[0]}": ${b[1]}.`); },
    () => soru("Hangi cümlede anlatım bozukluğu yoktur?", pick(DOGRU), BOZ.map((x) => Y(x[0], `k:anlatım bozukluğu (${x[1]}) fark edilmedi`)), "Diğer cümlelerde gereksiz/çelişen sözcük ya da yanlış anlamda kullanım var."),
    () => { const b = pick(BOZ); return soru(`"${b[0]}" cümlesindeki anlatım bozukluğunun nedeni nedir?`, B(b[1]), ["gereksiz sözcük", "anlamca çelişen sözcükler", "sözcüğün yanlış anlamda kullanılması", "mantık hatası"].filter((x) => x !== b[1]).map((x) => Y(B(x), KAR(b[1], x))), `Neden: ${b[1]}.`); }
  ]);
})();
