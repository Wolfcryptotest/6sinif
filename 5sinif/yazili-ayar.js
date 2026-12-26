// 5. sınıf: Yazılıya Hazırlık ayarları (hazirlik.js bu dosyayı okur)
window.SINIF = {
  anahtar: "5sinif",
  baslik: "5. Sınıf Çalışma Merkezi",
  // Okul geneli ortak yazılılar (MEB Ortak Yazılı Sınav Sistemi, 2026-2027 1. dönem 1. ve 2. yazılı takvimi; 2. yazılı: MEB duyurusu 22.12.2026)
  okul: [
    { ders: "fen", donem: 1, yazili: 1, bas: "2026-11-03" },
    { ders: "matematik", donem: 1, yazili: 1, bas: "2026-11-05" },
    { ders: "sosyal", donem: 1, yazili: 1, bas: "2026-11-06" },
    { ders: "turkce", donem: 1, yazili: 1, bas: "2026-11-10" },
    { ders: "ingilizce", donem: 1, yazili: 1, bas: "2026-11-12" },
    { ders: "din", donem: 1, yazili: 1, bas: "2026-11-13" },
    { ders: "matematik", donem: 1, yazili: 2, bas: "2027-01-04" },
    { ders: "din", donem: 1, yazili: 2, bas: "2027-01-06" },
    { ders: "fen", donem: 1, yazili: 2, bas: "2027-01-07" },
    { ders: "turkce", donem: 1, yazili: 2, bas: "2027-01-08" },
    { ders: "ingilizce", donem: 1, yazili: 2, bas: "2027-01-11" },
    { ders: "sosyal", donem: 1, yazili: 2, bas: "2027-01-12" }
  ],
  lgs: {
    baslik: "Deneme Sınavı",
    altYazi: "5. sınıf konularıyla LGS biçimi",
    aciklama: "Bu denemeler 5. sınıf konularından LGS biçiminde hazırlanır. Netini takip et, zayıf konularını gör. Bursluluk sınavına (İOKBS) ve ileride LGS'ye hazırlık için iyi bir alışkanlıktır.",
    oturumlar: [
      { ad: "Sözel", sure: 75, dersler: [["turkce", 20], ["sosyal", 10], ["din", 10], ["ingilizce", 10]] },
      { ad: "Sayısal", sure: 80, dersler: [["matematik", 20], ["fen", 20]] },
      { ad: "Bursluluk (İOKBS)", sure: 100, ikon: "🏅", renk: "#ca8a04", dersler: [["turkce", 20], ["matematik", 20], ["fen", 20], ["sosyal", 20]] }
    ],
    tam: [0, 1]
  },
  ortak: [] // 5. sınıflar 2026-2027'de ülke geneli ortak yazılıya girmiyor (yazılılar okulda)
};

// 1. dönem 2. yazılı kapsamı (konu kimlikleri): MEB ÖDSGM 2026-2027 1. dönem konu soru dağılım tabloları,
// 2. sınav senaryolarında en az bir sorusu olan öğrenme çıktılarının karşılığı olan konular (kontrol: 2026-12-27).
(function () {
  const K = (window.SINIF.kapsam = window.SINIF.kapsam || {});
  const Y = {
    matematik: ["m1k1", "m1k2", "m1k3", "m1k4", "m4k4", "m4k5", "m5k1", "m5k2", "m5k3"],
    turkce: ["tr1k1", "tr1k2", "tr1k3", "t5a", "tr4k3", "tr4k4", "tr5k1", "t5c", "t5d", "t5e", "t5f", "tr6k1", "tr6k2"],
    fen: ["f1k2", "f1k3", "f2k1", "f2k2", "f2k3", "f3k1"],
    sosyal: ["s1k1", "s1k2", "s1k3", "s2k1", "s2k2", "s2k3", "s3k1"],
    din: ["d1k1", "d1k2", "d1k3", "d2k1", "d2k2", "d2k3", "d3k1"],
    ingilizce: ["en1k1", "en1k2", "en2k1", "en2k2", "en3k1", "en3k2"]
  };
  Object.keys(Y).forEach((d) => { (K[d] = K[d] || {})["1-2"] = Y[d]; });
})();
