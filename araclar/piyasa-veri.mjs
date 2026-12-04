// Wolf Portal piyasa verisi: Truncgil (Kapalıçarşı altın/döviz) + Yahoo Finance (endeks, emtia, kripto) → piyasa.json
// Biçimlendirme portal/app.js'teki piyasaNormal ile aynı (oradan okunur), böylece uygulama ve bu betik hep uyumlu kalır.
import fs from 'node:fs';
const out = process.argv[2] || 'piyasa'; fs.mkdirSync(out, { recursive: true });
const src = fs.readFileSync('portal/app.js', 'utf8');
const i = src.indexOf('const PIYASA_YF'), j = src.indexOf('/*PN-SON*/');
const fmt = () => ''; // kullanılmıyor
const { piyasaNormal, YF_SPARK, TRUNCGIL } = new Function('fmt', src.slice(i, j) + ';return {piyasaNormal,YF_SPARK,TRUNCGIL};')(fmt);
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36', accept: 'application/json' };
const al = async (u) => { try { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(15000) }); return r.ok ? await r.json() : null; } catch { return null; } };
const eski = (() => { try { return JSON.parse(fs.readFileSync(out + '/piyasa.json', 'utf8')); } catch { return null; } })();
const [tr, yf] = await Promise.all([al(TRUNCGIL), al(YF_SPARK('1d', '15m'))]);
const o = piyasaNormal(tr, yf);
if (eski) for (const b of ['ozet', 'altin', 'doviz']) if (!o[b].length && eski[b] && eski[b].length) o[b] = eski[b]; // biri gelmediyse eskisi kalsın
if (!o.ozet.length && !o.altin.length) { console.log('veri gelmedi'); process.exit(eski ? 0 : 1); }
fs.writeFileSync(out + '/piyasa.json', JSON.stringify(o));
console.log('piyasa', o.ozet.length, o.altin.length, o.doviz.length);
