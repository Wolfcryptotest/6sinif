// 9. sınıf ayarları (Türkiye Yüzyılı Maarif Modeli)
window.SINIF = {
  anahtar: "9sinif",
  baslik: "9. Sınıf Çalışma Merkezi",
  dersler: [
    { key: "edebiyat", ad: "Türk Dili ve Edebiyatı", ikon: "✒️", renk: "#e5484d" },
    { key: "matematik", ad: "Matematik", ikon: "➗", renk: "#4f7cff" },
    { key: "fizik", ad: "Fizik", ikon: "⚛️", renk: "#2563eb" },
    { key: "kimya", ad: "Kimya", ikon: "⚗️", renk: "#db2777" },
    { key: "biyoloji", ad: "Biyoloji", ikon: "🧬", renk: "#22a06b" },
    { key: "tarih", ad: "Tarih", ikon: "🏛️", renk: "#b45309" },
    { key: "cografya", ad: "Coğrafya", ikon: "🗺️", renk: "#0891b2" },
    { key: "ingilizce", ad: "İngilizce", ikon: "🔤", renk: "#8b5cf6" },
    { key: "din", ad: "Din Kültürü", ikon: "🕌", renk: "#0ea5a4" }
  ],
  // Okul geneli ortak yazılılar (MEB Ortak Yazılı Sınav Sistemi, 2026-2027 1. dönem 1. ve 2. yazılı takvimi; 2. yazılı: MEB duyurusu 22.12.2026)
  okul: [
    { ders: "biyoloji", donem: 1, yazili: 1, bas: "2026-11-03" },
    { ders: "kimya", donem: 1, yazili: 1, bas: "2026-11-04" },
    { ders: "tarih", donem: 1, yazili: 1, bas: "2026-11-04" },
    { ders: "matematik", donem: 1, yazili: 1, bas: "2026-11-05" },
    { ders: "fizik", donem: 1, yazili: 1, bas: "2026-11-06" },
    { ders: "cografya", donem: 1, yazili: 1, bas: "2026-11-10" },
    { ders: "edebiyat", donem: 1, yazili: 1, bas: "2026-11-11" },
    { ders: "din", donem: 1, yazili: 1, bas: "2026-11-11" },
    { ders: "ingilizce", donem: 1, yazili: 1, bas: "2026-11-13" },
    { ders: "fizik", donem: 1, yazili: 2, bas: "2027-01-04" },
    { ders: "biyoloji", donem: 1, yazili: 2, bas: "2027-01-05" },
    { ders: "tarih", donem: 1, yazili: 2, bas: "2027-01-05" },
    { ders: "kimya", donem: 1, yazili: 2, bas: "2027-01-07" },
    { ders: "cografya", donem: 1, yazili: 2, bas: "2027-01-07" },
    { ders: "din", donem: 1, yazili: 2, bas: "2027-01-08" },
    { ders: "edebiyat", donem: 1, yazili: 2, bas: "2027-01-08" },
    { ders: "ingilizce", donem: 1, yazili: 2, bas: "2027-01-11" }
  ],
  // 2026-2027 ülke geneli ortak yazılı sınavları (MEB takvimi)
  ortak: [
    { ders: "matematik", donem: 1, yazili: 2, bas: "2027-01-06", bit: "2027-01-06" },
    { ders: "edebiyat", donem: 2, yazili: 1, bas: "2027-04-07", bit: "2027-04-07" }
  ]
};

// 1. dönem 2. yazılı kapsamı (konu kimlikleri): MEB ÖDSGM 2026-2027 1. dönem konu soru dağılım tabloları,
// 2. sınav senaryolarında en az bir sorusu olan öğrenme çıktılarının karşılığı olan konular (kontrol: 2026-12-27).
(function () {
  const K = (window.SINIF.kapsam = window.SINIF.kapsam || {});
  const Y = {
    // Ülke geneli (6 Ocak 2027, 8 soru): MAT.9.1.3, 9.1.4, 9.2.1 (3), 9.2.2, 9.2.3 (2); 9.1.1 ve 9.1.2 kapsam dışı (ykskocum.com'un aktardığı MEB kılavuzu tablosu, 2026-12-27)
    matematik: ["mat1k3", "mat2k1", "mat2k2", "mat9rf", "mat9md", "mat9de"],
    // TDE2.2 Sözün İnceliği (şiir, deneme) + TDE2.2 Anlam Arayışı (hikâye, anı) + TDE4.3 kural uygulama
    edebiyat: ["ede2k2", "ede9dn", "ede9an", "ede4k2", "ede9yn"],
    fizik: ["fiz1k1", "fiz2k1"],
    kimya: ["kim2k1", "kim2k2", "kim3k1", "kim9m"],
    biyoloji: ["bio1k1"],
    tarih: ["tar1k1", "tar2k1"],
    cografya: ["cog2k1"],
    din: ["din1k1", "din2k1"],
    ingilizce: ["ing1k1", "ing2k1"]
  };
  Object.keys(Y).forEach((d) => { (K[d] = K[d] || {})["1-2"] = Y[d]; });
})();
