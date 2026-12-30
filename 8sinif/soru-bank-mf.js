// 8. sınıf ek soru bankası — Matematik ve Fen. Biçim: soru | DOĞRU | yanlış1 ; yanlış2 ; yanlış3 | çözüm
window.SORU_EK = Object.assign(window.SORU_EK || {}, {
// LGS tarzı (günlük hayat bağlamı, tablo, çok adımlı) sorular — 1. dönem konuları (2026-12-11)
mat1k1: `Bir okuldaki 96 öğrenci, her sırada eşit sayıda öğrenci olacak şekilde sıralara diziliyor. Her sırada en az 5, en çok 20 öğrenci olacaksa kaç farklı dizilim yapılabilir? | 4 | 12 ; 3 ; 6 | 96'nın çarpanları: 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 96. 5 ile 20 arasında olanlar 6, 8, 12, 16 → 4 farklı dizilim.
Ayşe, bir kenarı 1 cm olan 40 eş kare kartı boşluk bırakmadan ve üst üste koymadan yan yana dizerek dikdörtgenler oluşturuyor. Oluşturabileceği dikdörtgenlerden çevresi en küçük olanın çevresi kaç cm'dir? | 26 | 28 ; 44 ; 82 | 40 = 1·40 = 2·20 = 4·10 = 5·8. Çevreler 82, 44, 28 ve 26 cm'dir. Kenarlar birbirine yaklaştıkça çevre küçülür → 5 × 8 dikdörtgenin çevresi 2·(5 + 8) = 26 cm.
Bir doğal sayının asal çarpanlara ayrılmış hâli 2ᵃ · 3 · 5 biçimindedir ve bu sayının 16 tane doğal sayı böleni vardır. Bu sayı kaçtır? | 120 | 60 ; 240 ; 30 | Bölen sayısı (a + 1)·(1 + 1)·(1 + 1) = 16 → a + 1 = 4 → a = 3. Sayı 2³ · 3 · 5 = 120.`,
mat1k2: `Bir manav 60 elma, 84 armut ve 108 portakalı hiç meyve artmayacak şekilde kasalara yerleştiriyor. Her kasada tek tür meyve ve bütün kasalarda eşit sayıda meyve olacaktır. En az kaç kasa kullanılır? | 21 | 12 ; 18 ; 24 | En az kasa için kasadaki meyve sayısı en büyük olmalı: EBOB(60, 84, 108) = 12. Kasa sayısı 60/12 + 84/12 + 108/12 = 5 + 7 + 9 = 21.
Bir parktaki iki fıskiyeden biri 6 dakikada bir, diğeri 8 dakikada bir su fışkırtıyor. İkisi saat 10.00'da birlikte su fışkırttığına göre 10.00 ile 11.00 arasında (10.00 dahil) kaç kez birlikte su fışkırtırlar? | 3 | 2 ; 4 ; 5 | EKOK(6, 8) = 24 dakika. Birlikte fışkırttıkları anlar: 10.00, 10.24, 10.48 → 3 kez (bir sonraki 11.12'dir).
Bir kutudaki kalemler 4'erli sayıldığında 3, 6'şarlı sayıldığında 5 kalem artıyor. Kutuda 50'den az kalem olduğuna göre kutuda en çok kaç kalem vardır? | 47 | 35 ; 49 ; 23 | Kutuya 1 kalem eklense hem 4'e hem 6'ya tam bölünürdü: kalem sayısı + 1, EKOK(4, 6) = 12'nin katıdır. Kalem sayısı 11, 23, 35, 47 olabilir; 50'den küçük en büyüğü 47.`,
mat2k2: `Bir bakteri türü her saatte ikiye bölünerek çoğalıyor. Başlangıçta 2⁵ bakteri bulunan bir kapta 6 saat sonra kaç bakteri olur? | 2¹¹ | 2³⁰ ; 6 · 2⁵ ; 2¹² | Her saat bakteri sayısı 2 ile çarpılır: 2⁵ · 2⁶ = 2⁵⁺⁶ = 2¹¹. Üsler toplanır, çarpılmaz.
Bir deneyde kullanılan A tozunun kütlesi 4 × 10⁻⁵ kg, B tozunun kütlesi 2 × 10⁻² kg'dır. B tozunun kütlesi, A tozunun kütlesinin kaç katıdır? | 500 | 50 ; 5000 ; 0,002 | (2 × 10⁻²) ÷ (4 × 10⁻⁵) = (2 ÷ 4) × 10⁻²⁻⁽⁻⁵⁾ = 0,5 × 10³ = 500.
Işığın boşluktaki hızı yaklaşık 3 × 10⁸ m/s'dir. Işığın 5 × 10² saniyede aldığı yolun bilimsel gösterimi hangisidir? | 1,5 × 10¹¹ m | 1,5 × 10¹⁰ m ; 8 × 10¹⁰ m ; 1,5 × 10¹⁶ m | Yol = hız × zaman = (3 · 5) × 10⁸⁺² = 15 × 10¹⁰ = 1,5 × 10¹¹ m. Bilimsel gösterimde katsayı 1 ile 10 arasında olmalıdır. (Bu uzaklık, Güneş ile Dünya arasındaki ortalama uzaklığa yakındır.)`,
mat3k1: `Bir bahçıvan 200 fidanı, satır ve sütun sayısı eşit olan kare biçimli bir düzende dikmek istiyor. Oluşturabileceği en büyük kare düzeni kurduğunda kaç fidan artar? | 4 | 0 ; 25 ; 56 | 14² = 196 ≤ 200 < 225 = 15². 14 satır × 14 sütun = 196 fidan dikilir, 200 − 196 = 4 fidan artar.
Alanı 50 m² olan kare biçimli bir odanın bir kenar uzunluğu için hangisi doğrudur? | 7 ile 8 m arasındadır, 7'ye daha yakındır | 7 ile 8 m arasındadır, 8'e daha yakındır ; 6 ile 7 m arasındadır, 7'ye daha yakındır ; 25 ile 26 m arasındadır | Kenar √50'dir. 49 < 50 < 64 → 7 < √50 < 8. 50 sayısı 49'a çok yakın olduğu için √50 de 7'ye yakındır (≈ 7,07).
Kenar uzunlukları 4 cm ve 9 cm olan bir dikdörtgen ile alanı aynı olan bir karenin bir kenar uzunluğu kaç cm'dir? | 6 | 6,5 ; 13 ; 36 | Dikdörtgenin alanı 4 · 9 = 36 cm². Karenin kenarı √36 = 6 cm. (6,5 kenarların ortalamasıdır, alan için kullanılmaz.)`,
mat3k2: `Alanları 18 cm² ve 32 cm² olan iki kare, alt kenarları aynı doğru üzerinde olacak şekilde yan yana konuyor. Oluşan şeklin alt kenarının uzunluğu kaç cm'dir? | 7√2 | √50 ; 14 ; 12√2 | Kenarlar √18 = 3√2 ve √32 = 4√2 cm'dir. Toplam 3√2 + 4√2 = 7√2 cm. Köklü ifadeler toplanırken kök içleri toplanmaz: √18 + √32 ≠ √50.
Ali'nin ipi √0,81 m, Ayşe'nin ipi √1,44 m uzunluğundadır. İki ip uç uca eklenirse toplam uzunluk kaç metre olur? | 2,1 | 1,5 ; 0,21 ; 2,25 | √0,81 = 0,9 ve √1,44 = 1,2. Toplam 0,9 + 1,2 = 2,1 m.
√2 ≈ 1,41 alındığında √18 + √8 işleminin sonucu yaklaşık kaçtır? | 7,05 | 5,10 ; 9,87 ; 6,05 | √18 = 3√2, √8 = 2√2 → 5√2 ≈ 5 · 1,41 = 7,05.`,
mat5k1: `Bir okulun spor kurslarına kayıtlı öğrenci sayıları şöyledir: futbol 18, voleybol 12, basketbol 10, yüzme 8. Her öğrenci yalnız bir kursa gidiyor. Bu öğrenciler arasından rastgele seçilen birinin voleybol kursuna gitmeyen bir öğrenci olma olasılığı kaçtır? | 3/4 | 1/4 ; 1/3 ; 2/3 | Toplam 18 + 12 + 10 + 8 = 48 öğrenci. Voleybola gitmeyen 48 − 12 = 36 öğrenci → 36/48 = 3/4.
Bir torbada 3 kırmızı ve 5 mavi bilye vardır. Torbadan kaç mavi bilye çıkarılırsa rastgele çekilen bir bilyenin kırmızı olma olasılığı 3/5 olur? | 3 | 2 ; 5 ; 1 | Kırmızı sayısı değişmez. Olasılık 3/5 ise torbada toplam 5 bilye kalmalıdır: 3 kırmızı + 2 mavi. 5 − 2 = 3 mavi bilye çıkarılır.
Eşit bölmeli bir çarkın 12 bölmesinden 5'i kırmızı, 4'ü sarı, kalanı yeşildir. Çark çevrildiğinde hangi rengin gelme olasılığı en azdır ve bu olasılık kaçtır? | Yeşil, 1/4 | Yeşil, 1/3 ; Sarı, 1/3 ; Kırmızı, 5/12 | Yeşil bölme sayısı 12 − 5 − 4 = 3. En az bölmesi olan renk yeşildir: 3/12 = 1/4.`,
mat6k2: `Kenar uzunluğu (x + 3) cm olan kare biçimli bir fotoğrafın çevresine her yönden 1 cm genişliğinde çerçeve yapılıyor. Çerçevenin alanını gösteren cebirsel ifade hangisidir? | 4x + 16 | 4x + 12 ; 2x + 8 ; 4 | Çerçeveli karenin kenarı x + 5 olur. Çerçeve alanı (x + 5)² − (x + 3)² = (x + 5 − x − 3)(x + 5 + x + 3) = 2 · (2x + 8) = 4x + 16. 4x + 12 cevabında köşelerdeki dört küçük kare unutulmuştur.
Kenar uzunluğu a cm olan kare biçimli bir kartonun köşesinden kenar uzunluğu b cm olan bir kare kesilip çıkarılıyor. Kalan parçanın alanı 91 cm² ve a + b = 13 ise a − b kaçtır? | 7 | 13 ; 6 ; 78 | Kalan alan a² − b² = (a − b)(a + b) = 91. a + b = 13 → (a − b) · 13 = 91 → a − b = 7.
51 · 49 işlemini zihinden kolayca yapmak için hangi özdeşlik kullanılabilir ve sonuç kaçtır? | İki kare farkı, 2499 | İki kare farkı, 2501 ; Tam kare, 2601 ; Tam kare, 2401 | 51 · 49 = (50 + 1)(50 − 1) = 50² − 1² = 2500 − 1 = 2499.`,

mat4k1: `Zaman içindeki değişimi göstermek için en uygun grafik hangisidir? | Çizgi grafiği | Daire grafiği ; Sıklık tablosu ; Pasta grafiği | Çizgi grafiği artış ve azalışı zamana göre gösterir.
Farklı kategorilerdeki miktarları karşılaştırmak için en uygun grafik hangisidir? | Sütun grafiği | Çizgi grafiği ; Koordinat düzlemi ; Sayı doğrusu | Sütunların yükseklikleri kolayca karşılaştırılır.
Bir sütun grafiğinde Pazartesi 20, Salı 35, Çarşamba 15 kitap satılmıştır. Toplam kaç kitap satılmıştır? | 70 | 60 ; 55 ; 75 | 20 + 35 + 15 = 70.
Aynı grafikte en çok satışın olduğu gün ile en az satışın olduğu gün arasındaki fark kaçtır? | 20 | 15 ; 5 ; 35 | 35 − 15 = 20.
Bir çizgi grafiğinde sıcaklık 08.00'de 12 °C, 12.00'de 20 °C, 16.00'da 16 °C'dir. En büyük artış hangi aralıktadır? | 08.00–12.00 | 12.00–16.00 ; Değişmemiştir ; 16.00'dan sonra | 8 °C artmıştır; sonra 4 °C azalmıştır.
Aynı verilerde 12.00–16.00 arasında sıcaklık nasıl değişmiştir? | 4 °C azalmıştır | 4 °C artmıştır ; 8 °C azalmıştır ; Değişmemiştir | 20 − 16 = 4 °C azalma.
Bir sınıfta 30 öğrencinin 12'si futbolu, 9'u basketbolu, kalanı voleybolu seçmiştir. Voleybolu kaç öğrenci seçmiştir? | 9 | 12 ; 6 ; 21 | 30 − 12 − 9 = 9.
Bir sütun grafiğinde dikey eksen genellikle neyi gösterir? | Miktarı (sayısal değeri) | Kategorinin adını ; Grafiğin başlığını ; Renkleri | Yatay eksende kategoriler, dikey eksende değerler olur.
Bir çizgi grafiğinde çizginin yatay olduğu bölüm neyi gösterir? | Değerin değişmediğini | Değerin hızla arttığını ; Değerin azaldığını ; Verinin eksik olduğunu | Yatay çizgi sabit değer demektir.
Bir mağazanın 4 aylık satışları 40, 55, 50 ve 75'tir. Aylık ortalama satış kaçtır? | 55 | 50 ; 60 ; 52 | (40 + 55 + 50 + 75) ÷ 4 = 220 ÷ 4 = 55.
İki farklı sınıfın aylara göre kitap okuma sayılarını aynı grafikte karşılaştırmak için hangisi uygundur? | İkili sütun ya da çift çizgi grafiği | Tek bir daire grafiği ; Sayı doğrusu ; Tablo kullanılamaz | Aynı grafikte iki veri grubu ayrı renklerle gösterilir.`,

mat6k1: `2x · 3x işleminin sonucu nedir? | 6x² | 5x ; 6x ; 5x² | Katsayılar çarpılır, aynı tabanlı x'ler x² olur.
3(x + 4) ifadesinin eşiti nedir? | 3x + 12 | 3x + 4 ; x + 12 ; 3x + 7 | Dağılma özelliği: 3·x + 3·4.
(x + 2)(x + 3) çarpımının sonucu nedir? | x² + 5x + 6 | x² + 6x + 5 ; x² + 6 ; 2x + 5 | x² + 3x + 2x + 6.
(x − 4)(x + 4) çarpımının sonucu nedir? | x² − 16 | x² + 16 ; x² − 8x − 16 ; x² − 8 | İki kare farkı: a² − b².
(a + b)² ifadesinin açılımı nedir? | a² + 2ab + b² | a² + b² ; a² + ab + b² ; 2a + 2b | Tam kare özdeşliği.
(x − 3)² ifadesinin açılımı nedir? | x² − 6x + 9 | x² − 9 ; x² + 6x + 9 ; x² − 3x + 9 | (a − b)² = a² − 2ab + b².
−2x(x − 5) ifadesinin eşiti nedir? | −2x² + 10x | −2x² − 10x ; 2x² − 10x ; −2x − 10 | −2x · x = −2x², −2x · (−5) = +10x.
x² − 9 ifadesinin çarpanlarına ayrılmış hâli nedir? | (x − 3)(x + 3) | (x − 9)(x + 1) ; (x − 3)² ; (x + 9)(x − 1) | İki kare farkı özdeşliği.
Kenarları (x + 2) cm ve (x + 1) cm olan dikdörtgenin alanını gösteren ifade hangisidir? | x² + 3x + 2 | 2x + 3 ; x² + 2 ; x² + 3x + 3 | (x + 2)(x + 1) = x² + x + 2x + 2.
x² + 6x + 9 ifadesi hangisinin karesidir? | (x + 3) | (x + 9) ; (x + 6) ; (x − 3) | (x + 3)² = x² + 6x + 9.
4x²y · 2xy işleminin sonucu nedir? | 8x³y² | 6x²y ; 8x²y² ; 8x³y | Katsayılar 4·2 = 8, x²·x = x³, y·y = y².`,

mat9k1: `Bir üçgende bir köşeyi karşı kenarın orta noktasına birleştiren doğru parçasına ne denir? | Kenarortay | Açıortay ; Yükseklik ; Orta dikme | Kenarortay karşı kenarı iki eş parçaya ayırır.
Bir üçgende bir açıyı iki eş açıya ayıran doğru parçasına ne denir? | Açıortay | Kenarortay ; Yükseklik ; Hipotenüs | Açıortay açıyı ikiye böler.
Bir köşeden karşı kenara çizilen dikmeye ne denir? | Yükseklik | Kenarortay ; Açıortay ; Köşegen | Yükseklik karşı kenarla 90° açı yapar.
Kenar uzunlukları 3 cm, 4 cm ve x cm olan bir üçgende x hangisi olamaz? | 7 | 2 ; 5 ; 6 | Üçgen eşitsizliği: 1 < x < 7 olmalıdır.
Kenar uzunlukları 5 cm ve 9 cm olan üçgenin üçüncü kenarı tam sayı olarak en az kaç cm olabilir? | 5 | 4 ; 3 ; 14 | 9 − 5 < x < 9 + 5 → 4 < x < 14; en küçük tam sayı 5.
Aynı üçgenin üçüncü kenarı tam sayı olarak en çok kaç cm olabilir? | 13 | 14 ; 12 ; 15 | x < 14 olduğundan en büyük tam sayı 13.
Hangi uzunluklarla bir üçgen çizilebilir? | 4, 5, 8 | 2, 3, 6 ; 1, 1, 3 ; 3, 4, 8 | Her kenar diğer ikisinin toplamından küçük olmalıdır: 4 + 5 = 9 > 8.
Bir üçgende en büyük açının karşısındaki kenar nasıldır? | En uzun kenardır | En kısa kenardır ; Orta uzunluktadır ; Her zaman eşittir | Büyük açı karşısında büyük kenar bulunur.
Bir dik üçgende dik kenarlar 6 cm ve 8 cm ise hipotenüs kaç cm'dir? | 10 | 14 ; 12 ; 7 | 6² + 8² = 36 + 64 = 100 → 10.
Dik kenarları 5 ve 12 olan dik üçgenin hipotenüsü kaçtır? | 13 | 17 ; 15 ; 11 | 25 + 144 = 169 → 13.
Hipotenüsü 15 cm, bir dik kenarı 9 cm olan dik üçgenin diğer dik kenarı kaç cm'dir? | 12 | 6 ; 10 ; 24 | 15² − 9² = 225 − 81 = 144 → 12.
Bir üçgende açılardan ikisi 50° ve 60° ise en uzun kenar hangi açının karşısındadır? | 70° | 50° ; 60° ; Hepsi eşittir | Üçüncü açı 180 − 110 = 70°, en büyük açıdır.`,

mat10k1: `Biçimleri ve boyutları aynı olan şekillere ne denir? | Eş şekiller | Benzer şekiller ; Simetrik şekiller ; Paralel şekiller | Eş şekiller üst üste tam çakışır.
Biçimleri aynı, boyutları orantılı olan şekillere ne denir? | Benzer şekiller | Eş şekiller ; Dönüşük şekiller ; Simetrik olmayan şekiller | Benzer şekillerin karşılıklı açıları eşittir.
Benzer iki üçgenin benzerlik oranı 2 ise küçüğün 3 cm'lik kenarına karşılık gelen kenar kaç cm'dir? | 6 | 5 ; 1,5 ; 9 | 3 × 2 = 6 cm.
Benzer iki şeklin karşılıklı açıları nasıldır? | Eşittir | Orantılıdır ; Toplamı 180°'dir ; Farklıdır | Benzerlikte açılar korunur.
Kenarları 3, 4, 5 olan üçgene benzer bir üçgenin en uzun kenarı 15 ise en kısa kenarı kaçtır? | 9 | 12 ; 6 ; 10 | Oran 15 ÷ 5 = 3; 3 × 3 = 9.
Tüm kareler birbirine benzer midir? | Evet | Hayır ; Sadece eş olanlar ; Sadece kenarı tam sayı olanlar | Karelerin açıları hep 90°, kenar oranları hep 1'dir.
Tüm dikdörtgenler birbirine benzer midir? | Hayır | Evet ; Her zaman ; Alanları eşitse evet | Kenar oranları farklı olabilir.
Bir haritada 1 cm, gerçekte 5 km'yi gösteriyorsa haritadaki 4 cm gerçekte kaç km'dir? | 20 | 9 ; 1,25 ; 25 | 4 × 5 = 20 km.
Eş iki üçgenin benzerlik oranı kaçtır? | 1 | 0 ; 2 ; Belirlenemez | Eş şekiller aynı zamanda benzerdir, oran 1'dir.
Boyu 1,5 m olan bir çocuğun gölgesi 2 m iken aynı anda gölgesi 8 m olan ağacın boyu kaç m'dir? | 6 | 4 ; 10,5 ; 12 | 1,5/2 = x/8 → x = 6 m.`,

mat10k2: `Bir şeklin biçimi ve boyutu değişmeden belirli bir yönde kaydırılmasına ne denir? | Öteleme | Yansıma ; Dönme ; Genişleme | Ötelemede şekil sadece yer değiştirir.
Bir şeklin bir doğruya göre aynadaki görüntüsünün oluşturulmasına ne denir? | Yansıma | Öteleme ; Dönme ; Benzerlik | Yansımada şekil ters döner.
A(2, 3) noktası 4 birim sağa ötelenirse yeni koordinatı ne olur? | (6, 3) | (2, 7) ; (−2, 3) ; (6, 7) | x koordinatına 4 eklenir.
A(2, 3) noktası 5 birim aşağı ötelenirse yeni koordinatı ne olur? | (2, −2) | (−3, 3) ; (2, 8) ; (7, 3) | y koordinatından 5 çıkarılır.
A(4, 5) noktasının x eksenine göre yansıması nedir? | (4, −5) | (−4, 5) ; (−4, −5) ; (5, 4) | x eksenine göre yansımada y'nin işareti değişir.
A(4, 5) noktasının y eksenine göre yansıması nedir? | (−4, 5) | (4, −5) ; (−4, −5) ; (5, 4) | y eksenine göre yansımada x'in işareti değişir.
B(−3, 2) noktası 3 birim sağa ve 2 birim yukarı ötelenirse yeni koordinatı nedir? | (0, 4) | (−6, 4) ; (0, 0) ; (3, 4) | −3 + 3 = 0, 2 + 2 = 4.
Ötelemede şeklin hangi özelliği değişir? | Konumu | Boyutu ; Açıları ; Kenar uzunlukları | Öteleme yalnızca yeri değiştirir.
Yansıma sonucu elde edilen şekil, ilk şekle göre nasıldır? | Eştir | Benzer ama daha büyüktür ; Daha küçüktür ; Farklı açılıdır | Yansıma eş şekil üretir.
C(1, −4) noktasının orijine göre yansıması (x ve y eksenine ardışık yansıma) nedir? | (−1, 4) | (1, 4) ; (−1, −4) ; (4, −1) | Her iki koordinatın işareti değişir.`,

mat11k1: `Taban alanı 20 cm², yüksekliği 6 cm olan dik prizmanın hacmi kaç cm³'tür? | 120 | 26 ; 100 ; 240 | Hacim = taban alanı × yükseklik.
Kenarı 4 cm olan küpün hacmi kaç cm³'tür? | 64 | 16 ; 48 ; 12 | 4³ = 64.
Taban yarıçapı 3 cm, yüksekliği 10 cm olan silindirin hacmi kaç cm³'tür? (π = 3) | 270 | 90 ; 180 ; 300 | π·r²·h = 3·9·10 = 270.
Bir dikdörtgenler prizmasının boyutları 2 cm, 3 cm ve 5 cm'dir. Hacmi kaç cm³'tür? | 30 | 10 ; 15 ; 60 | 2 × 3 × 5 = 30.
Silindirin açınımında yan yüzey hangi şekildedir? | Dikdörtgen | Daire ; Üçgen ; Yamuk | Yan yüzey açılınca dikdörtgen olur.
Silindirin açınımında kaç tane daire vardır? | 2 | 1 ; 3 ; 4 | Alt ve üst taban daireseldir.
Taban yarıçapı 2 cm, yüksekliği 5 cm olan silindirin yan yüzey alanı kaç cm²'dir? (π = 3) | 60 | 30 ; 20 ; 120 | 2πrh = 2·3·2·5 = 60.
Kenarı 3 cm olan küpün yüzey alanı kaç cm²'dir? | 54 | 27 ; 36 ; 9 | 6 × 3² = 54.
Bir küpün hacmi 125 cm³ ise bir kenarı kaç cm'dir? | 5 | 25 ; 15 ; 4 | 5³ = 125.
Dik prizmaların yan yüzleri hangi şekildedir? | Dikdörtgen | Üçgen ; Daire ; Beşgen | Dik prizmaların yan yüzleri dikdörtgendir.
Kare prizmanın kaç yüzü vardır? | 6 | 4 ; 5 ; 8 | 2 kare taban + 4 dikdörtgen yan yüz.
Silindirin yüksekliği iki katına çıkarılırsa hacmi ne olur? | İki katına çıkar | Dört katına çıkar ; Değişmez ; Yarıya iner | Hacim yükseklikle doğru orantılıdır.`,

mat11k2: `Tabanı kare olan piramidin kaç yüzü vardır? | 5 | 4 ; 6 ; 8 | 1 kare taban + 4 üçgen yan yüz.
Piramitlerin yan yüzleri hangi şekildedir? | Üçgen | Dikdörtgen ; Kare ; Daire | Tüm piramitlerin yan yüzleri üçgendir.
Koninin açınımında taban hangi şekildedir? | Daire | Üçgen ; Dikdörtgen ; Kare | Koninin tabanı dairedir.
Koninin açınımında yan yüzey hangi şekildedir? | Daire dilimi | Dikdörtgen ; Üçgen ; Kare | Yan yüzey açılınca daire dilimi olur.
Üçgen piramidin kaç köşesi vardır? | 4 | 3 ; 5 ; 6 | 3 taban köşesi + 1 tepe noktası.
Kare piramidin kaç ayrıtı vardır? | 8 | 5 ; 6 ; 12 | 4 taban ayrıtı + 4 yan ayrıt.
Dondurma külahı hangi geometrik cisme benzer? | Koni | Silindir ; Piramit ; Küre | Külahın sivri ucu ve dairesel ağzı vardır.
Mısır piramitleri hangi geometrik cisme örnektir? | Kare piramit | Koni ; Üçgen prizma ; Silindir | Tabanı kare olan piramittir.
Hangisinin bir tepe noktası vardır? | Koni | Silindir ; Küp ; Dikdörtgenler prizması | Koni ve piramitlerin tepe noktası vardır.
Altıgen piramidin kaç yan yüzü vardır? | 6 | 7 ; 12 ; 5 | Taban kaç kenarlıysa o kadar yan yüz vardır.`,

fen1k1: `Mevsimlerin oluşmasının temel nedeni nedir? | Dünya'nın eksen eğikliği ve Güneş etrafında dolanması | Dünya'nın Güneş'e uzaklığının değişmesi ; Ay'ın Dünya etrafında dolanması ; Dünya'nın kendi etrafında dönmesi | Eksen eğikliği ışınların geliş açısını değiştirir.
21 Haziran'da Kuzey Yarım Küre'de ne yaşanır? | En uzun gündüz | En uzun gece ; Gece-gündüz eşitliği ; Kış başlangıcı | Güneş ışınları Yengeç Dönencesi'ne dik gelir.
21 Aralık'ta Kuzey Yarım Küre'de ne yaşanır? | En uzun gece | En uzun gündüz ; Gece-gündüz eşitliği ; Yaz başlangıcı | Kuzey Yarım Küre'de kış başlar.
21 Mart ve 23 Eylül tarihlerinde ne yaşanır? | Gece-gündüz eşitliği (ekinoks) | En uzun gündüz ; En uzun gece ; Güneş tutulması | Güneş ışınları Ekvator'a dik gelir.
Dünya'nın eksen eğikliği yaklaşık kaç derecedir? | 23° 27' | 45° ; 90° ; 10° | Eksen eğikliği yaklaşık 23,5°'dir.
21 Haziran'da Güney Yarım Küre'de hangi mevsim başlar? | Kış | Yaz ; İlkbahar ; Sonbahar | Yarım kürelerde mevsimler zıttır.
Güneş ışınları bir yere dik geldiğinde ne olur? | Birim alana düşen enerji artar, sıcaklık yükselir | Enerji azalır ; Sıcaklık düşer ; Gölge uzar | Dik ışınlar daha dar alana yoğunlaşır.
Güneş ışınlarının eğik geldiği yerlerde gölge boyu nasıldır? | Uzundur | Kısadır ; Hiç oluşmaz ; Her zaman eşittir | Eğik ışınlar uzun gölge oluşturur.
Dünya'nın eksen eğikliği olmasaydı ne olurdu? | Mevsimler oluşmazdı | Gece ve gündüz oluşmazdı ; Yıl kısalırdı ; Ay görünmezdi | Işınların geliş açısı yıl boyu değişmezdi.
Ekvator'da gece ve gündüz süreleri yıl boyunca nasıldır? | Yaklaşık eşittir | Çok farklıdır ; Hep gecedir ; Hep gündüzdür | Ekvator'da gece-gündüz yaklaşık 12'şer saattir.
Kuzey Yarım Küre'de yaz yaşanırken Dünya Güneş'e en yakın konumda mıdır? | Hayır, en yakın konum Ocak ayındadır | Evet, en yakındır ; Evet, mevsimin sebebi budur ; Uzaklık sabittir | Mevsimlerin sebebi uzaklık değil, eğikliktir.`,

fen1k2: `Kısa süreli atmosfer olaylarına ne denir? | Hava durumu | İklim ; Mevsim ; Yer şekli | Hava durumu günlük değişir.
Geniş bir bölgede uzun yıllar boyunca görülen ortalama hava koşullarına ne denir? | İklim | Hava durumu ; Rüzgâr ; Bulut | İklim en az 30–35 yıllık ortalamalarla belirlenir.
İklim bilimine ne ad verilir? | Klimatoloji | Meteoroloji ; Jeoloji ; Astronomi | Klimatolog iklimi inceler.
Hava olaylarını inceleyen bilime ne ad verilir? | Meteoroloji | Klimatoloji ; Biyoloji ; Ekoloji | Meteorologlar hava tahmini yapar.
Rüzgâr nasıl oluşur? | Yüksek basınçtan alçak basınca hava hareketiyle | Alçak basınçtan yüksek basınca ; Sıcaklık farkı olmadan ; Sadece denizlerde | Basınç farkı rüzgârı oluşturur.
Sıcak hava ile ilgili hangisi doğrudur? | Yükselir ve alçak basınç oluşturur | Alçalır ve yüksek basınç oluşturur ; Basıncı etkilemez ; Hiç hareket etmez | Isınan hava genleşip hafifler.
Hangisi bir iklim özelliği değil, hava durumu bilgisidir? | Yarın İzmir'de sağanak yağış bekleniyor. | Akdeniz ikliminde yazlar sıcak ve kuraktır. ; Karadeniz'de her mevsim yağış görülür. ; Karasal iklimde kışlar soğuktur. | Belirli bir günün tahmini hava durumudur.
Türkiye'de her mevsim yağışlı olan iklim tipi hangisidir? | Karadeniz iklimi | Akdeniz iklimi ; Karasal iklim ; Çöl iklimi | Karadeniz kıyıları her mevsim yağış alır.
Yazları sıcak ve kurak, kışları ılık ve yağışlı geçen iklim hangisidir? | Akdeniz iklimi | Karasal iklim ; Karadeniz iklimi ; Tundra | Akdeniz ve Ege kıyılarında görülür.
Küresel ısınmanın en önemli nedenlerinden biri hangisidir? | Fosil yakıtların aşırı kullanımı | Ağaçlandırma ; Yenilenebilir enerji ; Geri dönüşüm | Sera gazları atmosferde ısıyı tutar.`,

fen2k1: `Kalıtsal bilgiyi taşıyan molekül hangisidir? | DNA | ATP ; Glikoz ; Protein | DNA hücre çekirdeğinde bulunur.
DNA'nın yapı birimine ne denir? | Nükleotit | Gen ; Kromozom ; Aminoasit | Nükleotit; fosfat, şeker ve organik bazdan oluşur.
DNA'daki organik bazlar hangileridir? | Adenin, Timin, Guanin, Sitozin | Adenin, Urasil, Glikoz, Sitozin ; Protein, Yağ, Şeker, Su ; Sadece Adenin ve Timin | A, T, G, C bazları vardır.
DNA'da Adenin hangi bazla eşleşir? | Timin | Guanin ; Sitozin ; Adenin | A–T ve G–C eşleşir.
DNA'da Guanin hangi bazla eşleşir? | Sitozin | Adenin ; Timin ; Urasil | G ile C arasında eşleşme olur.
Bir canlının özelliklerini belirleyen DNA parçasına ne denir? | Gen | Kromozom ; Nükleotit ; Hücre | Gen kalıtsal özellik taşıyan birimdir.
İnsanın vücut hücrelerinde kaç kromozom bulunur? | 46 | 23 ; 48 ; 92 | 23 çift kromozom vardır.
Kalıtım biliminin babası olarak bilinen kişi kimdir? | Mendel | Darwin ; Newton ; Pasteur | Mendel bezelyelerle çalışmıştır.
Baskın özellik ne demektir? | Etkisini her durumda gösteren özellik | Hiç görünmeyen özellik ; Sadece hastalıklara ait özellik ; Sonradan kazanılan özellik | Baskın gen çekiniği gizler.
Bir DNA'da %30 Adenin varsa Guanin yüzdesi kaçtır? | %20 | %30 ; %40 ; %70 | A = T = %30 → G + C = %40 → G = %20.
Kromozomlar hücrenin hangi kısmında bulunur? | Çekirdek | Hücre zarı ; Sitoplazmada serbest ; Koful | DNA çekirdekte kromozom hâlinde paketlenir.
Saf döl kahverengi gözlü (KK) bir anne ile mavi gözlü (kk) bir babanın çocuklarının göz rengi ne olur? (K baskın) | Hepsi kahverengi (Kk) | Hepsi mavi ; Yarısı mavi ; Dörtte biri mavi | Tüm çocuklar Kk genotipli, kahverengi gözlüdür.`,

fen2k2: `DNA'da meydana gelen ve kalıtsal olan kalıcı değişime ne denir? | Mutasyon | Modifikasyon ; Adaptasyon ; Fotosentez | Mutasyonlar sonraki nesillere aktarılabilir.
Çevre etkisiyle oluşan ve kalıtsal olmayan değişime ne denir? | Modifikasyon | Mutasyon ; Adaptasyon ; Kalıtım | Örneğin güneşte bronzlaşmak.
Canlının yaşadığı ortama uyum sağlamasını kolaylaştıran özelliklere ne denir? | Adaptasyon | Mutasyon ; Modifikasyon ; Biyoteknoloji | Kutup ayısının kalın kürkü bir adaptasyondur.
Hangisi bir modifikasyon örneğidir? | Ortanca çiçeğinin toprak pH'ına göre renk değiştirmesi | Down sendromu ; Albinizm ; Kalıtsal renk körlüğü | Çevre etkisiyle oluşur, genlere geçmez.
Hangisi bir mutasyon örneğidir? | Albinizm | Spor yapan birinin kaslarının gelişmesi ; Güneşte bronzlaşma ; Saç boyamak | Genlerdeki değişimden kaynaklanır.
Mutasyona yol açabilen etkenlerden biri hangisidir? | Radyasyon | Düzenli uyku ; Sağlıklı beslenme ; Egzersiz | Radyasyon ve bazı kimyasallar mutasyona neden olabilir.
Devenin hörgücünde yağ depolaması hangisine örnektir? | Adaptasyon | Mutasyon ; Modifikasyon ; Klonlama | Çöl şartlarına uyum sağlar.
Canlıların genetik yapısını değiştirerek fayda sağlayan bilim dalına ne denir? | Biyoteknoloji (genetik mühendisliği) | Astronomi ; Jeoloji ; Meteoroloji | Örneğin insülin üretimi.
Bir canlının genetik kopyasının üretilmesine ne denir? | Klonlama | Aşılama ; Mutasyon ; Modifikasyon | Dolly koyunu ilk klonlanan memelidir.
Doğal seçilim ile ilgili hangisi doğrudur? | Ortama uyumlu bireyler hayatta kalıp daha çok üreme şansı bulur | Tüm bireyler eşit şansa sahiptir ; Çevre canlıları etkilemez ; Modifikasyonlar nesile aktarılır | Uyum sağlayanların özellikleri yaygınlaşır.
Genetiği değiştirilmiş organizmalar (GDO) ile ilgili hangisi doğrudur? | Etkileri tartışılmakta, dikkatli kullanılması gerekmektedir | Hiçbir etkisi yoktur ; Doğada kendiliğinden oluşur ; Mutasyonla aynı şeydir | Biyoteknoloji etik ve güvenlik konularını gündeme getirir.`,

fen3k1: `Birim yüzeye etki eden dik kuvvete ne denir? | Basınç | Kütle ; Enerji ; Hız | Basınç = Kuvvet / Yüzey alanı.
Katı basıncı neye bağlıdır? | Ağırlığa ve yüzey alanına | Sadece renge ; Sıvının derinliğine ; Sıcaklığa | Yüzey küçüldükçe basınç artar.
Bıçakların keskin yüzü neden ince yapılır? | Yüzey alanı küçülüp basınç artsın diye | Basınç azalsın diye ; Ağırlık artsın diye ; Daha güzel görünsün diye | Küçük yüzey daha büyük basınç uygular.
Kar ayakkabılarının taban alanı neden geniştir? | Basınç azalsın, kara batılmasın diye | Basınç artsın diye ; Daha hızlı yürünsün diye ; Isınmak için | Geniş yüzey basıncı azaltır.
Sıvı basıncı neye bağlıdır? | Sıvının derinliğine ve yoğunluğuna | Kabın şekline ; Sıvının miktarına ; Kabın rengine | P = h · d · g.
Barajların alt kısımları neden daha kalın yapılır? | Derinlik arttıkça sıvı basıncı arttığı için | Su üstte daha ağır olduğu için ; Estetik için ; Balıklar için | Derindeki basınç daha büyüktür.
Açık hava basıncını ilk ölçen bilim insanı kimdir? | Torricelli | Pascal ; Newton ; Arşimet | Torricelli cıvalı barometreyi geliştirdi.
Yükseklere çıkıldıkça açık hava basıncı nasıl değişir? | Azalır | Artar ; Değişmez ; Önce artar sonra azalır | Üstteki hava miktarı azalır.
Pipetle meyve suyu içebilmemiz hangi basınçla ilgilidir? | Açık hava basıncı | Katı basıncı ; Ses basıncı ; Manyetik basınç | Pipetteki hava çekilince dış basınç sıvıyı iter.
Hidrolik fren ve krikoların çalışma prensibi hangi bilim insanına aittir? | Pascal | Torricelli ; Galileo ; Newton | Sıvılar basıncı her yöne aynı büyüklükte iletir.
Ağırlığı 600 N olan bir kişi 0,03 m²'lik tabanla yere ne kadar basınç uygular? | 20 000 Pa | 18 Pa ; 2 000 Pa ; 200 000 Pa | P = F / S = 600 / 0,03 = 20 000 Pa.`,

fen4k1: `Periyodik tabloda yatay sıralara ne denir? | Periyot | Grup ; Sütun ; Blok | 7 periyot vardır.
Periyodik tabloda düşey sütunlara ne denir? | Grup | Periyot ; Sıra ; Katman | Aynı gruptaki elementlerin kimyasal özellikleri benzerdir.
Elementler periyodik tabloda neye göre sıralanır? | Atom numarasına | Kütlesine ; Rengine ; Keşif tarihine | Modern tablo atom numarasına göredir.
Parlak, elektriği ve ısıyı iyi ileten, tel ve levha hâline getirilebilen elementler hangi sınıftadır? | Metaller | Ametaller ; Soy gazlar ; Yarı metaller | Demir, bakır, alüminyum metaldir.
Elektriği iletmeyen, mat ve kırılgan katı elementler hangi sınıftadır? | Ametaller | Metaller ; Soy gazlar ; Alkali metaller | Kükürt ve karbon ametaldir.
Tepkimeye girmeye pek istekli olmayan elementlerin bulunduğu grup hangisidir? | 8A (soy gazlar) | 1A ; 2A ; 7A | Helyum, neon, argon soy gazdır.
Hidrojen periyodik tablonun hangi grubunda yer alır ama metal değildir? | 1A | 8A ; 7A ; 2A | Hidrojen ametaldir.
Hangisi bir soy gazdır? | Neon | Oksijen ; Sodyum ; Demir | Neon reklam tabelalarında kullanılır.
Hangisi bir yarı metaldir? | Silisyum | Bakır ; Helyum ; Oksijen | Silisyum bilgisayar çiplerinde kullanılır.
Oda koşullarında sıvı olan metal hangisidir? | Cıva | Demir ; Altın ; Alüminyum | Cıva oda sıcaklığında sıvıdır.
7A grubundaki elementlere ne ad verilir? | Halojenler | Soy gazlar ; Alkali metaller ; Toprak alkali metaller | Flor, klor, brom, iyot halojendir.`,

fen4k2: `Maddenin yalnızca dış görünüşünün değiştiği, kimliğinin değişmediği olaylara ne denir? | Fiziksel değişim | Kimyasal değişim ; Nükleer değişim ; Tepkime | Örnek: buzun erimesi.
Maddenin kimliğinin değiştiği, yeni maddelerin oluştuğu olaylara ne denir? | Kimyasal değişim | Fiziksel değişim ; Hâl değişimi ; Çözünme | Örnek: kâğıdın yanması.
Hangisi fiziksel bir değişimdir? | Camın kırılması | Demirin paslanması ; Yemeğin pişmesi ; Odunun yanması | Cam yine camdır.
Hangisi kimyasal bir değişimdir? | Sütün ekşiyip yoğurt olması | Şekerin suda çözünmesi ; Suyun donması ; Kâğıdın yırtılması | Yeni madde oluşur.
Elmanın kesildikten sonra kararması hangi değişime örnektir? | Kimyasal | Fiziksel ; Nükleer ; Hâl değişimi | Oksijenle tepkimeye girer.
Kimyasal tepkimelerde toplam kütle nasıl değişir? | Korunur | Artar ; Azalır ; Yarıya iner | Kütlenin korunumu yasası.
Kimyasal tepkimeye girmeden önceki maddelere ne denir? | Girenler (reaktifler) | Ürünler ; Katalizör ; Çözücü | Tepkimeye girenler ürünlere dönüşür.
Hangisi bir yanma tepkimesine örnektir? | Doğal gazın ocakta yanması | Buzun erimesi ; Tuzun suda çözünmesi ; Suyun kaynaması | Yanma için oksijen gerekir.
Tuzun suda çözünmesi hangi değişime örnektir? | Fiziksel | Kimyasal ; Nükleer ; Yanma | Su buharlaşınca tuz geri elde edilir.
Demirin paslanması için hangi maddeler gereklidir? | Su ve oksijen | Sadece karbondioksit ; Tuz ve şeker ; Hiçbir şey | Nem ve hava paslanmayı hızlandırır.
Kimyasal değişimin belirtilerinden biri hangisidir? | Gaz çıkışı, renk değişimi ya da ısı açığa çıkması | Sadece şekil değişimi ; Sadece boyut değişimi ; Konum değişimi | Bu belirtiler yeni madde oluştuğunu gösterir.`,

fen4k3: `pH değeri 7'den küçük olan çözeltiler nasıldır? | Asidik | Bazik ; Nötr ; Tuzlu | pH < 7 asit demektir.
pH değeri 7'den büyük olan çözeltiler nasıldır? | Bazik | Asidik ; Nötr ; Ekşi | pH > 7 baz demektir.
Saf suyun pH değeri kaçtır? | 7 | 0 ; 14 ; 1 | Saf su nötrdür.
Hangisi asidik bir maddedir? | Limon suyu | Sabun ; Çamaşır suyu ; Diş macunu | Limon sitrik asit içerir, ekşidir.
Hangisi bazik bir maddedir? | Sabunlu su | Sirke ; Limon suyu ; Portakal suyu | Bazlar kayganlık hissi verir.
Asitler mavi turnusol kâğıdını hangi renge çevirir? | Kırmızı | Mavi ; Yeşil ; Sarı | Asitler mavi turnusolu kırmızıya çevirir.
Bazlar kırmızı turnusol kâğıdını hangi renge çevirir? | Mavi | Kırmızı ; Sarı ; Mor | Bazlar kırmızı turnusolu maviye çevirir.
Asit ve bazların tepkimesine ne denir? | Nötrleşme | Yanma ; Paslanma ; Buharlaşma | Ürün olarak tuz ve su oluşur.
Mide ekşimesi için kullanılan ilaçlar neden bazik özelliktedir? | Fazla mide asidini nötrleştirmek için | Asidi artırmak için ; Tat vermek için ; Mideyi soğutmak için | Nötrleşme tepkimesi mideyi rahatlatır.
Isı ile sıcaklık arasındaki fark nedir? | Isı bir enerji türüdür; sıcaklık taneciklerin ortalama hareket enerjisinin ölçüsüdür | İkisi aynıdır ; Sıcaklık enerji türüdür, ısı ölçülemez ; Isı termometreyle ölçülür | Isı kalorimetre ile, sıcaklık termometre ile ölçülür.
Isı alan bir maddenin taneciklerinin hareketi nasıl değişir? | Artar | Azalır ; Durur ; Değişmez | Tanecikler daha hızlı hareket eder.
Asit yağmurlarının nedeni hangisidir? | Fabrika ve araç bacalarından çıkan kükürt ve azot oksitler | Okyanuslardaki tuz ; Ağaçlandırma ; Rüzgâr enerjisi | Bu gazlar suyla birleşip asit oluşturur.`,

fen5k1: `İş yapmayı kolaylaştıran araçlara ne denir? | Basit makineler | Motorlu araçlar ; Elektronik cihazlar ; Ölçü aletleri | Kaldıraç, makara, eğik düzlem basit makinedir.
Basit makineler işten kazanç sağlar mı? | Hayır, kuvvetten kazanç sağlar ama işten kazanç sağlamaz | Evet, işten kazanç sağlar ; Hem iş hem kuvvetten kazanç sağlar ; Hiçbir kazanç sağlamaz | Kuvvetten kazanç yoldan kayıp demektir.
Destek noktası yük ile kuvvet arasında olan kaldıraç hangisidir? | Makas | El arabası ; Cımbız ; Maşa | Makas ve tahterevalli bu tür kaldıraçtır.
Yük destek ile kuvvet arasında olan kaldıraç hangisidir? | El arabası | Makas ; Cımbız ; Tahterevalli | Ceviz kıracağı da bu türdür.
Kuvvet destek ile yük arasında olan kaldıraç hangisidir? | Cımbız | Makas ; El arabası ; Gazoz açacağı | Bu tür kaldıraç kuvvetten kazanç sağlamaz.
Sabit makara ile ilgili hangisi doğrudur? | Kuvvetin yönünü değiştirir, kuvvetten kazanç sağlamaz | Kuvveti yarıya indirir ; Kuvveti dört kat azaltır ; Yönü değiştirmez | Bayrak direkleri sabit makaralıdır.
Hareketli makara ile ilgili hangisi doğrudur? | Kuvvetten yarı yarıya kazanç sağlar | Kuvvetin yönünü değiştirir ama kazanç sağlamaz ; Kuvveti iki katına çıkarır ; Hiçbir etkisi yoktur | Yükü iki ip taşıdığı için kuvvet yarıya iner.
Eğik düzlemin boyu uzadıkça yükü çıkarmak için gereken kuvvet nasıl değişir? | Azalır | Artar ; Değişmez ; Sıfır olur | Uzun rampa daha az kuvvet gerektirir.
Dağ yollarının virajlı (zikzak) yapılmasının nedeni nedir? | Eğik düzlemin boyunu uzatıp gereken kuvveti azaltmak | Yolu kısaltmak ; Daha hızlı çıkmak ; Manzara için | Yol uzar ama kuvvet azalır.
Vida hangi basit makinenin bir çeşididir? | Eğik düzlem | Makara ; Çıkrık ; Kaldıraç | Vida, silindire sarılmış bir eğik düzlemdir.
60 N'luk bir yük hareketli makara ile kaldırılırsa (makara ağırlığı önemsiz) ne kadar kuvvet gerekir? | 30 N | 60 N ; 120 N ; 15 N | Hareketli makara kuvveti yarıya indirir.
Kuyudan su çekmek için kullanılan basit makine hangisidir? | Çıkrık | Eğik düzlem ; Kama ; Cımbız | Çıkrık kolu uzadıkça kuvvet azalır.`,

fen6k1: `Bitkilerin güneş ışığı yardımıyla besin üretmesine ne denir? | Fotosentez | Solunum ; Sindirim ; Terleme | Fotosentezde glikoz ve oksijen üretilir.
Fotosentez için gerekli olan maddeler hangileridir? | Karbondioksit, su, güneş ışığı ve klorofil | Oksijen ve glikoz ; Azot ve tuz ; Sadece su | Bunlarla glikoz ve oksijen üretilir.
Fotosentez sonucunda hangi gaz açığa çıkar? | Oksijen | Karbondioksit ; Azot ; Hidrojen | Bu oksijen canlıların solunumunda kullanılır.
Fotosentez bitkinin hangi organelinde gerçekleşir? | Kloroplast | Mitokondri ; Çekirdek ; Koful | Kloroplastta klorofil bulunur.
Besinlerin hücrede parçalanarak enerji elde edilmesine ne denir? | Solunum | Fotosentez ; Boşaltım ; Dolaşım | Solunum tüm canlılarda gerçekleşir.
Oksijenli solunum hücrenin hangi organelinde gerçekleşir? | Mitokondri | Kloroplast ; Ribozom ; Hücre duvarı | Mitokondri hücrenin enerji santralidir.
Besin zincirinde ilk halkayı kimler oluşturur? | Üreticiler (bitkiler) | Otçullar ; Etçiller ; Ayrıştırıcılar | Üreticiler kendi besinini üretir.
Ölü canlıları parçalayarak maddeleri toprağa geri kazandıran canlılara ne denir? | Ayrıştırıcılar | Üreticiler ; Etçiller ; Otçullar | Bakteri ve mantarlar ayrıştırıcıdır.
"Ot → Çekirge → Kurbağa → Yılan" zincirinde birincil tüketici hangisidir? | Çekirge | Ot ; Kurbağa ; Yılan | Otçul olan ilk tüketici çekirgedir.
Besin zincirinde üst basamaklara çıkıldıkça aktarılan enerji nasıl değişir? | Azalır | Artar ; Değişmez ; İki katına çıkar | Her basamakta enerjinin bir kısmı kaybolur.
Bitkiler gece hangi olayı yapar? | Sadece solunum | Sadece fotosentez ; Hiçbir şey ; Fotosentez ve solunum eşit | Fotosentez için ışık gerekir; solunum her zaman sürer.
Fotosentez hızını artıran etkenlerden biri hangisidir? | Işık şiddetinin artması (belli bir sınıra kadar) | Karbondioksitin tamamen azalması ; Suyun kesilmesi ; Karanlık ortam | Işık, CO₂ ve uygun sıcaklık fotosentezi artırır.`,

fen6k2: `Suyun buharlaşma, yoğuşma ve yağış yoluyla doğada dolaşmasına ne denir? | Su döngüsü | Karbon döngüsü ; Azot döngüsü ; Oksijen döngüsü | Güneş enerjisi su döngüsünü başlatır.
Bitkilerin fotosentezde karbondioksit kullanması hangi döngünün parçasıdır? | Karbon döngüsü | Su döngüsü ; Azot döngüsü ; Kaya döngüsü | Karbon canlılar ve atmosfer arasında dolaşır.
Havadaki azotu bitkilerin kullanabileceği hâle getiren canlılar hangileridir? | Azot bağlayıcı bakteriler | Kuşlar ; Balıklar ; Mantarlar | Baklagillerin köklerindeki bakteriler bu görevi yapar.
Fosil yakıtların yanması hangi gazın atmosferde artmasına neden olur? | Karbondioksit | Oksijen ; Azot ; Helyum | CO₂ küresel ısınmaya yol açar.
Sürdürülebilir kalkınma ne demektir? | Gelecek nesillerin ihtiyaçlarını tehlikeye atmadan bugünün ihtiyaçlarını karşılamak | Kaynakları hızla tüketmek ; Sanayiyi tamamen durdurmak ; Sadece bugünü düşünmek | Kaynaklar bilinçli kullanılmalıdır.
Hangisi yenilenebilir bir enerji kaynağıdır? | Rüzgâr | Kömür ; Petrol ; Doğal gaz | Rüzgâr tükenmez bir kaynaktır.
Geri dönüşümün çevreye katkısı nedir? | Doğal kaynakların ve enerjinin korunması | Çöp miktarının artması ; Ormanların azalması ; Enerji israfı | Geri dönüşüm kaynak tasarrufu sağlar.
Kaynakların tasarruflu kullanımına örnek hangisidir? | Yağmur suyunu toplayıp bahçe sulamada kullanmak | Musluğu açık bırakmak ; Işıkları açık unutmak ; Tek kullanımlık ürünleri çok kullanmak | Su tasarrufu sürdürülebilirliğin parçasıdır.
Oksijen döngüsünde oksijenin atmosfere verildiği temel olay hangisidir? | Fotosentez | Solunum ; Yanma ; Ayrışma | Bitkiler fotosentezle oksijen üretir.
Ormansızlaşma hangi döngüyü en çok olumsuz etkiler? | Karbon döngüsü | Ay'ın evreleri ; Gece-gündüz döngüsü ; Kaya döngüsü | Daha az ağaç, daha az CO₂ tutulması demektir.
Ekolojik ayak izi neyi gösterir? | Bir kişinin tükettiği kaynakları yenilemek için gereken alanı | Kişinin ayakkabı numarasını ; Yürüdüğü mesafeyi ; Ağırlığını | Ayak izi ne kadar küçükse doğaya o kadar az zarar verilir.`,

fen7k1: `Cisimlerin elektrik yükü kazanmasına ne denir? | Elektriklenme | Mıknatıslanma ; Buharlaşma ; Yalıtım | Sürtünme, dokunma ve etki ile elektriklenme olur.
Aynı cins yükler birbirine nasıl etki eder? | İter | Çeker ; Etki etmez ; Yok eder | (+)(+) ve (−)(−) birbirini iter.
Zıt cins yükler birbirine nasıl etki eder? | Çeker | İter ; Etki etmez ; Nötrler | (+) ve (−) birbirini çeker.
Saçımızı taradıktan sonra tarağın kâğıt parçalarını çekmesi hangi elektriklenmeye örnektir? | Sürtünme ile elektriklenme | Dokunma ile elektriklenme ; Manyetizma ; Topraklama | Sürtünmede elektron alışverişi olur.
Elektriklenmede yer değiştiren tanecikler hangileridir? | Elektronlar | Protonlar ; Nötronlar ; Atom çekirdekleri | Protonlar yer değiştirmez.
Elektron kaybeden cisim hangi yükle yüklenir? | Pozitif | Negatif ; Nötr ; Yüksüz kalır | Protonu elektronundan fazla olur.
Bir cismin yükünü toprağa aktararak nötr hâle getirmeye ne denir? | Topraklama | Yalıtım ; Elektriklenme ; İletim | Binalardaki paratonerler topraklama yapar.
Cisimlerin yüklü olup olmadığını anlamak için kullanılan araç hangisidir? | Elektroskop | Termometre ; Barometre ; Ampermetre | Elektroskobun yaprakları yüklenince açılır.
Ütüde elektrik enerjisi hangi enerjiye dönüşür? | Isı enerjisi | Hareket enerjisi ; Ses enerjisi ; Kimyasal enerji | Ütü ısı üretir.
Mikserde elektrik enerjisi hangi enerjiye dönüşür? | Hareket enerjisi | Işık enerjisi ; Isı enerjisi ; Kimyasal enerji | Motor döner.
Akümülatörün (akünün) şarj edilmesinde elektrik enerjisi hangi enerjiye dönüşür? | Kimyasal enerji | Işık enerjisi ; Ses enerjisi ; Hareket enerjisi | Enerji kimyasal olarak depolanır.
Yıldırımdan korunmak için binalara takılan düzenek hangisidir? | Paratoner | Anten ; Baca ; Uydu çanağı | Paratoner yükü toprağa iletir.`
});

// LGS tarzı sorular — 2. dönem konuları (2026-12-30). Var olan konularda eskilerin sonuna eklenir.
(function () {
  const E = {
mat7k1: `Bir sinema salonunda yetişkin bileti 120 TL, öğrenci bileti 80 TL'dir. Bir grup 15 bilet için toplam 1 440 TL ödemiştir. Grupta kaç öğrenci vardır? | 9 | 6 ; 7 ; 8 | Öğrenci sayısı x olsun; yetişkin 15 − x. 80x + 120(15 − x) = 1 440 → 1 800 − 40x = 1 440 → 40x = 360 → x = 9. Kontrol: 9·80 + 6·120 = 720 + 720 = 1 440.
Bir telefon tarifesinde aylık sabit ücret 150 TL'dir; pakete ek kullanılan her 1 GB internet için 25 TL ödenmektedir. Faturası 275 TL gelen Ece pakete ek kaç GB kullanmıştır? | 5 | 4 ; 6 ; 11 | 150 + 25x = 275 → 25x = 125 → x = 5. (11, sabit ücret çıkarılmadan 275 ÷ 25 yapılınca bulunur.)
Ardışık üç çift doğal sayının toplamı 78'dir. Bu sayıların en büyüğü kaçtır? | 28 | 24 ; 26 ; 30 | Sayılar x, x + 2, x + 4: 3x + 6 = 78 → x = 24. En büyüğü 24 + 4 = 28.`,
mat7k2: `Bir su deposundaki su miktarı y (litre), musluk açıldıktan sonra geçen süre x (dakika) olmak üzere y = 600 − 15x denklemiyle veriliyor. Depo kaç dakikada tamamen boşalır? | 40 | 15 ; 45 ; 585 | Depo boşalınca y = 0: 600 − 15x = 0 → x = 40 dakika.
A(1, 2) ve B(5, 10) noktalarından geçen doğrunun eğimi kaçtır? | 2 | 1/2 ; 4 ; 8 | Eğim = dikey değişim ÷ yatay değişim = (10 − 2) ÷ (5 − 1) = 8 ÷ 4 = 2. (1/2, oranı ters almaktır.)
Bir taksinin açılış ücreti 40 TL, kilometre başına ücreti 30 TL'dir. Ödenen ücret y TL, gidilen yol x km ise y ile x arasındaki ilişkiyi gösteren denklem hangisidir? | y = 30x + 40 | y = 40x + 30 ; y = 70x ; y = 30x − 40 | Her kilometre için 30 TL (30x), buna bir kez açılış ücreti 40 TL eklenir: y = 30x + 40.`,
mat8k1: `Bir asansörün taşıma sınırı 600 kg'dır. 75 kg'lık bir görevli, her biri 45 kg olan kolilerden en çok kaç tanesini asansörle tek seferde taşıyabilir? | 11 | 12 ; 13 ; 10 | 75 + 45n ≤ 600 → 45n ≤ 525 → n ≤ 11,6… En çok 11 koli. (12 koliyle 75 + 540 = 615 kg olur, sınır aşılır.)
Ali'nin üç sınavdan aldığı notlar 70, 85 ve 90'dır. Dördüncü sınavdan sonra ortalamasının en az 80 olması için dördüncü sınavdan en az kaç alması gerekir? | 75 | 80 ; 70 ; 85 | (70 + 85 + 90 + x) ÷ 4 ≥ 80 → 245 + x ≥ 320 → x ≥ 75.
2x − 3 < 9 eşitsizliğini sağlayan en büyük doğal sayı kaçtır? | 5 | 6 ; 4 ; 3 | 2x < 12 → x < 6. 6 dahil değildir; en büyük doğal sayı 5'tir.`,
mat9k1: `Kenar uzunlukları 5 cm, 9 cm ve x cm olan bir üçgende x bir tam sayıdır. x'in alabileceği kaç farklı değer vardır? | 9 | 8 ; 10 ; 13 | Üçgen eşitsizliği: 9 − 5 < x < 9 + 5 → 4 < x < 14. x = 5, 6, …, 13 → 9 değer.
Bir köyün kasabaya uzaklığı 12 km, şehre uzaklığı 20 km'dir. Köy, kasaba ve şehir aynı doğru üzerinde değildir. Kasaba ile şehir arasındaki uzaklık tam sayı olarak en çok kaç km olabilir? | 31 | 32 ; 28 ; 30 | Üç yer bir üçgen oluşturur: 20 − 12 < d < 20 + 12 → 8 < d < 32. En büyük tam sayı 31'dir (32 olsaydı üç yer aynı doğru üzerinde olurdu).
İç açıları 40°, 65° ve 75° olan bir üçgenin en kısa kenarı hangi açının karşısındadır? | 40° | 65° ; 75° ; Kenarların hepsi eşittir | Üçgende en küçük açının karşısında en kısa kenar bulunur.`,
mat10k1: `Boyu 1,6 m olan Ece'nin gölgesi 2 m iken, aynı anda yanındaki ağacın gölgesi 10 m'dir. Ağacın boyu kaç metredir? | 8 | 12,5 ; 6,4 ; 10 | Güneş ışınları paralel olduğundan oluşan üçgenler benzerdir: 1,6 ÷ 2 = h ÷ 10 → h = 8 m.
Ölçeği 1 : 200 000 olan bir haritada iki şehir arası 4,5 cm'dir. Bu iki şehir arası gerçekte kaç km'dir? | 9 | 90 ; 0,9 ; 45 | 4,5 × 200 000 = 900 000 cm = 9 000 m = 9 km.
Benzerlik oranı 2/3 olan iki dikdörtgenden küçüğünün kenarları 4 cm ve 6 cm'dir. Büyük dikdörtgenin çevresi kaç cm'dir? | 30 | 20 ; 45 ; 36 | Büyük dikdörtgenin kenarları 4 · 3/2 = 6 cm ve 6 · 3/2 = 9 cm; çevresi 2 · (6 + 9) = 30 cm. (Çevreler de 2/3 oranındadır: 20 · 3/2 = 30.)`,
mat10k2: `Koordinat düzleminde A(3, −2) noktası önce 4 birim sola, sonra 5 birim yukarı öteleniyor. Noktanın son konumu hangisidir? | (−1, 3) | (7, 3) ; (−1, −7) ; (8, 2) | Sola öteleme x'ten çıkarır: 3 − 4 = −1. Yukarı öteleme y'ye ekler: −2 + 5 = 3.
B(−4, 1) noktasının x eksenine göre yansıması hangisidir? | (−4, −1) | (4, 1) ; (4, −1) ; (1, −4) | x eksenine göre yansımada x aynı kalır, y'nin işareti değişir.
Bir şekil önce y eksenine göre yansıtılıyor, sonra 3 birim sağa öteleniyor. Şeklin üzerindeki P(2, 5) noktasının son konumu nedir? | (1, 5) | (5, 5) ; (−5, 5) ; (1, −5) | y eksenine göre yansıma: (−2, 5). 3 birim sağa: (−2 + 3, 5) = (1, 5).`,
mat11k1: `Taban yarıçapı 10 cm, yüksekliği 20 cm olan silindir biçimindeki bir sürahi tamamen suyla doludur. Bu su, taban ayrıtları 15 cm ve 20 cm olan, yeterince yüksek, dikdörtgenler prizması biçimindeki boş bir kaba boşaltılıyor. Kaptaki suyun yüksekliği kaç cm olur? (π'yi 3 alınız.) | 20 | 15 ; 10 ; 30 | Su hacmi = π · r² · h = 3 · 100 · 20 = 6 000 cm³. Kabın taban alanı 15 · 20 = 300 cm². Yükseklik = 6 000 ÷ 300 = 20 cm.
Bir ayrıtı 6 cm olan küp biçimindeki şekerler, ayrıtları 30 cm, 24 cm ve 18 cm olan dikdörtgenler prizması biçimindeki bir kutuya boşluk kalmadan yerleştiriliyor. Kutuya en çok kaç şeker sığar? | 60 | 72 ; 48 ; 90 | Her ayrıt boyunca sığan şeker: 30 ÷ 6 = 5, 24 ÷ 6 = 4, 18 ÷ 6 = 3. Toplam 5 · 4 · 3 = 60.
Taban çapı 8 cm, yüksekliği 10 cm olan bir silindirin yanal alanı kaç cm²'dir? (π'yi 3 alınız.) | 240 | 480 ; 336 ; 120 | Yarıçap 4 cm. Yanal alan = 2 · π · r · h = 2 · 3 · 4 · 10 = 240 cm². (336, iki taban da eklenince bulunan tüm yüzey alanıdır; 480, çap yarıçap yerine alınınca çıkar.)`,
mat11k2: `Kare piramidin kaç yüzü ve kaç ayrıtı vardır? | 5 yüz, 8 ayrıt | 4 yüz, 8 ayrıt ; 5 yüz, 5 ayrıt ; 6 yüz, 12 ayrıt | 1 kare taban + 4 üçgen yan yüz = 5 yüz. Tabanda 4, yan yüzlerde 4 ayrıt = 8 ayrıt.
Bir dik koninin açınımında yanal yüz hangi şekildir? | Daire dilimi | Dikdörtgen ; Üçgen ; Kare | Koninin açınımı bir daire (taban) ve bir daire diliminden (yanal yüz) oluşur. Dikdörtgen silindirin yanal yüzüdür.
Tabanı düzgün altıgen olan bir piramidin kaç köşesi vardır? | 7 | 6 ; 12 ; 8 | Tabanda 6 köşe ve tepe noktası: 6 + 1 = 7. (12, ayrıt sayısıdır.)`
  };
  const H = (window.SORU_EK = window.SORU_EK || {});
  Object.keys(E).forEach((k) => { H[k] = H[k] ? H[k] + "\n" + E[k] : E[k]; });
})();
