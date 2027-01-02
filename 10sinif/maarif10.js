// 🧭 10. sınıf — Türkiye Yüzyılı Maarif Modeli düzeltmeleri (2026-2027). Başka sınıfa ait konular çıkarılır, eksik konular eklenir.
(function () {
  if (!window.ICERIK) return;
  const I = window.ICERIK;
  const yap = (k) => ({ id: k.id, ad: k.ad, ozet: k.ozet || [], anlatim: k.anlatim || [], kelimeler: [],
    sorular: (k.sorular || []).map(([soru, d, y1, y2, y3, cozum]) => ({ soru, secenekler: [d, y1, y2, y3], dogru: 0, cozum: cozum || "" })),
    acik: (k.acik || []).map(([soru, cevap]) => ({ soru, cevap })), ornekler: [], hatalar: [] });
  const Y = {}; const K = (k) => { Y[k.id] = yap(k); };
  // ---------- DİN KÜLTÜRÜ 10 (Maarif): İslam'da Varlık ve Bilgi · Allah'ı Tanımak · İslam'ın Evrensel Mesajları · Din, Çevre ve Teknoloji · İslam Düşüncesinde Yorumlar ----------
  K({ id: "din10a", ad: "İslam'da Varlık ve Bilgi",
    ozet: ["İslam'a göre varlık, yaratan (Allah) ve yaratılan (âlem) olarak ikiye ayrılır",
      "Bilgi kaynakları: duyular, akıl, vahiy ve sezgi (ilham)",
      "Kur'an-ı Kerim insanı düşünmeye, araştırmaya ve bilgi edinmeye çağırır; ilk inen ayetler 'Oku!' emriyle başlar",
      "Akıl ve vahiy birbirini tamamlar; akıl vahyi anlamanın aracıdır",
      "İslam medeniyetinde bilim ve düşünce gelişmiştir (Beytü'l-Hikme, medreseler)"],
    anlatim: ["İslam düşüncesinde var olan her şey ya Allah'tır ya da Allah'ın yarattığıdır. Evren, insan ve bütün canlılar yaratılmıştır; bu yaratılışın düzeni insanı düşünmeye yöneltir.",
      "İnsan bilgiye duyuları, aklı ve vahiy yoluyla ulaşır. Duyular dış dünyayı tanımamızı, akıl çıkarım yapmamızı, vahiy ise duyu ve aklın tek başına ulaşamayacağı konularda yol göstermeyi sağlar.",
      "Kur'an'ın ilk inen ayetlerinin 'Oku!' emriyle başlaması, İslam'da bilgiye verilen önemi gösterir. Müslüman bilginler tıp, matematik, astronomi gibi alanlarda önemli çalışmalar yapmıştır."],
    sorular: [["Duyularla algılanamayan, bilgisine ancak vahiy yoluyla ulaşılabilen varlık alanına ne ad verilir?", "Gayb âlemi", "Şehadet âlemi", "Fıtrat", "Mizan", "Şehadet âlemi duyularla algılanan, gayb âlemi algılanamayan alandır."], ["Evrendeki düzen ve amaçlılıktan yola çıkarak bir yaratıcının varlığına ulaşma çabası hangi bilgi kaynağına dayanır?", "Akıl", "Duyular", "Sezgi", "Taklit", "Gaye ve nizam delili akli bir çıkarımdır."], ["Kur'an-ı Kerim'in ilk inen ayetleri hangi emirle başlar?", "Oku!", "Namaz kıl!", "Oruç tut!", "Hicret et!", "Alak suresinin ilk ayetleri 'Oku!' emriyle başlar."],
      ["İslam düşüncesinde bilgi kaynakları arasında sayılmayan hangisidir?", "Batıl inançlar", "Duyular", "Akıl", "Vahiy", "Batıl inançlar bilgi kaynağı değildir."],
      ["İslam'a göre varlık hangi iki kısma ayrılır?", "Yaratan ve yaratılan", "Canlı ve cansız", "Görünen ve hayalî", "Eski ve yeni", "Allah yaratandır; âlem yaratılandır."],
      ["Akıl ile vahiy ilişkisi için hangisi doğrudur?", "Birbirini tamamlar", "Birbirine tamamen zıttır", "Akıl vahyi gereksiz kılar", "Vahiy aklı kullanmayı yasaklar", "Akıl vahyi anlamanın aracıdır."],
      ["Abbasiler döneminde Bağdat'ta kurulan, çeviri ve bilim merkezi olarak bilinen kurum hangisidir?", "Beytü'l-Hikme", "Nizamiye Medresesi", "Darülfünun", "Süleymaniye Külliyesi", "Beytü'l-Hikme bir bilim ve çeviri merkezidir."],
      ["Kur'an'da insanın çevresindeki varlıklar üzerinde düşünmeye çağrılması ve sık sık \"Hiç akıl erdirmez misiniz?\" diye sorulması neyi teşvik eder?", "Aklı kullanmayı ve düşünmeyi", "Yalnızca ezberlemeyi", "Soru sormaktan kaçınmayı", "Gelenekleri sorgusuz sürdürmeyi", "Kur'an insanı evrendeki düzen üzerinde düşünmeye ve aklını kullanmaya çağırır."],
      ["Aşağıdakilerden hangisi duyularla algılanabilen şehadet âlemine örnektir?", "Dağlar ve denizler", "Melekler", "Ahiret", "Cennet", "Şehadet âlemi gözle görülüp duyularla algılanan varlıklardır; melekler, ahiret ve cennet gayb âlemine aittir."],
      ["Peygamberlere Allah tarafından bildirilen, yanılma ihtimali olmayan bilgi kaynağı hangisidir?", "Vahiy", "Duyular", "Sezgi", "Deneyim", "Vahiy, Allah'ın peygamberlerine bildirdiği bilgidir."],
      ["Tıp alanındaki \"El-Kânûn fi't-Tıb\" adlı eseri Batı'da yüzyıllarca ders kitabı olarak okutulan İslam bilgini kimdir?", "İbn Sina", "Farabi", "Gazali", "Harezmi", "El-Kânûn fi't-Tıb İbn Sina'nın eseridir."],
      ["Cebir alanındaki çalışmalarıyla tanınan ve Bağdat'taki Beytü'l-Hikme'de çalışmış bilgin kimdir?", "Harezmi", "İbn Sina", "Biruni", "Uluğ Bey", "Harezmi, cebirin kurucularından sayılır ve Beytü'l-Hikme'de çalışmıştır."],
      ["İslam'a göre akıl ve duyular için hangisi doğrudur?", "Bilgi edinmenin araçlarıdır ama sınırlıdırlar.", "Her konuda yanılmaz bilgi verirler.", "Dinî bilgiyle hiçbir ilgileri yoktur.", "Kullanılmaları dinen yasaklanmıştır.", "Akıl ve duyular bilgi kaynağıdır; gayb gibi alanlarda sınırlıdırlar, bu yüzden vahiyle tamamlanırlar."]
    ],
    acik: [["İslam'da bilgi kaynaklarını sayarak birini örnekle açıklayınız.", "Duyular, akıl, vahiy ve sezgi. Örneğin akıl, evrendeki düzenden bir yaratıcının varlığına çıkarım yapmamızı sağlar."]] });
  K({ id: "din10d", ad: "Din, Çevre ve Teknoloji",
    ozet: ["İslam'a göre insan yeryüzünün sorumlu bir varlığıdır; doğa insana emanettir",
      "İsraf yasaklanmıştır; su, toprak ve kaynakları korumak dinî ve ahlaki bir sorumluluktur",
      "Canlılara merhamet ve onların haklarını gözetmek İslam ahlakının gereğidir",
      "Teknoloji iyi amaçlarla kullanıldığında insanlığa fayda sağlar; dijital ortamda da doğruluk, mahremiyete saygı ve kul hakkı geçerlidir",
      "Bilim ve teknolojinin etik sınırları: insan onuru, canlı hakları ve topluma zarar vermemek"],
    anlatim: ["Kur'an, evrendeki düzene ve dengeye dikkat çeker ve insanı bu dengeyi bozmamaya çağırır. Doğal kaynakları gereğinden fazla tüketmek israftır; israf ise dinen hoş karşılanmaz.",
      "Hz. Muhammed (s.a.v.) bol suyun yanında bile abdest alırken suyu israf etmemeyi öğütlemiş, ağaç dikmeyi teşvik etmiştir. Hayvanlara eziyet etmek kınanmıştır.",
      "Teknoloji kendi başına iyi ya da kötü değildir; onu kullanan kişinin niyeti ve davranışı belirleyicidir. Sosyal medyada yalan haber yaymamak, başkalarının mahremiyetine saygı duymak ve kimsenin hakkını yememek dijital çağda da geçerli ahlaki ilkelerdir."],
    sorular: [["Kur'an'da evrendeki ölçü ve dengeyi ifade eden, insanın bozmaması istenen kavram hangisidir?", "Mizan", "Tevekkül", "Kader", "İhlas", "Rahman suresinde ölçünün (mizan) bozulmaması istenir."], ["İnsanın yeryüzünde sorumluluk yüklenmiş bir varlık olarak 'halife' kılınması aşağıdakilerden hangisini gerektirir?", "Doğayı koruyarak ve adaletle kullanmayı", "Doğal kaynakları sınırsız tüketmeyi", "Diğer canlıların haklarını gözetmemeyi", "Teknolojiden tamamen uzak durmayı", "Halifelik, emaneti koruma sorumluluğudur."], ["İslam'a göre doğal kaynakların gereğinden fazla tüketilmesi hangi kavramla ifade edilir?", "İsraf", "Tevekkül", "Kanaat", "İhlas", "İsraf dinen hoş karşılanmaz."],
      ["İslam'a göre doğa ile insan ilişkisini en iyi anlatan ifade hangisidir?", "Doğa insana verilmiş bir emanettir", "Doğa sınırsızca tüketilebilir", "Doğanın korunması yalnızca devletin görevidir", "Doğa ile din arasında ilişki yoktur", "İnsan emaneti korumakla sorumludur."],
      ["Dijital ortamda başkasının fotoğrafını izinsiz paylaşmak hangi ilkeye aykırıdır?", "Mahremiyete saygı ve kul hakkı", "Cömertlik", "Tevekkül", "Sabır", "İzinsiz paylaşım mahremiyeti ihlal eder."],
      ["Teknoloji için hangisi doğrudur?", "Kullanım amacına göre fayda ya da zarar getirebilir", "Her zaman zararlıdır", "Dinî açıdan her türlü kullanımı yasaktır", "Ahlakla hiçbir ilgisi yoktur", "Belirleyici olan kullanım amacıdır."],
      ["Hz. Muhammed'in akan bir nehrin kenarında bile suyu israf etmemeyi öğütlemesi hangi değeri vurgular?", "Kaynakları korumak ve israftan kaçınmak", "Temizliği terk etmek", "Yalnızca az su içmek", "Abdesti kısaltmak", "Bol olan kaynak da israf edilmemelidir."]],
    acik: [["Çevreyi korumak için dinî ve ahlaki açıdan yapılabilecek üç davranış yazınız.", "Suyu ve enerjiyi israf etmemek, ağaç dikmek, çöpleri ayrıştırmak, hayvanlara merhametli davranmak."]] });
  K({ id: "din10e", ad: "İslam Düşüncesinde İtikadi, Siyasi ve Fıkhi Yorumlar",
    ozet: ["Yorum farklılıklarının nedenleri: ayet ve hadislerin farklı anlaşılması, coğrafi-kültürel farklar, siyasi olaylar",
      "İtikadi mezhepler (inanç konularında): Maturidilik ve Eş'arilik (Ehl-i sünnet), Mutezile",
      "Siyasi yorumlar: Şia ve Hariciler; halifelik/yönetim tartışmalarından doğmuştur",
      "Fıkhi mezhepler (ibadet ve muamelat): Hanefi, Şafii, Maliki, Hanbeli; Caferilik",
      "Türkiye'de yaygın olan: itikatta Maturidilik, fıkıhta Hanefilik ve Şafiilik"],
    anlatim: ["Hz. Peygamber'in vefatından sonra Müslümanlar yeni sorunlarla karşılaştı. Kur'an ve sünnetin farklı anlaşılması, farklı bölge ve kültürlerin etkisi ve siyasi olaylar farklı yorumların ortaya çıkmasına yol açtı.",
      "İnanç konularındaki yorumlara itikadi mezhep denir. Ehl-i sünnetin iki büyük itikadi mezhebi İmam Maturidi'ye dayanan Maturidilik ve İmam Eş'ari'ye dayanan Eş'ariliktir.",
      "İbadet ve günlük hayatla ilgili hükümlerdeki yorumlar fıkhi mezhepleri oluşturur. Hanefilik İmam Ebu Hanife'ye, Şafiilik İmam Şafii'ye dayanır.",
      "Mezhepler dinin kendisi değil, dinin anlaşılmasındaki farklı yorumlardır; bu zenginlik Müslümanların birlik ve kardeşliğine engel değildir."],
    sorular: [["Ehl-i sünnetin iki itikadi mezhebi hangileridir?", "Maturidilik ve Eş'arilik", "Hanefilik ve Şafiilik", "Şia ve Haricilik", "Mutezile ve Caferilik", "Hanefilik-Şafiilik fıkhi; Şia-Haricilik siyasi kökenlidir."], ["Sıffin Savaşı sonrasında ortaya çıkan ve büyük günah işleyenin dinden çıktığını savunan grup hangisidir?", "Hariciler", "Maturidiler", "Şafiiler", "Eş'ariler", "Hariciler hakem olayına itiraz ederek ayrılmıştır."], ["Hz. Ali'nin halifeliğinin Hz. Peygamber tarafından belirlendiğini savunan siyasi-itikadi yorum hangisidir?", "Şia", "Haricilik", "Mutezile", "Hanbelilik", "Şia imametin nasla belirlendiğini savunur."], ["Türkiye'de itikatta en yaygın mezhep hangisidir?", "Maturidilik", "Mutezile", "Haricilik", "Hanbelilik", "Maturidilik Türkler arasında yaygındır."],
      ["Aşağıdakilerden hangisi fıkhi bir mezheptir?", "Hanefilik", "Eş'arilik", "Maturidilik", "Mutezile", "Hanefilik ibadet ve muamelat konularındaki bir yorumdur."],
      ["Hanefi mezhebinin dayandığı âlim kimdir?", "İmam Ebu Hanife", "İmam Şafii", "İmam Malik", "İmam Eş'ari", "Hanefilik Ebu Hanife'ye dayanır."],
      ["Mezheplerin ortaya çıkma nedenlerinden biri değildir:", "Kur'an'ın farklı nüshalarının bulunması", "Ayet ve hadislerin farklı anlaşılması", "Coğrafi ve kültürel farklılıklar", "Siyasi olaylar", "Kur'an tek ve aynı metindir."],
      ["Mezhepler için hangisi doğrudur?", "Dinin anlaşılmasındaki farklı yorumlardır", "Ayrı dinlerdir", "Kur'an'ın yerine geçen kaynaklardır", "Yalnızca siyasi partilerdir", "Mezhepler dinin kendisi değil, yorumlardır."]],
    acik: [["İtikadi mezhep ile fıkhi mezhep arasındaki farkı açıklayınız.", "İtikadi mezhepler inanç konularındaki, fıkhi mezhepler ibadet ve günlük hayata ilişkin hükümlerdeki yorumlardır."]] });

  // ---------- BİYOLOJİ 10 (Maarif, BİY.10.1.5–10.1.6): Besinlerden Enerjiye — Sindirim, Emilim ve Taşıma ----------
  // Programdaki sınırlama: sindirimde görev alan enzim ve hormonların adları verilmez; sindirim ürünlerinin kan ve lenfte izlediği yollara girilmez.
  K({ id: "bio10s", ad: "Besinlerden Enerjiye: Sindirim, Emilim ve Taşıma",
    ozet: ["Sindirim: büyük besin moleküllerinin hücre zarından geçebilecek küçük moleküllere parçalanması",
      "Hücre içi sindirim: besin hücre içinde (lizozomla) sindirilir — amip, terliksi hayvan gibi tek hücreliler",
      "Hücre dışı sindirim: besin hücre dışında, sindirim kanalında ya da boşluğunda sindirilir — insan, inek, kuş",
      "Mekanik sindirim: besinin fiziksel olarak parçalanması (çiğneme, öğütme); kimyasal sindirim: enzimlerle küçük moleküllere ayrılması",
      "Sindirim yapıları beslenme şekline göre farklılaşır: diş yapısı, mide yapısı, bağırsak uzunluğu",
      "Emilim: sindirim ürünlerinin ince bağırsak yüzeyinden geçerek vücut sıvılarına alınması; taşıma: dolaşım sistemiyle hücrelere ulaştırılması",
      "Hücreye ulaşan glikoz gibi moleküller hücresel solunumla yıkılır ve ATP üretilir"],
    anlatim: ["Besinlerdeki karbonhidrat, protein ve yağ gibi büyük moleküller hücre zarından doğrudan geçemez. Bu nedenle önce yapı taşlarına, yani glikoz, amino asit, yağ asidi ve gliserol gibi küçük moleküllere parçalanmaları gerekir. Bu olaya sindirim denir. Besinin dişlerle çiğnenmesi ya da midede karıştırılması gibi fiziksel parçalanmaya mekanik sindirim, enzimlerle küçük moleküllere ayrılmasına kimyasal sindirim denir.",
      "Sindirimin gerçekleştiği yere göre iki çeşit sindirim vardır. Hücre içi sindirimde besin hücre içine alınır ve lizozomlardaki enzimlerle hücre içinde sindirilir; amip ve terliksi hayvan gibi tek hücreliler böyle beslenir. Hücre dışı sindirimde besin hücre dışında, sindirim kanalında ya da sindirim boşluğunda sindirilir; insan, inek ve kuşlar gibi çok hücreli hayvanlarda sindirim hücre dışında gerçekleşir.",
      "Hayvanların sindirim yapıları beslenme şekillerine uygundur. Etçil bir memeli olan kurdun et koparmaya uygun sivri köpek dişleri, basit bir midesi ve kısa bir bağırsağı vardır; çünkü et kolay sindirilir. Otçul olan inek geviş getirir: geniş azı dişleriyle bitkileri öğütür, midesi dört bölmelidir (işkembe, börkenek, kırkbayır, şirden) ve bağırsağı çok uzundur; çünkü selülozlu bitkiler zor sindirilir. Kuşların dişi yoktur; besin kursakta depolanıp yumuşatılır, kaslı taşlıkta öğütülür. Hem bitkisel hem hayvansal beslenen insanın dişleri hem kesici hem öğütücüdür, bağırsağı ise etçillerle otçullar arasında bir uzunluktadır.",
      "İnsanda sindirim ağızda başlar, midede devam eder ve ince bağırsakta tamamlanır. Sindirim ürünleri ince bağırsağın iç yüzeyinden emilir; bu yüzeydeki çok sayıda kıvrım ve tüy (villus) emilim yüzeyini büyük ölçüde artırır. Emilen besinler dolaşım sistemiyle bütün hücrelere taşınır. Hücrelere ulaşan glikoz gibi besinler hücresel solunumla yıkılır ve hücrenin kullanacağı ATP üretilir. Yani sindirim, emilim ve taşıma olmadan besinlerdeki enerji hücreler tarafından kullanılamaz."],
    sorular: [["Besinlerin sindirilmesinin temel nedeni hangisidir?", "Büyük moleküllerin hücre zarından geçemeyip küçük moleküllere parçalanması gerektiği için", "Besinlerin daha uzun süre midede kalması gerektiği için", "Besinlerdeki suyun vücuttan atılması gerektiği için", "Büyük moleküllerin enerji içermediği için", "Hücre zarından yalnızca glikoz, amino asit, yağ asidi ve gliserol gibi küçük moleküller geçebilir."],
      ["Terliksi hayvan ve amip gibi tek hücrelilerde görülen sindirim çeşidi hangisidir?", "Hücre içi sindirim", "Hücre dışı sindirim", "Yalnızca mekanik sindirim", "Geviş getirme", "Tek hücreliler besini hücre içine alır ve lizozomlarla hücre içinde sindirir."],
      ["Geviş getiren otçul bir hayvan olan ineğin midesi kaç bölmelidir?", "Dört", "İki", "Bir", "Üç", "İşkembe, börkenek, kırkbayır ve şirden olmak üzere dört bölmelidir."],
      ["Kuşlarda besinlerin mekanik olarak öğütüldüğü kaslı yapı hangisidir?", "Taşlık", "Kursak", "Şirden", "İşkembe", "Kuşların dişi yoktur; kursak besini depolar ve yumuşatır, taşlık öğütür."],
      ["Otçul hayvanların bağırsağının etçillere göre daha uzun olmasının nedeni hangisidir?", "Selülozlu bitkisel besinlerin zor ve uzun sürede sindirilmesi", "Otçulların daha az besin tüketmesi", "Etin sindiriminin daha uzun sürmesi", "Otçulların dişlerinin bulunmaması", "Bitkisel besinlerin sindirimi uzun sürer; uzun bağırsak sindirim ve emilim için zaman ve yüzey sağlar."],
      ["İnsanda sindirim ürünlerinin büyük kısmının emildiği yer hangisidir?", "İnce bağırsak", "Mide", "Yemek borusu", "Ağız", "İnce bağırsaktaki kıvrım ve tüyler (villuslar) emilim yüzeyini artırır."],
      ["\"Dolaşım sistemiyle hücrelere taşınan glikoz hücresel solunumda yıkılarak ATP üretilir.\" Bu bilgi sindirim, emilim ve taşıma süreçleriyle ilgili neyi gösterir?", "Bu süreçlerin besinlerdeki enerjinin hücrelerde kullanılabilmesi için gerekli olduğunu", "Sindirimin yalnızca hücre içinde gerçekleştiğini", "Besinlerin hiç parçalanmadan hücreye girdiğini", "ATP'nin ince bağırsakta üretilip hücrelere taşındığını", "Besin sindirilmeden emilemez, emilmeden hücreye taşınamaz; hücreye ulaşmayan besinden ATP üretilemez."]],
    acik: [["Kurt, inek ve insanın sindirim yapılarını diş yapısı, mide yapısı ve bağırsak uzunluğu ölçütlerine göre karşılaştırınız.", "Kurt (etçil): sivri köpek dişleri, basit mide, kısa bağırsak. İnek (otçul, geviş getiren): geniş öğütücü azı dişleri, dört bölmeli mide (işkembe, börkenek, kırkbayır, şirden), çok uzun bağırsak. İnsan (hepçil): kesici ve öğütücü dişler, tek bölmeli mide, orta uzunlukta bağırsak."],
      ["İnsanda besinlerdeki enerjinin hücrelerde ATP olarak kullanılabilmesi için sindirim, emilim ve taşıma süreçlerinin neden gerekli olduğunu sırasıyla açıklayınız.", "Sindirim: büyük moleküller hücre zarından geçemez, küçük moleküllere parçalanmalıdır. Emilim: küçük moleküller ince bağırsak yüzeyinden vücut sıvılarına alınır. Taşıma: dolaşım sistemi bunları bütün hücrelere ulaştırır. Hücrede glikoz gibi moleküller hücresel solunumla yıkılarak ATP üretilir."]] });

  // ---------- FELSEFE 10 (Maarif, FEL.10.2.1–10.2.2): 2. Ünite: Felsefe, Mantık ve Argümantasyon ----------
  K({ id: "fel10m", ad: "Düşünme ve Dil, Mantık ve Argümantasyon",
    ozet: ["Düşünme ile dil birbirini etkiler: düşünce dille ifade edilir, dil de düşünceyi biçimlendirir",
      "Mantık: doğru düşünmenin ve akıl yürütmenin kurallarını inceleyen disiplin",
      "Argüman: bir sonucu desteklemek için öne sürülen öncüller ve bu öncüllerden çıkarılan sonuç",
      "İpuçları: \"çünkü, zira\" → öncül; \"o hâlde, bu nedenle, demek ki\" → sonuç",
      "Tümdengelim: genelden özele; öncüller doğruysa sonuç zorunlu olarak doğrudur",
      "Tümevarım: özelden genele; sonuç olası (muhtemel) doğrudur. Analoji: benzerlikten sonuç çıkarma",
      "Tutarlılık: düşüncelerin birbiriyle çelişmemesi. Safsata: doğru gibi görünen yanıltıcı akıl yürütme"],
    anlatim: ["İnsan düşündüklerini dil aracılığıyla ifade eder; dil olmadan düşüncelerimizi başkalarına aktaramayız. Dil yalnızca bir aktarma aracı değildir; kavramlar sayesinde düşüncemizi düzenler ve biçimlendirir. Kavramları açık ve doğru kullanmak, düşüncenin de açık ve doğru olmasını sağlar. Bu yüzden düşünme ile dil arasında karşılıklı bir ilişki vardır.",
      "Mantık, doğru düşünmenin ve geçerli akıl yürütmenin kurallarını inceleyen disiplindir. Akıl yürütmede bir ya da daha fazla önermeden yeni bir önermeye ulaşılır. Bir düşünceyi desteklemek için öne sürülen gerekçelere öncül, bu gerekçelerden çıkarılan yargıya sonuç denir; öncüller ve sonuçtan oluşan yapıya argüman denir. Argümantasyon ise bir iddiayı gerekçelerle destekleme ve tartışma sürecidir. \"Çünkü, zira\" gibi sözcükler öncülü; \"o hâlde, bu nedenle, demek ki\" gibi sözcükler sonucu gösterir.",
      "Argümanlar akıl yürütme biçimine göre ayrılır. Tümdengelimde genelden özele gidilir: \"Bütün metaller ısıyla genleşir. Bakır bir metaldir. O hâlde bakır ısıyla genleşir.\" Öncüller doğruysa sonuç zorunlu olarak doğrudur. Tümevarımda tek tek gözlemlerden genel bir sonuca ulaşılır: \"Gözlemlediğim bütün kuğular beyazdı; o hâlde bütün kuğular beyazdır.\" Bu sonuç kesin değil, olasıdır; tek bir siyah kuğu onu yanlışlar. Analojide iki şey arasındaki benzerlikten yola çıkılarak birinde görülen özelliğin diğerinde de bulunduğu sonucuna varılır.",
      "İyi bir argüman tutarlı olmalıdır; yani öncüller birbiriyle ve sonuçla çelişmemelidir. Doğru gibi görünen ama yanıltıcı akıl yürütmelere safsata denir. Örneğin düşünce yerine onu söyleyen kişiyi hedef almak (\"Onun fikrine itibar etmeyin, zaten kendisi tembeldir.\"), bir şeyin doğruluğunu çok kişinin inanmasına dayandırmak ya da birkaç örnekten aceleyle genel bir yargıya varmak safsatadır. Bir ifadeyi değerlendirirken önce öncül ve sonucunu ayırır, sonra onu bağlamından koparmadan kendi cümlelerimizle doğru biçimde yeniden ifade ederiz."],
    sorular: [["Mantık için hangisi doğrudur?", "Doğru düşünmenin ve akıl yürütmenin kurallarını inceleyen disiplindir.", "Varlığın ne olduğunu inceleyen felsefe dalıdır.", "Güzelin ve sanatın ne olduğunu araştıran disiplindir.", "Toplumların tarihî gelişimini inceleyen bilimdir.", "Mantık, akıl yürütmelerin geçerliliğini ve doğru düşünmenin kurallarını inceler."],
      ["\"Bütün metaller ısıyla genleşir. Bakır bir metaldir. O hâlde bakır ısıyla genleşir.\" Bu argümanın sonucu hangisidir?", "Bakır ısıyla genleşir.", "Bütün metaller ısıyla genleşir.", "Bakır bir metaldir.", "Isı metalleri eritir.", "\"O hâlde\" sözcüğü sonucu gösterir; diğer iki önerme öncüldür."],
      ["Genelden özele giden ve öncülleri doğruysa sonucu zorunlu olarak doğru olan akıl yürütme hangisidir?", "Tümdengelim", "Tümevarım", "Analoji", "Safsata", "Tümdengelimde sonuç öncüllerde zaten vardır; öncüller doğruysa sonuç zorunlu olarak doğrudur."],
      ["\"Gözlemlediğim bütün kuğular beyazdı; o hâlde bütün kuğular beyazdır.\" Bu akıl yürütme için hangisi doğrudur?", "Tümevarımdır; sonucu kesin değil, olasıdır.", "Tümdengelimdir; sonucu zorunlu olarak doğrudur.", "Analojidir; iki varlık karşılaştırılmıştır.", "Bir argüman değildir; öncülü yoktur.", "Tek tek gözlemlerden genel sonuca gidilmiştir; tek bir siyah kuğu sonucu yanlışlar."],
      ["\"Bu ilacın etkisiz olduğunu söyleyen doktora inanmayın; kendisi bile sağlıklı beslenmiyor.\" ifadesindeki hata hangisidir?", "Düşünce yerine onu söyleyen kişiyi hedef alan bir safsatadır.", "Geçerli bir tümdengelimdir.", "Sonucu olası olan bir tümevarımdır.", "Tutarlı bir analojidir.", "İddia gerekçelerle değil, kişinin özelliğiyle reddedilmiştir; bu bir safsatadır."],
      ["\"Yağmur yağarsa yollar ıslanır. Yağmur yağdı. Bu nedenle yollar ıslandı.\" argümanının öncülleri hangileridir?", "\"Yağmur yağarsa yollar ıslanır.\" ve \"Yağmur yağdı.\"", "Yalnızca \"Yollar ıslandı.\"", "\"Yollar ıslandı.\" ve \"Yağmur yağdı.\"", "Yalnızca \"Yağmur yağarsa yollar ıslanır.\"", "\"Bu nedenle\" sonucu gösterir: \"Yollar ıslandı.\" Kalan iki önerme öncüldür."],
      ["Düşünme ile dil arasındaki ilişki için hangisi doğrudur?", "Düşünce dille ifade edilir; dil de kavramlar aracılığıyla düşünceyi biçimlendirir.", "Dil ile düşünme arasında hiçbir ilişki yoktur.", "Düşünce, dilden tamamen bağımsız olarak başkalarına aktarılır.", "Dil yalnızca seslerden oluşur, anlam taşımaz.", "Düşünme ile dil karşılıklı olarak birbirini etkiler."]],
    acik: [["\"Kitap okuyan öğrencilerin kelime dağarcığı genişler; çünkü okurken yeni kelimelerle karşılaşırlar. Zeynep düzenli kitap okuyor. O hâlde Zeynep'in kelime dağarcığı genişleyecektir.\" Bu argümanın öncüllerini ve sonucunu ayırınız; argümanı kendi cümlelerinizle anlamını değiştirmeden yeniden ifade ediniz.", "Öncüller: Kitap okuyan öğrencilerin kelime dağarcığı genişler (çünkü okurken yeni kelimelerle karşılaşırlar); Zeynep düzenli kitap okuyor. Sonuç: Zeynep'in kelime dağarcığı genişleyecektir. Yeniden ifade: Okumak yeni kelimeler öğrettiği için düzenli okuyan Zeynep'in de bildiği kelimeler artacaktır."],
      ["Tümdengelim ve tümevarım arasındaki farkı birer örnekle açıklayınız.", "Tümdengelim genelden özele gider, öncüller doğruysa sonuç zorunlu olarak doğrudur (Bütün insanlar ölümlüdür; Ali insandır; o hâlde Ali ölümlüdür). Tümevarım özelden genele gider, sonuç olasıdır (Gördüğüm bütün kargalar siyahtı; o hâlde bütün kargalar siyahtır)."]] });

  // ---------- İNGİLİZCE: Maarif 10 temaları (1. dönem 2. yazılı kapsamı; tymm.meb.gov.tr ünite 541–543) (2026-12-27) ----------
  K({ id: "ing10r", ad: "Revision: Countries, Jobs, Homes and Films (9th Grade)",
    ozet: ["Countries and nationalities: Japan → Japanese, Italy → Italian, Germany → German, Spain → Spanish",
      "Jobs and workplaces: a nurse works in a hospital, a chef in a restaurant, a pilot on a plane",
      "Work routines (simple present): She works at a primary school. He starts work at 8.",
      "House and neighbourhood: There is a bakery… / There are two parks… · next to, between … and …, opposite, behind",
      "Film genres: comedy, horror, science fiction, documentary, animation, action"],
    anlatim: ["10. sınıf 1. dönem 2. yazılısında 9. sınıf konularından tekrar soruları da vardır (Revision 1 ve 2): ülkeler, milliyetler ve başkentler; aile bireylerinin meslekleri ve iş rutinleri; ev ve mahalle; filmler ve film türleri.",
      "Milliyet sıfatları büyük harfle yazılır: I'm Turkish. He is from Japan, so he is Japanese. Meslekleri anlatırken geniş zaman kullanılır ve he/she/it için fiile -s eklenir: My father works in a factory.",
      "Mahallede yer tarif ederken tekil için 'There is', çoğul için 'There are' kullanılır. 'between' iki yer arasında kullanılır ve 'and' ile gelir: The pharmacy is between the bank and the post office.",
      "Film türleri: comedy (güldüren), horror (korkutan), science fiction (gelecek, uzay, teknoloji), documentary (gerçek bilgileri anlatan), animation (çizgi/animasyon)."],
    sorular: [["Akira is from Japan. He is ___.", "Japanese", "Japan", "Japanian", "Japanish", "Japan → Japanese (milliyet)."],
      ["The capital city of Italy is ___.", "Rome", "Milan", "Venice", "Madrid", "İtalya'nın başkenti Roma'dır; Madrid İspanya'nın başkentidir."],
      ["A ___ works in a hospital and takes care of patients.", "nurse", "chef", "pilot", "architect", "Hastanede hastalarla ilgilenen kişi: nurse (hemşire)."],
      ["There ___ two bakeries in my neighbourhood.", "are", "is", "has", "am", "Çoğul isimle (two bakeries) 'There are' kullanılır."],
      ["The pharmacy is ___ the bank and the post office.", "between", "next", "opposite", "behind", "'… and …' ile iki yer arasını anlatan edat: between."],
      ["A film with lots of jokes that makes people laugh is a ___.", "comedy", "horror film", "documentary", "thriller", "İnsanları güldüren film türü: comedy."],
      ["My mother is a teacher. She ___ at a primary school.", "works", "work", "working", "is work", "Geniş zamanda he/she/it ile fiil -s alır: works."],
      ["Science fiction films are usually about ___.", "the future, space and technology", "real events in history", "funny people and jokes", "wild animals in nature", "Bilim kurgu filmleri gelecek, uzay ve teknoloji üzerinedir."],
      ["Maria is from Spain. She speaks ___.", "Spanish", "Spain", "Spainish", "Spanian", "Spain → Spanish (dil ve milliyet)."],
      ["The capital city of Germany is ___.", "Berlin", "Munich", "Vienna", "Hamburg", "Almanya'nın başkenti Berlin'dir; Viyana Avusturya'nın başkentidir."],
      ["___ design buildings and houses.", "Architects", "Dentists", "Waiters", "Farmers", "Binaları tasarlayan kişiler: architects (mimarlar)."],
      ["\"Is there a park near your house?\" — \"Yes, there ___.\"", "is", "are", "has", "have", "Tekil isimle (a park) 'there is' kullanılır; kısa cevap: Yes, there is."],
      ["The bank is ___ the supermarket. They are face to face across the street.", "opposite", "between", "behind", "under", "Karşı karşıya olan yerler için: opposite (karşısında)."],
      ["A film that gives real information about nature, history or science is a ___.", "documentary", "comedy", "horror film", "science fiction film", "Gerçek bilgileri anlatan film türü: documentary (belgesel)."]
    ],
    acik: [["Write three sentences about your neighbourhood. Use 'there is', 'there are' and 'between'.", "Örnek: There is a big park in my neighbourhood. There are two supermarkets near my house. The bakery is between the school and the pharmacy."],
      ["Write about a family member's job: what is the job, where does he/she work and what does he/she do every day?", "Örnek: My uncle is a chef. He works in a restaurant. He cooks delicious meals every day and starts work at ten in the morning."]] });
  K({ id: "ing10c", ad: "Classroom Life & Learning (Modals, Pronouns, Learning Styles)",
    ozet: ["Classroom activities: role-play, brainstorming, interactive activity · summarise, analyse, define, conclude",
      "Learning styles: note-taking, mind mapping, repetition, self-assessment, visualise",
      "Technology: log in / log out, upload, delete, click, switch on / off, artificial intelligence (AI)",
      "should / ought to (advice, obligation) · must / have to (obligation) · mustn't (prohibition) · don't have to (no obligation)",
      "can / might (requests, permission, possibility) · reflexive (myself) and possessive pronouns (mine), possessive 's"],
    anlatim: ["Bu temada sınıfta öğrenme etkinlikleri, kişisel öğrenme stilleri ve teknolojiyle öğrenme işlenir. Örnek etkinlikler: role-play (canlandırma), brainstorming (beyin fırtınası); öğrenme yolları: note-taking (not alma), mind mapping (zihin haritası), repetition (tekrar), self-assessment (öz değerlendirme).",
      "Kural ve tavsiyeler: 'You should / ought to revise your notes.' (tavsiye). 'We have to / must wear a uniform.' (zorunluluk). 'You mustn't use your phone in the exam.' (yasak). 'You don't have to bring a laptop.' (zorunlu değil). Modal fiillerden sonra fiil yalın gelir: should revise, ought to revise (ought to'dan sonra da yalın fiil).",
      "İstek ve izin: 'Can I open the window?' 'Might I ask a question?' (daha kibar). Olasılık: 'It might rain later.'",
      "Dönüşlü zamirler (myself, yourself, himself, herself, ourselves, themselves) işi kişinin kendisinin yaptığını gösterir: 'I made this mind map myself.' İyelik zamirleri (mine, yours, his, hers, ours, theirs) isim almadan, ismin yerine tek başına kullanılır: 'This laptop isn't mine. It's Selin's.' İyelik 's: Selin's notebook."],
    sorular: [["You ___ use your phone during the exam. It is against the rules.", "mustn't", "don't have to", "should", "can", "Kurala aykırı, yasak → mustn't. 'don't have to' yalnızca zorunlu olmadığını anlatır."],
      ["At our school, we ___ wear a uniform. It's a school rule.", "have to", "don't have to", "might", "mustn't", "Kural gereği zorunluluk → have to."],
      ["I made this mind map ___. Nobody helped me.", "myself", "me", "mine", "my", "İşi kendisinin yaptığını anlatan dönüşlü zamir: myself."],
      ["\"Is this tablet yours?\" — \"No, it isn't ___. It's Selin's.\"", "mine", "my", "me", "myself", "İsmin yerine tek başına kullanılan iyelik zamiri: mine."],
      ["\"___ I open the window, please?\" — \"Of course.\"", "Can", "Must", "Ought", "Have", "İzin istemek için 'Can I …?' kullanılır."],
      ["Ece learns best when she draws diagrams and colourful mind maps. She is a ___ learner.", "visual", "auditory", "lazy", "noisy", "Görselleri ve zihin haritalarını kullanarak öğrenen: visual learner."],
      ["To ___ means to give the main points of a text in a short way.", "summarise", "analyse", "delete", "upload", "Bir metnin ana noktalarını kısaca vermek: summarise (özetlemek)."],
      ["You ought to ___ your notes before the test.", "revise", "revising", "to revise", "revised", "'ought to'dan sonra fiil yalın gelir: ought to revise."],
      ["You ___ bring your laptop tomorrow. The teacher will give us tablets.", "don't have to", "mustn't", "must", "have to", "Getirmek zorunlu değil → don't have to. 'mustn't' yasak anlamı verir."],
      ["Nobody helped Elif. She made the poster ___.", "herself", "her", "hers", "she", "İşi kendisinin yaptığını anlatan dönüşlü zamir: herself."],
      ["This isn't my pencil case. ___ is blue.", "Mine", "My", "Me", "Myself", "İsmin yerine tek başına kullanılan iyelik zamiri: Mine (benimki)."],
      ["Look at those dark clouds. It ___ rain later.", "might", "mustn't", "has to", "ought", "Olasılık anlatmak için might kullanılır."],
      ["Students share many ideas quickly in a group before writing. This activity is called ___.", "brainstorming", "role-play", "self-assessment", "repetition", "Grupça hızlıca fikir üretme: brainstorming (beyin fırtınası)."],
      ["To enter the school website with your username and password, you ___.", "log in", "log out", "delete", "switch off", "Kullanıcı adı ve şifreyle sisteme girmek: log in."]
    ],
    acik: [["Write three classroom rules using 'must', 'mustn't' and 'don't have to'.", "Örnek: We must listen to the teacher carefully. We mustn't eat in the classroom. We don't have to bring our laptops every day."],
      ["What is your learning style? Write two sentences and give one piece of advice to a friend with 'should'.", "Örnek: I am a visual learner because I remember things better with pictures and mind maps. I usually take colourful notes. You should make a mind map before the exam."]] });
  K({ id: "ing10p", ad: "Personal Life & Well-Being (Health, Advice, Comparison, Fashion)",
    ozet: ["Body parts: forehead, eyebrow, eyelash, chin, chest, lips, tongue",
      "Illnesses: a cold, flu, fever, cough, headache, sore throat, toothache, allergy · painkiller, emergency",
      "should for advice: You should rest. · could for past ability: When I was five, I could swim.",
      "as … as / the same … as / like / alike · -ed (feelings: bored) and -ing (things: boring) adjectives",
      "Well-being: empathy, self-care, digital detox · Fashion: scarf, belt, earrings · striped, floral, plain, checked"],
    anlatim: ["Bu tema vücut bölümleri, hastalıklar, iyi olma hâli (well-being) ve moda üzerinedir. Hastalık anlatırken: 'I have a headache / a sore throat / a fever.' Tavsiye verirken 'should' kullanılır: 'You should drink warm water and rest.' 'You shouldn't go out in the cold.'",
      "'could' geçmişteki yeteneği anlatır: 'When I was six, I could ride a bike, but I couldn't swim.' Karşılaştırma: 'My sister is as tall as my mother.' (eşit) 'Your bag is the same colour as mine.' 'She looks like her father.' 'The twins look alike.'",
      "-ed ile biten sıfatlar kişinin duygusunu, -ing ile bitenler o duyguya yol açan şeyi anlatır: 'The film was boring, so I felt bored.' 'I am interested in fashion; fashion is interesting.'",
      "İyi olma hâli için kavramlar: empathy (empati), self-care (kendine bakım), digital detox (bir süre telefon ve sosyal medyadan uzak durma). Moda: aksesuarlar (scarf, belt, earrings, bracelet) ve desenler (striped = çizgili, floral = çiçekli, plain = düz, checked = kareli)."],
    sorular: [["\"I have a sore throat and a fever.\" — \"You ___ drink warm tea and rest.\"", "should", "shouldn't", "mustn't", "don't have to", "Tavsiye vermek için should kullanılır."],
      ["The part of your face between your eyebrows and your hair is your ___.", "forehead", "chin", "chest", "tongue", "Kaşlarla saç arasındaki bölge: forehead (alın)."],
      ["The film was very long and slow. I felt ___.", "bored", "boring", "bore", "boredom", "Kişinin duygusu -ed sıfatıyla anlatılır: bored."],
      ["My brother is 1.80 m and my father is 1.80 m. My brother is ___ my father.", "as tall as", "taller than", "the tallest", "as tall than", "Eşitlik: as + sıfat + as."],
      ["When I was five, I ___ swim, but I couldn't ride a bike.", "could", "can", "should", "must", "Geçmişteki yetenek: could."],
      ["A shirt with lines on it is ___.", "striped", "floral", "plain", "spotted", "Çizgili: striped. Floral çiçekli, plain düz desensizdir."],
      ["Spending a weekend without your phone and social media is called a ___.", "digital detox", "time management", "global citizenship", "allergic reaction", "Bir süre dijital araçlardan uzak durmaya digital detox denir."],
      ["If you have a toothache, you should see a ___.", "dentist", "vet", "pilot", "lawyer", "Diş ağrısında diş hekimine (dentist) gidilir."],
      ["My throat hurts when I swallow. I have a ___.", "sore throat", "toothache", "backache", "broken arm", "Yutkunurken boğaz ağrıyorsa: sore throat."],
      ["When I was a baby, I ___ walk.", "couldn't", "can't", "shouldn't", "mustn't", "Geçmişteki yeteneğin olmaması: couldn't."],
      ["The twins have the same face. They look ___.", "alike", "like", "same", "as", "Birbirine benzeyen kişiler için cümle sonunda 'look alike' kullanılır."],
      ["This book is very ___. I can't stop reading it.", "interesting", "interested", "interest", "interestingly", "Duyguya yol açan şey (kitap) -ing sıfatıyla anlatılır: interesting."],
      ["A dress with flowers on it is ___.", "floral", "striped", "plain", "checked", "Çiçek desenli: floral."],
      ["Understanding and sharing the feelings of another person is called ___.", "empathy", "digital detox", "self-care", "allergy", "Başkasının duygularını anlamak ve paylaşmak: empathy (empati)."]
    ],
    acik: [["Your friend says: \"I have a headache and I feel dizzy.\" Write three pieces of advice using 'should' and 'shouldn't'.", "Örnek: You should drink some water. You should lie down and rest. You shouldn't look at your phone screen for a long time. (Ağrı geçmezse bir doktora gitmesi de önerilebilir.)"],
      ["Compare yourself with a family member. Use 'as … as', 'the same … as' and 'like'.", "Örnek: I am as tall as my brother. My eyes are the same colour as my mother's. I look like my father."]] });

  const DUZEN = {
    ingilizce: [
      ["i10t0", "Revision: 9th Grade Themes", 1, ["ing10r"]],
      ["i10t1", "Theme 1: School Life & Education", 1, ["ing1k1"]],
      ["i10t2", "Theme 2: Classroom Life & Learning", 1, ["ing10c", "ing1k2"]],
      ["i10t3", "Theme 3: Personal Life & Well-Being", 1, ["ing10p"]],
      ["i10t4", "Legends, Traditions & Travel", 2, ["ing2k1", "ing2k2"]]
    ],
    din: [
      ["d10u1", "1. Ünite: İslam'da Varlık ve Bilgi", 1, ["din10a"]],
      ["d10u2", "2. Ünite: Allah'ı Tanımak", 1, [["din1k1", "Allah'ı Tanımak: Allah'ın İnsana Yakınlığı, Dua ve Tövbe"]]],
      ["d10u3", "3. Ünite: İslam'ın Evrensel Mesajları", 2, [["din3k1", "İslam Ahlakının Temel İlkeleri ve Evrensel Mesajları"], "din4k1"]],
      ["d10u4", "4. Ünite: Din, Çevre ve Teknoloji", 2, ["din10d"]],
      ["d10u5", "5. Ünite: İslam Düşüncesinde İtikadi, Siyasi ve Fıkhi Yorumlar", 2, ["din10e"]]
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
  // Sindirim (bio10s), "Enerji" ünitesinde fotosentez ve hücresel solunum konusundan önce; Felsefe 2. ünite (fel10m), "Felsefeyle Tanışma"dan sonra
  if (I.biyoloji) for (const u of I.biyoloji.uniteler || []) { const i = u.konular.findIndex((k) => k.id === "bio1k2"); if (i >= 0 && !u.konular.some((k) => k.id === "bio10s")) u.konular.splice(i, 0, Y.bio10s); }
  if (I.felsefe && !I.felsefe.uniteler.some((u) => u.konular.some((k) => k.id === "fel10m"))) {
    const i = I.felsefe.uniteler.findIndex((u) => u.konular.some((k) => k.id === "fel1k1"));
    I.felsefe.uniteler.splice(i + 1, 0, { id: "fel10u2", ad: "Felsefe, Mantık ve Argümantasyon", donem: 1, konular: [Y.fel10m] });
  }
  window.MAARIF_DUZEN = { cikan, yeni: Object.keys(Y) };
})();
