// GEÇİCİ: Gaziantep yerel/resmî kaynak adaylarını dener (RSS var mı, güncel mi). İş bitince silinir.
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36', 'accept-language': 'tr-TR,tr;q=0.9' };
const al = async (u, ms = 12000) => { const r = await fetch(u, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(ms) }); return { ok: r.ok, st: r.status, url: r.url, t: r.ok ? await r.text() : '' }; };
const D = ['olaygazetesi.com.tr','gaziantep27.net','kentantep.com','gunesgazetesi.net','gaziantephaber.com.tr','gaziantephaberler.com','gazeteantep.com','antephaber.com.tr','antephaber.com','hakikatgazetesi.com.tr','gaziantepdogus.com','gaziantepgunes.com','gazetegaziantep.com','antepgundem.com','gaziantepgundem.com','gaziantepgundem.com.tr','gaziantepmedya.com','haberantep.com','antepsonhaber.com','gaziantepekspres.com','sabahgaziantep.com','kanal27.com.tr','olaytv.com.tr','gaziantepolay.com','gaziantepsonhaber.com','gaziantephakimiyet.com','antepmedya.com','gaziantepbugun.com','gazianteppostasi.com','olaymedya.com.tr','gaziantep24.com','haber27.com','antep27.com','memohaber.com','gaziantepmedya.com.tr','27haber.com','antepolay.com','gazianteptv.com','gaziantepdenhaber.com','sahinbeyhaber.com','gaziantepyorum.com','gaziantephaber.net','antepgazetesi.com','gaziantep.gov.tr','gaziantep.bel.tr','sahinbey.bel.tr','sehitkamil.bel.tr','gaski.gov.tr','gaziantep.pol.tr','toroslaredas.com.tr','iha.com.tr','dha.com.tr'];
const P = ['/rss', '/rss.xml', '/feed', '/rss/anasayfa', '/rss/son-dakika', '/rss/sondakika', '/service/rss.php', '/rss/tum-haberler', '/feed/rss', '/rss/gaziantep', '/rss/gaziantep-haberleri', '/duyurular/rss'];
const sonuc = [];
async function dene(d) {
  let ana = null;
  for (const h of ['https://www.' + d, 'https://' + d]) { try { const r = await al(h + '/', 10000); if (r.ok) { ana = { h, url: r.url, len: r.t.length, rssLink: [...r.t.matchAll(/<link[^>]+type="application\/rss\+xml"[^>]*>/gi)].map((m) => (m[0].match(/href="([^"]+)"/) || [])[1]).filter(Boolean).slice(0, 4) }; break; } } catch (e) { /* geç */ } }
  if (!ana) { sonuc.push(d + ' :: ANA SAYFA YOK'); return; }
  const yollar = [...new Set([...ana.rssLink.map((x) => new URL(x, ana.url).href), ...P.map((p) => new URL(p, ana.url).href)])];
  const bulunan = [];
  for (const u of yollar) {
    try {
      const r = await al(u, 10000); if (!r.ok) continue;
      const n = (r.t.match(/<item[\s>]/g) || []).length + (r.t.match(/<entry[\s>]/g) || []).length; if (!n) continue;
      const t1 = (r.t.match(/<item[\s\S]*?<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/) || [])[1] || '';
      const d1 = (r.t.match(/<pubDate>([^<]+)/) || r.t.match(/<updated>([^<]+)/) || [])[1] || '';
      bulunan.push(u + ' [' + n + '] ' + d1.trim() + ' | ' + t1.trim().slice(0, 70)); if (bulunan.length >= 2) break;
    } catch (e) { /* geç */ }
  }
  sonuc.push(d + ' :: ana ' + ana.url + ' (' + ana.len + ') rssLink=' + JSON.stringify(ana.rssLink) + (bulunan.length ? '\n    ' + bulunan.join('\n    ') : '\n    RSS YOK'));
}
for (let i = 0; i < D.length; i += 8) await Promise.all(D.slice(i, i + 8).map(dene));
// Telegram kanal önizlemeleri
for (const k of ['gaziantepgundem', 'gaziantep_gundem', 'gaziantepsondakika', 'gaziantephaber', 'antepgundem', 'gazianteps0ndakika', 'gaziantep27', 'gaziantepolay', 'memohaber']) {
  try { const r = await al('https://t.me/s/' + k, 10000); const n = (r.t.match(/tgme_widget_message_text/g) || []).length; const son = (r.t.match(/datetime="([^"]+)"/g) || []).slice(-1)[0]; sonuc.push('telegram ' + k + ' :: ' + r.st + ' mesaj=' + n + ' ' + (son || '')); } catch (e) { sonuc.push('telegram ' + k + ' :: hata'); }
}
console.log('=====SONUC=====\n' + sonuc.sort().join('\n'));
