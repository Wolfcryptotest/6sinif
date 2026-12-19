"""ÖSYM 'En Küçük ve En Büyük Puanlar' tablolarından (TABLO-3 ön lisans, TABLO-4 lisans) yks/taban.js üretir.
Kullanım: python3 araclar/taban-uret.py 2026
Kaynak dosyalar: araclar/taban/<yıl>-tablo3.xlsx ve <yıl>-tablo4.xlsx (osym.gov.tr › YKS › Sayısal Bilgiler).
Yalnız genel kontenjan alınır (okul birincisi, 34 yaş üstü kadın, şehit-gazi yakını kontenjanları alınmaz)."""
import sys, json, openpyxl, os
yil = sys.argv[1] if len(sys.argv) > 1 else "2026"
kok = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
U, F, P, PT, TR = [], [], [], [], []
def ix(l, v):
    try: return l.index(v)
    except ValueError: l.append(v); return len(l) - 1
R, kodlar = [], set()
for dosya, ol in (("tablo4", 0), ("tablo3", 1)):
    ws = openpyxl.load_workbook(os.path.join(kok, "araclar/taban", f"{yil}-{dosya}.xlsx"), read_only=True).worksheets[0]
    satir = list(ws.iter_rows(values_only=True))
    assert satir[2][:10] == ("Program Kodu", "Üniversite Türü", "Üniversite Adı", "Fakülte/Yüksekokul Adı", "Program Adı", "Puan Türü", "Kontenjan", "Yerleşen", "En Küçük Puan", "En Büyük Puan"), satir[2]
    for s in satir[3:]:
        if not s[0]: continue
        kod = str(s[0]).strip(); assert kod.isdigit() and kod not in kodlar, kod; kodlar.add(kod)
        sayi = lambda v: None if v in (None, "--", "") else v
        mn, mx = sayi(s[8]), sayi(s[9])
        if mn is not None: mn, mx = round(float(mn), 3), round(float(mx), 3); assert 100 <= mn <= mx <= 600, (kod, mn, mx)
        kont = sayi(s[6]) or 0; yer = sayi(s[7]) or 0
        R.append([int(kod), ix(U, s[2].strip()), ix(F, (s[3] or "").strip()), ix(P, s[4].strip()), ix(PT, s[5].strip()), ix(TR, s[1].strip()), int(kont), int(yer), mn, mx, ol])
print(len(R), "program; puan türleri", PT, "; üniversite türleri", TR, "; dolmayan", sum(1 for r in R if r[8] is None))
veri = {"yil": int(yil), "kaynak": f"ÖSYM, {yil}-YKS Yerleştirme Sonuçlarına İlişkin Sayısal Bilgiler, En Küçük ve En Büyük Puanlar (TABLO-3 ön lisans, TABLO-4 lisans); genel kontenjan",
        "u": U, "f": F, "p": P, "pt": PT, "tr": TR, "r": R}
with open(os.path.join(kok, "yks/taban.js"), "w", encoding="utf8") as f:
    f.write(f"// Otomatik üretilir: python3 araclar/taban-uret.py {yil}. Elle düzenlenmez.\n// r: [program kodu, üniversite, fakülte, program, puan türü, üniversite türü, kontenjan, yerleşen, en küçük puan, en büyük puan, ön lisans mı]\nwindow.YKS_TABAN=")
    json.dump(veri, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")
print("yks/taban.js", os.path.getsize(os.path.join(kok, "yks/taban.js")) // 1024, "KB")
