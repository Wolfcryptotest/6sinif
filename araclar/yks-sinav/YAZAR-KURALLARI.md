# YKS sınav tarzı soru yazma kuralları (Netpusula, ücretsiz eğitim sitesi)

Depo: /home/claude/6sinif. Sorular `araclar/yks-sinav/` altındaki kaynak dosyalara yazılır, `node araclar/yks-sinav/uret.js` ile `yks/yks-sinav.js` üretilir.
Örnek dosyaları oku: `araclar/yks-sinav/fen.js` (sayısal, denetim işlevli), `araclar/yks-sinav/aytsoz.js` ve `araclar/yks-sinav/edb1.js` (sözel).

## Dosya biçimi
```js
// <ders>: soru artırma 2. parti (2027-01-02). Özgün sorular; doğru şık ilk yazılır.
module.exports = ({ S, K, sek, R, ebob, ekok }) => {
const X = (k, z, q, o, a, d) => S("<ders-kimliği>", k, z, q, o, a, d === undefined ? null : d);
X("<Konu adı, aşağıdaki listeden BİREBİR>", <zorluk 1-3>, "<soru kökü, HTML olabilir>", ["DOĞRU", "yanlış", "yanlış", "yanlış", "yanlış"],
 ["çözüm adımı 1", "adım 2", "… Cevap: <b>doğru cevap</b>."], <denetim işlevi ya da null>);
};
```
- `S(ders, konu, zorluk, soru, şıklar, çözümAdımları, denetim)`. Şıklar tam 5 ve birbirinden farklı; İLK şık doğru cevaptır (site karıştırır).
- Çözüm adımları dizi; en az bir adımda cevap `<b>…</b>` ile kalın yazılır. Sayısal cevapta son adım doğru şıkkın metnini aynen içermeli. Çözümde "A şıkkı" gibi şık harfine atıf YAPMA.
- Denetim (7. argüman): cevabı sayı olan sorularda, cevabı soru metnindeki verilerden BAĞIMSIZ olarak yeniden hesaplayan işlev, ör. `() => (30 / 10) / (10 / 20)`. Sayı değilse `null` geç. Sayılar şıklarda "1,5" gibi virgüllü, "3/4" gibi kesirli ya da tam sayı olabilir (eksi için "−" kullanılabilir).
- `K(a, b)` kesir gösterimi, `sek([true,false,true])` → "I ve III" gibi öncül şıkkı üretir; öncüllü sorularda şıkları `["I ve III", "Yalnız I", ...]` biçiminde yaz.
- Metin/paragraf: `<p>…</p>`, dize: `<br>`. Olumsuz kökte `<u>değildir</u>`, `<u>yanlıştır</u>` kullan.
- Aynı soru metni başka dosyada olmamalı. Konunun mevcut sorularına `grep -n "<konu adı>" araclar/yks-sinav/*.js` ile bak, tekrarlama.

## İçerik kuralları
- Tamamen ÖZGÜN yaz. ÖSYM, MEB ya da yayınevi/site sorularının metnini, şıklarını, sayılarını, görsellerini KOPYALAMA; yalnız sayıları değiştirilmiş kopya da yapma. Tarz ve beceri alınabilir, metin alınamaz.
- Seviye: lise, YKS (TYT/AYT) tarzı; 2026-2027 MEB ortaöğretim programının kapsamında. Program dışı konu sorma.
- Yalnızca yerleşik, tartışmasız bilgiler. Emin olmadığın olguyu web aramasıyla güvenilir kaynaktan (MEB ders kitabı, TDV İslâm Ansiklopedisi, KÜRE, üniversite/DergiPark, resmî kurum siteleri) doğrula; doğrulayamazsan o soruyu YAZMA.
- Çift doğru olmasın: yanlış şıkların her biri kesin yanlış olmalı. Çeldiriciler öğrencinin gerçekten yaptığı hatalardan seçilsin.
- Doğru şık şıkların en uzunu olmasın (uzunlukları dengele). "Hepsi / hiçbiri" şıkkı kullanma.
- Zorluk karışık: yaklaşık %30 kolay (1), %50 orta (2), %20 zor (3). Sorulara bağlam, tablo, öncül (I, II, III), kısa metin kat; tek satırlık tanım sorusu oranı düşük olsun.
- Türkçe yazım kurallarına (TDK) uy.

## Bitirince
1. `cd /home/claude/6sinif && node araclar/yks-sinav/uret.js` çalıştır. Çıktıdaki hata satırlarından YALNIZ SENİN dosyandaki konular/sorularla ilgili olanları düzelt (başka ajanlar aynı anda başka dosyalara yazıyor; onların hatalarını görmezden gel, onların dosyalarına ve uret.js'e DOKUNMA). Kendi sorunların kalmayana kadar tekrarla.
2. Son mesajında: konu başına eklenen soru sayısı, doğrulayamadığın için yazmadığın konular ve web'de doğruladığın olgular için kullandığın URL'ler. Kısa yaz.

## Program kısıtları (denetimlerden öğrenilenler)
- **Fizik:** 2027 YKS adayları için 2018 Ortaöğretim Fizik Programı (Anadolu lisesi) geçerli. "Matematiksel hesaplamalara girilmez" denen kazanımlarda sayısal soru YAZMA, nitel/öncüllü sor: alternatif akım devreleri (11.2.5.4), manyetik kuvvet F = BIL sinθ (11.2.4.3), transformatör (11.2.6.1), sığa ve sığaç enerjisi (11.2.3.4–5; seri/paralel sığaç yalnız fen lisesi), Young çift yarık (12.3.1.3), Bohr modeli (12.4.1.1c), düz aynada hesap ve kesişen/hareketli ayna (10.4.4.1), TYT'de ivmeli hareket hesabı (9.3.1.5), enerji dönüşüm hesabı (9.4.2–3), ısı Q = mcΔT (9.5), kaldırma kuvveti hesabı (10.2.2), dalga v = λf (10.3.1.1), paralel teller arası kuvvet. Yarı ömür 12.4.3'te yok.
- **Psikoloji:** "İşlevsel saplantı" MEB kaynaklarında doğrulanamadı, sorma.
- **Öncüllü sorularda** doğru cevap aynı kombinasyonda yığılmasın: "I ve II", "I ve III", "II ve III", "Yalnız …", "I, II ve III" dengeli dağıtılsın (2027-01-02'de "I ve II" 51/79'du, dengelendi).
- Zamanla değişen bilgi (planlanan proje, sıralama, "henüz yok") soru kökü olmasın.
