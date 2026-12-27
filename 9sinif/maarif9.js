// 🧭 9. sınıf — Türkiye Yüzyılı Maarif Modeli düzeltmeleri (2026-2027). Başka sınıfa ait konular çıkarılır, eksik konular eklenir.
(function () {
  if (!window.ICERIK) return;
  const I = window.ICERIK;
  const yap = (k) => ({ id: k.id, ad: k.ad, ozet: k.ozet || [], anlatim: k.anlatim || [], kelimeler: [],
    sorular: (k.sorular || []).map(([soru, d, y1, y2, y3, cozum]) => ({ soru, secenekler: [d, y1, y2, y3], dogru: 0, cozum: cozum || "" })),
    acik: (k.acik || []).map(([soru, cevap]) => ({ soru, cevap })), ornekler: [], hatalar: [] });
  const Y = {}; const K = (k) => { Y[k.id] = yap(k); };
  // ---------- FİZİK: Enerji ünitesi (Maarif 9: iç enerji, ısı-sıcaklık, hâl değişimi, ısı aktarımı) ----------
  K({ id: "fiz9e1", ad: "İç Enerji, Isı ve Sıcaklık",
    ozet: ["İç enerji: maddenin taneciklerinin kinetik ve potansiyel enerjilerinin toplamı",
      "Sıcaklık: taneciklerin ortalama kinetik enerjisinin göstergesi; termometreyle ölçülür (°C, K)",
      "Isı: sıcaklık farkı nedeniyle aktarılan enerji; birimi joule (J), kalori de kullanılır",
      "Q = m · c · ΔT · öz ısı (c) maddeler için ayırt edicidir",
      "Isı sığası C = m · c; kütleye bağlı olduğu için ayırt edici değildir"],
    anlatim: ["Bir bardak çay ile bir kova suyu düşünelim. Çayın sıcaklığı daha yüksek olabilir ama kovadaki suyun tanecik sayısı çok fazla olduğu için iç enerjisi daha büyüktür. Sıcaklık ortalamayı, iç enerji toplamı anlatır.",
      "Isı, maddede depolanan bir şey değil; sıcaklık farkı olduğu sürece sıcak cisimden soğuk cisme aktarılan enerjidir. Aktarım sıcaklıklar eşitlenince (ısıl denge) durur.",
      "Aynı ısı verildiğinde öz ısısı küçük olan madde daha çabuk ısınır. Suyun öz ısısı büyüktür; bu yüzden denizler karalara göre geç ısınıp geç soğur ve kıyıların iklimi daha ılımandır.",
      "Q = m·c·ΔT bağıntısında m kütle, c öz ısı, ΔT sıcaklık değişimidir."],
    sorular: [["X ve Y cisimlerinin kütleleri sırasıyla m ve 2m, öz ısıları 2c ve c'dir. Eşit ısı verildiğinde sıcaklık değişimlerinin oranı ΔTx/ΔTy kaçtır?", "1", "2", "1/2", "4", "Isı sığaları Cx = m·2c = 2mc, Cy = 2m·c = 2mc eşit; eşit ısıyla eşit ΔT olur."], ["Öz ısısı 1 cal/g°C olan 500 g suyun sıcaklığı 20 °C'den 60 °C'ye çıkarılıyor. Su kaç kcal ısı almıştır?", "20 kcal", "10 kcal", "30 kcal", "40 kcal", "Q = m·c·ΔT = 500·1·40 = 20 000 cal = 20 kcal."], ["Sıcaklıkları farklı iki cisim birbirine dokundurulup ısıl dengeye ulaşıyor. Dengede kesinlikle eşit olan büyüklük hangisidir?", "Sıcaklık", "İç enerji", "Alınan ve verilen ısı dışında hiçbir şey eşit olmaz", "Isı sığası", "Dengede sıcaklıklar eşitlenir; iç enerji kütleye ve cinse bağlı olduğundan farklı olabilir."], ["Maddenin taneciklerinin ortalama kinetik enerjisinin göstergesi olan büyüklük hangisidir?", "Sıcaklık", "Isı", "İç enerji", "Isı sığası", "Sıcaklık ortalama kinetik enerjiyle ilgilidir."],
      ["Maddeler için ayırt edici özellik olan hangisidir?", "Öz ısı", "Isı sığası", "Kütle", "İç enerji", "Öz ısı maddenin cinsine bağlıdır; ısı sığası kütleye de bağlıdır."],
      ["Kütlesi 2 kg, öz ısısı 4000 J/kg°C olan suyun sıcaklığını 5 °C artırmak için kaç J ısı gerekir?", "40 000 J", "20 000 J", "8000 J", "4000 J", "Q = m·c·ΔT = 2·4000·5 = 40 000 J."],
      ["Kıyı bölgelerinde iklimin iç kesimlere göre daha ılıman olmasının nedeni hangisidir?", "Suyun öz ısısının büyük olması", "Suyun yoğunluğunun küçük olması", "Denizlerin tuzlu olması", "Kıyıların yüksek olması", "Su geç ısınır, geç soğur."],
      ["Isı için hangisi doğrudur?", "Sıcaklık farkından dolayı aktarılan enerjidir", "Termometreyle ölçülür", "Maddede depolanan bir sıcaklık türüdür", "Birimi °C'dir", "Isı aktarılan enerjidir; birimi joule'dür."]],
    acik: [["Isı, sıcaklık ve iç enerji kavramlarını birer cümleyle tanımlayınız.", "Isı: sıcaklık farkı nedeniyle aktarılan enerji. Sıcaklık: taneciklerin ortalama kinetik enerjisinin ölçüsü. İç enerji: taneciklerin toplam enerjisi."],
      ["Aynı kaynaktan eşit ısı alan eşit kütleli su ve zeytinyağından hangisinin sıcaklığı daha çok artar? Açıklayınız.", "Zeytinyağının; öz ısısı sudan küçük olduğu için aynı ısıyla sıcaklığı daha çok artar."]] });
  K({ id: "fiz9e2", ad: "Hâl Değişimi, Isıl Denge ve Isı Aktarım Yolları",
    ozet: ["Hâl değişimi sırasında saf maddenin sıcaklığı sabit kalır; verilen ısı tanecikler arası bağları zayıflatır",
      "Q = m · L (L: erime ya da buharlaşma ısısı)",
      "Isıl denge: temas eden maddelerin sıcaklıkları eşitlenince ısı alışverişi durur",
      "Isı aktarım yolları: iletim (katılarda, temasla), konveksiyon / taşıma (akışkanlarda), ışıma (boşlukta da olur)",
      "İletim hızı; sıcaklık farkı ve kesit alanı arttıkça artar, kalınlık arttıkça azalır, maddenin cinsine bağlıdır"],
    anlatim: ["Buzu ısıttığımızda 0 °C'ye kadar sıcaklığı artar; erimeye başlayınca bütün buz eriyene kadar sıcaklık 0 °C'de kalır. Bu sürede alınan ısı, tanecikler arasındaki bağları zayıflatmak için kullanılır.",
      "Sıcak bir metal kaşık soğuk suya bırakıldığında kaşık soğur, su ısınır. Sıcaklıklar eşitlendiğinde ısıl dengeye ulaşılır.",
      "Tencerenin sapının ısınması iletim, kaynayan suyun dipten yukarı dolaşması konveksiyon, Güneş'in bizi ısıtması ışımadır. Işıma maddesel ortam gerektirmez.",
      "Isı yalıtımı; binalarda enerji tasarrufu sağlar. Termos, çift duvarı arasındaki boşluk ve parlak yüzeyleriyle üç aktarım yolunu da azaltır."],
    sorular: [["0 °C'deki 200 g buzun tamamını eritmek için kaç kalori ısı gerekir? (Buzun erime ısısı L = 80 cal/g)", "16 000 cal", "8000 cal", "1600 cal", "32 000 cal", "Q = m·L = 200·80 = 16 000 cal; erime sırasında sıcaklık 0 °C'de kalır."], ["80 °C'deki 100 g su ile 20 °C'deki 300 g su ısı yalıtımlı bir kapta karıştırılıyor. Denge sıcaklığı kaç °C olur?", "35 °C", "50 °C", "40 °C", "30 °C", "Alınan ısı = verilen ısı: 100·(80−T) = 300·(T−20) → T = 35 °C."], ["Bir metal çubuğun hem kesit alanı hem de boyu iki katına çıkarılırsa uçları arasındaki sıcaklık farkı aynı kaldığında ısı iletim hızı nasıl değişir?", "Değişmez", "İki katına çıkar", "Yarıya iner", "Dört katına çıkar", "İletim hızı alanla doğru, uzunlukla ters orantılıdır; ikisi birlikte iki katına çıkınca etkiler birbirini götürür."], ["Saf bir maddenin erimesi sırasında sıcaklığı için hangisi doğrudur?", "Sabit kalır", "Sürekli artar", "Sürekli azalır", "Önce azalır sonra artar", "Hâl değişimi süresince sıcaklık sabittir."],
      ["Güneş'ten Dünya'ya enerji hangi yolla ulaşır?", "Işıma", "İletim", "Konveksiyon", "Buharlaşma", "Işıma boşlukta da gerçekleşir."],
      ["Kaynayan suyun dipten yüzeye doğru dolaşarak ısınması hangi aktarım yoluna örnektir?", "Konveksiyon (taşıma)", "İletim", "Işıma", "Yoğuşma", "Akışkanlarda madde akışıyla ısı taşınır."],
      ["Bir duvardan ısı iletim hızını azaltmak için ne yapılmalıdır?", "Duvar kalınlığı artırılmalı ya da yalıtım malzemesi kullanılmalıdır", "İç ve dış sıcaklık farkı artırılmalıdır", "Duvar yüzey alanı büyütülmelidir", "Duvar metalden yapılmalıdır", "Kalınlık arttıkça iletim hızı azalır."],
      ["Isıl denge için hangisi doğrudur?", "Temas eden maddelerin sıcaklıkları eşitlenince ısı aktarımı durur", "Maddelerin ısıları eşitlenir", "Maddelerin iç enerjileri her zaman eşit olur", "Isı soğuk maddeden sıcağa akar", "Dengede eşitlenen sıcaklıktır."]],
    acik: [["Termosun ısı kaybını hangi yollarla azalttığını açıklayınız.", "Çift duvar arasındaki boşluk iletim ve konveksiyonu, parlak yüzeyler ışımayı azaltır; kapak da konveksiyonla kaybı önler."],
      ["Buzun erime grafiğinde sıcaklığın sabit kaldığı bölümü açıklayınız.", "Erime sırasında alınan ısı tanecikler arası bağları zayıflatmak için kullanılır; ortalama kinetik enerji değişmediği için sıcaklık sabit kalır."]] });
  // ---------- BİYOLOJİ: Hücre zarından madde geçişleri ----------
  K({ id: "bio9m", ad: "Hücre Zarından Madde Geçişleri",
    ozet: ["Hücre zarı seçici geçirgendir (akıcı mozaik zar modeli)",
      "Pasif taşıma (ATP harcanmaz): difüzyon, kolaylaştırılmış difüzyon, ozmoz; çok yoğundan az yoğuna",
      "Aktif taşıma: ATP harcanır, taşıyıcı protein kullanılır; az yoğundan çok yoğuna da olabilir",
      "Büyük moleküller: endositoz (fagositoz, pinositoz) ile alınır, ekzositoz ile dışarı atılır",
      "Hipertonik ortamda hücre su kaybeder (bitkide plazmoliz); hipotonik ortamda su alır (alyuvar patlayabilir: hemoliz)"],
    anlatim: ["Hücre zarı her maddeyi içeri almaz; küçük ve yağda çözünen moleküller kolay geçerken iyonlar ve büyük moleküller taşıyıcı proteinlere ihtiyaç duyar.",
      "Difüzyonda maddeler yoğunluk farkı ortadan kalkana kadar çok yoğun ortamdan az yoğun ortama geçer; enerji harcanmaz. Suyun seçici geçirgen zardan geçişine ozmoz denir.",
      "Aktif taşımada hücre ATP harcayarak maddeyi yoğunluk farkına karşı taşıyabilir. Örneğin kök hücreleri topraktan mineralleri bu yolla alır.",
      "Amip besinini fagositozla (hücre yutması), bazı hücreler sıvı damlacıklarını pinositozla alır. Salgı maddeleri ekzositozla dışarı verilir."],
    sorular: [["Eşit kütleli patates dilimleri farklı derişimli şeker çözeltilerinde bir süre bekletiliyor. Kütlesi değişmeyen dilim hangi tür çözeltidedir?", "İzotonik", "Hipertonik", "Hipotonik", "Saf su", "Derişim hücre içiyle eşitse net su geçişi olmaz, kütle değişmez."], ["Hücrede ATP üretimini durduran bir zehrin etkisiyle aşağıdaki taşıma türlerinden hangisi doğrudan durur?", "Aktif taşıma", "Basit difüzyon", "Ozmoz", "Kolaylaştırılmış difüzyon", "Aktif taşıma ATP gerektirir; diğerleri pasif taşımadır."], ["Kolaylaştırılmış difüzyonu basit difüzyondan ayıran özellik hangisidir?", "Kanal ya da taşıyıcı proteinlerin kullanılması", "ATP harcanması", "Maddenin az yoğundan çok yoğuna geçmesi", "Yalnızca suyun taşınması", "İkisi de pasiftir; kolaylaştırılmış difüzyonda zar proteinleri görev alır."], ["ATP harcanarak maddelerin az yoğun ortamdan çok yoğun ortama taşınmasına ne denir?", "Aktif taşıma", "Difüzyon", "Ozmoz", "Kolaylaştırılmış difüzyon", "Yoğunluk farkına karşı taşıma enerji gerektirir."],
      ["Suyun seçici geçirgen zardan geçişine ne ad verilir?", "Ozmoz", "Fagositoz", "Ekzositoz", "Aktif taşıma", "Ozmoz suyun difüzyonudur."],
      ["Çok tuzlu (hipertonik) suya konan bitki hücresinde ne gözlenir?", "Su kaybederek plazmoliz", "Su alarak patlama", "Hiçbir değişiklik olmaz", "Hücre duvarı erir", "Su, yoğunluğu fazla olan dış ortama geçer."],
      ["Amibin besini hücre zarıyla sararak içine alması hangi yolla olur?", "Fagositoz", "Pinositoz", "Ekzositoz", "Difüzyon", "Katı parçacıkların alınması fagositozdur."],
      ["Aşağıdakilerden hangisi pasif taşımanın özelliğidir?", "ATP harcanmaz", "Her zaman taşıyıcı protein gerekir", "Az yoğundan çok yoğuna olur", "Yalnızca büyük moleküllerde görülür", "Pasif taşımada enerji harcanmaz."]],
    acik: [["Saf suya konan alyuvar hücresinde ne olacağını nedeniyle açıklayınız.", "Saf su hipotoniktir; alyuvar ozmozla su alır, şişer ve patlayabilir (hemoliz)."],
      ["Difüzyon ile aktif taşımayı enerji ve yoğunluk farkı bakımından karşılaştırınız.", "Difüzyonda ATP harcanmaz, madde çok yoğundan az yoğuna geçer. Aktif taşımada ATP harcanır, madde yoğunluk farkına karşı da taşınabilir."]] });

  // ---------- KİMYA 9 (Maarif, KİM.9.2.1): Metalik Bağ — "Kimyasal Türler Arası Etkileşimler" ünitesine, İyonik ve Kovalent Bağ'dan sonra eklenir ----------
  K({ id: "kim9m", ad: "Metalik Bağ",
    ozet: ["Metal atomları değerlik elektronlarını ortaklaşa bir 'elektron denizi'ne bırakır ve katyon hâline gelir",
      "Metalik bağ: metal katyonları ile serbest (değerlik) elektronları arasındaki elektrostatik çekim",
      "Serbest elektronlar → metaller elektriği ve ısıyı iyi iletir",
      "Katyon katmanları kaysa da elektron denizi onları bir arada tutar → metaller tel ve levha hâline getirilebilir",
      "Aynı periyotta değerlik elektron sayısı arttıkça metalik bağ güçlenir: Na < Mg < Al",
      "Aynı grupta aşağı inildikçe atom büyür, metalik bağ zayıflar: Li > Na > K"],
    anlatim: ["Metal atomlarının değerlik elektron sayısı azdır ve bu elektronları kolayca verirler. Bir metal örgüsünde atomlar değerlik elektronlarını tek bir atoma değil, bütün örgüye bırakır. Böylece düzenli dizilmiş pozitif yüklü metal iyonları (katyonlar) ve aralarında serbestçe dolaşan elektronlardan oluşan bir yapı ortaya çıkar. Bu serbest elektronlara 'elektron denizi' denir.",
      "Katyonlar ile elektron denizi arasındaki elektrostatik çekime metalik bağ denir. Örneğin ₁₁Na (2, 8, 1) bir elektronunu elektron denizine verip Na⁺ olur; ₁₂Mg (2, 8, 2) iki elektron verip Mg²⁺ olur; ₁₃Al (2, 8, 3) üç elektron verip Al³⁺ olur. Değerlik elektron sayısı = katyonun yükü = denize verilen elektron sayısı.",
      "Metallerin pek çok özelliği bu modelle açıklanır. Serbest elektronlar hareket edebildiği için metaller elektriği ve ısıyı iyi iletir. Katyon katmanları birbiri üzerinde kaysa bile elektron denizi onları bir arada tuttuğu için metaller kırılmadan tel ve levha hâline getirilebilir (işlenebilirlik). Serbest elektronlar ışığı yansıttığı için metal yüzeyleri parlaktır.",
      "Metalik bağın kuvveti, denize verilen elektron sayısı arttıkça ve atom küçüldükçe artar. Aynı periyottaki Na, Mg ve Al'da değerlik elektron sayısı 1, 2, 3 olduğundan bağ kuvveti Na < Mg < Al sırasıyla artar; erime noktaları da bu sırayla yükselir. Aynı gruptaki Li, Na ve K'da aşağı inildikçe atom büyür, katyon ile elektronlar arasındaki çekim zayıflar; erime noktası Li > Na > K olur. Cıva ise metalik bağı zayıf olduğundan oda sıcaklığında sıvıdır."],
    sorular: [["Metalik bağ hangi tanecikler arasındaki çekim kuvvetidir?", "Metal katyonları ile serbest (değerlik) elektronları arasında", "Metal ve ametal iyonları arasında", "İki ametal atomunun ortak kullandığı elektronlar arasında", "Moleküller arasında", "Metal atomları değerlik elektronlarını elektron denizine bırakır; katyonlar ile bu elektronlar arasındaki çekim metalik bağdır."],
      ["Metallerin kırılmadan tel ve levha hâline getirilebilmesi nasıl açıklanır?", "Katyon katmanları kaysa da elektron denizinin onları bir arada tutmaya devam etmesiyle", "Metal atomlarının elektron almaya yatkın olmasıyla", "Metallerde serbest elektron bulunmamasıyla", "Metallerin iyonik bağ yapmasıyla", "Elektron denizi bütün örgüye yayıldığı için katmanlar kaydığında bağ kopmaz."],
      ["₁₂Mg atomu metal örgüsünde elektron denizine kaç elektron verir ve hangi iyon hâline gelir?", "2 elektron verir, Mg²⁺ olur", "1 elektron verir, Mg⁺ olur", "2 elektron alır, Mg²⁻ olur", "12 elektron verir, Mg¹²⁺ olur", "Mg: 2, 8, 2 → 2 değerlik elektronunu verir, Mg²⁺ olur."],
      ["₁₁Na, ₁₂Mg ve ₁₃Al aynı periyottadır. Metalik bağ kuvvetlerinin büyükten küçüğe sıralanışı hangisidir?", "Al > Mg > Na", "Na > Mg > Al", "Mg > Al > Na", "Üçünde de eşittir", "Değerlik elektron sayısı Na'da 1, Mg'da 2, Al'da 3'tür; elektron denizine verilen elektron arttıkça bağ güçlenir."],
      ["Li, Na ve K aynı grupta yukarıdan aşağıya sıralanır. Bu metallerin erime noktaları için hangisi doğrudur?", "Li > Na > K", "K > Na > Li", "Na > Li > K", "Üçünün erime noktası eşittir", "Grupta aşağı inildikçe atom büyür, katyon ile elektron denizi arasındaki çekim zayıflar; erime noktası düşer."],
      ["Metallerin elektriği iyi iletmesinin nedeni hangisidir?", "Örgüde serbestçe hareket edebilen elektronların bulunması", "Metallerin molekül yapılı olması", "Metal atomlarının elektron alarak anyon oluşturması", "Metallerde hidrojen bağı bulunması", "Elektron denizindeki serbest elektronlar elektrik yükünü taşır."],
      ["Oda sıcaklığında sıvı hâlde bulunan metal hangisidir?", "Cıva", "Demir", "Bakır", "Alüminyum", "Cıvanın metalik bağı zayıftır; oda sıcaklığında sıvıdır."]],
    acik: [["Elektron denizi modelini kullanarak metallerin a) elektriği iletmesini b) tel ve levha hâline getirilebilmesini açıklayınız.", "a) Metal atomları değerlik elektronlarını örgüye bırakır; bu serbest elektronlar hareket edebildiği için elektrik yükünü taşır. b) Katyon katmanları birbirinin üzerinden kaydığında da elektron denizi katyonları bir arada tutar; bağ kopmadığı için metal kırılmaz, biçim değiştirir."],
      ["₁₁Na ve ₁₃Al metallerinin elektron dizilimlerini yazınız. Hangisinin metalik bağının daha güçlü olduğunu gerekçesiyle açıklayınız.", "Na: 2, 8, 1; Al: 2, 8, 3. Al elektron denizine 3, Na 1 elektron verir; Al³⁺ katyonu ile daha çok sayıdaki serbest elektron arasındaki çekim daha güçlüdür. Bu yüzden Al'un metalik bağı daha güçlüdür (erime noktası da daha yüksektir)."]] });

  // ---------- MATEMATİK: 1. dönem 2. ortak yazılı (ülke geneli, 6 Ocak 2027) kapsamındaki MAT.9.2.1–9.2.3 (2026-12-27) ----------
  K({ id: "mat9rf", ad: "Doğrusal Referans Fonksiyon ve Dönüşümler",
    ozet: ["Doğrusal referans fonksiyon: f(x) = x; grafiği orijinden geçen, 45° eğimli doğru",
      "g(x) = a · f(x − r) + k: grafik r birim sağa (r < 0 ise sola), k birim yukarı (k < 0 ise aşağı) ötelenir",
      "|a| > 1 grafiği dikleştirir, 0 < |a| < 1 yatıklaştırır; a < 0 ise grafik x eksenine göre yansır (fonksiyon azalan olur)",
      "f(x) = x grafiği (0, 0)'dan geçer → g(x) = a · f(x − r) + k grafiği (r, k)'den geçer",
      "Açarak yazınca g(x) = a(x − r) + k = ax − ar + k: değişim oranı a'dır; a > 0 artan, a < 0 azalan"],
    anlatim: ["Bütün doğrusal fonksiyonlar tek bir \"ana\" fonksiyondan türetilebilir: f(x) = x. Bu fonksiyon her sayıyı kendisine eşler; grafiği (0, 0), (1, 1), (2, 2) noktalarından geçen doğrudur. Buna doğrusal referans fonksiyon denir.",
      "f(x − r) yazmak grafiği yatay ötelemektir: x yerine x − 3 yazılırsa her değer 3 birim sonra ortaya çıkar, yani grafik 3 birim sağa kayar (x + 3 yazılırsa sola). Sona + k eklemek her çıktıyı k kadar artırır, grafik k birim yukarı kayar. Başa gelen a çarpanı ise grafiği dikey olarak uzatır ya da kısaltır; a negatifse grafik x eksenine göre ters döner.",
      "Neden (r, k)? f(x) = x grafiği orijinden geçer. x = r yazınca g(r) = a · f(0) + k = k olur. Yani dönüşümden sonra orijin (r, k) noktasına taşınmıştır. Bu nokta, a ne olursa olsun grafiğin kesin geçtiği noktadır.",
      "Örnek: g(x) = 2 · f(x − 1) + 3 → g(x) = 2(x − 1) + 3 = 2x + 1. Değişim oranı 2 (artan), grafik (1, 3)'ten geçer, y eksenini (0, 1)'de keser. Sık yapılan hata: f(x − 1)'i \"1 birim sola\" sanmak. x − r sağa, x + r sola öteler."],
    sorular: [["f(x) = x fonksiyonunun grafiği 3 birim sağa ve 2 birim yukarı ötelenirse elde edilen g(x) hangisidir?", "g(x) = x − 1", "g(x) = x + 1", "g(x) = x − 5", "g(x) = x + 5", "g(x) = f(x − 3) + 2 = x − 3 + 2 = x − 1."],
      ["f(x) = x olmak üzere g(x) = 2 · f(x − 1) + 3 ise g(4) kaçtır?", "9", "11", "7", "6", "g(4) = 2 · f(3) + 3 = 2 · 3 + 3 = 9."],
      ["f(x) = x olmak üzere g(x) = −3 · f(x) + 6 fonksiyonu için hangisi doğrudur?", "Azalandır ve y eksenini (0, 6) noktasında keser.", "Artandır ve y eksenini (0, 6) noktasında keser.", "Azalandır ve y eksenini (0, −3) noktasında keser.", "Sabit fonksiyondur.", "g(x) = −3x + 6; a = −3 < 0 olduğundan azalan, g(0) = 6."],
      ["f(x) = x olmak üzere g(x) = a · f(x − r) + k grafiği a'nın her değeri için hangi noktadan geçer?", "(r, k)", "(−r, k)", "(k, r)", "(0, k)", "g(r) = a · f(0) + k = a · 0 + k = k olduğundan grafik (r, k)'den geçer."],
      ["f(x) = x olmak üzere g(x) = ½ · f(x + 4) − 1 grafiği x eksenini hangi apsisli noktada keser?", "−2", "2", "−6", "6", "½(x + 4) − 1 = 0 → x + 4 = 2 → x = −2."],
      ["f(x) = x grafiği x eksenine göre yansıtılıp 5 birim yukarı ötelenirse hangi fonksiyon elde edilir?", "g(x) = −x + 5", "g(x) = x − 5", "g(x) = −x − 5", "g(x) = 5x", "Yansıma: −f(x) = −x; 5 birim yukarı: −x + 5."],
      ["f(x) = x olmak üzere g(x) = 4 · f(x − 2) + 1 fonksiyonunun cebirsel ifadesi hangisidir?", "4x − 7", "4x − 1", "4x + 9", "4x − 9", "4(x − 2) + 1 = 4x − 8 + 1 = 4x − 7."]],
    acik: [["f(x) = x olmak üzere g(x) = −2 · f(x − 1) + 4 veriliyor. a) g artan mı, azalan mı? b) g'nin eksenleri kestiği noktaları bulunuz. c) Grafiğin (1, 4) noktasından geçtiğini gösteriniz.", "a) a = −2 < 0 olduğundan azalandır. b) g(x) = −2(x − 1) + 4 = −2x + 6. y ekseni: g(0) = 6 → (0, 6). x ekseni: −2x + 6 = 0 → x = 3 → (3, 0). c) g(1) = −2 · f(0) + 4 = 4 olduğundan (1, 4) grafiktedir."],
      ["Bir taksinin açılış ücreti 20 TL, kilometre başına ücreti 8 TL'dir. Ücreti veren fonksiyonu f(x) = x referans fonksiyonu yardımıyla yazınız ve referans fonksiyona hangi dönüşümlerin uygulandığını açıklayınız.", "g(x) = 8 · f(x) + 20 = 8x + 20 (x: km). f(x) = x grafiği dikey olarak 8 kat uzatılmış (dikleşmiş) ve 20 birim yukarı ötelenmiştir. Yatay öteleme yoktur (r = 0)."]] });
  K({ id: "mat9md", ad: "Mutlak Değer Fonksiyonu",
    ozet: ["|x| = x (x ≥ 0) ve |x| = −x (x < 0): mutlak değer fonksiyonu iki doğrusal parçadan oluşur",
      "m(x) = a|x − r| + k grafiği V biçimindedir; tepe noktası (r, k), simetri ekseni x = r",
      "a > 0: kollar yukarı, en küçük değer k; x < r'de azalan, x > r'de artan",
      "a < 0: kollar aşağı, en büyük değer k; x < r'de artan, x > r'de azalan",
      "|2x − 6| = 2|x − 3| gibi yazılarak tepe noktası bulunur; kolların eğimleri a ve −a'dır"],
    anlatim: ["Mutlak değer, bir sayının sıfıra uzaklığıdır; bu yüzden hiçbir zaman negatif olmaz. m(x) = |x| fonksiyonu x ≥ 0 iken m(x) = x, x < 0 iken m(x) = −x kuralıyla çalışır. Yani grafiği, doğrusal referans fonksiyonun sağ yarısı ile onun y eksenine göre yansımasının birleşimidir: orijinde köşesi olan bir V.",
      "Doğrusal fonksiyonlardaki dönüşümler burada da aynen geçerlidir (analoji): m(x) = a|x − r| + k grafiği |x| grafiğinin r birim sağa, k birim yukarı ötelenmiş, a ile uzatılmış hâlidir. Köşe (tepe) noktası orijinden (r, k)'ye taşınır ve grafik x = r doğrusuna göre simetriktir.",
      "a > 0 ise V yukarı açılır; fonksiyon tepe noktasında en küçük değeri k'yi alır, tepenin solunda azalan, sağında artandır. a < 0 ise V ters döner (Λ); fonksiyon en büyük değeri k'yi alır. Görüntü kümesi a > 0 için [k, ∞), a < 0 için (−∞, k]'dir.",
      "Örnek: m(x) = |x − 2| − 3. Tepe (2, −3), simetri ekseni x = 2. x ekseni: |x − 2| = 3 → x = 5 ya da x = −1. y ekseni: m(0) = 2 − 3 = −1. Sık yapılan hata: |x + 4| ifadesinde tepe noktasını x = 4 sanmak; x + 4 = 0 → x = −4'tür."],
    sorular: [["m(x) = |x − 3| + 2 fonksiyonunun grafiğinin tepe noktası hangisidir?", "(3, 2)", "(−3, 2)", "(3, −2)", "(2, 3)", "m(x) = a|x − r| + k'de tepe (r, k) = (3, 2)."],
      ["m(x) = −|x + 1| + 4 fonksiyonunun en büyük değeri kaçtır?", "4", "1", "−1", "En büyük değeri yoktur.", "a = −1 < 0, kollar aşağı; en büyük değer tepe noktasında k = 4'tür (x = −1'de)."],
      ["m(x) = |x| − 5 fonksiyonunun grafiği x eksenini hangi noktalarda keser?", "(−5, 0) ve (5, 0)", "Yalnızca (5, 0)", "(0, −5)", "x eksenini kesmez.", "|x| − 5 = 0 → |x| = 5 → x = 5 ya da x = −5."],
      ["m(x) = 2|x − 1| fonksiyonu hangi aralıkta azalandır?", "(−∞, 1)", "(1, ∞)", "(−1, ∞)", "Her yerde artandır.", "a = 2 > 0, tepe x = 1'de; tepenin solunda azalan, sağında artandır."],
      ["m(x) = |2x − 6| + 1 fonksiyonu için hangisi doğrudur?", "En küçük değeri 1'dir ve bu değeri x = 3'te alır.", "En küçük değeri 1'dir ve bu değeri x = −3'te alır.", "En küçük değeri −6'dır.", "En büyük değeri 1'dir.", "|2x − 6| = 2|x − 3|; tepe (3, 1), kollar yukarı → en küçük değer 1, x = 3'te."],
      ["m(x) = |x − 2| fonksiyonu x ≥ 2 için hangi doğrusal fonksiyona eşittir?", "x − 2", "2 − x", "x + 2", "−x − 2", "x ≥ 2 iken x − 2 ≥ 0 olduğundan |x − 2| = x − 2."],
      ["m(x) = |x + 4| − 3 ise m(−6) kaçtır?", "−1", "5", "−5", "1", "m(−6) = |−2| − 3 = 2 − 3 = −1."],
      ["m(x) = 3|x + 2| − 7 fonksiyonunun grafiğinin simetri ekseni hangisidir?", "x = −2", "x = 2", "x = −7", "x = 7", "x + 2 = 0 → x = −2; grafik tepe noktasından geçen x = −2 doğrusuna göre simetriktir."]],
    acik: [["m(x) = |x − 2| − 3 fonksiyonunun a) tepe noktasını ve simetri eksenini b) artan ve azalan olduğu aralıkları c) eksenleri kestiği noktaları d) görüntü kümesini bulunuz.", "a) Tepe (2, −3), simetri ekseni x = 2. b) (−∞, 2)'de azalan, (2, ∞)'da artan. c) x ekseni: |x − 2| = 3 → x = 5 ya da x = −1 → (5, 0), (−1, 0); y ekseni: m(0) = |−2| − 3 = −1 → (0, −1). d) [−3, ∞)."],
      ["m(x) = −2|x| + 6 fonksiyonunu parçalı (iki doğrusal fonksiyon) olarak yazınız; en büyük değerini ve x eksenini kestiği noktaları bulunuz.", "x ≥ 0 için m(x) = −2x + 6, x < 0 için m(x) = 2x + 6. a = −2 < 0 olduğundan en büyük değer tepe noktasında: m(0) = 6. x ekseni: −2|x| + 6 = 0 → |x| = 3 → (3, 0) ve (−3, 0)."]] });
  K({ id: "mat9de", ad: "Doğrusal Denklem ve Eşitsizlik Problemleri",
    ozet: ["Günlük hayattaki durum f(x) = ax + b ile modellenir: b başlangıç (sabit) değer, a birim başına değişim",
      "\"Eşit olur, tutar\" → denklem f(x) = c; \"en az, en çok, geçmesin, daha ucuz\" → eşitsizlik",
      "Eşitsizliğin iki tarafı negatif bir sayıyla çarpılır ya da bölünürse yön değişir",
      "İki seçeneği karşılaştırırken f(x) < g(x) çözülür; eşit oldukları nokta sınırdır",
      "Sonuç, durumun anlamına göre yorumlanır (adet, kişi, gün gibi niceliklerde tam sayı alınır)"],
    anlatim: ["Bir problemi çözmenin ilk adımı onu doğrusal bir fonksiyonla yazmaktır. Örneğin aylık 120 TL sabit ücreti olan ve GB başına 15 TL alan bir hattın faturası f(x) = 15x + 120'dir. \"Fatura 300 TL ise kaç GB kullanıldı?\" sorusu 15x + 120 = 300 denklemine, \"Fatura 300 TL'yi geçmesin\" koşulu 15x + 120 ≤ 300 eşitsizliğine dönüşür.",
      "Eşitsizlikler denklemler gibi çözülür; tek fark negatif sayıyla çarpma ya da bölmedir. 10 > 4 doğruyken iki tarafı −1 ile çarpınca −10 > −4 yanlış olur, doğrusu −10 < −4'tür. Bu yüzden −2x > −6 → x < 3 olur.",
      "İki seçeneği karşılaştırırken (iki spor salonu, iki kargo firması) her biri için fonksiyon yazılır. Önce eşit oldukları değer bulunur, sonra hangi tarafta hangisinin küçük olduğu eşitsizlikle belirlenir. Grafikte bu, iki doğrunun kesiştiği noktadır.",
      "Son adım sonucu yorumlamaktır: x > 10 çıkan bir \"giriş sayısı\" sorusunda en az 11 giriş gerekir; t ≤ 20 çıkan bir süre sorusunda en çok 20 dakikadır. Çözümü soruda yerine koyarak kontrol etmek hataları yakalar."],
    sorular: [["A spor salonu aylık 300 TL sabit ücret ve her giriş için 20 TL, B spor salonu yalnızca her giriş için 50 TL alıyor. Bir ayda en az kaç girişte A salonu daha ucuz olur?", "11", "10", "6", "15", "300 + 20x < 50x → 300 < 30x → x > 10. En az 11 giriş."],
      ["500 litrelik dolu bir depodan dakikada 15 litre su boşalıyor. Depodaki su 200 litrenin altına düşmemek koşuluyla en çok kaç dakika su boşaltılabilir?", "20", "21", "30", "15", "500 − 15t ≥ 200 → 15t ≤ 300 → t ≤ 20."],
      ["3x − 7 ≤ 2x + 5 eşitsizliğinin gerçek sayılardaki çözüm kümesi hangisidir?", "x ≤ 12", "x ≥ 12", "x ≤ −2", "x < 12", "3x − 2x ≤ 5 + 7 → x ≤ 12."],
      ["−2x + 8 > 2 eşitsizliğinin çözüm kümesi hangisidir?", "x < 3", "x > 3", "x < −3", "x > −3", "−2x > −6; iki taraf −2'ye bölününce yön değişir: x < 3."],
      ["Bir telefon hattı aylık 120 TL sabit ücret ve her GB için 15 TL alıyor. Faturası 300 TL gelen bir kişi kaç GB kullanmıştır?", "12", "20", "8", "18", "15x + 120 = 300 → 15x = 180 → x = 12."],
      ["Bir taksinin açılış ücreti 40 TL, kilometre başına ücreti 25 TL'dir. Ücretin 290 TL'yi geçmemesi için en çok kaç km yol gidilebilir?", "10", "11", "9", "12", "40 + 25x ≤ 290 → 25x ≤ 250 → x ≤ 10."],
      ["Ali'nin 400 TL'si var ve her hafta 50 TL biriktiriyor. Ayşe'nin 1200 TL'si var ve her hafta 30 TL harcıyor. Kaç hafta sonra paraları eşit olur?", "10", "8", "12", "20", "400 + 50x = 1200 − 30x → 80x = 800 → x = 10."]],
    acik: [["A kargo firması 50 TL sabit ücret ve kilogram başına 10 TL, B firması 20 TL sabit ücret ve kilogram başına 15 TL alıyor. a) Her iki firmanın ücretini veren fonksiyonları yazınız. b) Hangi kütlelerde A firması daha ucuzdur?", "a) A(x) = 10x + 50, B(x) = 15x + 20 (x: kg). b) 10x + 50 < 15x + 20 → 30 < 5x → x > 6. 6 kg'da ücretler eşittir (110 TL); 6 kg'dan ağır kargolarda A daha ucuzdur."],
      ["5 − 2x ≥ −7 eşitsizliğini çözünüz, çözüm kümesini aralık olarak yazınız ve bu eşitsizliği sağlayan doğal sayıların kaç tane olduğunu bulunuz.", "−2x ≥ −12 → (−2'ye bölünce yön değişir) x ≤ 6. Çözüm kümesi (−∞, 6]. Doğal sayılar: 0, 1, 2, 3, 4, 5, 6 → 7 tane."]] });
  // ---------- TÜRK DİLİ VE EDEBİYATI: Maarif 9 temaları (Sözün İnceliği, Anlam Arayışı) için eksik konular (2026-12-27) ----------
  K({ id: "ede9dn", ad: "Deneme ve Mülakat",
    ozet: ["Deneme: yazarın bir konudaki kişisel görüşlerini, kanıtlama kaygısı taşımadan, samimi bir dille anlattığı yazı",
      "Denemede yazar kendi kendine konuşur gibi yazar; öznel bir türdür, kesin yargılardan kaçınır",
      "Türün öncüsü Fransız yazar Montaigne'dir (Denemeler)",
      "Mülakat: bir sanatçı, yazar ya da uzmanın belli bir konudaki görüşlerini öğrenmek için yapılan soru-cevaplı görüşme",
      "Betimleme: bir varlığı, yeri ya da durumu ayırt edici özellikleriyle, okurun zihninde canlanacak biçimde anlatmak"],
    anlatim: ["\"Sözün İnceliği\" teması, dilin günlük kullanımdan farklı olarak inceltilip güzelleştirilerek kullanıldığı metinlere odaklanır. Günlük dilde amaç bilgiyi iletmektir; edebî dilde ise sözcüklerin çağrışımları, imgeler ve ses güzelliği de anlamın parçasıdır. Bir metinde ileti açıkça söylenebilir (açık ileti) ya da satır aralarına gizlenip okurun çıkarmasına bırakılabilir (örtük ileti).",
      "Deneme, yazarın herhangi bir konuda düşündüklerini kanıtlama zorunluluğu olmadan, içtenlikle anlattığı yazı türüdür. Yazar okuruyla sohbet eder gibi, \"bence\", \"bana öyle geliyor ki\" tavrıyla yazar; konuyu kesin sonuca bağlamaz. Bu yönüyle denemeyi, düşünceyi kanıtlarla savunan makaleden ayırırız. Türün Batı'daki öncüsü Montaigne'dir.",
      "Mülakat, tanınmış bir kişinin bir konudaki görüşlerini öğrenmek amacıyla yapılan görüşmedir ve genellikle soru-cevap biçiminde yazıya geçirilir. Mülakatta odak, görüşülen kişinin düşünceleridir. Bugün mülakatlar video ve ses kaydı gibi çok modlu biçimlerde de yayımlanır; dinlerken konuşanın vurgusu, sesi ve beden dili de anlamı etkiler.",
      "Bu temada yazma çalışması betimleyici bir paragraftır. İyi bir betimlemede genel izlenim verilir, ayırt edici ayrıntılar seçilir ve duyulara (görme, işitme, koku, dokunma, tat) seslenilir. Yazarken Türkçenin yazım ve noktalama kurallarına uyulur."],
    sorular: [["Aşağıdakilerden hangisi denemenin özelliklerinden biri değildir?", "Yazar, savunduğu düşünceyi bilimsel kanıtlarla ispatlamak zorundadır.", "Yazar, kişisel görüşlerini samimi bir dille anlatır.", "Yazar, okurla sohbet eder gibi yazar.", "Herhangi bir konu denemeye konu olabilir.", "Denemede kanıtlama kaygısı yoktur; düşünceyi kanıtlarla savunmak makalenin özelliğidir."],
      ["Deneme türünün Batı'daki öncüsü sayılan yazar kimdir?", "Montaigne", "Shakespeare", "La Fontaine", "Cervantes", "Türün adı Montaigne'in \"Denemeler\" (Essais) adlı eserinden gelir."],
      ["Bir sanatçının sanatı hakkındaki görüşlerini öğrenmek için onunla yapılan soru-cevaplı görüşmeye ne ad verilir?", "Mülakat", "Deneme", "Anı", "Biyografi", "Mülakatta görüşülen kişinin düşünceleri esastır ve soru-cevap biçiminde yazılır."],
      ["\"Bence insan, yalnız kaldığı anlarda kendine en çok yaklaşır. Belki de bu yüzden kalabalıklardan kaçarız.\" Bu sözlerin ait olabileceği türün en belirgin özelliği hangisidir?", "Yazarın kişisel görüşünü kesin yargıya varmadan dile getirmesi", "Bir olayın zaman sırasıyla anlatılması", "Bilimsel verilere dayanılması", "Bir kişinin hayatının anlatılması", "\"Bence\", \"belki de\" gibi ifadeler denemedeki öznel ve kesin yargıdan kaçınan tavrı gösterir."],
      ["Hangisi günlük dilden çok edebî dile örnektir?", "Akşam, ağır ağır kızıl bir şal gibi şehrin omuzlarına iniyordu.", "Otobüs saat yedide kalkıyor.", "Toplantı salonu ikinci kattadır.", "Bu ilacı günde iki kez alınız.", "Akşamın bir şala benzetilmesi imge ve çağrışım taşır; diğerleri yalnızca bilgi verir."],
      ["\"Küçük dükkân taze ekmek kokuyordu. Tezgâhın arkasındaki yaşlı fırıncının unlu bir önlüğü, kırışık elleri ve sıcacık bir gülümsemesi vardı.\" Bu metinde hangi anlatım biçimi kullanılmıştır?", "Betimleme", "Tartışma", "Açıklama", "Öyküleme", "Koku ve görüntü ayrıntılarıyla bir yer ve kişi zihinde canlandırılmıştır; olay anlatılmamıştır: betimleme."],
      ["Bir metinde iletinin doğrudan söylenmeyip okurun çıkarımına bırakılmasına ne denir?", "Örtük ileti", "Açık ileti", "Ana başlık", "Özet", "Satır aralarından çıkarılan iletiye örtük ileti denir."]],
    acik: [["Deneme ile makale arasındaki temel farkı bir örnekle açıklayınız.", "Denemede yazar kişisel görüşlerini kanıtlama kaygısı olmadan, samimi ve öznel bir dille anlatır (ör. \"Bence kitap okumak bir yolculuktur…\"). Makalede ise yazar bir düşünceyi bilgi, veri ve kanıtlarla savunur (ör. araştırma sonuçlarıyla okuma alışkanlığının başarıya etkisini göstermek)."],
      ["Okulunuzun bahçesini anlatan, en az üç duyuya seslenen kısa bir betimleme paragrafı yazınız.", "Örnek: \"Sabahın serinliğinde okul bahçesi, ıslak toprak kokusuyla uyanırdı. Çınarların geniş yaprakları rüzgârla hışırdar, bankların soğuk demirine dokununca insan ürperirdi. Zil çalınca bahçe birden kahkahalar ve koşuşturmalarla dolardı.\" (Koku, işitme, dokunma ve görme duyularına seslenilmiş; ayırt edici ayrıntılar seçilmiştir.)"]] });
  K({ id: "ede9an", ad: "Hikâye ve Anı: Metinde Anlam",
    ozet: ["Konu: metinde üzerinde durulan olay, durum ya da düşünce; tema: konunun soyut özü (sevgi, yalnızlık, vefa…)",
      "Ana düşünce: yazarın okura asıl iletmek istediği mesaj; yardımcı düşünceler ana düşünceyi destekler",
      "Ana duygu: metne hâkim olan duygu (özlem, sevinç, hüzün…)",
      "Anı (hatıra): yazarın yaşadığı ya da tanık olduğu gerçek olayları üzerinden zaman geçtikten sonra anlattığı tür",
      "Hikâye kurmacadır; anı ise gerçek olaylara dayanır ve genellikle 1. kişi ağzından anlatılır"],
    anlatim: ["\"Anlam Arayışı\" temasında bir metnin ne söylediğini katman katman çözeriz. Önce konuyu (metin neyi anlatıyor?), sonra temayı (bu konu hangi evrensel değere bağlanıyor?), en sonda ana düşünceyi (yazar bize ne demek istiyor?) buluruz. Örneğin bir köy öğretmeninin kar fırtınasında okula gidişini anlatan bir hikâyede konu bu yolculuk, tema fedakârlık, ana düşünce \"Öğretmenlik, zorluklara rağmen sürdürülen bir adanmışlıktır.\" olabilir.",
      "Ana düşünce çoğu zaman açıkça yazılmaz; olayların gidişinden, kahramanın değişiminden ve sonuçtan çıkarılır. Yardımcı düşünceler ana düşünceyi açıklayan, destekleyen ayrıntılardır. Metne hâkim olan duygu (ana duygu) ile yazarın konuya bakışı (yazarın tutumu: eleştirel, övgücü, alaycı, tarafsız) de anlamın parçasıdır.",
      "Anı, yazarın kendi yaşadığı ya da tanık olduğu olayları, aradan zaman geçtikten sonra hatırlayarak yazdığı türdür. Olaylar ve kişiler gerçektir; anlatım genellikle birinci kişiyle yapılır. Günlükten farkı, günlüğün olaylar yaşandığı gün tarih atılarak yazılmasıdır. Hikâyede ise olay ve kişiler gerçeğe benzese de kurmacadır.",
      "Bir metnin yazılış amacını da sorarız: bilgi vermek mi, duygulandırmak mı, düşündürmek mi, eğlendirmek mi? Yazar-metin ilişkisi açısından anıda yazar ile anlatıcı aynı kişidir; hikâyede ise anlatıcı yazarın yarattığı bir kişi olabilir."],
    sorular: [["Aşağıdakilerden hangisi anının özelliklerinden biri değildir?", "Olay ve kişiler tamamen hayal ürünüdür.", "Yazar yaşadığı ya da tanık olduğu olayları anlatır.", "Olaylar üzerinden zaman geçtikten sonra yazılır.", "Genellikle birinci kişi ağzından anlatılır.", "Anı gerçek olaylara dayanır; hayal ürünü olay ve kişiler kurmaca türlerin (hikâye, roman) özelliğidir."],
      ["Anıyı günlükten ayıran özellik hangisidir?", "Günlük olayların yaşandığı gün tarih atılarak yazılır, anı ise aradan zaman geçtikten sonra yazılır.", "Günlükte gerçek olaylar, anıda hayal ürünü olaylar anlatılır.", "Anıda birinci kişi, günlükte üçüncü kişi anlatım kullanılır.", "Günlük yalnızca şiir biçiminde yazılır.", "İkisi de gerçek olaylara dayanır; fark yazılış zamanındadır."],
      ["\"Dedem her sabah bahçedeki incir ağacını sular, 'Ağaç da insan gibidir, ilgi görmezse küser.' derdi. Yıllar sonra o ağacın gölgesinde otururken dedemin sözlerini daha iyi anladım: Sevgi, emek isteyen bir bakımdır.\" Bu metnin ana düşüncesi hangisidir?", "Sevgi, emek ve ilgiyle büyür.", "İncir ağaçları her sabah sulanmalıdır.", "Dedeler torunlarına bahçe bırakır.", "Ağaçların gölgesinde oturmak dinlendiricidir.", "Metin, ağaç örneğinden yola çıkarak sevginin emek ve ilgi istediğini vurgular; son cümle ana düşünceyi verir."],
      ["\"Dedem her sabah bahçedeki incir ağacını sular, 'Ağaç da insan gibidir, ilgi görmezse küser.' derdi. Yıllar sonra o ağacın gölgesinde otururken dedemin sözlerini daha iyi anladım.\" Bu metne hâkim olan duygu hangisidir?", "Özlem ve sevgi", "Öfke", "Korku", "Kıskançlık", "Anlatıcı, dedesini ve sözlerini sevgiyle, özlemle hatırlar."],
      ["Bir metinde \"konu\" ile \"tema\" arasındaki ilişki için hangisi doğrudur?", "Tema, konunun soyut özüdür; aynı tema farklı konularla işlenebilir.", "Konu ve tema her zaman aynı sözcükle ifade edilir.", "Tema, metindeki kişilerin adlarıdır.", "Konu yalnızca şiirde, tema yalnızca hikâyede bulunur.", "Ör. bir göç hikâyesinin konusu bir ailenin şehre taşınması, teması ise yurt özlemi olabilir."],
      ["Hangisi bir metinde yazarın tutumunu belirlemeye yönelik bir sorudur?", "Yazar anlattığı duruma eleştirel mi, övgücü mü bakıyor?", "Metin kaç paragraftan oluşuyor?", "Metinde kaç kişi var?", "Metin hangi yıl basıldı?", "Yazarın tutumu, konuya bakış açısıdır: eleştirel, övgücü, alaycı, tarafsız vb."],
      ["Hikâye ile anı arasındaki temel fark hangisidir?", "Hikâye kurmacadır, anı gerçek yaşantılara dayanır.", "Hikâyede olay yoktur, anıda olay vardır.", "Anı yalnızca şiirle yazılır.", "Hikâyede kişi bulunmaz.", "İkisinde de olay ve kişi vardır; anı gerçeğe, hikâye kurmacaya dayanır."]],
    acik: [["Konu, tema ve ana düşünce kavramlarını, bir göç hikâyesi örneği üzerinden açıklayınız.", "Konu: Bir ailenin köyünden büyük şehre taşınması ve yeni hayata alışma çabası. Tema: Yurt (memleket) özlemi / aidiyet. Ana düşünce: \"İnsan nereye giderse gitsin, köklerini ve geldiği yeri içinde taşır.\" Konu somut olay, tema onun soyut özü, ana düşünce ise yazarın iletmek istediği mesajdır."],
      ["Anıyı hikâyeden ve günlükten ayıran özellikleri yazınız.", "Anı, yazarın yaşadığı ya da tanık olduğu gerçek olayların aradan zaman geçtikten sonra yazılmasıdır. Hikâyeden farkı: hikâye kurmacadır, anı gerçektir. Günlükten farkı: günlük olayların yaşandığı gün tarih atılarak yazılır, anı ise sonradan hatırlanarak yazılır."]] });
  K({ id: "ede9yn", ad: "Yazım ve Noktalama Kuralları",
    ozet: ["Bağlaç olan \"de/da\" ve \"ki\" ayrı yazılır (Sen de gel. Duydum ki…); bulunma eki \"-de/-da\" ve sıfat yapan \"-ki\" bitişiktir (evde, evdeki)",
      "Soru eki \"mi\" ayrı yazılır, kişi ekleri ona bitişir: Geliyor musun?",
      "\"her şey\", \"bir şey\" ayrı; \"birçok\", \"birkaç\", \"hiçbir\" bitişik yazılır; sayılar ayrı yazılır: on beş",
      "Özel adlara gelen çekim ekleri kesme işaretiyle ayrılır (Ankara'ya); kurum adlarına gelen ekler ayrılmaz (Türk Dil Kurumuna)",
      "Virgül: hitaptan sonra, eş görevli sözcükler arasında; iki nokta: açıklama ve örnekten önce; noktalı virgül: ögeleri virgüllü sıralı cümleler arasında"],
    anlatim: ["Yazılı anlatımda anlamın doğru iletilmesi yazım ve noktalama kurallarına bağlıdır; bu kuralların kaynağı, Türk Dil Kurumunun hazırladığı Yazım Kılavuzu'dur. Her temada yazma çalışmasının değerlendirilmesinde \"kural uygulama\" ayrıca puanlanır.",
      "En sık karışan yazımlar: Bağlaç olan \"de/da\" ayrı yazılır ve cümleden çıkarılınca anlam bozulmaz (\"Ben de geldim.\"); ek olan \"-de/-da\" bitişiktir (\"Okulda kaldım.\"). Bağlaç olan \"ki\" ayrı (\"Biliyorum ki başaracaksın.\"), sıfat yapan \"-ki\" bitişiktir (\"masadaki kitap\"); \"belki, sanki, çünkü, oysaki, mademki\" kalıplaşmış olduğu için bitişiktir. Soru eki \"mi\" her zaman ayrı yazılır.",
      "Büyük harf: cümle başı, kişi ve yer adları, kurum adları büyük harfle başlar. Gün ve ay adları cümle içinde küçük yazılır (\"pazartesi günü\"), belirli bir tarih bildirdiğinde büyük başlar (\"29 Ekim 1923\"). Özel adlara gelen çekim ekleri kesmeyle ayrılır (\"Atatürk'ün, İzmir'de, TDK'nin\"); kurum ve kuruluş adlarına gelen ekler ayrılmaz (\"Millî Eğitim Bakanlığına\").",
      "Noktalama: Virgül hitaptan sonra (\"Arkadaşlar, başlıyoruz.\"), sıralanan eş görevli sözcükler arasında ve \"evet, hayır, peki\" sözcüklerinden sonra konur. İki nokta, açıklama yapılacak ya da örnek verilecek cümlenin sonuna konur. Noktalı virgül, ögeleri arasında virgül bulunan sıralı cümleleri ayırır. Üç nokta tamamlanmamış cümlenin sonuna, soru işareti soru bildiren cümlenin sonuna konur."],
    sorular: [["Hangi cümlede \"de\" yazımı yanlıştır?", "Kardeşimde bu kitabı okumak istiyor.", "Sen de bizimle gel.", "Kitabı masada bıraktım.", "O da sınava hazırlanıyor.", "\"Kardeşim de\" olmalı: bağlaçtır, çıkarılınca anlam bozulmaz, ayrı yazılır."],
      ["Hangi cümlede \"ki\" yazımı doğrudur?", "Bahçedeki çiçekler açmış.", "Bahçe deki çiçekler açmış.", "Duydumki sınav ertelenmiş.", "Bel ki yarın gelir.", "Sıfat yapan -ki bitişik (bahçedeki); bağlaç ki ayrı (Duydum ki); belki kalıplaşmıştır, bitişik yazılır."],
      ["Hangi cümlede soru eki doğru yazılmıştır?", "Yarın bize gelecek misin?", "Yarın bize gelecekmisin?", "Yarın bize gelecek mi sin?", "Yarın bize gelecekmi sin?", "Soru eki ayrı yazılır, kişi eki ona bitişir: misin."],
      ["Hangisinin yazımı yanlıştır?", "herşey", "birçok", "hiçbir", "bir şey", "\"her şey\" ayrı yazılır; birçok ve hiçbir bitişik, bir şey ayrıdır."],
      ["Hangi cümlede kesme işareti yanlış kullanılmıştır?", "Raporu Türk Dil Kurumu'na gönderdik.", "Tatilde Trabzon'a gittik.", "Atatürk'ün sözleri panoya asıldı.", "TDK'nin sitesinden baktım.", "Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmaz: Türk Dil Kurumuna."],
      ["\"Sevgili öğrenciler ( ) bugün yeni bir konuya başlıyoruz.\" cümlesinde ayraçla gösterilen yere hangi noktalama işareti gelmelidir?", "Virgül", "İki nokta", "Noktalı virgül", "Soru işareti", "Hitap sözcüklerinden sonra virgül konur."],
      ["\"Çantama şunları koydum ( ) defter, kalem, silgi ve cetvel.\" cümlesinde ayraçla gösterilen yere hangi işaret gelmelidir?", "İki nokta", "Virgül", "Noktalı virgül", "Üç nokta", "Örnek ya da açıklama verilecek cümlenin sonuna iki nokta konur."],
      ["Hangi cümlede büyük harf kullanımı yanlıştır?", "Okulumuz Eylül ayında açıldı.", "Cumhuriyet 29 Ekim 1923'te ilan edildi.", "Pazartesi günü sınavımız var.", "Ankara'ya trenle gittik.", "Ay adları belirli bir tarih bildirmiyorsa cümle içinde küçük yazılır: eylül ayında. Cümle başındaki Pazartesi ise büyük harfle başlar."]],
    acik: [["\"de/da\" bağlacı ile \"-de/-da\" ekinin yazımını birer örnek cümleyle açıklayınız ve ikisini nasıl ayırt edeceğinizi yazınız.", "Bağlaç: \"Ben de geleceğim.\" (ayrı yazılır). Ek: \"Evde kaldım.\" (bitişik yazılır). Ayırt etme: Cümleden çıkarıldığında anlam bozulmuyorsa (Ben geleceğim) bağlaçtır, ayrı yazılır; çıkarılınca anlam bozuluyorsa (Ev kaldım) ektir, bitişik yazılır."],
      ["Aşağıdaki cümledeki yazım ve noktalama yanlışlarını düzeltiniz: \"ahmet bey dün istanbul'dan geldi herkeste onu karşılamaya gitti\"", "\"Ahmet Bey dün İstanbul'dan geldi, herkes de onu karşılamaya gitti.\" Cümle başı ve özel adlar (Ahmet Bey, İstanbul) büyük harfle başlar; sıralı cümleler arasına virgül konur; bağlaç olan \"de\" ayrı yazılır; cümle sonuna nokta konur."]] });

  const DUZEN = {
    fizik: [
      ["f9u1", "1. Ünite: Fizik Bilimi ve Kariyer Keşfi", 1, ["fiz1k1"]],
      ["f9u2", "2. Ünite: Kuvvet ve Hareket", 1, ["fiz2k1"]],
      ["f9u3", "3. Ünite: Akışkanlar", 2, ["fiz3k1"]],
      ["f9u4", "4. Ünite: Enerji", 2, ["fiz9e1", "fiz9e2"]]
    ],
    biyoloji: [
      ["b9t1", "1. Tema: Yaşam (Yaşam Bilimi, Sınıflandırma ve Biyoçeşitlilik)", 1, ["bio1k1", "bio3k1"]],
      ["b9t2", "2. Tema: Organizasyon (Hücre ve Madde Geçişleri)", 2, ["bio2k1", "bio9m"]]
    ],
    edebiyat: [
      ["e9t1", "1. Tema: Sözün İnceliği", 1, ["ede9dn", "ede2k2", "ede1k2", "ede9yn"]],
      ["e9t2", "2. Tema: Anlam Arayışı", 1, ["ede9an", "ede4k2"]],
      ["e9t3", "3. Tema: Anlamın Yapı Taşları", 2, ["ede3k1", "ede2k1", "ede4k1"]],
      ["e9t4", "4. Tema: Dilin Zenginliği", 2, ["ede5k2", "ede1k1", "ede5k1"]]
    ],
    tarih: [
      ["t9u1", "1. Ünite: Geçmişin İnşa Sürecinde Tarih", 1, ["tar1k1"]],
      ["t9u2", "2. Ünite: Eski Çağ Medeniyetleri", 1, ["tar2k1"]],
      ["t9u3", "3. Ünite: Orta Çağ Medeniyetleri", 2, ["tar3k1"]]
    ]
  };

  const cikan = [];
  for (const [ders, uniteler] of Object.entries(DUZEN)) {
    const D = I[ders]; if (!D) continue;
    const eski = {}; for (const u of D.uniteler || []) for (const k of u.konular || []) eski[k.id] = k;
    const kul = new Set();
    D.uniteler = uniteler.map(([id, ad, donem, liste]) => ({ id, ad, donem, konular: liste.map((x) => {
      const [kid, yeniAd] = Array.isArray(x) ? x : [x, null]; const k = eski[kid] || Y[kid]; if (!k) return null;
      if (yeniAd) k.ad = yeniAd; kul.add(kid); return k; }).filter(Boolean) })).filter((u) => u.konular.length);
    for (const kid of Object.keys(eski)) if (!kul.has(kid)) cikan.push(kid);
  }
  // Metalik Bağ (kim9m), İyonik ve Kovalent Bağ konusunun hemen arkasına
  if (I.kimya) for (const u of I.kimya.uniteler || []) { const i = u.konular.findIndex((k) => k.id === "kim3k1"); if (i >= 0 && !u.konular.some((k) => k.id === "kim9m")) u.konular.splice(i + 1, 0, Y.kim9m); }
  // Matematik: MAT.9.2.1–9.2.3 konuları Doğrusal Fonksiyonlar'ın arkasına
  if (I.matematik) for (const u of I.matematik.uniteler || []) { const i = u.konular.findIndex((k) => k.id === "mat2k2"); if (i >= 0 && !u.konular.some((k) => k.id === "mat9rf")) u.konular.splice(i + 1, 0, Y.mat9rf, Y.mat9md, Y.mat9de); }
  window.MAARIF_DUZEN = { cikan, yeni: Object.keys(Y) };
})();
