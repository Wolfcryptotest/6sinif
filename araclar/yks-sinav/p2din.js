// Din Kültürü (AYT/TYT) ve AYT Edebiyat: soru artırma 2. parti (2027-01-02). Özgün sorular; doğru şık ilk yazılır.
// Ayet mealleri sure/ayet numarasıyla verildi; şiir örnekleri bu dosya için yazıldı.
module.exports = ({ S }) => {
const A = (k, z, q, o, a) => S("ayt-din", k, z, q, o, a, null);
const T = (k, z, q, o, a) => S("tyt-din", k, z, q, o, a, null);
const E = (k, z, q, o, a) => S("ayt-edb", k, z, q, o, a, null);
const P = (t) => `<p>${t}</p>`;
const IB = "İslam ve Bilim", HM = "Kur’an’a Göre Hz. Muhammed", TY = "İslam Düşüncesinde Tasavvufi Yorumlar", HC = "Hint ve Çin Dinleri";
const BI = "Bilgi ve İnanç", GN = "Hz. Muhammed ve Gençlik";
const SS = "Söz Sanatları", HE = "Halk Edebiyatı", TE = "Tanzimat Edebiyatı", ME = "Millî Edebiyat";

/* ===== AYT Din: İslam ve Bilim ===== */
A(IB, 2, P("Buhara yakınlarında doğan bu bilgin, tıp alanındaki birikimi derlediği <i>el-Kânûn fi’t-Tıb</i> adlı eseriyle tanınır. Eser Latinceye çevrilmiş, Avrupa’daki tıp okullarında yüzyıllar boyunca ders kitabı olarak okutulmuştur. Batı’da “Avicenna” adıyla anılır.") + "Metinde sözü edilen bilgin aşağıdakilerden hangisidir?",
 ["İbn Sînâ", "Bîrûnî", "İbn Rüşd", "Fârâbî", "Câbir b. Hayyân"],
 ["Bîrûnî astronomi ve coğrafya, İbn Rüşd felsefe, Fârâbî felsefe ve mantık, Câbir b. Hayyân kimya alanında öne çıkar.", "<i>el-Kânûn fi’t-Tıb</i> İbn Sînâ’nın eseridir; Batı’da Avicenna olarak bilinir.", "Cevap: <b>İbn Sînâ</b>."]);
A(IB, 2, P("I. Nizamiye Medreseleri – Fatih Sultan Mehmet<br>II. İstanbul Rasathanesi – Takıyyüddin er-Râsıd<br>III. Beytü’l-Hikme – Abbasiler döneminde Bağdat’ta kurulan çeviri ve araştırma merkezi") + "İslam medeniyetindeki bilim kurumlarıyla ilgili yukarıdaki eşleştirmelerden hangileri doğrudur?",
 ["II ve III", "Yalnız III", "Yalnız I", "I ve III", "I ve II"],
 ["Nizamiye Medreseleri Büyük Selçuklu veziri Nizâmülmülk’e aittir; Fatih’in kurduğu medreseler Sahn-ı Semân’dır, I yanlıştır.", "İstanbul Rasathanesi III. Murat döneminde Takıyyüddin tarafından kurulmuştur; II doğrudur.", "Beytü’l-Hikme Abbasi halifesi Me’mûn döneminde gelişmiş bir çeviri ve araştırma merkezidir; III doğrudur.", "Cevap: <b>II ve III</b>."]);
A(IB, 3, P("“Yaratan Rabbinin adıyla oku!” (Alak 96/1)<br>“De ki: Hiç bilenlerle bilmeyenler bir olur mu?” (Zümer 39/9)<br>“Şüphesiz göklerin ve yerin yaratılışında, gece ile gündüzün birbiri ardınca gelişinde akıl sahipleri için ibretler vardır.” (Âl-i İmrân 3/190)") +
 P("I. Kur’an, evreni gözlemlemeyi ve üzerinde düşünmeyi teşvik eder.<br>II. Kur’an, bilimsel kuramların ayrıntılarını veren bir fen kitabıdır.<br>III. İslam’a göre bilgi ve akıl, imanı güçlendiren unsurlardır.") + "Verilen ayetlerden numaralanmış yargılardan hangilerine ulaşılabilir?",
 ["I ve III", "Yalnız I", "Yalnız II", "I ve II", "II ve III"],
 ["Âl-i İmrân 3/190 evrendeki düzen üzerinde düşünmeye çağırır; I çıkarılır.", "Alak 96/1 ve Zümer 39/9 okumayı ve bilgiyi yüceltir; bilginin Allah’ı tanımaya yardım ettiği anlaşılır, III çıkarılır.", "Kur’an bir hidayet kitabıdır; bilimsel kuramların ayrıntısını vermez. II ayetlerden çıkarılamaz.", "Cevap: <b>I ve III</b>."]);
A(IB, 1, "Hindistan’ın dinlerini ve kültürünü incelediği <i>Tahkîku mâ li’l-Hind</i> adlı eseriyle tanınan, Dünya’nın yarıçapını hesaplamaya yönelik ölçümler yapan Müslüman bilgin aşağıdakilerden hangisidir?",
 ["Bîrûnî", "İbn Heysem", "Ali Kuşçu", "Fârâbî", "Hârizmî"],
 ["İbn Heysem optik, Ali Kuşçu astronomi ve matematik, Fârâbî felsefe, Hârizmî cebir alanında öne çıkar.", "Hindistan üzerine yazdığı eser ve Dünya’nın ölçüsüne dair çalışmaları Bîrûnî’ye aittir.", "Cevap: <b>Bîrûnî</b>."]);
A(IB, 2, P("12-13. yüzyıllarda Artuklu sarayında çalışan bu bilgin; su saatleri, su yükseltme düzenekleri ve kendi kendine çalışan makineler tasarlamıştır. Tasarımlarını çizimleriyle birlikte <i>el-Câmi‘ beyne’l-ilm ve’l-amel</i> adlı eserinde anlatmıştır.") + "Bu bilgin aşağıdakilerden hangisidir?",
 ["El-Cezerî", "İbn Heysem", "Uluğ Bey", "Akşemseddin", "Piri Reis"],
 ["İbn Heysem optik, Uluğ Bey astronomi, Akşemseddin tıp, Piri Reis denizcilik ve haritacılık alanında tanınır.", "Artuklu sarayında mekanik düzenekler tasarlayan ve bunları çizimli bir kitapta toplayan bilgin El-Cezerî’dir.", "Cevap: <b>El-Cezerî</b>."]);

/* ===== AYT Din: Kur’an’a Göre Hz. Muhammed ===== */
A(HM, 2, P("“Biz seni ancak âlemlere rahmet olarak gönderdik.” (Enbiyâ 21/107)") + "Bu ayette Hz. Muhammed’in hangi özelliği vurgulanmaktadır?",
 ["Âlemlere rahmet olarak gönderilmesi", "Peygamberlerin sonuncusu olması", "Vahiy alan bir insan olması", "Ümmî, yani okuma yazma bilmeyen biri olması", "Kur’an’ı sözleriyle açıklaması"],
 ["Ayetteki anahtar kavram “rahmet”tir; Hz. Muhammed’in gönderilişi bütün âlemler için bir rahmettir.", "Son peygamberlik Ahzâb 33/40’ta, insan oluşu Kehf 18/110’da vurgulanır; bu ayette bunlardan söz edilmez.", "Cevap: <b>âlemlere rahmet olarak gönderilmesi</b>."]);
A(HM, 2, P("“De ki: Ben de ancak sizin gibi bir insanım. Bana ilahınızın ancak bir tek ilah olduğu vahyolunuyor.” (Kehf 18/110)") + "Bu ayete göre Hz. Muhammed ile ilgili aşağıdakilerden hangisi söylenebilir?",
 ["Vahiy alan bir insan olduğu", "Son peygamber olduğu", "Müjdeleyici ve uyarıcı olduğu", "Bütün insanlığa gönderildiği", "Yüce bir ahlaka sahip olduğu"],
 ["Ayette Hz. Muhammed’in “sizin gibi bir insan” olduğu ve kendisine vahyedildiği birlikte belirtilir.", "Diğer özellikler başka ayetlerde geçer; bu ayette dile getirilmez.", "Cevap: <b>vahiy alan bir insan olduğu</b>."]);
A(HM, 3, P("“Allah’ın rahmeti sayesinde onlara yumuşak davrandın. Eğer kaba ve katı yürekli olsaydın, onlar çevrenden dağılıp giderlerdi. Artık onları affet, onlar için bağışlanma dile ve iş konusunda onlarla istişare et.” (Âl-i İmrân 3/159)") + "Bu ayetten Hz. Muhammed’le ilgili aşağıdakilerden hangisi <u>çıkarılamaz</u>?",
 ["Önemli kararları kimseye danışmadan aldığı", "İnsanlara yumuşak davrandığı", "Hata edenleri affetmesinin istendiği", "Çevresindekilere karşı merhametle davrandığı", "İstişareye önem vermesinin istendiği"],
 ["Ayette yumuşak davranma, merhamet, affetme, bağışlanma dileme ve istişare etme birlikte geçer.", "“İş konusunda onlarla istişare et” ifadesi danışmanın istendiğini gösterir; kararları tek başına alma bu ayetle çelişir.", "Cevap: <b>önemli kararları kimseye danışmadan aldığı</b>."]);
A(HM, 1, P("“İnsanlara, kendilerine indirileni açıklaman için sana da bu Kur’an’ı indirdik.” (Nahl 16/44)") + "Bu ayette Hz. Muhammed’in hangi görevi öne çıkmaktadır?",
 ["Kur’an’ı açıklama (tebyin)", "Savaşlarda komutanlık", "İnsanları ahiret hayatıyla uyarma", "Kur’an’ı yazıya geçirme", "Devlet başkanlığı"],
 ["Ayetteki “açıklaman için” ifadesi, Hz. Muhammed’in vahyi sözleri ve uygulamalarıyla açıklama görevine işaret eder.", "Bu göreve tebyin denir. Cevap: <b>Kur’an’ı açıklama (tebyin)</b>."]);

/* ===== AYT Din: İslam Düşüncesinde Tasavvufi Yorumlar ===== */
A(TY, 1, "Bahâeddin Nakşibend’e nispet edilen ve zikri sessiz (hafî) yapmayı esas alan tasavvufi yorum aşağıdakilerden hangisidir?",
 ["Nakşibendilik", "Kadirilik", "Mevlevilik", "Yesevilik", "Alevilik-Bektaşilik"],
 ["Kadirilik Abdülkadir Geylânî’ye, Mevlevilik Mevlânâ’ya, Yesevilik Ahmed Yesevî’ye, Bektaşilik Hacı Bektaş Velî’ye nispet edilir.", "Sessiz zikri öne çıkaran yol, adını Bahâeddin Nakşibend’den alan Nakşibendiliktir.", "Cevap: <b>Nakşibendilik</b>."]);
A(TY, 1, P("12. yüzyılda Bağdat’ta yaşayan bu mutasavvıfın adıyla anılan yol, İslam dünyasında geniş bir coğrafyaya yayılmıştır. Bu yolda sesli zikir öne çıkar; şeriata bağlılık ve yoksullara yardım vurgulanır.") + "Metinde söz edilen tasavvufi yorum aşağıdakilerden hangisidir?",
 ["Kadirilik", "Nakşibendilik", "Yesevilik", "Mevlevilik", "Alevilik-Bektaşilik"],
 ["Bağdat’ta yaşayan ve 12. yüzyılda vefat eden mutasavvıf Abdülkadir Geylânî’dir; onun adıyla anılan yol Kadiriliktir.", "Nakşibendilik sessiz zikirle, Yesevilik Orta Asya ile, Mevlevilik Konya ile anılır.", "Cevap: <b>Kadirilik</b>."]);
A(TY, 2, P("I. Cem<br>II. Hafî (sessiz) zikir<br>III. Musahiplik") + "Yukarıdakilerden hangileri Alevilik-Bektaşilik geleneğine özgü kavramlardandır?",
 ["I ve III", "Yalnız I", "Yalnız II", "I ve II", "II ve III"],
 ["Cem, Alevilik-Bektaşilikte topluca yapılan ibadet ve sohbet meclisidir.", "Sessiz zikir Nakşibendiliğin ayırt edici özelliğidir.", "Musahiplik, iki ailenin ömür boyu birbirine kardeş olma sözüdür; bu geleneğe özgüdür.", "Cevap: <b>I ve III</b>."]);
A(TY, 3, "Yesevilik, Kadirilik, Nakşibendilik, Mevlevilik ve Alevilik-Bektaşilik gibi tasavvufi yorumlarla ilgili aşağıdakilerden hangisi söylenebilir?",
 ["İslam’ın ahlak ilkelerini farklı yollarla yaşama çabasıdır", "Hepsinin kurucusu aynı yüzyılda ve aynı şehirde yaşamıştır", "Hepsinin ortaya çıktığı yer Anadolu topraklarıdır", "Hepsinde zikir yalnızca sesli ve topluca yapılan bir ibadettir", "Hepsi aynı mutasavvıfın öğretisine dayanan tek bir yoldur"],
 ["Ahmed Yesevî ve Abdülkadir Geylânî 12., Mevlânâ ve Hacı Bektaş Velî 13., Bahâeddin Nakşibend 14. yüzyılda yaşamıştır; kurucular aynı yüzyılda yaşamamıştır.", "Yesevilik Orta Asya’da, Kadirilik Bağdat’ta, Nakşibendilik Buhara’da doğmuştur; hepsi Anadolu’da ortaya çıkmamıştır. Nakşibendilikte sessiz zikir esastır.", "Bu yorumların ortak yönü, Kur’an ve sünnetteki ahlaki ilkeleri kendi yöntemleriyle yaşama çabasıdır.", "Cevap: <b>İslam’ın ahlak ilkelerini farklı yollarla yaşama çabasıdır</b>."]);

/* ===== AYT Din: Hint ve Çin Dinleri ===== */
A(HC, 1, "Kurucusu Lao Tzu kabul edilen, kutsal metni <i>Tao Te Ching</i> olan ve evrendeki doğal düzene uyumu öğütleyen Çin dini aşağıdakilerden hangisidir?",
 ["Taoizm", "Konfüçyüsçülük", "Budizm", "Hinduizm", "Şintoizm"],
 ["Konfüçyüsçülük Konfüçyüs’e, Budizm Buda’ya dayanır; Hinduizmin tek bir kurucusu yoktur; Şintoizm Japonya’ya özgüdür.", "Lao Tzu ve Tao Te Ching Taoizmle ilgilidir. Cevap: <b>Taoizm</b>."]);
A(HC, 2, P("Hinduizme göre kişinin bu hayatta yaptığı iyi ya da kötü eylemler, sonraki doğumunda nasıl bir hayat süreceğini belirler. Bu neden-sonuç yasası ruhun doğum ve ölüm döngüsünü sürdürür.") + "Metinde açıklanan kavram aşağıdakilerden hangisidir?",
 ["Karma", "Moksha", "Tao", "Nirvana", "Li"],
 ["Moksha ruhun doğum-ölüm döngüsünden kurtuluşudur; döngüyü sürdüren eylem yasası değildir.", "Tao Taoizmin, Li Konfüçyüsçülüğün kavramıdır; nirvana Budizmde arzuların sönmesiyle ulaşılan kurtuluştur.", "Eylemlerin sonraki hayatı belirlemesi karma yasasıdır. Cevap: <b>karma</b>."]);
A(HC, 1, P("Bu din, toplum düzeninin aile içindeki saygıya dayandığını savunur. Yönetici-yönetilen, baba-oğul, karı-koca, ağabey-kardeş ve arkadaşlar arasındaki beş temel ilişkiyi düzenler. Öğretileri kurucusunun sözlerinin toplandığı <i>Analektler</i> adlı eserde yer alır.") + "Metinde söz edilen din aşağıdakilerden hangisidir?",
 ["Konfüçyüsçülük", "Taoizm", "Caynizm", "Mahayana Budizmi", "Sihizm"],
 ["Beş temel ilişki, aileye ve atalara saygı ile Analektler Konfüçyüsçülüğün temel özellikleridir.", "Taoizm doğayla uyumu, Caynizm canlılara zarar vermemeyi, Budizm acıdan kurtuluşu öne çıkarır; Sihizm Hindistan’da doğmuştur.", "Cevap: <b>Konfüçyüsçülük</b>."]);
A(HC, 3, P("I. Kast sistemini dinî bir düzen olarak benimser.<br>II. Kutsal metinleri Tripitaka adıyla bilinir.<br>III. Kurucusu Siddhartha Gautama’dır.") + "Budizmle ilgili yukarıdaki bilgilerden hangileri doğrudur?",
 ["II ve III", "Yalnız III", "Yalnız I", "I ve III", "I ve II"],
 ["Kast sistemi Hinduizme özgüdür; Buda kurtuluşun kasta bağlı olmadığını öğretmiştir, I yanlıştır.", "Budist kutsal metinleri “üç sepet” anlamına gelen Tripitaka’da toplanmıştır; II doğrudur.", "Budizmin kurucusu “aydınlanmış” anlamında Buda diye anılan Siddhartha Gautama’dır; III doğrudur.", "Cevap: <b>II ve III</b>."]);

/* ===== TYT Din: Bilgi ve İnanç ===== */
T(BI, 1, "Aşağıdakilerden hangisi İslam’ın inanç esaslarından biri <u>değildir</u>?",
 ["Kurban kesmek", "Meleklere iman", "Ahirete iman", "Kadere iman", "Kitaplara iman"],
 ["İslam’ın inanç esasları Allah’a, meleklere, kitaplara, peygamberlere, ahirete ve kadere imandır.", "Kurban kesmek bir inanç esası değil, ibadettir. Cevap: <b>kurban kesmek</b>."]);
T(BI, 2, P("Ece, inandığı değerleri yalnızca ailesinden duyduğu için kabul etmekle yetinmemiş; okuyarak, araştırarak ve düşünerek bu değerlerin dayanaklarını öğrenmiş, inancını bilinçli bir şekilde benimsemiştir.") + "Ece’nin ulaştığı iman türü aşağıdakilerden hangisidir?",
 ["Tahkikî iman", "Taklidî iman", "Salih amel işleme", "Tevekkül", "İhlas"],
 ["Başkalarından duyduğu için inanmak taklidî imandır; Ece bununla yetinmemiştir.", "Araştırıp düşünerek, delillerine dayanarak inanmaya tahkikî iman denir.", "Cevap: <b>tahkikî iman</b>."]);
T(BI, 1, P("Murat, Kâbe’yi hiç görmemiştir. Ancak Kâbe’nin Mekke’de bulunduğunu, yalan üzerinde birleşmeleri mümkün olmayan çok sayıda kişinin aktardığı bilgilerden kesin olarak bilmektedir.") + "Murat’ın bu bilgisinin kaynağı aşağıdakilerden hangisidir?",
 ["Doğru haber", "Duyu organları", "Sezgi", "Deney", "Rüya"],
 ["Murat Kâbe’yi görmediği için bilgisi duyu organlarına dayanmaz; deney ya da sezgi de söz konusu değildir.", "Yalan üzerinde birleşmeleri mümkün olmayan topluluğun aktardığı haber (mütevatir haber), doğru haber türündendir.", "Cevap: <b>doğru haber</b>."]);
T(BI, 3, P("“Dinde zorlama yoktur. Artık doğrulukla sapıklık birbirinden ayrılmıştır.” (Bakara 2/256)") +
 P("I. İman, kişinin özgür iradesiyle verdiği bir karardır.<br>II. İman, baskı yoluyla kalbe yerleştirilebilir.<br>III. Akıl ve irade sahibi olmak dinî sorumluluğun şartıdır.") + "Bu ayet ve İslam’ın sorumluluk anlayışı dikkate alındığında yukarıdaki yargılardan hangileri doğrudur?",
 ["I ve III", "Yalnız I", "Yalnız II", "I ve II", "II ve III"],
 ["Ayet dinde zorlamayı reddeder; iman kişinin özgür seçimidir, I doğrudur ve II yanlıştır.", "İslam’da akıl ve irade sahibi olmayan kişi dinî açıdan sorumlu tutulmaz; III doğrudur.", "Cevap: <b>I ve III</b>."]);
T(BI, 2, P("“Asra yemin olsun ki insan gerçekten ziyan içindedir. Ancak iman edip salih amel işleyenler, birbirlerine hakkı ve sabrı tavsiye edenler bunun dışındadır.” (Asr 103/1-3)") + "Bu surede aşağıdakilerden hangisi vurgulanmaktadır?",
 ["İman ile salih amelin birbirini tamamladığı", "İmanın yalnızca dil ile söylemekten ibaret olduğu", "Salih amelin imandan bağımsız olarak kurtuluş sağladığı", "İbadetlerin belirli bir yaşta bırakılabileceği", "Zamanın dinî açıdan önemsiz olduğu"],
 ["Surede kurtuluşa erenler, iman eden ve salih amel işleyenler olarak birlikte anılır.", "Bu durum iman ile salih amelin birbirinden ayrılmadığını, birbirini tamamladığını gösterir; surenin zamana yeminle başlaması da zamanın önemine işarettir.", "Cevap: <b>iman ile salih amelin birbirini tamamladığı</b>."]);

/* ===== TYT Din: Hz. Muhammed ve Gençlik ===== */
T(GN, 1, "Hz. Muhammed’e peygamberlikten önce dürüstlüğü ve güvenilirliği nedeniyle Mekkelilerin verdiği lakap aşağıdakilerden hangisidir?",
 ["el-Emîn", "Hâtemü’l-enbiyâ", "Habîbullah", "Ebü’l-Kāsım", "Resûlullah"],
 ["Hâtemü’l-enbiyâ (son peygamber) ve Resûlullah (Allah’ın elçisi) peygamberliğiyle ilgili sıfatlardır; Ebü’l-Kāsım künyesidir.", "Mekkeliler ona gençliğinde “güvenilir” anlamında el-Emîn demiştir. Cevap: <b>el-Emîn</b>."]);
T(GN, 1, P("Kâbe onarılırken Hacerülesved’i yerine koyma onurunu paylaşamayan Mekke kabileleri arasında çatışma çıkacaktı. Kabileler, ilk gelen kişinin hakem olmasına karar verdi. Gelen, otuz beş yaşlarındaki Hz. Muhammed oldu. O, taşı bir örtünün üzerine koydu, her kabileden bir temsilcinin örtünün ucundan tutmasını istedi ve taşı kendi eliyle yerine yerleştirdi.") + "Bu olay Hz. Muhammed’in hangi özelliğini öne çıkarmaktadır?",
 ["Barışçıl ve uzlaştırıcı olmasını", "Ticarette başarılı olmasını", "Şiir ve hitabete ilgi duymasını", "Savaş stratejisi geliştirmesini", "Yalnızlığı ve tefekkürü sevmesini"],
 ["Hz. Muhammed her kabileyi onura ortak ederek çatışmayı önlemiştir.", "Bu, onun anlaşmazlıkları adaletle ve barışçıl yoldan çözen uzlaştırıcı kişiliğini gösterir.", "Cevap: <b>barışçıl ve uzlaştırıcı olmasını</b>."]);
T(GN, 2, P("• Genç yaştaki Mus‘ab b. Umeyr, İslam’ı öğretmek üzere Medine’ye gönderilmiştir.<br>• Zeyd b. Sâbit, genç yaşında vahiy kâtipliği yapmış; Hz. Muhammed’in isteğiyle başka bir dil öğrenmiştir.<br>• Üsâme b. Zeyd, henüz yirmi yaşına gelmeden bir ordunun komutanlığına getirilmiştir.") + "Bu örneklerden aşağıdaki sonuçlardan hangisine ulaşılabilir?",
 ["Hz. Muhammed gençlerin yeteneklerine güvenip onlara sorumluluk vermiştir.", "Hz. Muhammed önemli görevleri yalnızca yaşça büyük olan sahabilere vermiştir.", "Hz. Muhammed döneminde gençler eğitimle ilgilenmemiştir.", "Hz. Muhammed gençlerin askerlik yapmasına karşı çıkmıştır.", "Hz. Muhammed gençleri yalnızca ticaretle görevlendirmiştir."],
 ["Üç örnekte de genç sahabilere eğitim, yazı ve komutanlık gibi önemli görevler verilmiştir.", "Bu, Hz. Muhammed’in gençlerin yeteneklerine güvendiğini gösterir.", "Cevap: <b>Hz. Muhammed gençlerin yeteneklerine güvenip onlara sorumluluk vermiştir.</b>"]);
T(GN, 3, P("“Onlar Rablerine iman etmiş gençlerdi; biz de onların hidayetlerini artırdık.” (Kehf 18/13)<br>“Dediler ki: ‘İbrahim denilen bir gencin onları diline doladığını duyduk.’” (Enbiyâ 21/60)") + "Kur’an’da örnek olarak anlatılan Ashâb-ı Kehf ve Hz. İbrahim kıssalarındaki bu ifadelerden hareketle aşağıdakilerden hangisi söylenebilir?",
 ["Kur’an, inancını baskılara rağmen koruyan gençleri örnek gösterir.", "Kur’an, gençlerin dinî konularda sorumlu olmadığını bildirir.", "Kur’an’da örnek gösterilen kişilerin hepsi yaşlıdır.", "Kur’an, gençlerin toplumdan tamamen uzaklaşmasını ister.", "Kur’an, gençlerin atalarının inancını sorgulamadan sürdürmesini ister."],
 ["Ashâb-ı Kehf, inançları nedeniyle baskı gören ve mağaraya sığınan gençlerdir; Hz. İbrahim de genç yaşında kavminin putperestliğine karşı çıkmıştır.", "İki kıssada da gençler atalarının yanlış inancını sorgulamış ve inançlarında kararlı durmuştur.", "Cevap: <b>Kur’an, inancını baskılara rağmen koruyan gençleri örnek gösterir.</b>"]);

/* ===== AYT Edebiyat: Söz Sanatları ===== */
E(SS, 1, P("“Annemin sesi, kış gecesinde yanan bir ocak gibi sıcaktı.”") + "Bu cümledeki benzetmede benzetme yönü aşağıdakilerden hangisidir?",
 ["Sıcak olması", "Annemin sesi", "Ocak", "Gibi", "Kış gecesinde yanması"],
 ["Benzeyen “annemin sesi”, benzetilen “ocak”, benzetme edatı “gibi”dir.", "İki varlığın ortak özelliği olan benzetme yönü “sıcak” olmalarıdır.", "Cevap: <b>sıcak olması</b>."]);
E(SS, 2, "Aşağıdaki dizelerin hangisinde hüsn-i talil (güzel nedene bağlama) sanatı vardır?",
 ["Güneş her akşam denize gömülür / Senin yüzünü görüp utandığından", "Gülerken ağlıyordu, ağlarken gülüyordu / Bu şehrin çocukları", "Bir kuru dal gibiyim rüzgârda sallanan / Ne yaprak kaldı bende ne gölge", "Ne güzeldir bu yıldızlar, bu gece / Bu sessizlik, bu serin rüzgâr", "Ferhat’ın deldiği dağlar ne ki / Ben sevdam için denizleri kuruturum"],
 ["Güneşin batması doğal bir olaydır; dizede bu olay gerçek nedeni dışında, sevgilinin yüzünden utanmaya bağlanmıştır. Bu hüsn-i talildir.", "Diğerlerinde sırasıyla tezat, teşbih, coşkulu anlatım ile telmih ve mübalağa öne çıkar; doğal bir olaya hayalî neden gösterilmez.", "Cevap: <b>Güneş her akşam denize gömülür / Senin yüzünü görüp utandığından</b>."]);
E(SS, 2, P("Şu bahçeden geçen sevgili midir<br>Yoksa yere inmiş dolunay mıdır") + "Bu dizelerde ağır basan söz sanatı aşağıdakilerden hangisidir?",
 ["Tecahül-i arif", "Telmih", "Tariz (iğneleme)", "Tevriye", "Tezat"],
 ["Şair, gelenin sevgili olduğunu bildiği hâlde onu dolunaydan ayıramıyormuş gibi davranır.", "Bilinen bir şeyi bilmezlikten gelme tecahül-i ariftir. Dizelerde bir olaya gönderme, iğneleme, çift anlamlı söz ya da karşıtlık yoktur.", "Cevap: <b>tecahül-i arif</b>."]);
E(SS, 2, P("I. Bütün mahalle pencerelere koştu.<br>II. Kırmızı ışık yanınca bütün arabalar durdu.<br>III. Bütün gece Fuzulî’yi okudum.") + "Numaralanmış cümlelerin hangilerinde mecaz-ı mürsel (ad aktarması) vardır?",
 ["I ve III", "Yalnız I", "Yalnız III", "I ve II", "II ve III"],
 ["I’de “mahalle” sözüyle mahallede yaşayan insanlar kastedilmiştir; ad aktarması vardır.", "III’te “Fuzulî” sözüyle şairin şiirleri kastedilmiştir; ad aktarması vardır.", "II’deki sözcükler gerçek anlamlarıyla kullanılmıştır.", "Cevap: <b>I ve III</b>."]);
E(SS, 3, P("“Maçtan sonra sahadan çıkan aslanları tribünler ayakta alkışladı.”") + "Bu cümlede “aslanlar” sözcüğüyle yapılan söz sanatı aşağıdakilerden hangisidir?",
 ["Açık istiare", "Kapalı istiare", "Mecaz-ı mürsel", "Teşbih-i beliğ", "Kinaye"],
 ["Oyuncular cesaretleri yönüyle aslana benzetilmiş; cümlede yalnız benzetilen (aslanlar) kullanılmıştır. Bu açık istiaredir.", "Benzeyen (oyuncular) söylenmediği için teşbih-i beliğ değildir; benzetilenin kendisi söylendiği için kapalı istiare de değildir.", "Cümledeki mecaz-ı mürsel “tribünler” (seyirciler) sözcüğündedir; soru “aslanlar”ı sormaktadır.", "Cevap: <b>açık istiare</b>."]);

/* ===== AYT Edebiyat: Halk Edebiyatı ===== */
E(HE, 1, "Anonim halk edebiyatında genellikle 7’li hece ölçüsüyle söylenen, tek dörtlükten oluşan, uyak düzeni çoğunlukla aaxa olan ve ilk iki dizesi doldurma olabilen nazım türü aşağıdakilerden hangisidir?",
 ["Mani", "Türkü", "Koşma", "Varsağı", "Semai"],
 ["Türkü bent ve kavuştaklardan oluşur; koşma 11’li, varsağı ve semai 8’li hece ölçüsüyle yazılır ve birden çok dörtlüktür.", "Tek dörtlüklü, 7’li, aaxa uyaklı anonim tür manidir.", "Cevap: <b>mani</b>."]);
E(HE, 2, P("I. Karacaoğlan – Doğa, aşk ve ayrılığı işleyen lirik koşmalar<br>II. Dadaloğlu – Avşar Türkmenlerinin iskânına karşı söylenen koçaklamalar<br>III. Kayıkçı Kul Mustafa – Aruz ölçüsüyle yazılmış tasavvufi mesneviler") + "Âşık edebiyatı şairleriyle ilgili yukarıdaki eşleştirmelerden hangileri doğrudur?",
 ["I ve II", "Yalnız I", "Yalnız III", "I ve III", "II ve III"],
 ["Karacaoğlan lirik koşmalarıyla, Dadaloğlu göçebe Türkmenlerin zorla iskânına karşı söylediği coşkulu koçaklamalarıyla tanınır; I ve II doğrudur.", "Kayıkçı Kul Mustafa en çok “Genç Osman Destanı” ile bilinir; III yanlıştır.", "Cevap: <b>I ve II</b>."]);
E(HE, 2, "Dinî-tasavvufi halk edebiyatında Alevi-Bektaşi şairlerinin tarikat inançlarını ve ilkelerini anlattıkları şiirlere ne ad verilir?",
 ["Nefes", "Nutuk", "Devriye", "Şathiye", "Methiye"],
 ["Nutuk tarikata yeni girenlere yol ve adap öğretmek için, devriye varlığın Allah’tan gelip yine ona dönüşünü anlatmak için, şathiye ise tasavvufi düşünceleri alaycı ve şaşırtıcı bir dille söylemek için yazılır.", "Methiye bir kişiyi övme amaçlı şiirdir.", "Alevi-Bektaşi şairlerinin tarikat inançlarını işleyen şiirlerine nefes denir. Cevap: <b>nefes</b>."]);
E(HE, 2, P("Ağalar sofrada, yoksul kapıda<br>Adalet dediğin hep sözde kalmış<br>Kadılar rüşvetin tatlı tadında<br>Garibin hakkını ellere salmış") + "Bu dörtlük, konusu bakımından aşağıdaki âşık edebiyatı türlerinden hangisine örnektir?",
 ["Taşlama", "Güzelleme", "Koçaklama", "Ağıt", "Destan"],
 ["Dörtlükte ağaların ve kadıların haksızlıkları, toplumdaki adaletsizlik yerilmektedir.", "Bir kişiyi ya da toplumsal aksaklıkları yermek amacıyla söylenen şiirler taşlamadır. Güzelleme övgü, koçaklama yiğitlik, ağıt ölüm acısı, destan önemli olaylarla ilgilidir.", "Cevap: <b>taşlama</b>."]);
E(HE, 3, P("I. “Cönk”, âşıkların saz çalarken kullandıkları mızrabın adıdır.<br>II. Rüyasında bir pirin elinden içki içerek âşıklık yeteneği kazandığına inanılan âşıklara “badeli âşık” denir.<br>III. Âşığın son dörtlükte mahlasını söylemesine “tapşırma” denir.") + "Âşık edebiyatı terimleriyle ilgili yukarıdaki açıklamalardan hangileri doğrudur?",
 ["II ve III", "Yalnız III", "Yalnız I", "I ve III", "I ve II"],
 ["Cönk, âşıkların ve halkın şiirleri yazdığı uzun ve dar defterdir; I yanlıştır.", "Badeli (bade içmiş) âşıklık, rüyada pir elinden bade içerek âşık olma inancıdır; II doğrudur.", "Tapşırma, âşığın mahlasını şiirin son dörtlüğünde söylemesidir; III doğrudur.", "Cevap: <b>II ve III</b>."]);

/* ===== AYT Edebiyat: Tanzimat Edebiyatı ===== */
E(TE, 1, "Bir Türk yazar tarafından yazılmış ilk yerli tiyatro eseri kabul edilen eser ve yazarı aşağıdakilerden hangisidir?",
 ["Şair Evlenmesi – Şinasi", "Vatan yahut Silistre – Namık Kemal", "Eşber – Abdülhak Hâmit", "Zavallı Çocuk – Namık Kemal", "Duhter-i Hindû – Abdülhak Hâmit"],
 ["Seçeneklerdeki eser-yazar eşleştirmelerinin hepsi doğrudur; ancak soru “ilk yerli tiyatro eseri”ni sormaktadır.", "Şinasi’nin 1860’ta yayımlanan tek perdelik komedisi Şair Evlenmesi bu unvanı taşır.", "Cevap: <b>Şair Evlenmesi – Şinasi</b>."]);
E(TE, 2, "Bihruz Bey tipi üzerinden yanlış Batılılaşmayı ve alafranga özentisini eleştiren, Türk edebiyatının ilk realist romanı sayılan eser ile yazarı aşağıdakilerden hangisidir?",
 ["Araba Sevdası – Recaizade Mahmut Ekrem", "Felatun Bey ile Rakım Efendi – Ahmet Mithat", "Sergüzeşt – Samipaşazade Sezai", "Karabibik – Nabizade Nâzım", "İntibah – Namık Kemal"],
 ["Felatun Bey ile Rakım Efendi de yanlış Batılılaşmayı işler; ancak züppe tipinin adı Felatun Bey’dir.", "Bihruz Bey, Recaizade Mahmut Ekrem’in Araba Sevdası romanının kahramanıdır ve eser realist anlayışla yazılmış ilk roman sayılır.", "Cevap: <b>Araba Sevdası – Recaizade Mahmut Ekrem</b>."]);
E(TE, 2, "Tanzimat Dönemi ile ilgili aşağıdaki eser-yazar eşleştirmelerinden hangisi <u>yanlıştır</u>?",
 ["Makber – Namık Kemal", "Harabat – Ziya Paşa", "Letaif-i Rivayat – Ahmet Mithat", "Cezmi – Namık Kemal", "Sergüzeşt – Samipaşazade Sezai"],
 ["Harabat Ziya Paşa’nın antolojisi, Letaif-i Rivayat Ahmet Mithat’ın hikâyeleri, Cezmi Namık Kemal’in tarihî romanı, Sergüzeşt Samipaşazade Sezai’nin romanıdır.", "Makber, eşinin ölümü üzerine yazdığı mersiye niteliğindeki şiiriyle Abdülhak Hâmit Tarhan’a aittir.", "Cevap: <b>Makber – Namık Kemal</b>."]);
E(TE, 3, P("I. İkinci dönem sanatçıları siyasi ve toplumsal konulara birinci dönem sanatçılarından daha çok ağırlık vermiştir.<br>II. İkinci dönemde “sanat sanat içindir” anlayışı öne çıkmıştır.<br>III. Birinci dönem sanatçıları edebiyatı halkı eğitmenin ve yeni fikirleri yaymanın aracı olarak görmüştür.") + "Tanzimat edebiyatının dönemleriyle ilgili yukarıdaki yargılardan hangileri doğrudur?",
 ["II ve III", "Yalnız III", "Yalnız I", "I ve III", "I ve II"],
 ["Siyasi baskılar nedeniyle ikinci dönemde siyasi ve toplumsal konular geri plana çekilmiştir; I yanlıştır.", "Recaizade Mahmut Ekrem, Abdülhak Hâmit ve Samipaşazade Sezai’nin ikinci döneminde bireysel konular ve “sanat için sanat” anlayışı öne çıkar; II doğrudur.", "Şinasi, Namık Kemal ve Ziya Paşa gibi birinci dönem sanatçıları “toplum için sanat” anlayışıyla yazmıştır; III doğrudur.", "Cevap: <b>II ve III</b>."]);
E(TE, 2, P("Bu sanatçı, “Şiir ve İnşa” makalesinde halk şiirini gerçek Türk şiiri olarak görmüş, divan şiirini ise yabancı kaynaklı bulmuştur. Ancak sonradan hazırladığı <i>Harabat</i> antolojisinin önsözünde divan şiirini övüp halk şiirini küçümseyerek bu görüşüyle çelişmiştir.") + "Metinde sözü edilen sanatçı aşağıdakilerden hangisidir?",
 ["Ziya Paşa", "Namık Kemal", "Şinasi", "Ahmet Mithat", "Muallim Naci"],
 ["Harabat, Ziya Paşa’nın divan şiirinden örnekler seçerek hazırladığı antolojidir.", "“Şiir ve İnşa”daki görüşleriyle Harabat önsözündeki görüşleri arasındaki çelişki Ziya Paşa’yla ilgili bilinen bir durumdur; Namık Kemal bu çelişkiyi eleştirmiştir.", "Cevap: <b>Ziya Paşa</b>."]);

/* ===== AYT Edebiyat: Millî Edebiyat ===== */
E(ME, 1, "“Kaşağı”, “Forsa”, “Pembe İncili Kaftan” ve “Yalnız Efe” adlı hikâyelerin yazarı aşağıdakilerden hangisidir?",
 ["Ömer Seyfettin", "Refik Halit Karay", "Halide Edip Adıvar", "Yakup Kadri Karaosmanoğlu", "Reşat Nuri Güntekin"],
 ["Bu hikâyeler, sade diliyle Millî Edebiyat hikâyeciliğinin öncüsü olan Ömer Seyfettin’e aittir.", "Cevap: <b>Ömer Seyfettin</b>."]);
E(ME, 2, "Aşağıdaki şairlerden hangisi Beş Hececiler arasında <u>yer almaz</u>?",
 ["Ahmet Haşim", "Faruk Nafiz Çamlıbel", "Enis Behiç Koryürek", "Halit Fahri Ozansoy", "Orhan Seyfi Orhon"],
 ["Beş Hececiler; Faruk Nafiz Çamlıbel, Enis Behiç Koryürek, Halit Fahri Ozansoy, Orhan Seyfi Orhon ve Yusuf Ziya Ortaç’tır.", "Ahmet Haşim aruzu kullanan, sembolizme yakın, topluluk dışı bir şairdir.", "Cevap: <b>Ahmet Haşim</b>."]);
E(ME, 2, P("I. Han Duvarları – Faruk Nafiz Çamlıbel<br>II. Memleket Hikâyeleri – Refik Halit Karay<br>III. Kiralık Konak – Reşat Nuri Güntekin") + "Yukarıdaki eser-yazar eşleştirmelerinden hangileri doğrudur?",
 ["I ve II", "Yalnız I", "Yalnız III", "I ve III", "II ve III"],
 ["Han Duvarları Faruk Nafiz’in, Memleket Hikâyeleri Refik Halit’in eseridir; I ve II doğrudur.", "Kiralık Konak, Yakup Kadri Karaosmanoğlu’nun romanıdır; III yanlıştır.", "Cevap: <b>I ve II</b>."]);
E(ME, 3, P("I. <i>Safahat</i>’taki manzum hikâyelerinde gözleme dayalı, gerçekçi bir anlatım vardır.<br>II. Aruz ölçüsünü konuşma diline yaklaştırarak başarıyla kullanmıştır.<br>III. Sembolizmin etkisiyle yazdığı şiirlerini <i>Göl Saatleri</i> adlı kitabında toplamıştır.") + "Mehmet Âkif Ersoy ile ilgili yukarıdaki bilgilerden hangileri doğrudur?",
 ["I ve II", "Yalnız I", "Yalnız III", "I ve III", "II ve III"],
 ["Mehmet Âkif, Safahat’taki manzum hikâyelerinde toplumu gözleme dayalı, gerçekçi bir anlatımla yansıtmıştır; I doğrudur.", "Aruzu Türkçenin konuşma diline ustalıkla uygulamıştır; II doğrudur.", "Göl Saatleri, sembolist şair Ahmet Haşim’in eseridir; III yanlıştır.", "Cevap: <b>I ve II</b>."]);
E(ME, 2, P("1897 Osmanlı-Yunan Savaşı sırasında yazdığı “Cenge Giderken” şiirinde hece ölçüsünü ve sade Türkçeyi kullanan bu şair, millî şiirin öncülerinden sayılır ve “Millî Şair” diye anılır.") + "Metinde sözü edilen şair aşağıdakilerden hangisidir?",
 ["Mehmet Emin Yurdakul", "Ziya Gökalp", "Mehmet Âkif Ersoy", "Yahya Kemal Beyatlı", "Abdülhak Şinasi Hisar"],
 ["Mehmet Âkif ve Yahya Kemal aruzu kullanmıştır; Ziya Gökalp de hece ölçüsünü kullanmıştır ancak “Cenge Giderken” onun değildir; Abdülhak Şinasi Hisar ise şair değil, düzyazı yazarıdır.", "“Cenge Giderken” (“Ben bir Türk’üm; dinim, cinsim uludur” dizesiyle tanınır) Mehmet Emin Yurdakul’a aittir.", "Cevap: <b>Mehmet Emin Yurdakul</b>."]);
};
