// Wolf Portal web sürümü için haber kaynaklarını çeker (tarayıcı CORS'u yüzünden doğrudan okunamayanlar).
// Çıktı: klasör (argv[2]) içine <fnv1a(url)>.txt + liste.json + kanal.json. portal/app.js ile aynı adlandırma.
import fs from 'node:fs';
const out = process.argv[2] || 'veri'; fs.mkdirSync(out, { recursive: true });
const src = fs.readFileSync('portal/app.js', 'utf8');
const blok = (bas, son) => { const i = src.indexOf(bas), j = src.indexOf(son, i); if (i < 0 || j < 0) throw new Error('bulunamadı: ' + bas); return src.slice(i, j); };
const kod = blok('const GN =', 'const SPOR_LINK') + blok('const OZET_KAYNAK', 'const DUR') + blok('const HABER_KANAL', 'let VH');
const { HABER, SPOR, OZET_KAYNAK, HABER_KANAL, SEHIR_KAYNAK, ECZANE_KAYNAK } = new Function(kod + ';return {HABER,SPOR,OZET_KAYNAK,HABER_KANAL,SEHIR_KAYNAK:typeof SEHIR_KAYNAK==="undefined"?[]:SEHIR_KAYNAK,ECZANE_KAYNAK:typeof ECZANE_KAYNAK==="undefined"?[]:ECZANE_KAYNAK};')();
const ad = (u) => { let h = 0x811c9dc5; for (let i = 0; i < u.length; i++) { h ^= u.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0') + '.txt'; };
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36', 'accept-language': 'tr-TR,tr;q=0.9', cookie: 'PREF=gl=TR&hl=tr; CONSENT=YES+1' };
const al = async (u) => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.text(); };
const eski = (() => { try { return JSON.parse(fs.readFileSync(out + '/kanal.json', 'utf8')); } catch { return {}; } })();
const kanal = {};
for (const h of HABER_KANAL) {
  if (typeof h === 'object') { kanal[h.ad.toLowerCase()] = { id: h.id, ad: h.ad }; continue; } // kimliği bilinen kanal
  const k = h.replace(/^@/, '').toLowerCase();
  try {
    const html = await al('https://www.youtube.com/@' + h.replace(/^@/, ''));
    const id = (html.match(/"channelId":"(UC[\w-]{22})"/) || html.match(/channel\/(UC[\w-]{22})/) || [])[1];
    const isim = ((html.match(/<meta property="og:title" content="([^"]+)"/) || [])[1] || h).replace(/&amp;/g, '&');
    if (id) kanal[k] = { id, ad: isim }; else if (eski[k]) kanal[k] = eski[k];
  } catch (e) { if (eski[k]) kanal[k] = eski[k]; console.log('kanal hata', h, e.message); }
}
fs.writeFileSync(out + '/kanal.json', JSON.stringify(kanal));
const LV = 'https://librivox.org/api/feed/audiobooks/?format=json&extended=1&limit=30';
// ESPN (puan durumu, GS fikstürü, haftanın maçları): bilgisayarın bulunduğu ağ ESPN'i engellerse portal bu kopyayı kullanır
const ESPN_YEDEK = ['https://site.api.espn.com/apis/v2/sports/soccer/tur.1/standings', 'https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/GSID/schedule?fixture=true', 'https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/GSID/schedule', 'https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard'].map((u) => u.replace('GSID', '432'));
const urls = [...new Set([...HABER, ...SPOR].flatMap((x) => [].concat(x[1])).concat(SEHIR_KAYNAK, ECZANE_KAYNAK, [LV + '&language=Turkish', LV], OZET_KAYNAK, Object.values(kanal).map((c) => 'https://www.youtube.com/feeds/videos.xml?channel_id=' + c.id), ESPN_YEDEK))];
const tamam = [];
await Promise.all(urls.map(async (u) => {
  try { const t = await al(u); if (t.length < 200) throw new Error('kısa'); fs.writeFileSync(out + '/' + ad(u), t); tamam.push(u); }
  catch (e) { if (fs.existsSync(out + '/' + ad(u))) tamam.push(u); console.log('hata', e.message); }
}));
fs.writeFileSync(out + '/liste.json', JSON.stringify({ zaman: new Date().toISOString(), urls: tamam }));
console.log(tamam.length + '/' + urls.length + ' kaynak, ' + Object.keys(kanal).length + ' kanal');

/* ---- Süper Lig maç özetleri: sunucuda hazırlanan liste (ozet.json). Portal önce bunu okur. ----
   Kaynaklar: beIN SPORTS Türkiye kanalının RSS'i + kanal "Videolar" sayfası + YouTube araması (yeniden eskiye) + beIN sitesi.
   Önceki listeyle birleştirilir; böylece bir kaynak bir saat çalışmasa da liste boş kalmaz. */
const OZ_KANAL = 'UCPe9vNjHF1kEExT5kHwc7aw';
const BASKA_LIG = /1\.\s*lig|premier|bundesliga|ligue|la liga|laliga|serie a|şampiyonlar|avrupa ligi|konferans|basketbol|nba|euroleague|kadın|u19|u21|hazırlık|türkiye kupası|ziraat|süper kupa/i;
const deesc = (s) => s.replace(/\\u0026/g, '&').replace(/\\"/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
function ozetCoz(t, url, tarih) {
  const k = t.toLocaleLowerCase('tr');
  if (!/özet|ozet/.test(k)) return null;
  if (BASKA_LIG.test(k)) return null;
  if (/highlights/.test(k)) return null; // uluslararası kanal: Türkiye'de engelli
  if (!/süper lig|super lig/.test(k) || !/\d+\.\s*hafta\s*maç\s*özet/.test(k)) return null; // yalnız beIN SPORTS Türkiye biçimi: "Ev - Dep | 14. HAFTA MAÇ ÖZETİ | Trendyol Süper Lig" // yalnız beIN biçimi: "Ev - Dep | 14. HAFTA MAÇ ÖZETİ | Trendyol Süper Lig"
  const temiz = t.replace(/\s*[|│].*$/, '').replace(/\s*-?\s*highlights\s*\/?\s*(özet|ozet)?.*$/i, '').replace(/\s*-?\s*maç özeti.*$/i, '').replace(/\s*\((?!\s*\d{1,2}\s*-\s*\d{1,2}\s*\))[^)]*\)\s*$/, '').replace(/\(\s*(\d{1,2})\s*-\s*(\d{1,2})\s*\)/, ' $1-$2 ').replace(/\s+/g, ' ').trim();
  const m = temiz.match(/^(.+?)\s+(\d{1,2})\s*-\s*(\d{1,2})\s+(.+)$/) || temiz.match(/^(.+?)\s+-\s+(.+)$/);
  if (!m) return null;
  const sk = m.length === 5, hf = (t.match(/(\d{1,2})\.\s*hafta/i) || [])[1];
  return { url, baslik: t, hafta: hf ? +hf : 0, ev: m[1].trim(), eg: sk ? +m[2] : null, dg: sk ? +m[3] : null, dep: (sk ? m[4] : m[2]).trim(), tarih: tarih || null };
}
// YouTube sayfa içi verisinden (ytInitialData) video kimliği + başlık çiftleri
function ytSayfaVideolari(html) {
  const l = [];
  const re1 = /"videoRenderer":\{"videoId":"([\w-]{11})"[\s\S]{0,1500}?"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/g;
  const re2 = /"contentId":"([\w-]{11})"[\s\S]{0,2500}?"title":\{"content":"((?:[^"\\]|\\.)*)"/g;
  for (const re of [re1, re2]) { let m; while ((m = re.exec(html))) l.push({ id: m[1], t: deesc(m[2]) }); }
  return l;
}
const ozetEski = (() => { try { const j = JSON.parse(fs.readFileSync(out + '/ozet.json', 'utf8')); return j.videolar || []; } catch { return []; } })()
  .map((o) => o.site ? o : ozetCoz(o.baslik || '', o.url, o.tarih) && o)
  .filter((o) => o && Date.now() - Date.parse(o.ilk || 0) < 60 * 864e5); // geçerli (beIN Türkiye) videolar
const ozBul = new Map(), ozSay = {};
const ozEkle = (o, kay) => { if (o && !ozBul.has(o.url)) { ozBul.set(o.url, o); ozSay[kay] = (ozSay[kay] || 0) + 1; } };
try {
  const x = await al('https://www.youtube.com/feeds/videos.xml?channel_id=' + OZ_KANAL);
  for (const e of x.split('<entry>').slice(1)) {
    const id = (e.match(/<yt:videoId>([^<]+)/) || [])[1], t = deesc((e.match(/<title>([^<]+)/) || [])[1] || ''), p = (e.match(/<published>([^<]+)/) || [])[1];
    if (id) ozEkle(ozetCoz(t, 'https://www.youtube.com/watch?v=' + id, p), 'rss');
  }
} catch (e) { console.log('özet rss hata', e.message); }
// beIN SPORTS Türkiye oynatma listeleri: "Süper Lig" + "özet" geçen listelerin RSS'i (her biri son 15 video)
try {
  const html = await al('https://www.youtube.com/channel/' + OZ_KANAL + '/playlists?hl=tr&gl=TR');
  const pls = []; const re = /"(?:playlistId|contentId)":"(PL[\w-]{16,40})"[\s\S]{0,3000}?"(?:title":\{"simpleText":"|title":\{"content":"|text":")((?:[^"\\]|\\.)*)"/g; let m;
  while ((m = re.exec(html))) if (!pls.some((p) => p.id === m[1])) pls.push({ id: m[1], t: deesc(m[2]) });
  console.log('listeler: ' + pls.length + ' ' + pls.slice(0, 25).map((p) => p.id + '=' + p.t).join(' ## '));
  for (const pl of pls.filter((p) => /süper lig/i.test(p.t) && /özet/i.test(p.t)).slice(0, 4)) {
    try { const x = await al('https://www.youtube.com/feeds/videos.xml?playlist_id=' + pl.id);
      for (const e of x.split('<entry>').slice(1)) { const id = (e.match(/<yt:videoId>([^<]+)/) || [])[1], t = deesc((e.match(/<title>([^<]+)/) || [])[1] || ''), pb = (e.match(/<published>([^<]+)/) || [])[1]; if (id) ozEkle(ozetCoz(t, 'https://www.youtube.com/watch?v=' + id, pb), 'liste'); }
    } catch (e) { console.log('liste hata', pl.id, e.message); }
  }
} catch (e) { console.log('listeler hata', e.message); }
// RSS yalnız son 15 videoyu verir: son iki haftanın özetlerini YouTube aramasıyla tamamla
const sonHafta = Math.max(0, ...[...ozBul.values()].map((o) => o.hafta), ...ozetEski.map((o) => o.hafta || 0));
for (const q of [...(sonHafta ? [sonHafta, sonHafta - 1] : []).map((h) => h + '. Hafta Maç ÖZETİ Trendyol Süper Lig beIN SPORTS'), 'Highlights/Özet Trendyol Süper Lig', 'Maç ÖZETİ Trendyol Süper Lig beIN SPORTS']) {
  try { const html = await al('https://www.youtube.com/results?search_query=' + encodeURIComponent(q)); const vl = ytSayfaVideolari(html); console.log('arama', JSON.stringify(q), html.length, vl.length, vl.slice(0, 4).map((v) => v.t).join(' ## ')); for (const v of vl) ozEkle(ozetCoz(v.t, 'https://www.youtube.com/watch?v=' + v.id, null), 'arama'); }
  catch (e) { console.log('özet arama hata', e.message); }
}
try {
  const html = (await al('https://www.beinsports.com.tr/mac-ozetleri-goller/super-lig')).replace(/\\u002F/gi, '/').replace(/\\\//g, '/');
  const re = /\/mac-ozetleri-goller\/super-lig\/ozet\/(\d{4}-\d{4})\/(\d{1,2})\/([a-z0-9-]+?)-(\d{1,2})-(\d{1,2})-([a-z0-9-]+?)-mac-ozeti/g; let m;
  const tAd = (sl) => sl.split('-').map((w) => w.charAt(0).toLocaleUpperCase('tr') + w.slice(1)).join(' ');
  while ((m = re.exec(html))) ozEkle({ url: 'https://www.beinsports.com.tr' + m[0], hafta: +m[2], ev: tAd(m[3]), eg: +m[4], dg: +m[5], dep: tAd(m[6]), tarih: null, site: 1 }, 'site');
} catch (e) { console.log('özet site hata', e.message); }
// Skorlar: beIN başlıklarında skor yok -> ESPN Süper Lig sonuçlarından eşleştir (son 60 gün)
const isimK = (x) => x.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i' })[c]).replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w && !['fk', 'sk', 'as', 'jk', 'sf', 'istanbul', 'caykur', 'rams', 'fatih', 'kulubu', 'real', 'fc', 'cf', 'cd', 'ud', 'rcd', 'ac', 'sc', 'club', 'afc'].includes(w))[0] || '';
const ayni = (a, b) => { a = isimK(a); b = isimK(b); return a && b && a.slice(0, 5) === b.slice(0, 5); };
let sonuc = []; const gelecekHam = new Map();
try {
  const d = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10).replace(/-/g, '');
  // ESPN tarih aralığını kabul etmiyor (400): son 45 günü gün gün sor
  await Promise.all(Array.from({ length: 46 }, (_, n) => d(n - 1)).map(async (gun) => {
    try {
      const j = JSON.parse(await al('https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=' + gun));
      for (const e of j.events || []) {
        const c = (e.competitions || [])[0] || {}, ev = (c.competitors || []).find((x) => x.homeAway === 'home'), dp = (c.competitors || []).find((x) => x.homeAway === 'away');
        if (ev && dp && ((c.status || {}).type || {}).completed) sonuc.push({ ev: ev.team.displayName, dep: dp.team.displayName, eg: +ev.score, dg: +dp.score, tarih: e.date });
        else if (ev && dp) gelecekHam.set(e.id, e); // oynanmamış / oynanan: "bu hafta" listesi için
      }
    } catch (e) { /* o gün geç */ }
  }));
  // Önümüzdeki günler (bu haftanın maçları): ESPN'in varsayılan listesi yalnız bir maç gününü veriyor
  await Promise.all(Array.from({ length: 8 }, (_, n) => d(-2 - n)).map(async (gun) => {
    try {
      const j = JSON.parse(await al('https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=' + gun));
      for (const e of j.events || []) if (!(((e.competitions || [])[0] || {}).status || {}).type?.completed) gelecekHam.set(e.id, e);
    } catch (e) { /* o gün geç */ }
  }));
} catch (e) { console.log('espn hata', e.message); }
// Her oynanmış maç için beIN SPORTS Türkiye özetini ara (listede yoksa). Bir kez bulunan özet saklanır, tekrar aranmaz.
{
  const var_ = (m) => [...ozBul.values(), ...ozetEski].some((o) => ayni(o.ev, m.ev) && ayni(o.dep, m.dep));
  const ara = sonuc.filter((m) => !var_(m) && Date.now() - Date.parse(m.tarih) > 2 * 36e5).sort((a, b) => b.tarih.localeCompare(a.tarih)).slice(0, 20);
  let bulunan = 0;
  for (let i = 0; i < ara.length; i += 4) {
    await Promise.all(ara.slice(i, i + 4).map(async (m) => {
      try {
        const html = await al('https://www.youtube.com/results?gl=TR&hl=tr&search_query=' + encodeURIComponent(m.ev + ' ' + m.dep + ' hafta maç özeti beIN SPORTS Türkiye'));
        if (!globalThis.__ornek) { globalThis.__ornek = 1; console.log('örnek arama', m.ev, m.dep, ytSayfaVideolari(html).slice(0, 5).map((v) => v.t).join(' ## ')); }
        for (const v of ytSayfaVideolari(html)) { const o = ozetCoz(v.t, 'https://www.youtube.com/watch?v=' + v.id, null); if (o && ayni(o.ev, m.ev) && ayni(o.dep, m.dep)) { ozEkle(o, 'macArama'); bulunan++; break; } }
      } catch (e) { /* sonraki saat */ }
    }));
  }
  console.log('maç araması: ' + ara.length + ' maç, ' + bulunan + ' özet');
}
// Liste = ESPN'deki oynanmış maçlar (eksiksiz). Bulunan beIN Türkiye videosu varsa url; yoksa portal cihazdan arar.
const TR_AD = ['Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 'Başakşehir', 'Kasımpaşa', 'Göztepe', 'Samsunspor', 'Kocaelispor', 'Eyüpspor', 'Alanyaspor', 'Antalyaspor', 'Gaziantep FK', 'Kayserispor', 'Konyaspor', 'Çaykur Rizespor', 'Gençlerbirliği', 'Karagümrük', 'Çorum FK', 'Amed SF', 'Erzurumspor FK', 'Sivasspor', 'Hatayspor', 'Bodrum FK', 'Adana Demirspor', 'Pendikspor', 'Iğdır FK', 'Manisa FK', 'Bandırmaspor', 'Sakaryaspor', 'Esenler Erokspor', 'Ankaragücü', 'İstanbulspor', 'Ümraniyespor', 'Boluspor', 'Keçiörengücü', 'Vanspor'];
const YABANCI_TR = { 'AEK Athens': 'AEK Atina', 'Bayern Munich': 'Bayern Münih', 'FC Barcelona': 'Barcelona', 'Atlético Madrid': 'Atletico Madrid', 'Internazionale': 'Inter', 'AC Milan': 'Milan', 'Paris Saint-Germain': 'PSG', 'Sporting CP': 'Sporting Lizbon', 'Benfica': 'Benfica', 'Bayer Leverkusen': 'Leverkusen', 'Red Bull Salzburg': 'Salzburg', 'Olympiacos': 'Olympiakos', 'PAOK Salonika': 'PAOK', 'Club Brugge': 'Club Brugge', 'Young Boys': 'Young Boys', 'Lazio': 'Lazio', 'AS Roma': 'Roma', 'Juventus': 'Juventus', 'Napoli': 'Napoli', 'Borussia Dortmund': 'Dortmund', 'Eintracht Frankfurt': 'Eintracht Frankfurt', 'Manchester United': 'Manchester United', 'Manchester City': 'Manchester City', 'Tottenham Hotspur': 'Tottenham', 'FC Copenhagen': 'Kopenhag', 'Union St.-Gilloise': 'Union SG', 'Dinamo Zagreb': 'Dinamo Zagreb', 'Ferencvaros': 'Ferencvaros', 'Ajax Amsterdam': 'Ajax', 'Rangers': 'Rangers', 'Celtic': 'Celtic' };
const trAd = (x) => YABANCI_TR[x] || TR_AD.find((t) => ayni(t, x)) || x;
const vids = [...ozBul.values(), ...ozetEski];
const now = new Date().toISOString();
vids.forEach((o) => { o.ilk = o.ilk || (ozetEski.find((e) => e.url === o.url) || {}).ilk || now; });
const gorV = new Set(), videolar = vids.filter((o) => !gorV.has(o.url) && gorV.add(o.url));
const gorM = new Set(), tumu = [];
for (const m of sonuc.sort((a, b) => b.tarih.localeCompare(a.tarih))) {
  const k = isimK(m.ev) + '|' + isimK(m.dep) + '|' + m.tarih.slice(0, 10); if (gorM.has(k)) continue; gorM.add(k);
  const v = videolar.filter((o) => ayni(o.ev, m.ev) && ayni(o.dep, m.dep)).sort((a, b) => (a.site ? 1 : 0) - (b.site ? 1 : 0))[0];
  tumu.push({ ev: trAd(m.ev), dep: trAd(m.dep), eg: m.eg, dg: m.dg, macTarih: m.tarih, url: v ? v.url : null, hafta: v ? v.hafta : 0 });
}
// Gruplama: tarihleri 3 günden yakın maçlar bir hafta. Bir haftanın numarası beIN başlığından biliniyorsa
// diğer haftalar ona göre sayılır (1-2 maçlık ertelenmiş maç kümeleri sayılmaz, tarihle yazılır).
{
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const tr = (x) => new Date(new Date(x).getTime() + 3 * 36e5);
  const tl = tumu.slice().sort((a, b) => b.macTarih.localeCompare(a.macTarih));
  const kume = []; let g = [];
  for (const o of tl) { if (g.length && Date.parse(g[g.length - 1].macTarih) - Date.parse(o.macTarih) > 3 * 864e5) { kume.push(g); g = []; } g.push(o); }
  if (g.length) kume.push(g);
  const tarihAd = (g) => { const a = tr(g[g.length - 1].macTarih), b = tr(g[0].macTarih); return a.getUTCMonth() === b.getUTCMonth() ? (a.getUTCDate() === b.getUTCDate() ? '' : a.getUTCDate() + '–') + b.getUTCDate() + ' ' + AY[b.getUTCMonth()] : a.getUTCDate() + ' ' + AY[a.getUTCMonth()] + ' – ' + b.getUTCDate() + ' ' + AY[b.getUTCMonth()]; };
  const tam = kume.map((g) => g.length >= 3);
  const bilinen = kume.findIndex((g, k) => tam[k] && g.some((o) => o.hafta));
  const no = kume.map(() => 0);
  if (bilinen >= 0) {
    no[bilinen] = Math.max(...kume[bilinen].map((o) => o.hafta || 0));
    for (let k = bilinen + 1, h = no[bilinen]; k < kume.length; k++) if (tam[k]) no[k] = --h > 0 ? h : 0;
    for (let k = bilinen - 1, h = no[bilinen]; k >= 0; k--) if (tam[k]) no[k] = ++h;
  }
  kume.forEach((g, k) => g.forEach((o) => { o.hafta = no[k] || o.hafta || 0; o.grup = no[k] ? no[k] + '. hafta · ' + tarihAd(g) : tarihAd(g); }));
  tumu.sort((a, b) => b.macTarih.localeCompare(a.macTarih));
}
// UEFA kupaları: ESPN sonuçları (son 60 gün), tarihe göre gruplu; Türk takımlarının maçları işaretli. Video: portal cihazdan arar (TRT Spor vb.)
const UEFA = [['sampiyonlar', 'uefa.champions', 'Şampiyonlar Ligi'], ['avrupa', 'uefa.europa', 'Avrupa Ligi'], ['konferans', 'uefa.europa.conf', 'Konferans Ligi'], ['laliga', 'esp.1', 'La Liga'], ['kral', 'esp.copa_del_rey', 'Kral Kupası']];
const RM = /real madrid/i;
const ligler = {};
{
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const tr = (x) => new Date(new Date(x).getTime() + 3 * 36e5);
  const gunAd = (g) => { const a = tr(g[g.length - 1].macTarih), b = tr(g[0].macTarih); return a.getUTCMonth() === b.getUTCMonth() ? (a.getUTCDate() === b.getUTCDate() ? '' : a.getUTCDate() + '–') + b.getUTCDate() + ' ' + AY[b.getUTCMonth()] : a.getUTCDate() + ' ' + AY[a.getUTCMonth()] + ' – ' + b.getUTCDate() + ' ' + AY[b.getUTCMonth()]; };
  const d = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10).replace(/-/g, '');
  const TR_ESPN = /galatasaray|fenerbah|besiktas|beşiktaş|trabzon|basaksehir|başakşehir|samsunspor|göztepe|goztepe|kasimpasa|kasımpaşa|konyaspor|antalyaspor|sivasspor|alanyaspor|rizespor|kayserispor|eyüpspor|eyupspor|gaziantep|kocaelispor|gençlerbirliği|genclerbirligi|amed|çorum|corum|erzurumspor|karagümrük|karagumruk/i;
  for (const [ad, kod, kupa] of UEFA) {
    const l = [];
    await Promise.all(Array.from({ length: 61 }, (_, n) => d(n - 1)).map(async (gun) => {
      try {
        const j = JSON.parse(await al('https://site.api.espn.com/apis/site/v2/sports/soccer/' + kod + '/scoreboard?dates=' + gun));
        for (const e of j.events || []) {
          const c = (e.competitions || [])[0] || {}, ev = (c.competitors || []).find((x) => x.homeAway === 'home'), dp = (c.competitors || []).find((x) => x.homeAway === 'away');
          if (!ev || !dp || !((c.status || {}).type || {}).completed) continue;
          const isim = ev.team.displayName + ' ' + dp.team.displayName, rm = RM.test(isim) ? 1 : 0, trk = TR_ESPN.test(isim) ? 1 : 0;
          if ((ad === 'laliga' || ad === 'kral') && !rm) continue; // İspanya'dan yalnız Real Madrid
          l.push({ ev: trAd(ev.team.displayName), dep: trAd(dp.team.displayName), eg: +ev.score, dg: +dp.score, macTarih: e.date, url: null, tr: trk, rm, kupa, tur: ((c.notes || [])[0] || {}).headline || '' });
        }
      } catch (e) { /* o gün geç */ }
    }));
    const gor = new Set(), tl = l.filter((o) => { const k = o.ev + o.dep + o.macTarih.slice(0, 10); return !gor.has(k) && gor.add(k); }).sort((a, b) => b.macTarih.localeCompare(a.macTarih));
    const kume = []; let g = [];
    for (const o of tl) { if (g.length && Date.parse(g[g.length - 1].macTarih) - Date.parse(o.macTarih) > 3 * 864e5) { kume.push(g); g = []; } g.push(o); }
    if (g.length) kume.push(g);
    kume.forEach((g) => { const a = gunAd(g); g.forEach((o) => { o.grup = a; }); });
    ligler[ad] = tl.slice(0, 120);
    console.log('lig ' + ad + ': ' + tl.length + ' maç, Türk takımı ' + tl.filter((o) => o.tr).length + ', Real Madrid ' + tl.filter((o) => o.rm).length);
  }
  // Birleşik listeler: Avrupa'da Türk takımları + Real Madrid; Real Madrid'in tüm maçları
  const grupla = (l) => { l.sort((a, b) => b.macTarih.localeCompare(a.macTarih)); const k = []; let g = []; for (const o of l) { if (g.length && Date.parse(g[g.length - 1].macTarih) - Date.parse(o.macTarih) > 3 * 864e5) { k.push(g); g = []; } g.push(o); } if (g.length) k.push(g); k.forEach((g) => { const a = gunAd(g); g.forEach((o) => { o.grup = a; }); }); return l; };
  const kopya = (l) => l.map((o) => ({ ...o }));
  ligler.avrupaTr = grupla(kopya([...ligler.sampiyonlar, ...ligler.avrupa, ...ligler.konferans].filter((o) => o.tr || o.rm)));
  ligler.avrupaTum = grupla(kopya([...ligler.sampiyonlar, ...ligler.avrupa, ...ligler.konferans])).slice(0, 150);
  ligler.realmadrid = grupla(kopya([...ligler.laliga, ...ligler.kral, ...ligler.sampiyonlar.filter((o) => o.rm)]));
  for (const k of ['sampiyonlar', 'avrupa', 'konferans', 'laliga', 'kral']) delete ligler[k];
  console.log('avrupaTr ' + ligler.avrupaTr.length + ', realmadrid ' + ligler.realmadrid.length);
}
const gelecek = [...gelecekHam.values()].filter((e) => Date.parse(e.date) > Date.now() - 4 * 36e5 && Date.parse(e.date) < Date.now() + 9 * 864e5).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 20);
console.log('bu hafta: ' + gelecek.length + ' maç');
fs.writeFileSync(out + '/ozet.json', JSON.stringify({ zaman: new Date().toISOString(), kaynak: ozSay, liste: tumu.slice(0, 90), ligler, gelecek, videolar: videolar.slice(0, 150) }));
console.log('özet: ' + tumu.length + ' maç, ' + tumu.filter((o) => o.url).length + ' videolu', JSON.stringify(ozSay));
