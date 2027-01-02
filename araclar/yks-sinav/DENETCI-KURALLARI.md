# Bağımsız soru denetimi (Netpusula YKS)

Sen bu soruları YAZMADIN; başka bir ajan yazdı. Görevin onları bir YKS öğretmeni titizliğiyle denetleyip sorunlu olanları DÜZELTMEK ya da SİLMEK.
Depo: /home/claude/6sinif. Dosya biçimi: `S(ders, konu, zorluk, soru, [DOĞRU, yanlış×4], [çözüm adımları], denetim)` — ilk şık doğru cevaptır. Kurallar: araclar/yks-sinav/YAZAR-KURALLARI.md (oku).

Her soru için KENDİN çöz (cevaba bakmadan önce), sonra karşılaştır. Kontrol et:
1. İşaretli doğru cevap doğru mu? Sayısal sorularda hesabı yeniden yap; denetim işlevinin gerçekten bağımsız hesap yaptığını (cevap değişkenini geri döndürmediğini) kontrol et.
2. Çift doğru: yanlış şıklardan biri de savunulabilir biçimde doğru mu?
3. Olgu hataları: tarihler, eser-yazar, düşünür-görüş, kavram tanımları, ayet numaraları, bilimsel bilgiler. Emin olmadığın her olguyu web aramasıyla güvenilir kaynakta doğrula (MEB ders kitabı, TDV İslâm Ansiklopedisi, KÜRE, TDK, üniversite/DergiPark, resmî kurum).
4. Program: 2026-2027 MEB ortaöğretim programının ve YKS kapsamının dışında kalan soru var mı? Kapsam dışıysa sil.
5. Soru kökü çözümü ele veriyor mu, kökte belirsizlik var mı, Türkçe yazım/noktalama hatası var mı, çözüm metni cevapla tutarlı mı?
6. Doğru şık tek başına en uzun şık mı (ipucu)? Gerekirse dengele.

Düzeltme: Yalnız sana verilen dosyayı düzenle. Düzeltilemeyecek ya da emin olunamayan soruyu tamamen sil. Sonra `cd /home/claude/6sinif && node araclar/yks-sinav/uret.js` çalıştır; senin dosyandan kaynaklanan hata kalmayana kadar düzelt (başka dosyaların hatalarını görmezden gel, onlara dokunma; başka denetçiler aynı anda çalışıyor).

Son mesajın: incelenen soru sayısı, düzeltilenler (sorunun ilk kelimeleri → ne değişti, neden), silinenler (neden), web'de doğruladığın olgular ve URL'leri. Kısa yaz.
