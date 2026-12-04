// Wolf Portal web sürümü için haber kaynaklarını çeker (tarayıcı CORS'u yüzünden doğrudan okunamayanlar).
// Çıktı: klasör (argv[2]) içine <fnv1a(url)>.txt + liste.json + kanal.json. portal/app.js ile aynı adlandırma.
import fs from 'node:fs';
const out = process.argv[2] || 'veri'; fs.mkdirSync(out, { recursive: true });
const src = fs.readFileSync('portal/app.js', 'utf8');
const blok = (bas, son) => { const i = src.indexOf(bas), j = src.indexOf(son, i); if (i < 0 || j < 0) throw new Error('bulunamadı: ' + bas); return src.slice(i, j); };
const kod = blok('const GN =', 'const SPOR_LINK') + blok('const OZET_KAYNAK', 'const DUR') + blok('const HABER_KANAL', 'let VH');
const { HABER, SPOR, OZET_KAYNAK, HABER_KANAL, SEHIR_KAYNAK, ECZANE_KAYNAK } = new Function(kod + ';return {HABER,SPOR,OZET_KAYNAK,HABER_KANAL,SEHIR_KAYNAK:typeof SEHIR_KAYNAK==="undefined"?[]:SEHIR_KAYNAK,ECZANE_KAYNAK:typeof ECZANE_KAYNAK==="undefined"?[]:ECZANE_KAYNAK};')();
const ad = (u) => { let h = 0x811c9dc5; for (let i = 0; i < u.length; i++) { h ^= u.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0') + '.txt'; };
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36', 'accept-language': 'tr-TR,tr;q=0.9' };
const al = async (u) => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.text(); };
const eski = (() => { try { return JSON.parse(fs.readFileSync(out + '/kanal.json', 'utf8')); } catch { return {}; } })();
const kanal = {};
for (const h of HABER_KANAL) {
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
const urls = [...new Set([...HABER, ...SPOR].flatMap((x) => [].concat(x[1])).concat(SEHIR_KAYNAK, ECZANE_KAYNAK, [LV + '&language=Turkish', LV], OZET_KAYNAK, Object.values(kanal).map((c) => 'https://www.youtube.com/feeds/videos.xml?channel_id=' + c.id)))];
const tamam = [];
await Promise.all(urls.map(async (u) => {
  try { const t = await al(u); if (t.length < 200) throw new Error('kısa'); fs.writeFileSync(out + '/' + ad(u), t); tamam.push(u); }
  catch (e) { if (fs.existsSync(out + '/' + ad(u))) tamam.push(u); console.log('hata', e.message); }
}));
fs.writeFileSync(out + '/liste.json', JSON.stringify({ zaman: new Date().toISOString(), urls: tamam }));
console.log(tamam.length + '/' + urls.length + ' kaynak, ' + Object.keys(kanal).length + ' kanal');
