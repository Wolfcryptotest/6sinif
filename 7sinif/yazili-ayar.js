// 7. sınıf: Yazılıya Hazırlık ve LGS Hazırlık ayarları (hazirlik.js, lgs.js bu dosyayı okur)
window.SINIF = {
  anahtar: "7sinif",
  baslik: "7. Sınıf Çalışma Merkezi",
  // Okul geneli ortak yazılılar (MEB Ortak Yazılı Sınav Sistemi, 2026-2027 1. dönem 1. ve 2. yazılı takvimi; 2. yazılı: MEB duyurusu 22.12.2026)
  okul: [
    { ders: "fen", donem: 1, yazili: 1, bas: "2026-11-03" },
    { ders: "matematik", donem: 1, yazili: 1, bas: "2026-11-05" },
    { ders: "sosyal", donem: 1, yazili: 1, bas: "2026-11-06" },
    { ders: "turkce", donem: 1, yazili: 1, bas: "2026-11-10" },
    { ders: "din", donem: 1, yazili: 1, bas: "2026-11-13" },
    { ders: "matematik", donem: 1, yazili: 2, bas: "2027-01-04" },
    { ders: "din", donem: 1, yazili: 2, bas: "2027-01-06" },
    { ders: "fen", donem: 1, yazili: 2, bas: "2027-01-07" },
    { ders: "sosyal", donem: 1, yazili: 2, bas: "2027-01-12" }
  ],
  // 2026-2027 ülke geneli ortak yazılı sınavları (MEB takvimi)
  ortak: [
    { ders: "turkce", donem: 1, yazili: 2, bas: "2027-01-05", bit: "2027-01-05" },
    { ders: "matematik", donem: 2, yazili: 1, bas: "2027-04-06", bit: "2027-04-06" }
  ],
  // Ünite dönemleri (sırayla; "Kelime Havuzu" sayılmaz)
  donem: { matematik: [1, 2, 2, 2, 1, 2, 2, 1, 2] },
  // Resmî konu-soru dağılım tablolarına göre kapsam (konu kimlikleri). "*" = dersin tamamı
  kapsam: {
    matematik: {}
  },
  lgs: {
    baslik: "LGS'ye hazırlık",
    altYazi: "7. sınıf konularıyla LGS biçimi",
    aciklama: "LGS'ye 8. sınıfın sonunda gireceksin. Buradaki denemeler LGS biçimindedir ve 7. sınıf konularından hazırlanır; 8. sınıf konuları LGS'nin büyük kısmını oluşturur.",
    oturumlar: [
      { ad: "Sözel", sure: 75, dersler: [["turkce", 20], ["sosyal", 10], ["din", 10], ["ingilizce", 10]] },
      { ad: "Sayısal", sure: 80, dersler: [["matematik", 20], ["fen", 20]] },
      { ad: "Bursluluk (İOKBS)", sure: 100, ikon: "🏅", renk: "#ca8a04", dersler: [["turkce", 20], ["matematik", 20], ["fen", 20], ["sosyal", 20]] }
    ],
    tam: [0, 1]
  }
};

// 1. dönem 2. yazılı kapsamı (konu kimlikleri): MEB ÖDSGM 2026-2027 1. dönem konu soru dağılım tabloları,
// 2. sınav senaryolarında en az bir sorusu olan öğrenme çıktılarının karşılığı olan konular (kontrol: 2026-12-27).
(function () {
  const K = (window.SINIF.kapsam = window.SINIF.kapsam || {});
  const Y = {
    matematik: ["m1k4", "m5k1", "m5k2", "m5k3", "m8k1"],
    fen: ["f1k1", "f2k1", "f2k2", "f2k3", "f3k1", "f3k2", "f3k3"],
    sosyal: ["s1k1", "s1k2", "s1k3", "s2k1", "s2k2", "s3k1", "s3k2", "s3k3"],
    din: ["d1k1", "d1k2", "d1k3", "d2k1", "d2k2", "d2k3", "d3k1"],
    // Ülke geneli (5 Ocak 2027, 7 açık uçlu soru, 40 dk; MEB Ülke Geneli 1. Dönem 2. Ortak Yazılı Sınavlar Kılavuzu, Ek-1):
    // T.O.7.4 söz varlığı anlam tahmini, T.O.7.8 derin anlam çıkarımı, T.O.7.15 bilgilendirici metinde anahtar kelimeler,
    // T.O.7.18 düşünceyi geliştirme yolları, T.O.7.19 söz sanatları, T.O.7.20 ikna etme teknikleri (t7ik, 2026-12-30), T.Y.7.1 yazma süreci.
    turkce: ["tr1k1", "tr1k3", "tr4k3", "t5e", "t5c", "t7ik", "tr5k1", "tr6k1", "tr6k2"]
  };
  Object.keys(Y).forEach((d) => { (K[d] = K[d] || {})["1-2"] = Y[d]; });
})();
