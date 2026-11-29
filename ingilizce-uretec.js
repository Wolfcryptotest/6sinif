// 6. sınıf İngilizce soru üreteçleri (ortak-uretec.js ve ingilizce.js'ten sonra yüklenir)
(function () {
  const EK = (w, t) => { const l = String(w).toLocaleLowerCase("tr"), son = l.slice(-1), V = "aeıioöuü", v = [...l].reverse().find((c) => V.includes(c)) || "e", a2 = "aıou".includes(v) ? "a" : "e", d4 = { a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" }[v], sl = V.includes(son), st = "fstkçşhp".includes(son); return w + "'" + ({ in: (sl ? "n" : "") + d4 + "n", e: (sl ? "y" : "") + a2, i: (sl ? "y" : "") + d4, de: (st ? "t" : "d") + a2, den: (st ? "t" : "d") + a2 + "n" })[t]; };
  const U = window.URETEC, { r, pick, karistir, soru, Y, tiplerden, eslestir } = window.UR;

  // ---------- Yanılgı etiketleri (A4) ----------
  // Boşluk doldurma sorularında doğru cevap ile yanlış şıkkın türüne bakarak yanılgıyı bulur; bulamazsa null (karnede "bilmiyor").
  const E = {
    HAS: "k:have / has özne uyumu karıştırıldı (he/she/it → has)",
    DOES: "k:do / does özne uyumu karıştırıldı (he/she/it → does)",
    BE: "k:am / is / are özne uyumu karıştırıldı",
    DO_BE: "k:geniş zamanda soru ve olumsuzluk do/does ile yapılır, am/is/are kullanıldı",
    BE_DO: "k:am/is/are gereken yerde do/does kullanıldı",
    BE_HAVE: "k:be (am/is/are) ile have got / has got karıştırıldı",
    LIKE: "k:What is … like? (kişilik) ile What does … look like? (görünüş) karıştırıldı",
    KISA: "k:kısa cevapta sorudaki yardımcı fiil kullanılmadı",
    KISA_YN: "d:kısa cevapta Yes/No ile olumlu/olumsuz biçim uyuşmadı",
    YASAK: "k:zorunluluk/kural (must, have to) ile yasak (mustn't) karıştırıldı",
    GEREK: "k:mustn't (yasak) ile don't have to (gerekli değil) karıştırıldı",
    SHOULD: "k:should (yapmalı) ile shouldn't (yapmamalı) karıştırıldı",
    SHOULD_NEG: "k:should'un olumsuzu shouldn't'tur (don't should / not should denmez)",
    WILL: "k:will (olacak) ile won't (olmayacak) karıştırıldı",
    WILL_YAP: "k:will'den sonra to, will'den önce başka yardımcı fiil gelmez",
    WILL_YERINE: "k:gelecek tahmininde will yerine başka yardımcı fiil kullanıldı",
    GOING: "k:be going to yapısında am/is/are yerine do/does kullanıldı",
    YALIN: "k:yardımcı fiilden (doesn't, must, should, will, going to) sonra fiil yalın kullanılmadı",
    S_YOK: "k:he/she/it öznesinde fiile -s eklenmedi",
    S_FAZLA: "k:I/you/we/they ya da çoğul öznede fiile -s eklendi",
    YAZIM: "k:-s / -es / -ies yazım kuralı yanlış uygulandı",
    ZAMAN: "k:geniş zaman (present simple) yerine -ing ya da geçmiş zaman biçimi seçildi",
    BE_FIIL: "k:geniş zamanda fiille birlikte am/is/are kullanıldı",
    ZARF_YER: "k:sıklık zarfı am/is/are'dan sonra gelir",
    ZARF_ANLAM: "k:sıklık zarfının anlamı (always / never) karıştırıldı",
    OLUMSUZ_ANLAM: "d:cümlenin olumsuz anlamı gözden kaçtı",
    ZIT: "k:zıt anlamlı kelimeler karıştırıldı"
  };
  const lc = (x) => String(x).toLowerCase();
  const AILE = { do: "do", does: "do", "don't": "dont", "doesn't": "dont", am: "be", is: "be", are: "be", "isn't": "bent", "aren't": "bent", "am not": "bent", have: "have", has: "have", "haven't": "havent" };
  const DO_A = ["do", "does", "don't", "doesn't"], BE_A = ["am", "is", "are", "isn't", "aren't", "am not"];
  const OLUMSUZ = { must: "mustn't", should: "shouldn't", will: "won't", do: "don't", does: "doesn't", is: "isn't", are: "aren't", am: "am not", have: "haven't" };
  const zit = (a, b) => OLUMSUZ[a] === b || OLUMSUZ[b] === a;
  const ZIT_K = [["lazy", "hardworking"], ["shy", "talkative"], ["generous", "selfish"], ["turn off", "turn on"]];
  // -s / -es / -ies kuralına göre doğru 3. tekil biçim
  const ucuncu = (v) => (v === "have" ? "has" : /(sh|ch|ss|x|o)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s");
  const tabanlar = (v) => [v, v.replace(/ies$/, "y"), v.replace(/es$/, ""), v.replace(/s$/, ""), v === "has" ? "have" : v];
  function boslukEtiket(c, dogru, yanlis) {
    const d = lc(dogru), w = lc(yanlis), cl = lc(c);
    const kisa = /– (yes|no),/.test(cl);
    if (ZIT_K.some(([a, b]) => (a === d && b === w) || (a === w && b === d))) return E.ZIT;
    if (["won't to", "are will", "do will"].includes(w)) return E.WILL_YAP;
    if (["don't should", "not should"].includes(w)) return E.SHOULD_NEG;
    // sıklık zarfı (I am never late)
    if (/^(am|is|are) (never|always)$/.test(d)) { if (w.split(" ").sort().join() === d.split(" ").sort().join()) return E.ZARF_YER; return w.endsWith(d.split(" ")[1]) ? E.ZARF_YER : E.ZARF_ANLAM; }
    // kısa cevaplar (– Yes, he does.)
    if (kisa) {
      if (zit(d, w)) return E.KISA_YN;
      if (AILE[d] && AILE[d] === AILE[w]) return AILE[d].startsWith("d") ? E.DOES : AILE[d].startsWith("h") ? E.HAS : E.BE;
      return E.KISA;
    }
    // What is she like? / What does she look like? / What does she do?
    if (/^what ___ .* look like/.test(cl) && BE_A.includes(w)) return E.LIKE;
    if (/^what ___ .* like\?/.test(cl) && !/look like/.test(cl) && DO_A.includes(w)) return E.LIKE;
    // yardımcı fiilden sonra yalın fiil (will do, must do, should ride, going to take, doesn't wear)
    const once = cl.split("___")[0].trim().split(" ").pop();
    const yalinSonrasi = ["doesn't", "don't", "must", "should", "will", "to", "can"].includes(once);
    if (yalinSonrasi && /^[a-z]+( off)?$/.test(d)) {
      const kok = d.split(" ")[0], w1 = w.split(" ")[0];
      if (w === "turn on") return E.ZIT;
      return w1.startsWith(kok.slice(0, Math.max(2, kok.length - 1))) || tabanlar(w1).includes(kok) || /^(is|are|am|being|to) /.test(w + " ") || ["wore", "bought", "took", "did", "got"].includes(w1) ? E.YALIN : null;
    }
    // kip ve olumsuzluk anlamı
    if ((d === "must" && w === "mustn't") || (d === "mustn't" && ["must", "have to", "has to"].includes(w))) return E.YASAK;
    if (d === "must" && w === "has to") return E.HAS;
    if (["don't", "doesn't"].includes(d) && w === "mustn't" && /___ have to/.test(cl)) return E.GEREK;
    if (zit(d, w) && (d.startsWith("should") || d.startsWith("must"))) return d.startsWith("should") ? E.SHOULD : E.YASAK;
    if (["will", "won't"].includes(d) && ["will", "won't"].includes(w)) return E.WILL;
    if (["will", "won't"].includes(d) && (BE_A.includes(w) || DO_A.includes(w))) return E.WILL_YERINE;
    // yardımcı fiil uyumu
    if (AILE[d] && AILE[d] === AILE[w]) return AILE[d].startsWith("d") ? E.DOES : AILE[d].startsWith("h") ? E.HAS : E.BE;
    // "I do my homework": do burada asıl fiildir
    if (["do", "does"].includes(d) && BE_A.includes(w) && once && !/^(what|where|when|how|why|who)$/.test(once)) return E.BE_FIIL;
    if (DO_A.includes(d) && BE_A.includes(w)) return E.DO_BE;
    if (BE_A.includes(d) && DO_A.includes(w)) return /going to/.test(cl) ? E.GOING : E.BE_DO;
    if ((BE_A.includes(d) && ["have", "has"].includes(w)) || (["have", "has"].includes(d) && BE_A.includes(w) && /___ got/.test(cl))) return E.BE_HAVE;
    if (d === "doesn't watch" && w === "don't watch") return E.DOES;
    if (d === "doesn't watch" && w === "watches") return E.OLUMSUZ_ANLAM;
    if (d === "doesn't watch" && w === "isn't watch") return E.DO_BE;
    // fiil biçimi: tek sözcüklü fiil boşlukları
    if (/^[a-z]+$/.test(d) && /^[a-z ']+$/.test(w)) {
      if (w === "is " + d) return E.BE_FIIL;
      const tabanD = tabanlar(d).find((t) => ucuncu(t) === d);
      if (tabanD && tabanD !== d) { // doğru cevap 3. tekil (works, fixes, flies, has)
        if (w === tabanD) return E.S_YOK;
        if (/ing$/.test(w) || /ed$/.test(w) || w === "got") return E.ZAMAN;
        if (tabanlar(w).includes(tabanD) || w.startsWith(tabanD.slice(0, -1))) return E.YAZIM;
        return null;
      }
      if (ucuncu(d) === w || (w.startsWith(d) && /e?s$/.test(w))) return E.S_FAZLA;
      if (w.startsWith(d) && /ing$/.test(w)) return E.ZAMAN;
    }
    return null;
  }
  const yanlisEtiketle = (c, d, liste) => liste.map((w) => { const e = boslukEtiket(c, d, w); return e ? Y(w, e) : w; });

  // ---------- Sayılar ----------
  const BIR = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const ON = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const iki = (n) => (n < 20 ? BIR[n] : ON[Math.floor(n / 10)] + (n % 10 ? "-" + BIR[n % 10] : ""));
  const yazi = (n) => { const y = Math.floor(n / 100), k = n % 100; return (y ? BIR[y] + " hundred" : "") + (y && k ? " and " : "") + (k ? iki(k) : ""); };
  const SIRA_OZEL = { 1: "first", 2: "second", 3: "third", 5: "fifth", 8: "eighth", 9: "ninth", 12: "twelfth" };
  const sira = (n) => {
    if (n < 20) return SIRA_OZEL[n] || BIR[n] + "th";
    if (n % 10 === 0) return ON[n / 10].replace(/y$/, "ieth");
    return ON[Math.floor(n / 10)] + "-" + sira(n % 10);
  };
  const ek = (n) => (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
  U.en2k1 = tiplerden([
    () => { const n = r(100, 500); return soru(`${n} sayısının İngilizcesi hangisidir?`, yazi(n), [yazi(n + 10 <= 500 ? n + 10 : n - 10), Y(yazi(Math.floor(n / 100) * 100 + (n % 10) * 10 + Math.floor((n % 100) / 10)), "d:onlar ve birler basamağı yer değiştirdi"), yazi(n + 100 <= 500 ? n + 100 : n - 100), yazi(n + 1 <= 500 ? n + 1 : n - 1)], `${n} = ${yazi(n)}`); },
    () => { const n = r(100, 500); return soru(`"${yazi(n)}" hangi sayıdır?`, String(n), [String(n + 10 <= 500 ? n + 10 : n - 10), String(n + 100 <= 500 ? n + 100 : n - 100), String(n + 1 <= 500 ? n + 1 : n - 1), String(n - 2)], `${yazi(n)} = ${n}`); },
    () => { const n = r(1, 50); const yan = [n + 1, n - 1, n + 10, n - 10, n + 20].filter((x) => x >= 1 && x <= 50 && x !== n); return soru(`"${sira(n)}" hangi sıra sayısıdır?`, `${n}${ek(n)}`, yan.map((x) => `${x}${ek(x)}`), `${sira(n)} = ${n}${ek(n)} (${n}.)`); },
    () => {
      const n = r(1, 50), HATA = { 1: "oneth", 2: "twoth", 3: "threeth", 5: "fiveth", 8: "eightth", 9: "nineth", 12: "twelveth" };
      const yan = [n + 1, n - 1, n + 10, n - 10].filter((x) => x >= 1 && x <= 50 && x !== n).map(sira);
      const birler = n < 20 ? n : n % 10;
      if (HATA[birler]) yan.unshift(Y((n < 20 ? "" : ON[Math.floor(n / 10)] + "-") + HATA[birler], "k:düzensiz sıra sayısı (first, second, third, fifth, eighth, ninth, twelfth) kurala göre -th eklenerek yazıldı"));
      return soru(`${n}. (${n}${ek(n)}) sıra sayısı İngilizcede nasıl yazılır?`, sira(n), yan, `${n}${ek(n)} = ${sira(n)}`);
    },
    () => { const a = r(100, 400), b = r(1, 5) * 10; return soru(`"${yazi(a)} + ${iki(b)}" işleminin sonucu hangisidir?`, yazi(a + b), [yazi(a + b + 10), yazi(a + b - 10), yazi(a + b + 100 <= 500 ? a + b + 100 : a + b - 100)], `${a} + ${b} = ${a + b} = ${yazi(a + b)}`); }
  ]);

  // ---------- Ülkeler ----------
  const ULKE = [["Turkey", "Turkish", "Turkish"], ["Germany", "German", "German"], ["France", "French", "French"], ["Italy", "Italian", "Italian"], ["Spain", "Spanish", "Spanish"], ["Japan", "Japanese", "Japanese"], ["China", "Chinese", "Chinese"], ["Russia", "Russian", "Russian"], ["Greece", "Greek", "Greek"], ["Brazil", "Brazilian", "Portuguese"], ["Mexico", "Mexican", "Spanish"], ["the USA", "American", "English"], ["the UK", "British", "English"], ["Egypt", "Egyptian", "Arabic"], ["Portugal", "Portuguese", "Portuguese"], ["Canada", "Canadian", "English and French"], ["Argentina", "Argentinian", "Spanish"], ["Korea", "Korean", "Korean"]];
  const TR_ULKE = { "Turkey": "Türkiye", "Germany": "Almanya", "France": "Fransa", "Italy": "İtalya", "Spain": "İspanya", "Japan": "Japonya", "China": "Çin", "Russia": "Rusya", "Greece": "Yunanistan", "Brazil": "Brezilya", "Mexico": "Meksika", "the USA": "ABD", "the UK": "Birleşik Krallık", "Egypt": "Mısır", "Portugal": "Portekiz", "Canada": "Kanada", "Argentina": "Arjantin", "Korea": "Kore" };
  U.en6k1 = tiplerden([
    () => { const [u, m, d] = pick(ULKE); return soru(`"I'm from ${u}. I'm ___." Boşluğa hangisi gelir?`, m, ULKE.map((x) => x[1]).filter((x) => x !== m).map((x) => (x === d ? Y(x, "k:milliyet ile o ülkede konuşulan dil karıştırıldı") : x)), `${u} → ${m}`); },
    () => { const [u, , d] = pick(ULKE); return soru(`"What language do people speak in ${u}?" sorusunun cevabı hangisidir?`, `They speak ${d}.`, ULKE.map((x) => `They speak ${x[2]}.`).filter((x) => x !== `They speak ${d}.`), `${EK(TR_ULKE[u], "de")} ${d} konuşulur.`); },
    () => { const [u, m] = pick(ULKE); return soru(`"He is ${m}." Bu kişi hangi ülkedendir?`, u.replace("the ", "The "), ULKE.map((x) => x[0].replace("the ", "The ")).filter((x) => x !== u.replace("the ", "The ")), `${m} → ${u}`); },
    () => { const [u] = pick(ULKE); return soru(`"${TR_ULKE[u]}" ülkesinin İngilizcesi hangisidir?`, u, ULKE.map((x) => x[0]).filter((x) => x !== u), `${TR_ULKE[u]} = ${u}`); }
  ]);

  const YEMEK = [["pizza", "Italy"], ["pasta", "Italy"], ["sushi", "Japan"], ["baklava", "Turkey"], ["kebab", "Turkey"], ["tacos", "Mexico"], ["croissant", "France"], ["paella", "Spain"], ["noodles", "China"], ["hamburger", "the USA"], ["fish and chips", "the UK"], ["moussaka", "Greece"], ["kimchi", "Korea"]];

  // ---------- Meslek / iş yeri ----------
  const IS = [["doctor", "hospital"], ["nurse", "hospital"], ["teacher", "school"], ["librarian", "library"], ["chef", "restaurant"], ["waiter", "restaurant"], ["farmer", "farm"], ["vet", "animal hospital"], ["firefighter", "fire station"], ["police officer", "police station"], ["pilot", "airport"], ["mechanic", "garage"], ["cashier", "supermarket"], ["baker", "bakery"], ["pharmacist", "pharmacy"], ["engineer", "office"], ["worker", "factory"]];
  const ART = (w) => (/^[aeiou]/.test(w) ? "an" : "a");
  const ISTANIM = [["doctor", "helps sick people"], ["vet", "helps sick animals"], ["pilot", "flies planes"], ["chef", "cooks meals"], ["farmer", "grows vegetables and fruit"], ["firefighter", "puts out fires"], ["mechanic", "fixes cars"], ["teacher", "teaches students"], ["librarian", "looks after books"], ["dentist", "looks after teeth"], ["police officer", "keeps people safe"], ["cashier", "takes money at the supermarket"], ["architect", "designs buildings"], ["baker", "makes bread"]];

  // ---------- Ulaşım ----------
  const TASIT = [["by bus", "otobüsle"], ["by car", "arabayla"], ["by train", "trenle"], ["by bike", "bisikletle"], ["by taxi", "taksiyle"], ["by ferry", "vapurla"], ["by plane", "uçakla"], ["by underground", "metroyla"], ["on foot", "yürüyerek"]];

  // ---------- Gezegenler ----------
  const GEZ = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
  const SIRA_ADI = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"];

  // ---------- Genel: kelime + boşluk doldurma ----------
  function kelimeUret(kel) {
    const temel = eslestir(kel, (en) => `"${en}" ne demektir?`, (tr) => `"${tr}" İngilizcede nasıl söylenir?`, (en, tr) => `${en} = ${tr}`);
    return () => {
      const q = temel();
      if (!q) return q;
      const m = q.soru.match(/^"(.+)" ne demektir\?$/), en = m ? m[1] : q.secenekler[0];
      q.ses = en; // 🔊 butonu bu kelimeyi okur
      return q;
    };
  }
  function boslukUret(b) {
    return () => {
      const [c, d, y, a] = pick(b);
      const q = soru(`"${c}" Boşluğa hangisi gelmelidir?`, d, yanlisEtiketle(c, d, y), a);
      if (!q) return q;
      const tam = c.replace("___", d);
      q.ses = tam;
      q.ceviri = (window.CEVIRI || {})[c];
      if (window.kelimeAnlamlari) q.sozluk = window.kelimeAnlamlari(tam);
      return q;
    };
  }
  const OZEL = {
    en4k1: [
      () => { const [m, y] = pick(IS); return soru(`Where does ${ART(m)} ${m} work?`, `at ${ART(y)} ${y}`, IS.filter((x) => x[1] !== y).map((x) => `at ${ART(x[1])} ${x[1]}`), `${ART(m).replace(/^a/, "A")} ${m} works at ${ART(y)} ${y}.`); },
      () => { const [m, t] = pick(ISTANIM); return soru(`"This person ${t}." Bu kişi kimdir?`, `${ART(m)} ${m}`, ISTANIM.filter((x) => x[0] !== m).map((x) => `${ART(x[0])} ${x[0]}`), `${ART(m).replace(/^a/, "A")} ${m} ${t}.`); },
      () => { const [m] = pick([...ISTANIM, ["engineer"], ["architect"], ["artist"], ["actor"]]); return soru(`"She is ___ ${m}." Boşluğa hangisi gelir?`, ART(m), ["a", "an", "the", "some"].filter((x) => x !== ART(m)).map((x) => (x === "a" || x === "an" ? Y(x, "k:a / an seçiminde kelimenin sesli ya da sessiz harfle başlamasına bakılmadı") : x === "some" ? Y(x, "k:tekil sayılabilir isimle some kullanıldı") : x)), /^[aeiou]/.test(m) ? `'${m}' sesli harfle başladığı için 'an' kullanılır.` : `'${m}' sessiz harfle başladığı için 'a' kullanılır.`); }
    ],
    en5k1: [
      () => { const [en, tr] = pick(TASIT); return soru(`"${tr.charAt(0).toLocaleUpperCase("tr") + tr.slice(1)} gitmek" İngilizcede nasıl söylenir? (I go to school ___.)`, en, TASIT.map((x) => x[0]).filter((x) => x !== en).concat([Y("by foot", "k:yürüyerek = on foot (by foot denmez)"), Y("with bus", "k:taşıtla gitmek by + taşıt ile söylenir (with bus denmez)")]), `${tr} = ${en}`); },
      () => { const [en, tr] = pick(TASIT); return soru(`"I go to school ${en}." cümlesinde okula nasıl gidiliyor?`, tr.charAt(0).toLocaleUpperCase("tr") + tr.slice(1), TASIT.map((x) => x[1].charAt(0).toLocaleUpperCase("tr") + x[1].slice(1)).filter((x) => x.toLocaleLowerCase("tr") !== tr), `${en} = ${tr}`); }
    ],
    en6k2: [
      () => { const [y, u] = pick(YEMEK); return soru(`${y.charAt(0).toUpperCase() + y.slice(1)} is a traditional dish from ___.`, u, [...new Set(YEMEK.map((x) => x[1]))].filter((x) => x !== u), `${y} → ${u}`); },
      () => { const [y, u] = pick(YEMEK); return soru(`"${u.replace("the ", "The ")} is famous for ___." Boşluğa hangisi gelir?`, y, YEMEK.filter((x) => x[1] !== u).map((x) => x[0]), `${u} is famous for ${y}.`); }
    ],
    en8k1: [
      () => { const i = r(0, 7); return soru(`Which planet is the ${SIRA_ADI[i]} planet from the Sun?`, GEZ[i], GEZ.map((g, j) => (Math.abs(j - i) === 1 ? Y(g, "d:sıralamada bir yandaki gezegen seçildi") : j === 7 - i ? Y(g, "k:sıralama Güneş'ten değil en uzaktan sayıldı") : g)).filter((_, j) => j !== i), `Sıralama: ${GEZ.join(", ")}. ${SIRA_ADI[i]} = ${i + 1}.`); },
      () => { const f = pick([["Jupiter", "the biggest planet"], ["Mercury", "the smallest planet"], ["Venus", "the hottest planet"], ["Mercury", "the closest planet to the Sun"], ["Neptune", "the farthest planet from the Sun"], ["Saturn", "the planet with the most famous rings"], ["Earth", "the only planet with life (as far as we know)"], ["Mars", "the red planet"]]); const yan = GEZ.filter((x) => x !== f[0]).map((x) => (f[0] === "Venus" && x === "Mercury" ? Y(x, "k:Güneş'e en yakın gezegenin (Merkür) en sıcak gezegen olduğu sanıldı") : x)); return soru(`Which planet is ${f[1]}?`, f[0], yan, `${f[0]} is ${f[1]}.`); }
    ]
  };

  for (const u of window.ICERIK.ingilizce.uniteler) for (const k of u.konular) {
    const tipler = [...(OZEL[k.id] || [])];
    if (k.kelimeler) tipler.push(kelimeUret(k.kelimeler), kelimeUret(k.kelimeler));
    if (k.bosluk) tipler.push(boslukUret(k.bosluk), boslukUret(k.bosluk));
    if (tipler.length && !U[k.id]) U[k.id] = tiplerden(tipler);
  }
})();
