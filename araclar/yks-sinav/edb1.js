// AYT Edebiyat, soru artırma 1. parti (2027-01-02): Divan Edebiyatı, Cumhuriyet Dönemi Türk Edebiyatı, Şiir Bilgisi.
// Özgün sorular; doğru şık ilk yazılır. Bilgiler bağımsız bir denetçiyle kontrol edildi.
module.exports = ({ S }) => {
const E = (k, z, q, o, a) => S("ayt-edb", k, z, q, o, a, null);
const P = (t) => `<p>${t}</p>`;
const DV = "Divan Edebiyatı", CU = "Cumhuriyet Dönemi Türk Edebiyatı", SB = "Şiir Bilgisi (Nazım Birimi, Ölçü, Uyak, Redif)";
/* ---- Divan Edebiyatı ---- */
E(DV, 1, "Divan edebiyatında uzun hikâyeleri ve olayları anlatmaya elverişli olan, her beyti kendi içinde uyaklı (aa, bb, cc…) nazım biçimi aşağıdakilerden hangisidir?", ["Mesnevi", "Gazel", "Kaside", "Rubai", "Murabba"],
 ["Gazel ve kasidede uyak düzeni aa, ba, ca… biçimindedir; bütün beyitler aynı uyağa bağlanır.", "Her beytin kendi içinde uyaklı olması şaire uzun anlatılarda uyak bulma kolaylığı sağlar.", "Bu özellik mesneviye aittir (ör. Fuzulî’nin Leylâ vü Mecnûn’u). Cevap: <b>mesnevi</b>."]);
E(DV, 1, "Divan edebiyatında bir ölünün ardından onun iyiliklerini ve ölümünün yarattığı acıyı anlatmak için yazılan şiirlere ne ad verilir?", ["Mersiye", "Naat", "Hiciv", "Fahriye", "Tevhid"],
 ["Naat Hz. Muhammed’i övmek, tevhid Allah’ın birliğini anlatmak için yazılır; hiciv yergi, fahriye şairin kendini övmesidir.", "Ölüm acısını dile getiren şiirler mersiyedir; Bâkî’nin Kanuni Mersiyesi en bilinen örnektir.", "Cevap: <b>mersiye</b>."]);
E(DV, 2, "Divan edebiyatında Hz. Muhammed’i övmek amacıyla yazılan şiirlere ne ad verilir?", ["Naat", "Münacat", "Tevhid", "Mersiye", "Methiye"],
 ["Tevhid Allah’ın birliğini anlatır, münacat Allah’a yalvarmaktır.", "Methiye bir devlet büyüğünü, mersiye ölen birini anar.", "Peygamber övgüsü naattir; Fuzulî’nin Su Kasidesi ünlü bir naattir. Cevap: <b>naat</b>."]);
E(DV, 2, "Kasidenin bölümlerinden, şairin kendini ve şiirini övdüğü bölüme ne ad verilir?", ["Fahriye", "Nesib", "Girizgâh", "Methiye", "Dua"],
 ["Kaside nesib (teşbib) ile başlar, girizgâhla asıl konuya geçilir, methiyede övülen kişi anlatılır.", "Ardından tegazzül, fahriye ve dua bölümleri gelir.", "Şairin kendini övdüğü bölüm fahriyedir. Cevap: <b>fahriye</b>."]);
E(DV, 2, "Kaside türünün en büyük ustası kabul edilen, yergileri “Sihâm-ı Kazâ” adlı eserde toplanan 17. yüzyıl şairi kimdir?", ["Nef’î", "Fuzulî", "Nedîm", "Bâkî", "Nâbî"],
 ["Sihâm-ı Kazâ “kaza okları” demektir ve Nef’î’nin hicivlerinden oluşur.", "Nef’î övgü şiirlerindeki coşkulu ve gösterişli söyleyişiyle kasidenin en büyük ustası sayılır.", "Cevap: <b>Nef’î</b>."]);
E(DV, 2, "Lale Devri’nde yaşayan, İstanbul’u ve eğlence hayatını yerli (mahallî) unsurlarla anlatan ve şarkı türünün en önemli temsilcisi olan şair kimdir?", ["Nedîm", "Nef’î", "Şeyh Gâlip", "Fuzulî", "Nâbî"],
 ["Lale Devri (1718–1730) zevk ve eğlencenin öne çıktığı bir dönemdir.", "Nedîm bu dönemde İstanbul’un mesire yerlerini, gündelik hayatı ve konuşma dilinden sözleri şiirine taşımış, mahallîleşme akımının öncüsü olmuştur.", "Cevap: <b>Nedîm</b>."]);
E(DV, 2, "Hüsn ü Aşk mesnevisinin yazarı olan ve sebk-i Hindî (Hint üslubu) akımının Türk edebiyatındaki son büyük temsilcisi sayılan şair kimdir?", ["Şeyh Gâlip", "Fuzulî", "Nedîm", "Bâkî", "Nâbî"],
 ["Sebk-i Hindî, ince ve girift hayaller, soyut ve kapalı bir anlatımla tanınır.", "Şeyh Gâlip bu üslubu 18. yüzyılın sonunda Hüsn ü Aşk’ta en üst düzeye taşımıştır.", "Cevap: <b>Şeyh Gâlip</b>."]);
E(DV, 2, "Leylâ vü Mecnûn mesnevisi ve Şikâyetnâme adlı mektubuyla tanınan, aşk ve ıstırabı lirik bir dille işleyen 16. yüzyıl şairi kimdir?", ["Fuzulî", "Bâkî", "Nedîm", "Nef’î", "Şeyh Gâlip"],
 ["Şikâyetnâme, Fuzulî’nin bağlanan maaşını alamayınca yazdığı ünlü mektuptur (“Selâm verdim rüşvet değildir deyü almadılar”).", "Leylâ vü Mecnûn ise onun en bilinen mesnevisidir.", "Cevap: <b>Fuzulî</b>."]);
E(DV, 2, "Öğretici (hikemî) şiirin divan edebiyatındaki en önemli temsilcisi olan ve oğluna öğütler verdiği Hayriyye adlı mesnevinin yazarı kimdir?", ["Nâbî", "Nedîm", "Bâkî", "Şeyh Gâlip", "Nef’î"],
 ["Hikemî şiir, hayat tecrübesinden çıkan öğütleri ve düşünceleri anlatan şiirdir.", "Nâbî, Hayriyye’yi oğlu Ebulhayr Mehmed Çelebi’ye öğüt vermek için yazmıştır.", "Cevap: <b>Nâbî</b>."]);
E(DV, 2, "Divan edebiyatında rubai türünün en önemli temsilcisi kabul edilen şair kimdir?", ["Azmizâde Hâletî", "Nef’î", "Nâbî", "Şeyh Gâlip", "Nedîm"],
 ["Rubai dört dizelik, aaxa uyaklı ve felsefi-tasavvufi düşüncelerin işlendiği bir nazım biçimidir.", "Türk edebiyatında bu türde en çok ve en başarılı örnekleri 17. yüzyılda Azmizâde Hâletî vermiştir.", "Cevap: <b>Azmizâde Hâletî</b>."]);
E(DV, 2, "Divan nesrinin önemli eserlerinden, yazarının yıllarca Osmanlı ülkesini ve komşu ülkeleri gezerek gördüklerini anlattığı on ciltlik eser ve yazarı aşağıdakilerin hangisinde birlikte verilmiştir?", ["Seyahatnâme – Evliya Çelebi", "Cihannümâ – Kâtip Çelebi", "Hayriyye – Nâbî", "Tezkiretü’l-Evliyâ – Sinan Paşa", "Mîzânü’l-Hak – Kâtip Çelebi"],
 ["Kâtip Çelebi’nin Cihannümâ’sı bir coğrafya eseridir; Hayriyye Nâbî’nin öğüt mesnevisidir.", "Gezip gördüklerini anlatan on ciltlik eser gezi türündedir.", "Cevap: <b>Seyahatnâme – Evliya Çelebi</b>."]);
/* ---- Cumhuriyet Dönemi Türk Edebiyatı ---- */
E(CU, 2, "Aşağıdakilerden hangisi İkinci Yeni şiirinin temsilcilerindendir?", ["Cemal Süreya", "Orhan Veli Kanık", "Faruk Nafiz Çamlıbel", "Necip Fazıl Kısakürek", "Ahmet Muhip Dıranas"],
 ["Orhan Veli Garip akımının öncüsüdür; Faruk Nafiz Beş Hececilerdendir; Necip Fazıl ve Ahmet Muhip Dıranas bağımsız şairlerdir.", "İkinci Yeni 1950’lerde imgeye ve anlam kapalılığına yönelen şiirdir; Cemal Süreya, Edip Cansever, Turgut Uyar, İlhan Berk, Ece Ayhan ve Sezai Karakoç bu anlayışla yazmıştır.", "Cevap: <b>Cemal Süreya</b>."]);
E(CU, 2, "Aşağıdaki şairlerden hangisi Beş Hececiler arasında yer alır?", ["Faruk Nafiz Çamlıbel", "Nazım Hikmet Ran", "Orhan Veli Kanık", "Attila İlhan", "Cahit Külebi"],
 ["Beş Hececiler: Faruk Nafiz Çamlıbel, Enis Behiç Koryürek, Halit Fahri Ozansoy, Orhan Seyfi Orhon ve Yusuf Ziya Ortaç.", "Hece ölçüsünü ve sade Türkçeyi benimseyip Anadolu’yu şiire taşımışlardır; Faruk Nafiz’in “Han Duvarları” bu anlayışın ünlü örneğidir.", "Cevap: <b>Faruk Nafiz Çamlıbel</b>."]);
E(CU, 2, "Garip şiirine tepki olarak 1950’lerin başında “Mavi” dergisi çevresinde toplanan, Attila İlhan’ın öncülük ettiği harekete ne ad verilir?", ["Maviciler", "İkinci Yeni", "Yedi Meşaleciler", "Beş Hececiler", "Hisarcılar"],
 ["Yedi Meşaleciler 1928’de, Beş Hececiler ise Millî Edebiyat döneminde (1914–1922) ortaya çıkmıştır; Hisarcılar Hisar dergisi çevresinde toplanmıştır.", "Mavi dergisi çevresindeki şairler Garip’in yalınlığına karşı çıkıp toplumcu-gerçekçi ve lirik bir şiir istemişlerdir.", "Cevap: <b>Maviciler</b>."]);
E(CU, 2, "Köylünün ağalara karşı mücadelesini Çukurova ve Toroslar çevresinde anlatan İnce Memed romanının yazarı kimdir?", ["Yaşar Kemal", "Orhan Kemal", "Kemal Tahir", "Fakir Baykurt", "Sabahattin Ali"],
 ["İnce Memed dört cilt hâlinde yayımlanmış ve pek çok dile çevrilmiştir.", "Orhan Kemal Bereketli Topraklar Üzerinde’yi, Fakir Baykurt Yılanların Öcü’nü, Kemal Tahir Devlet Ana’yı yazmıştır.", "Cevap: <b>Yaşar Kemal</b>."]);
E(CU, 2, "Tutunamayanlar ve Tehlikeli Oyunlar romanlarıyla Türk romanında yeni anlatım biçimleri deneyen yazar kimdir?", ["Oğuz Atay", "Yusuf Atılgan", "Tarık Buğra", "Sait Faik Abasıyanık", "Peyami Safa"],
 ["Tutunamayanlar (1971–1972) ironi, iç monolog ve farklı anlatım tekniklerini bir arada kullanır.", "Yusuf Atılgan Aylak Adam’ı, Tarık Buğra Küçük Ağa’yı, Peyami Safa Dokuzuncu Hariciye Koğuşu’nu yazmıştır.", "Cevap: <b>Oğuz Atay</b>."]);
E(CU, 2, "Huzur ve Saatleri Ayarlama Enstitüsü romanlarıyla Doğu-Batı ikiliğini ve zaman kavramını işleyen yazar kimdir?", ["Ahmet Hamdi Tanpınar", "Peyami Safa", "Halide Edib Adıvar", "Reşat Nuri Güntekin", "Yakup Kadri Karaosmanoğlu"],
 ["Tanpınar, zaman ve rüya kavramlarına önem verir; geçmiş ile bugün arasındaki köprüyü arar.", "Saatleri Ayarlama Enstitüsü, Batılılaşma çabalarını ironik bir dille anlatır.", "Cevap: <b>Ahmet Hamdi Tanpınar</b>."]);
E(CU, 3, "Aylak Adam ve Anayurt Oteli romanlarıyla bireyin yalnızlığını ve yabancılaşmasını psikolojik derinlikle anlatan yazar kimdir?", ["Yusuf Atılgan", "Oğuz Atay", "Orhan Kemal", "Kemal Tahir", "Haldun Taner"],
 ["Yusuf Atılgan az sayıda eser vermiş ama modern Türk romanının öncülerinden sayılmıştır.", "Anayurt Oteli’nin kahramanı Zebercet, yalnızlığın ve iletişimsizliğin sarsıcı bir örneğidir.", "Cevap: <b>Yusuf Atılgan</b>."]);
E(CU, 2, "Semaver ve Sarnıç gibi kitaplarıyla durum (Çehov tarzı) hikâyesinin Türk edebiyatındaki en önemli temsilcisi kimdir?", ["Sait Faik Abasıyanık", "Ömer Seyfettin", "Refik Halit Karay", "Memduh Şevket Esendal", "Halikarnas Balıkçısı"],
 ["Durum hikâyesinde merak uyandıran bir olay örgüsünden çok bir an, bir kesit ve insan anlatılır.", "Memduh Şevket Esendal da bu türde yazmıştır ama en güçlü temsilci Sait Faik kabul edilir; Ömer Seyfettin olay hikâyesinin ustasıdır.", "Cevap: <b>Sait Faik Abasıyanık</b>."]);
E(CU, 2, "“Çile” adlı şiir kitabı ve metafizik, mistik şiirleriyle tanınan şair kimdir?", ["Necip Fazıl Kısakürek", "Cahit Sıtkı Tarancı", "Ziya Osman Saba", "Ahmet Kutsi Tecer", "Kemalettin Kamu"],
 ["Necip Fazıl ilk şiirlerinde ölüm, korku ve şehir yalnızlığını, sonraki şiirlerinde tasavvufi ve metafizik arayışı işlemiştir.", "Bütün şiirlerini sonunda “Çile” adlı kitapta toplamıştır.", "Cevap: <b>Necip Fazıl Kısakürek</b>."]);
E(CU, 2, "Memleketimden İnsan Manzaraları adlı eserin yazarı olan ve serbest ölçüyü Türk şiirinde ilk ve etkili biçimde kullananlardan sayılan şair kimdir?", ["Nazım Hikmet Ran", "Orhan Veli Kanık", "Attila İlhan", "Cemal Süreya", "Ahmet Arif"],
 ["Nazım Hikmet, Rus şair Mayakovski’den etkilenerek serbest ölçüyü ve basamaklı dize düzenini kullanmıştır.", "Memleketimden İnsan Manzaraları, toplumun farklı kesimlerinden insanları anlatan destansı bir eserdir.", "Cevap: <b>Nazım Hikmet Ran</b>."]);
E(CU, 3, "1928’de “Yedi Meşale” adlı ortak kitapla ortaya çıkan, şiirde “samimiyet, yenilik ve canlılık” isteyen topluluk aşağıdakilerden hangisidir?", ["Yedi Meşaleciler", "Beş Hececiler", "Garipçiler", "Maviciler", "İkinci Yeni"],
 ["Topluluğun üyeleri arasında Sabri Esat Siyavuşgil, Ziya Osman Saba, Yaşar Nabi Nayır, Cevdet Kudret, Muammer Lütfi, Vasfi Mahir Kocatürk ve Kenan Hulusi Koray vardır.", "Beş Hececilerin memleket edebiyatını tekrarlayan anlayışına karşı çıkmışlardır.", "Cevap: <b>Yedi Meşaleciler</b>."]);
/* ---- Şiir Bilgisi ---- */
E(SB, 1, "Dizelerdeki hece sayısının eşitliğine dayanan ölçüye ne ad verilir?", ["Hece ölçüsü", "Aruz ölçüsü", "Serbest ölçü", "Redif", "Uyak"],
 ["Aruz ölçüsü hecelerin uzunluk ve kısalığına (açık-kapalı) dayanır.", "Serbest şiirde belli bir ölçü aranmaz; redif ve uyak ise ölçü değil ses benzerliğidir.", "Hece sayısının eşitliği hece (parmak) ölçüsüdür. Cevap: <b>hece ölçüsü</b>."]);
E(SB, 2, "Divan edebiyatında kullanılan, hecelerin uzunluk ve kısalığına dayanan ölçüye ne ad verilir?", ["Aruz ölçüsü", "Hece ölçüsü", "Serbest ölçü", "Durak", "Nakarat"],
 ["Aruzda açık heceler kısa, kapalı heceler uzun sayılır ve belirli kalıplara (ör. fâilâtün fâilâtün fâilün) göre dizilir.", "Aruz Arap ve Fars edebiyatından Türk edebiyatına geçmiştir.", "Cevap: <b>aruz ölçüsü</b>."]);
E(SB, 3, P("Bir gün gelir sararır her yaprak<br>Döner yine bağrına bu toprak") + "Bu dizelerin sonundaki uyak türü aşağıdakilerden hangisidir?", ["Zengin uyak", "Yarım uyak", "Tam uyak", "Tunç uyak", "Cinaslı uyak"],
 ["“yaprak” ve “toprak” sözcüklerinde ek yoktur, bu yüzden redif aranmaz.", "Sözcüklerin sonundaki ortak sesler “-prak” (p, r, a, k) olmak üzere üçten fazladır.", "Üç ve daha fazla ses benzerliği zengin uyaktır. Cevap: <b>zengin uyak</b>."]);
E(SB, 2, "Aynı yazılan ama farklı anlamlara gelen sözcüklerle yapılan uyağa ne ad verilir?", ["Cinaslı uyak", "Zengin uyak", "Tam uyak", "Yarım uyak", "Tunç uyak"],
 ["Cinas, yazılışı aynı, anlamı farklı sözcüklerin kullanılmasıdır (ör. “yüz” sayı ve “yüz” çehre).", "Bu sözcükler dize sonunda uyak oluşturursa cinaslı uyak olur; özellikle manilerde sık görülür.", "Cevap: <b>cinaslı uyak</b>."]);
E(SB, 2, "Şiirde dize sonlarında tekrarlanan, yazılışı ve görevi aynı olan ek ya da sözcüklere ne ad verilir?", ["Redif", "Uyak", "Nakarat", "Durak", "Ölçü"],
 ["Uyak, rediften önce gelen ses benzerliğidir.", "Nakarat bentlerin sonunda tekrarlanan dize ya da dizelerdir.", "Aynı görevdeki ek ya da sözcüklerin tekrarı rediftir. Cevap: <b>redif</b>."]);
E(SB, 2, "Gazel ve kasidenin uyak düzeni aşağıdakilerden hangisidir?", ["aa – ba – ca – da…", "aa – bb – cc – dd…", "aaaa – bbba – ccca…", "abab – cccb – dddb…", "aaxa"],
 ["aa – bb – cc düzeni mesnevinin, aaaa – bbba murabbanın, abab – cccb koşmanın, aaxa rubainin uyak düzenidir.", "Gazel ve kasidede ilk beytin iki dizesi uyaklıdır, sonraki beyitlerin ikinci dizeleri bu uyağa bağlanır.", "Cevap: <b>aa – ba – ca – da…</b>"]);
E(SB, 2, "Divan edebiyatında dörtlüklerle yazılan ve uyak düzeni aaaa – bbba – ccca biçiminde olan nazım biçimi aşağıdakilerden hangisidir?", ["Murabba", "Rubai", "Tuyuğ", "Gazel", "Koşma"],
 ["Rubai ve tuyuğ tek dörtlükten oluşur ve aaxa uyaklıdır; gazel beyitlerle yazılır.", "Koşma halk edebiyatının nazım biçimidir ve hece ölçüsüyle yazılır.", "Dörtlüklerle kurulan ve aaaa – bbba düzenindeki divan nazım biçimi murabbadır. Cevap: <b>murabba</b>."]);
E(SB, 2, "Hece ölçüsünde dizeleri ritmik bölümlere ayıran, sözcük bitimine denk gelen kısa duraklamaya ne ad verilir?", ["Durak", "Redif", "Nakarat", "Uyak", "Beyit"],
 ["Hece ölçüsüyle yazılan şiirlerde dize belli yerlerde bölünür; bu bölünme yerine durak denir.", "Durak sözcüğün ortasına gelmez, sözcük bitiminde yapılır; 7’li hece ölçüsünde 4 + 3 gibi.", "Cevap: <b>durak</b>."]);
};
