// 6. sınıf: Yazılıya Hazırlık ve LGS Hazırlık ayarları (hazirlik.js, lgs.js bu dosyayı okur)
window.SINIF = {
  anahtar: "6sinif-v2",
  baslik: "6. Sınıf Çalışma Merkezi",
  // Okul geneli ortak yazılılar (MEB Ortak Yazılı Sınav Sistemi, 2026-2027 1. dönem 1. ve 2. yazılı takvimi; 2. yazılı: MEB duyurusu 22.12.2026)
  okul: [
    { ders: "fen", donem: 1, yazili: 1, bas: "2026-11-03" },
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
  // 2026-2027 ülke geneli ortak yazılı sınavları (MEB takvimi)
  ortak: [
    { ders: "matematik", donem: 1, yazili: 1, bas: "2026-11-11", bit: "2026-11-11" },
    { ders: "turkce", donem: 2, yazili: 2, bas: "2027-06-08", bit: "2027-06-08" }
  ],
  // Ünite dönemleri (sırayla; "Ek Konu" ve "Kelime Havuzu" üniteleri sayılmaz)
  donem: { matematik: [1, 2, 1, 1, 2, 2, 2] },
  // Resmî konu-soru dağılım tablolarına göre kapsam (konu kimlikleri). "*" = dersin tamamı
  kapsam: {
    matematik: {
      "1-1": ["t1k1", "t1k2", "t1k3", "t1k4", "t4k1", "t4k2"]
    },
    turkce: { "2-2": "*" }
  },
  lgs: {
    baslik: "LGS'ye erken hazırlık",
    altYazi: "6. sınıf konularıyla LGS biçimi",
    aciklama: "LGS'ye 8. sınıfın sonunda gireceksin. Buradaki denemeler LGS biçimindedir ama 6. sınıf konularından hazırlanır; şimdiden alışmak için.",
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
    matematik: ["t3k1", "t3k2", "t3k3", "t3k4", "t3k5", "t4k1", "t4k2", "t2k1"],
    turkce: ["tr1k1", "tr1k2", "tr1k3", "tr4k1", "tr4k2", "tr4k3", "tr4k4", "tr4k5", "tr4k6", "tr5k1", "tr6k1", "tr6k2"],
    fen: ["f1k1", "f1k3", "f2k1", "f2k3", "f3k1", "f3k2", "f3k3", "f3k4", "f4k1", "f4k2"],
    sosyal: ["s1k1", "s1k2", "s1k3", "s2k1", "s2k2", "s2k3", "s2k4", "s3k1", "s3k2", "s3k3"],
    din: ["d1k2", "d1k3", "d2k1", "d2k2", "d3k1"],
    ingilizce: ["en1k1", "en1k2", "en2k1", "en2k2", "en3k1", "en3k2"]
  };
  Object.keys(Y).forEach((d) => { (K[d] = K[d] || {})["1-2"] = Y[d]; });
})();
