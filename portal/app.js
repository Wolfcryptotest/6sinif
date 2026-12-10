{
'use strict';
/* ================= AYARLAR ================= */
const CITY = { ad: 'Gaziantep', lat: 37.0662, lon: 37.3833 };
// Sürüm 37: hava durumu için seçilebilir şehirler (Ayarlar → Hava durumu şehirleri). Namaz, deprem ve Şehir sekmesi Gaziantep'te kalır.
const IL81 = {Adana:[37.00,35.32],'Adıyaman':[37.76,38.28],'Afyonkarahisar':[38.76,30.54],'Ağrı':[39.72,43.05],Amasya:[40.65,35.83],Ankara:[39.93,32.86],Antalya:[36.90,30.70],Artvin:[41.18,41.82],'Aydın':[37.85,27.85],'Balıkesir':[39.65,27.88],Bilecik:[40.14,29.98],'Bingöl':[38.88,40.50],Bitlis:[38.40,42.11],Bolu:[40.74,31.61],Burdur:[37.72,30.29],Bursa:[40.19,29.06],'Çanakkale':[40.15,26.41],'Çankırı':[40.60,33.62],'Çorum':[40.55,34.95],Denizli:[37.78,29.09],'Diyarbakır':[37.91,40.23],Edirne:[41.68,26.56],'Elazığ':[38.67,39.22],Erzincan:[39.75,39.49],Erzurum:[39.90,41.27],'Eskişehir':[39.78,30.52],Gaziantep:[37.0662,37.3833],Giresun:[40.91,38.39],'Gümüşhane':[40.46,39.48],Hakkari:[37.58,43.74],Hatay:[36.20,36.16],Isparta:[37.76,30.55],Mersin:[36.81,34.64],'İstanbul':[41.01,28.98],'İzmir':[38.42,27.14],Kars:[40.60,43.10],Kastamonu:[41.38,33.78],Kayseri:[38.73,35.49],'Kırklareli':[41.73,27.22],'Kırşehir':[39.15,34.17],Kocaeli:[40.77,29.92],Konya:[37.87,32.48],'Kütahya':[39.42,29.98],Malatya:[38.35,38.31],Manisa:[38.61,27.43],'Kahramanmaraş':[37.58,36.94],Mardin:[37.31,40.74],'Muğla':[37.22,28.36],'Muş':[38.75,41.51],'Nevşehir':[38.62,34.71],'Niğde':[37.97,34.68],Ordu:[40.98,37.88],Rize:[41.02,40.52],Sakarya:[40.78,30.40],Samsun:[41.29,36.33],Siirt:[37.93,41.94],Sinop:[42.03,35.15],Sivas:[39.75,37.02],'Tekirdağ':[40.98,27.51],Tokat:[40.31,36.55],Trabzon:[41.00,39.72],Tunceli:[39.11,39.55],'Şanlıurfa':[37.16,38.79],'Uşak':[38.68,29.41],Van:[38.50,43.38],Yozgat:[39.82,34.81],Zonguldak:[41.45,31.79],Aksaray:[38.37,34.03],Bayburt:[40.26,40.23],Karaman:[37.18,33.22],'Kırıkkale':[39.85,33.51],Batman:[37.88,41.13],'Şırnak':[37.52,42.46],'Bartın':[41.63,32.34],Ardahan:[41.11,42.70],'Iğdır':[39.92,44.05],Yalova:[40.65,29.27],'Karabük':[41.20,32.63],Kilis:[36.72,37.12],Osmaniye:[37.07,36.25],'Düzce':[40.84,31.16]};
const HAVA_VARSAYILAN = 'Gaziantep';
const ilBul = (ad) => { const a = String(ad || '').trim().toLocaleLowerCase('tr'); const k = Object.keys(IL81).find((x) => x.toLocaleLowerCase('tr') === a); return k ? { ad: k, lat: IL81[k][0], lon: IL81[k][1] } : null; };
const havaSehirler = () => { const l = String(store.get('havaSehirler', HAVA_VARSAYILAN)).split(',').map(ilBul).filter(Boolean); return l.length ? l : [CITY]; };
const WCITY = () => { const l = havaSehirler(); return l[(+store.get('havaSehirI', 0) || 0) % l.length]; };
const GN = (q) => 'https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=tr&gl=TR&ceid=TR:tr';
const GT = (t) => 'https://news.google.com/rss/headlines/section/topic/' + t + '?hl=tr&gl=TR&ceid=TR:tr';
// Az ama kapsamlı bölüm: her bölüm birkaç kaynağı birleştirir; aynı haber tek satıra iner ("4 kaynak").
// Spor haberleri Gündem/Siyaset'te gösterilmez (Spor sekmesinde var).
const HABER = [
  ['Gündem', ['https://news.google.com/rss?hl=tr&gl=TR&ceid=TR:tr', GT('NATION'), 'https://www.aa.com.tr/tr/rss/default?cat=guncel', 'https://www.trthaber.com/manset_articles.rss', 'https://www.ntv.com.tr/gundem.rss', 'https://www.hurriyet.com.tr/rss/gundem'], { sporsuz: true }],
  ['Siyaset', [GN('siyaset OR TBMM OR meclis OR "genel başkanı" OR bakan when:2d'), GN('Cumhurbaşkanı OR muhalefet OR milletvekili when:2d')], { sporsuz: true }],
  ['Ekonomi', [GT('BUSINESS'), GN('dolar OR altın OR borsa OR faiz OR enflasyon when:2d'), GN('bitcoin OR kripto when:2d')], { sporsuz: true }],
  ['Dünya', [GT('WORLD'), 'https://feeds.bbci.co.uk/turkce/rss.xml'], { sporsuz: true }],
  ['Gaziantep', [GN('Gaziantep when:3d')], { gun: 4 }],
  ['Teknoloji', [GT('TECHNOLOGY'), GT('SCIENCE')], { sporsuz: true }]
];
const SPOR_RE = /(^|[^a-zçğıöşü])(maç|maçı|maçın|gol|golü|derbi|transfer|teknik direktör|futbol|basketbol|voleybol|süper lig|şampiyonlar ligi|avrupa ligi|pfdk|tff|uefa|galatasaray|fenerbahçe|beşiktaş|trabzonspor|başakşehir|göztepe|samsunspor|gaziantep fk|milli takım|hakem|penaltı|tribün|kulüb|teknik heyet|futbolcu|forvet|kaleci|stadyum|nba|euroleague|formula 1)/i;
const SPOR = [
  ['Galatasaray', GN('Galatasaray')],
  ['Süper Lig', GN('Süper Lig')], ['Gaziantep FK', GN('Gaziantep FK')], ['Tüm spor', GT('SPORTS')]
];
// Gaziantep yerel gazeteleri (doğrudan RSS; çoğu zaman ulusal basından hızlı). 12.2026'da botla denendi.
// TAM: yalnız Gaziantep haberi verir (başlıkta "Gaziantep" yazmasa da alınır). KARMA: ulusal haber de verir (Gaziantep/ilçe/mahalle geçmeli).
const YEREL_TAM = ['https://www.memohaber.com/rss/son-dakika', 'https://www.gazianteppostasi.com/rss.xml', 'https://www.27haber.com/rss', 'https://www.gunesgazetesi.net/rss.xml'];
const YEREL_KARMA = ['https://gaziantephaber.net/rss', 'https://www.haber27.com/service/rss.php'];
const YEREL_AD = [['memohaber', 'Memo Haber'], ['gazianteppostasi', 'Gaziantep Postası'], ['27haber', '27 Haber'], ['gunesgazetesi', 'Güneş Gazetesi'], ['gaziantephaber.net', 'Gaziantep Haber'], ['haber27', 'Haber 27']];
// Şehir gündemi: Gaziantep geneli + Şahinbey + mahalleler + olay/kesinti/belediye aramaları
const MAHALLE_VARSAYILAN = 'Şahintepe, Karataş, Akkent';
const sehirKaynak = (mah) => [
  GN('Gaziantep when:1d'), GN('Şahinbey Gaziantep when:3d'),
  GN('(' + mah.split(',').map((m) => '"' + m.trim() + '"').filter((m) => m.length > 2).join(' OR ') + ') Gaziantep when:7d'),
  GN('Gaziantep (kaza OR yangın OR silahlı OR bıçaklı OR kavga OR gözaltı OR operasyon) when:2d'),
  GN('Gaziantep ("elektrik kesintisi" OR "su kesintisi" OR GASKİ OR "Toroslar EDAŞ") when:3d'),
  GN('("Gaziantep Büyükşehir" OR "Şahinbey Belediyesi" OR "Gaziantep Valiliği") when:3d'),
  GN('Gaziantep ("okullar tatil" OR "meteorolojik uyarı" OR "sarı kod" OR "turuncu kod" OR AFAD OR "Gaziantep Emniyet" OR "İl Milli Eğitim") when:3d')
].concat(YEREL_TAM, YEREL_KARMA);
const SEHIR_KAYNAK = sehirKaynak(MAHALLE_VARSAYILAN);
// Nöbetçi eczane: aynı listeyi veren birkaç site; biri açılmazsa sıradaki denenir
const ECZANE_ILCE = [['sahinbey', 'Şahinbey'], ['sehitkamil', 'Şehitkamil']];
const eczaneKaynak = (i) => ['https://www.gazetevatan.com/nobetci-eczaneler/gaziantep/' + i + '/', 'https://www.posta.com.tr/nobetci-eczaneler/gaziantep/' + i + '/', 'https://www.fanatik.com.tr/nobetci-eczaneler/gaziantep/' + i + '/', 'https://www.haberturk.com/nobetci-eczaneler/gaziantep'];
const ECZANE_KAYNAK = ECZANE_ILCE.flatMap((x) => eczaneKaynak(x[0]));
const SPOR_LINK = []; // puan durumu ve fikstür artık uygulamanın içinde (Spor sekmesi)
const SEHIR_LINK = [
  ['Su kesintisi', 'GASKİ', 'https://www.gaski.gov.tr'],
  ['Elektrik kesintisi', 'Toroslar EDAŞ', 'https://www.toroslaredas.com.tr'],
  ['Büyükşehir', 'Duyurular', 'https://www.gaziantep.bel.tr'],
  ['e-Devlet', 'turkiye.gov.tr', 'https://www.turkiye.gov.tr'],
  ['MHRS', 'Hastane randevusu', 'https://www.mhrs.gov.tr'],
  ['Trafik', 'Google Haritalar', 'https://www.google.com/maps/@37.0662,37.3833,13z/data=!5m1!1e1'],
  ['AFAD deprem', 'Resmi liste', 'https://deprem.afad.gov.tr/last-earthquakes']
];
const APPS_DEFAULT = [
  ['Instagram', 'https://www.instagram.com', '#d6249f', 'IG'],
  ['Facebook', 'https://m.facebook.com', '#1877f2', 'f'],
  ['X', 'https://x.com', '#111', 'X'],
  ['YouTube', 'https://m.youtube.com', '#e62117', '▶'],
  ['TRT Dinle', 'https://www.trtdinle.com', '#0b4ea2', 'TRT'],
  ['TikTok', 'https://www.tiktok.com', '#010101', 'Tk'],
  ['WhatsApp', 'https://web.whatsapp.com', '#25d366', 'W'],
  ['BiP', 'https://web.bip.com', '#00a3e0', 'BiP'],
  ['Telegram', 'https://web.telegram.org/k/', '#229ed9', 'Tg'],
  ['NSosyal', 'https://nsosyal.com', '#e30a17', 'N'],
  ['LinkedIn', 'https://www.linkedin.com', '#0a66c2', 'in'],
  ['Gmail', 'https://mail.google.com', '#ea4335', 'M'],
  ['Binance', 'https://www.binance.com/tr', '#f0b90b', 'B'],
  ['TradingView', 'https://tr.tradingview.com', '#131722', 'TV'],
  ['GitHub', 'https://github.com', '#24292f', 'GH'],
  ['Galatasaray', 'https://www.galatasaray.org', '#a90f24', 'GS']
];
const VAKIT = [['Fajr', 'İmsak'], ['Sunrise', 'Güneş'], ['Dhuhr', 'Öğle'], ['Asr', 'İkindi'], ['Maghrib', 'Akşam'], ['Isha', 'Yatsı']];
const HICRI = ['Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir', 'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban', 'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce'];

/* ================= YARDIMCILAR ================= */
const $ = (s) => document.querySelector(s);
const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const WEB = /github\.io$/.test(location.hostname) || /[?&]web=1/.test(location.search);
// Sürüm 37: masaüstü uygulamasında üst başlık uygulamanın kendi şeridine taşındı (tek satır)
if (location.protocol === 'file:' && !isNative) document.documentElement.classList.add('masaustu');
const ST = WEB ? window.sessionStorage : window.localStorage;
const plug = (n) => (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins[n]) || null;
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const store = {
  get(k, d) { try { const v = ST.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { ST.setItem(k, JSON.stringify(v)); } catch (e) { /* yer yoksa geç */ } }
};
const fmt = (n, d = 2) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 2600); }
function ago(d) {
  const m = Math.round((Date.now() - d.getTime()) / 60000);
  if (!isFinite(m)) return '';
  if (m < 1) return 'şimdi'; if (m < 60) return m + ' dk önce';
  const h = Math.round(m / 60); if (h < 24) return h + ' sa önce';
  return Math.round(h / 24) + ' gün önce';
}
function km(a, b, c, d) {
  const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}

const CORS_OK = /espn\.com|raw\.githubusercontent\.com|open-meteo\.com|jsdelivr\.net|binance\.vision|ntfy\.sh|radio-browser|aladhan|frankfurter|orhanaydogdu/;
// Uygulamada CapacitorHttp fetch'i yerelde çalıştırır (CORS yok). Tarayıcıda denerken yedek vekil kullanılır.
// Web sürümü: GitHub Actions saatte bir haber kaynaklarını çekip 'portal-veri' dalına koyar (vekil gerekmez).
const VERI_URL = 'https://raw.githubusercontent.com/Wolfcryptotest/6sinif/portal-veri/';
const veriAd = (u) => { let h = 0x811c9dc5; for (let i = 0; i < u.length; i++) { h ^= u.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0') + '.txt'; };
// Veri tazeyse (90 dk) önce o; eskiyse önce canlı kaynaklar, en son eski veri.
const VERI = WEB ? fetch(VERI_URL + 'liste.json', { cache: 'no-store' }).then((r) => r.ok ? r.json() : null).then((j) => j && { set: new Set(j.urls), taze: Date.now() - Date.parse(j.zaman) < 90 * 60000 }).catch(() => null) : Promise.resolve(null);
const BELLEK = new Map(); // büyük/çok sayıda yanıt (YouTube) telefon belleğini doldurmasın diye yalnız oturumda tutulur
const tekGetir = async (u, ms) => { const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), ms); try { const r = await fetch(u, { signal: ctl.signal }); if (!r.ok) throw new Error(r.status); return await r.text(); } finally { clearTimeout(tm); } };
async function getText(url, maxAgeMin = 10, opt = {}) {
  const key = 'c:' + url, c = opt.bellek ? BELLEK.get(key) || null : store.get(key, null);
  const yaz = (v) => { if (opt.bellek) BELLEK.set(key, { t: Date.now(), v }); else store.set(key, { t: Date.now(), v }); return v; };
  if (c && Date.now() - c.t < maxAgeMin * 60000) return c.v;
  // Hızlı açılış: dakikalık olmayan veride son kayıt hemen gösterilir, yenisi arka planda alınır (bir sonraki açılışta görünür)
  if (c && !opt.taze && maxAgeMin >= 10 && Date.now() - c.t < 24 * 3600000) { if (!getText.arka.has(url)) { getText.arka.add(url); getText(url, maxAgeMin, { ...opt, taze: true }).catch(() => {}).finally(() => getText.arka.delete(url)); } return c.v; }
  const e = encodeURIComponent(url), vekil = store.get('vekil', ''), veri = WEB && !CORS_OK.test(url) ? await VERI : null;
  const vd = veri && veri.set.has(url) ? [VERI_URL + veriAd(url)] : [];
  // Bilgisayar: asıl site ile GitHub botunun kopyası aynı anda; hangisi önce gelirse (şirket ağı bazı siteleri engelleyebilir)
  if (!WEB && !isNative) {
    try { return yaz(await Promise.any([tekGetir(url, 6000), tekGetir(VERI_URL + veriAd(url), 6000)])); } catch (x) { /* vekillere geç */ }
  }
  const vekiller = (vekil ? [vekil + e] : []).concat(['https://corsproxy.io/?url=' + e, 'https://api.allorigins.win/raw?url=' + e, 'https://api.codetabs.com/v1/proxy?quest=' + e]);
  const tries = isNative ? [url] : !WEB ? vekiller : (veri && veri.taze ? vd : []).concat(CORS_OK.test(url) ? [url] : [], vekiller, veri && !veri.taze ? vd : []);
  for (const u of tries) {
    try { return yaz(await tekGetir(u, isNative ? 12000 : 7000)); } catch (x) { /* sıradakini dene */ }
  }
  if (c) return c.v; // internet yoksa son kayıt
  throw new Error('yüklenemedi');
}
getText.arka = new Set();
const getJSON = async (u, m) => JSON.parse(await getText(u, m));

const MASAUSTU_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const IPHONE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
// WhatsApp Web ve BiP Web yalnız bilgisayar ekranına göre çizilir: sayfayı 1000 px genişlikte çizip ekrana sığdır (kesilmesin, parmakla yakınlaştırılabilsin)
const SIGDIR_JS = `(function(){function f(){try{var h=document.head||document.documentElement;document.querySelectorAll('meta[name=viewport]').forEach(function(m){m.remove()});var m=document.createElement('meta');m.name='viewport';m.content='width=1000, user-scalable=yes';h.appendChild(m);}catch(e){}}f();document.addEventListener('DOMContentLoaded',f);setTimeout(f,1500);})();`;
const MASAUSTU_SITE = /(^|\.)web\.whatsapp\.com$|(^|\.)web\.bip\.com$|(^|\.)web\.telegram\.org$/;
function openUrl(url, title, disari, uygulama) {
  const IAB = plug('InAppBrowser');
  if (disari) { window.location.href = url; return; }
  if (isNative && IAB) {
    let host = ''; try { host = new URL(url).hostname; } catch (e) { /* geç */ }
    const o = { url, title: title || '', toolbarType: 'navigation', showReloadButton: true, isPresentAfterPageLoad: false, enabledSafeBottomMargin: true, preventDeeplink: true };
    // WhatsApp/BiP/Telegram Web telefonda/tablette "uygulamayı indir" der: bilgisayar tarayıcısı gibi görün
    if (MASAUSTU_SITE.test(host)) o.headers = { 'User-Agent': MASAUSTU_UA };
    if (/(^|\.)web\.(whatsapp|bip)\.com$/.test(host)) Object.assign(o, { preShowScript: SIGDIR_JS, preShowScriptInjectionTime: 'documentStart' });
    // X, uygulama içi tarayıcının kimliğini tanımayınca boş sayfa gösteriyor: normal iPhone Safari gibi görün
    if (/(^|\.)(x|twitter)\.com$/.test(host)) o.headers = { 'User-Agent': IPHONE_UA };
    // TRT Dinle: bilgisayar sürümünü aç, "uygulamada aç / indir" yönlendirmelerini engelle (oynatıcı uygulama içinde kalsın)
    if (/(^|\.)trtdinle\.com$/.test(host)) { o.headers = { 'User-Agent': MASAUSTU_UA }; o.blockedHosts = ['*.adjust.com', '*.adj.st', 'app.adjust.com', 'apps.apple.com', 'itunes.apple.com', '*.app.link', 'play.google.com', '*.onelink.me']; uygulama = true; }
    // Reklam/çerez temizliği yalnız haber sitelerinde (sosyal medya sayfalarını bozmasın)
    if (!uygulama) Object.assign(o, { preShowScript: TEMIZLE_JS, preShowScriptInjectionTime: 'documentStart', blockedHosts: REKLAM_HOST });
    IAB.openWebView(o).catch(() => window.open(url, '_blank'));
  } else window.open(url, '_blank', 'noopener');
}
/* ---------- Uygulama içi tarayıcıda reklam/çerez temizliği ---------- */
const REKLAM_HOST = ['*.doubleclick.net', '*.googlesyndication.com', '*.googleadservices.com', 'adservice.google.com', '*.adnxs.com', '*.criteo.com', '*.taboola.com', '*.outbrain.com', '*.teads.tv', '*.smartadserver.com', '*.admatic.com.tr', '*.ad.gt', '*.pubmatic.com', '*.rubiconproject.com', '*.amazon-adsystem.com', '*.seedtag.com', '*.yieldlove.com', '*.adform.net'];
const TEMIZLE_JS = `(function(){try{
var css='[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[class*="cerez" i],[id*="cerez" i],[class*="gdpr" i],[class*="kvkk" i],#onetrust-banner-sdk,#onetrust-consent-sdk,.fc-consent-root,#usercentrics-root,[class*="cmp-" i],ins.adsbygoogle,[id^="google_ads"],[id^="div-gpt-ad"],[class*="reklam" i],[id*="reklam" i],[class*="advert" i],[class*="ad-container" i],[class*="ads-" i],[class*="-ads" i],[class*="sticky-ad" i],[class*="interstitial" i],[class*="smart-banner" i],[class*="app-banner" i],[class*="download-app" i],iframe[src*="doubleclick"],iframe[src*="googlesyndication"]{display:none!important;visibility:hidden!important;height:0!important}html,body{overflow:auto!important;position:static!important}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
var re=/^\\s*(reddet|tümünü reddet|hepsini reddet|reject all|reject|decline|kabul etmiyorum|sadece zorunlu|yalnızca zorunlu|zorunlu çerezler)\\s*$/i;
function tik(){document.querySelectorAll('button,a,[role=button]').forEach(function(b){var t=(b.innerText||'').trim();if(t.length<40&&re.test(t)&&!b.dataset.wt){b.dataset.wt=1;try{b.click()}catch(e){}}});}
var n=0,iv=setInterval(function(){tik();if(++n>30)clearInterval(iv)},700);
}catch(e){}})();`;

/* ---------- Okuma modu: haberi uygulamanın içinde, reklamsız göster ---------- */
const OKU = true; // her yerde önce portal içinde okuma modu (web'de sayfa vekille okunur)
async function gercekLink(u) {
  let url; try { url = new URL(u); } catch (e) { return u; }
  if (url.hostname !== 'news.google.com') return u;
  const id = url.pathname.split('/').pop();
  const kay = store.get('gl', {}); if (kay[id]) return kay[id];
  try { // eski biçim: kimliğin içinde adres açıkça durur
    const b = atob(id.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((id.length + 3) % 4));
    const m = b.match(/https?:\/\/[\x21-\x7e]+/); if (m && !/^AU_yqL/.test(b.slice(4))) { kay[id] = m[0]; store.set('gl', kay); return m[0]; }
  } catch (e) { /* yeni biçim */ }
  const html = await (await fetch('https://news.google.com/rss/articles/' + id)).text();
  const sg = (html.match(/data-n-a-sg="([^"]+)"/) || [])[1], ts = (html.match(/data-n-a-ts="([^"]+)"/) || [])[1];
  if (!sg || !ts) return u;
  const req = [[['Fbv4je', JSON.stringify(['garturlreq', [['X', 'X', ['X', 'X'], null, null, 1, 1, 'US:en', null, 1, null, null, null, null, null, 0, 1], 'X', 'X', 1, [1, 1, 1], 1, 1, null, 0, 0, null, 0], id, Number(ts), sg]), null, 'generic']]];
  const r = await fetch('https://news.google.com/_/DotsSplashUi/data/batchexecute', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body: 'f.req=' + encodeURIComponent(JSON.stringify(req)) });
  const t = await r.text(); const j = JSON.parse(t.slice(t.indexOf('\n\n') + 2));
  const gercek = JSON.parse(j[0][2])[1];
  if (/^https?:/.test(gercek)) { const k = Object.keys(kay); if (k.length > 300) delete kay[k[0]]; kay[id] = gercek; store.set('gl', kay); return gercek; }
  return u;
}
function makaleCikar(html, adres) {
  const d = new DOMParser().parseFromString(html, 'text/html');
  const meta = (n) => (d.querySelector('meta[property="' + n + '"],meta[name="' + n + '"]') || {}).content || '';
  const out = { baslik: meta('og:title') || d.title || '', resim: meta('og:image'), ozet: meta('og:description') || meta('description'), par: [] };
  // 1) Çoğu Türk haber sitesi metni JSON-LD "articleBody" olarak verir
  d.querySelectorAll('script[type="application/ld+json"]').forEach((sc) => {
    if (out.par.length) return;
    try {
      const bul = (o) => { if (!o || typeof o !== 'object') return null; if (Array.isArray(o)) { for (const x of o) { const r = bul(x); if (r) return r; } return null; } if (typeof o.articleBody === 'string' && o.articleBody.length > 200) return o; return bul(o['@graph']); };
      const a = bul(JSON.parse(sc.textContent));
      if (a) { const tmp = new DOMParser().parseFromString('<div>' + a.articleBody + '</div>', 'text/html').body.textContent; out.par = tmp.split(/\n+|(?<=[.!?])\s{2,}/).map((x) => x.trim()).filter((x) => x.length > 1); if (a.headline) out.baslik = a.headline; }
    } catch (e) { /* geç */ }
  });
  // 2) Yoksa: paragrafların toplandığı kutu (her paragraf ebeveynine tam, dedesine yarım puan verir)
  if (!out.par.length && d.body) {
    d.querySelectorAll('script,style,noscript,iframe,form,nav,header,footer,aside,button,[class*="reklam" i],[class*="related" i],[class*="share" i],[class*="comment" i],[class*="cookie" i],[class*="newsletter" i]').forEach((x) => x.remove());
    const puan = new Map();
    d.body.querySelectorAll('p').forEach((p) => {
      const n = p.textContent.replace(/\s+/g, ' ').trim().length; if (n < 40) return;
      const a = p.parentElement, b = a && a.parentElement;
      if (a) puan.set(a, (puan.get(a) || 0) + n); if (b) puan.set(b, (puan.get(b) || 0) + n / 2);
    });
    let best = null, bs = 0; puan.forEach((v, el) => { if (v > bs) { bs = v; best = el; } });
    if (best) best.querySelectorAll('p, h2, h3').forEach((p) => { const t = p.textContent.replace(/\s+/g, ' ').trim(); if (t.length > 1 && !out.par.includes(t)) out.par.push((p.tagName === 'P' ? '' : '## ') + t); });
  }
  try { if (out.resim) out.resim = new URL(out.resim, adres).href; } catch (e) { out.resim = ''; }
  return out;
}
async function sayfaMetni(r) { // windows-1254 / iso-8859-9 sitelerde Türkçe karakterler bozulmasın
  const tip = r.headers.get('content-type') || '';
  let buf; try { buf = await r.arrayBuffer(); } catch (e) { return ''; }
  let cs = (tip.match(/charset=([\w-]+)/i) || [])[1];
  if (!cs) { const bas = new TextDecoder('latin1').decode(buf.slice(0, 4000)); cs = (bas.match(/<meta[^>]+charset=["']?([\w-]+)/i) || [])[1]; }
  try { return new TextDecoder((cs || 'utf-8').toLowerCase()).decode(buf); } catch (e) { return new TextDecoder().decode(buf); }
}
function yerelOzet(par) { // anahtar yokken: en çok tekrar eden kelimeleri taşıyan 4 cümle (sırası korunur)
  const cumle = [...new Set(par.join(' ').split(/(?<=[.!?])\s+/).map((c) => c.trim()))].filter((c) => c.length > 40 && c.length < 400);
  const kel = {}; const durak = /^(ve|ile|bir|bu|da|de|için|olan|olarak|gibi|daha|çok|en|ki|mi|ne|ise|ama|şu|o|her|kadar|sonra|önce|dedi|ifade|etti|eden)$/;
  cumle.forEach((c) => c.toLocaleLowerCase('tr').match(/[a-zçğıöşü]{4,}/g)?.forEach((w) => { if (!durak.test(w)) kel[w] = (kel[w] || 0) + 1; }));
  const puan = cumle.map((c, i) => ({ c, i, p: (c.toLocaleLowerCase('tr').match(/[a-zçğıöşü]{4,}/g) || []).reduce((t, w) => t + (kel[w] || 0), 0) / Math.sqrt(c.length) + (i < 2 ? 2 : 0) }));
  return puan.sort((a, b) => b.p - a.p).slice(0, 4).sort((a, b) => a.i - b.i).map((x) => x.c);
}
async function haberOzet(m) {
  const kutu = $('#okOzet'); if (!kutu) return;
  const yaz = (maddeler, kim) => { if (!$('#okOzet')) return; kutu.innerHTML = '<b>Kısa özet' + (kim ? ' · ' + kim : '') + '</b><ul>' + maddeler.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>'; };
  // Önce otomatik özet hemen (bekletme yok); Yaver 25 sn içinde daha iyisini yazarsa onunla değiştir
  const y = yerelOzet(m.par); if (y.length) yaz(y, 'otomatik'); else kutu.innerHTML = '<b>Kısa özet</b><span class="note">Yaver hazırlıyor…</span>';
  if (yaverHazir() || await ollamaKontrol()) {
    try {
      const r = await Promise.race([_yaverSor('Başlık: ' + m.baslik + '\n\nMetin:\n' + m.par.join('\n').slice(0, 12000), { aramasiz: true, sistem: 'Türkçe haber özetleyicisin. Verilen haberi 3-5 kısa maddeyle özetle: kim, ne dedi/ne oldu, hangi konulara değindi, önemli rakam ve kararlar. Her madde tek cümle, en fazla 20 kelime. Yorum katma, metinde olmayanı ekleme. Sadece maddeleri yaz, her satır "- " ile başlasın.' }), new Promise((_, red) => setTimeout(() => red(new Error('süre')), 25000))]);
      const md = r.t.split('\n').map((x) => x.replace(/^[\s•*\-–]+/, '').trim()).filter((x) => x.length > 3);
      if (md.length) { yaz(md.slice(0, 6), 'Yaver'); return; }
    } catch (e) { /* otomatik özet kalır */ }
  }
  if (!y.length && $('#okOzet')) kutu.remove();
}
let okAdres = '';
// Haber bağlantısı → RSS açıklaması ve aynı haberi veren diğer kaynaklar (okunamazsa sırayla denenir)
const HABER_BILGI = new Map(), HABER_ALT = new Map();
const temizMetin = (h) => { try { return (new DOMParser().parseFromString('<div>' + String(h || '') + '</div>', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim(); } catch (e) { return ''; } };
async function sayfaGetir(adres) {
  if (WEB) return getText(adres, 60, { bellek: true }); // tarayıcıda doğrudan okunamaz: vekil
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 8000);
  try { return await sayfaMetni(await fetch(adres, { signal: ctl.signal })); } finally { clearTimeout(tm); }
}
// Aynı haberi veren kaynakları okuma moduna kaydet: doğrudan siteler (Google Haberler yönlendirmesi olmayan) önce denenir
function altKaydet(kumeler) {
  for (const c of kumeler) {
    const l = [...new Set((c.items || []).map((x) => x.link).filter(Boolean))];
    if (l.length < 2) continue;
    const sirali = l.filter((u) => !/news\.google\./.test(u)).concat(l.filter((u) => /news\.google\./.test(u)));
    for (const u of l) HABER_ALT.set(u, [u].concat(sirali.filter((x) => x !== u)));
  }
}
const okumaDk = (n) => Math.max(1, Math.round(n / 1100)); // ~180 kelime/dk
async function okuyucu(link, kaynak) {
  const box = $('#okuyucu'), ic = $('#okIcerik');
  okAdres = link; $('#okKaynak').textContent = kaynak || '';
  // Beklerken boş ekran olmasın: başlık ve RSS'teki kısa bilgi hemen, haberin tamamı arkadan
  const b0 = HABER_BILGI.get(link) || {}, acik0 = b0.desc && b0.title && !b0.desc.startsWith(b0.title.slice(0, 30)) && b0.desc.length > 40 ? b0.desc : '';
  ic.innerHTML = (b0.title ? '<h1>' + esc(b0.title) + '</h1>' : '') + (acik0 ? '<div class="ok-ozet"><b>Kısa bilgi</b><p>' + esc(acik0.slice(0, 600)) + '</p></div>' : '') + '<p class="note">Haber yükleniyor…</p><div class="skeleton"></div><div class="skeleton"></div>';
  box.hidden = false; box.scrollTop = 0; history.pushState({ ok: 1 }, '');
  const adaylar = [link].concat((HABER_ALT.get(link) || []).filter((u) => u !== link)).slice(0, 3), bitis = Date.now() + 16000;
  for (const [n, aday] of adaylar.entries()) {
    if (n && Date.now() > bitis) break; // çok bekletme
    try {
      const adres = await gercekLink(aday);
      const html = await sayfaGetir(adres);
      const m = makaleCikar(html, adres), uzun = m.par.join(' ').length;
      if (uzun < 200) throw new Error('metin yok');
      if (okAdres !== link) return; // bu arada başka habere geçildi
      okAdres = adres;
      const kay = n === 0 && kaynak ? kaynak : new URL(adres).hostname.replace(/^www\./, '');
      $('#okKaynak').textContent = kay;
      const tamAcik = store.get('okTamAcik', false);
      const govde = m.par.map((p) => p.startsWith('## ') ? '<h3>' + esc(p.slice(3)) + '</h3>' : '<p>' + esc(p) + '</p>').join('');
      ic.innerHTML = '<h1>' + esc(m.baslik) + '</h1>' + (m.resim ? '<img alt="" src="' + esc(m.resim) + '">' : '') +
        (uzun > 500
          ? '<div class="ok-ozet" id="okOzet"><b>Kısa özet</b><span class="note">Hazırlanıyor…</span></div>' +
            '<details class="ok-tam" id="okTam"' + (tamAcik ? ' open' : '') + '><summary>Haberin tamamı · ' + okumaDk(uzun) + ' dk okuma</summary>' + (m.ozet && !m.par[0].startsWith(m.ozet.slice(0, 40)) ? '<p class="ozet">' + esc(m.ozet) + '</p>' : '') + govde + '</details>'
          : (m.ozet && !m.par[0].startsWith(m.ozet.slice(0, 40)) ? '<p class="ozet">' + esc(m.ozet) + '</p>' : '') + govde) +
        '<p class="not">Okuma modu · reklamlar ve çerez uyarıları gizlendi' + (n ? ' · ilk kaynak açılmadı, aynı haber ' + esc(kay) + "'dan" : '') + '. Fotoğraf ve video için "Sitede aç".</p>';
      const d = $('#okTam'); if (d) d.addEventListener('toggle', () => store.set('okTamAcik', d.open));
      if (uzun > 500) haberOzet(m);
      return;
    } catch (e) { /* sıradaki kaynak */ }
  }
  if (okAdres !== link) return;
  // Hiçbiri okunamadı: reklamlı siteye atma, elimizdeki kısa bilgiyi göster
  const b = HABER_BILGI.get(link) || {};
  const acik = b.desc && b.title && !b.desc.startsWith(b.title.slice(0, 30)) && b.desc.length > 40 ? b.desc : '';
  ic.innerHTML = '<h1>' + esc(b.title || 'Haber') + '</h1>' +
    (acik ? '<div class="ok-ozet"><b>Kısa bilgi</b><p>' + esc(acik.slice(0, 600)) + '</p></div>' : '') +
    '<p class="not">Bu sitenin metni portala alınamadı' + (adaylar.length > 1 ? ' (aynı haberi veren ' + adaylar.length + ' kaynak denendi)' : '') + '. İstersen üstteki <b>Sitede aç</b> ile reklam engelleyiciyle açabilirsin.</p>';
}
function okKapat(gecmisi) { const box = $('#okuyucu'); if (box.hidden) return; box.hidden = true; $('#okIcerik').innerHTML = ''; if (gecmisi !== false && history.state && history.state.ok) history.back(); }
window.addEventListener('popstate', () => okKapat(false));
document.addEventListener('click', (e) => {
  if (e.target.closest('#okKapat')) return okKapat();
  if (e.target.closest('#okAc')) return openUrl(okAdres, $('#okKaynak').textContent);
  if (e.target.closest('#okEngel')) { const ad = $('#okKaynak').textContent.trim(); if (ad && confirm(ad + ' kaynağından gelen haberler bir daha gösterilmesin mi?')) { okKapat(); kaynakEngelle(ad); } return; }
  if (e.target.closest('#okBoyut')) { const f = ({ 16: 18, 18: 21, 21: 16 })[store.get('okf', 18)] || 18; store.set('okf', f); $('#okIcerik').style.setProperty('--okf', f + 'px'); return; }
  const a = e.target.closest('a[data-open]');
  if (!a) return;
  e.preventDefault();
  const yt = /youtube\.com|youtu\.be/.test(a.href);
  if (OKU && !yt && !a.hasAttribute('data-site')) { if (!HABER_BILGI.has(a.href)) HABER_BILGI.set(a.href, { title: (a.querySelector('.t') || a).textContent.trim().slice(0, 200), desc: '' }); okuyucu(a.href, a.dataset.title || ''); } else openUrl(a.href, a.dataset.title || '');
});
document.addEventListener('DOMContentLoaded', () => { const o = $('#okIcerik'); if (o) o.style.setProperty('--okf', store.get('okf', 18) + 'px'); });

/* ================= SEKMELER ================= */
function go(v) {
  document.querySelectorAll('.view').forEach((s) => s.classList.toggle('active', s.id === 'v-' + v));
  document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.go === v));
  store.set('tab', v); window.scrollTo(0, 0);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });

/* ================= HABERLER ================= */
function parseRSS(xml) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map((it) => {
    const g = (s) => (it.querySelector(s) || {}).textContent || '';
    let title = g('title'), src = g('source');
    if (!src && / - [^-]+$/.test(title)) src = title.split(' - ').pop();
    if (src && title.endsWith(' - ' + src)) title = title.slice(0, -(src.length + 3));
    const tag = (n) => it.getElementsByTagName(n)[0];
    const enc = it.querySelector('enclosure'), mc = tag('media:content') || tag('media:thumbnail'), ce = tag('content:encoded');
    let img = (enc && /image|jpe?g|png|webp/i.test((enc.getAttribute('type') || '') + enc.getAttribute('url')) && enc.getAttribute('url')) || (mc && mc.getAttribute('url')) || '';
    if (!img) { const m = ((g('description') || '') + (ce ? ce.textContent : '')).match(/<img[^>]+src=["']([^"']+)["']/i); if (m && !/googleusercontent|gstatic|pixel|1x1/.test(m[1])) img = m[1]; }
    const link = g('link').trim(); if (link) HABER_BILGI.set(link, { title: title.trim(), desc: temizMetin(g('description') || (ce ? ce.textContent : '')).slice(0, 800) });
    return { title: title.trim(), link, src: src.trim(), date: new Date(g('pubDate')), img: /^https:/.test(img) ? img : '' };
  }).filter((x) => x.title && /^https?:/.test(x.link) && !kaynakEngelli(x));
}
// Sürüm 37: kullanıcının görmek istemediği haber kaynakları (Ayarlar → Haber kaynaklarım). Ad ya da site adresiyle.
const ENGEL_VARSAYILAN = 'A Haber, ahaber.com.tr';
const kucukTR = (t) => String(t || '').toLocaleLowerCase('tr').trim();
const engelliler = () => String(store.get('engelliKaynak', ENGEL_VARSAYILAN)).split(',').map(kucukTR).filter(Boolean);
function kaynakEngelli(x) {
  const l = engelliler(); if (!l.length) return false;
  const src = kucukTR(x.src), kisa = src.replace(/^www\./, '').replace(/\.(com|net|org)(\.tr)?$/, '');
  let host = ''; try { host = new URL(x.link).hostname.replace(/^www\./, ''); } catch (e) { /* geç */ }
  return l.some((e) => src === e || kisa === e || src === e.replace(/^www\./, '') || (e.includes('.') && (host === e || host.endsWith('.' + e))));
}
function kaynakEngelle(ad) {
  ad = String(ad || '').trim(); if (!ad) return;
  const l = String(store.get('engelliKaynak', ENGEL_VARSAYILAN)).split(',').map((x) => x.trim()).filter(Boolean);
  if (!l.some((x) => kucukTR(x) === kucukTR(ad))) l.push(ad);
  store.set('engelliKaynak', l.join(', '));
  const i = $('#engelInput'); if (i) i.value = l.join(', ');
  toast(ad + ' artık gösterilmeyecek. Haberler yenileniyor…');
  setTimeout(() => location.reload(), 900);
}
function newsHTML(items, n, mansetli) {
  if (!items.length) return '<li class="empty">Haber bulunamadı.</li>';
  const ust = (x) => '<div class="s">' + (x.n > 1 ? '<span class="n">' + x.n + ' kaynak</span>' : '') + esc([x.src, ago(new Date(x.son))].filter(Boolean).join(' · ')) + '</div>';
  return items.slice(0, n).map((x, i) => mansetli && i === 0 && x.img
    ? '<li class="manset"><a data-open href="' + esc(x.link) + '" data-title="' + esc(x.src) + '"><img loading="lazy" alt="" src="' + esc(x.img) + '" onerror="this.remove()"><div class="t">' + esc(x.t) + '</div>' + ust(x) + '</a></li>'
    : '<li><a data-open href="' + esc(x.link) + '" data-title="' + esc(x.src) + '"' + (x.img ? ' class="g"' : '') + '><div><div class="t">' + esc(x.t) + '</div>' + ust(x) + '</div>' + (x.img ? '<img loading="lazy" alt="" src="' + esc(x.img) + '" onerror="this.remove()">' : '') + '</a></li>').join('');
}
// Bir ya da birkaç RSS'i birleştirir, eski/spor haberleri ayıklar, aynı olayı farklı sitelerden tek satırda toplar.
async function haberTopla(url, opt = {}) {
  const all = [];
  await Promise.all([].concat(url).map(async (u) => {
    try { const host = new URL(u).hostname.replace(/^www\.|^feeds\./, ''); parseRSS(await getText(u)).forEach((x) => { x.host = host; all.push(x); }); } catch (e) { /* kaynak geç */ }
  }));
  if (!all.length) throw new Error('bos');
  const sinir = Date.now() - (opt.gun || 2) * 864e5;
  const seen = new Set();
  const items = all.filter((x) => {
    if (x.date > 0 && x.date < sinir) return false;
    if (opt.sporsuz && SPOR_RE.test(x.title)) return false;
    const k = x.title.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]/g, '');
    if (seen.has(k)) return false; seen.add(k); return true;
  });
  const k = kumele(items, true).sort((a, b) => b.son - a.son);
  const bas = k.slice(0, 12).filter((x) => x.img).sort((a, b) => b.n - a.n)[0]; // manşet: son haberlerden en çok kaynağın verdiği, fotoğraflı
  return bas ? [bas].concat(k.filter((x) => x !== bas)) : k;
}
async function loadFeed(url, el, n, opt) {
  el.innerHTML = '<li><div class="skeleton"></div></li><li><div class="skeleton"></div></li>';
  try { const k = await haberTopla(url, opt); el.innerHTML = newsHTML(k, n, n > 10); return k; }
  catch (e) { el.innerHTML = '<li class="empty">Haberler şu an yüklenemedi. Aşağı çekip yenile.</li>'; return []; }
}
function chips(boxSel, list, listSel, key) {
  const box = $(boxSel), sel = store.get(key, 0);
  box.innerHTML = list.map((c, i) => '<button data-i="' + i + '"' + (i === sel ? ' class="on"' : '') + '>' + esc(c[0]) + '</button>').join('');
  const run = (i) => { box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i)); store.set(key, i); loadFeed(list[i][1], $(listSel), 30, list[i][2]); };
  box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) run(+b.dataset.i); });
  run(Math.min(sel, list.length - 1));
}
function quick(sel, links) {
  $(sel).innerHTML = links.map((l) => '<button data-u="' + esc(l[2]) + '" data-t="' + esc(l[0]) + '">' + esc(l[0]) + '<small>' + esc(l[1]) + '</small></button>').join('');
  $(sel).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) openUrl(b.dataset.u, b.dataset.t); });
}

/* ================= HAVA ================= */
const WX = (c) => c === 0 ? 'Açık' : c <= 1 ? 'Az bulutlu' : c === 2 ? 'Parçalı bulutlu' : c === 3 ? 'Kapalı' : c <= 48 ? 'Sisli' : c <= 57 ? 'Çisenti' : c <= 67 ? 'Yağmurlu' : c <= 77 ? 'Karlı' : c <= 82 ? 'Sağanak' : c <= 86 ? 'Kar sağanağı' : 'Gök gürültülü';
function sky(c, night) {
  const sun = night ? '<circle cx="40" cy="38" r="16" fill="#e8e6d8"/><circle cx="48" cy="32" r="14" fill="var(--skyBg,#1a2040)"/>' : '<circle cx="40" cy="38" r="17" fill="#ffd34d"/>';
  const cloud = (x, y, f) => '<g transform="translate(' + x + ' ' + y + ')" fill="' + f + '"><ellipse cx="30" cy="22" rx="30" ry="16"/><circle cx="20" cy="14" r="13"/><circle cx="38" cy="10" r="16"/></g>';
  let s = '';
  if (c <= 1) s = sun + (c === 1 ? cloud(46, 54, '#ffffffcc') : '');
  else if (c === 2) s = sun + cloud(34, 46, '#fff');
  else if (c === 3 || c <= 48) s = cloud(14, 30, '#d9e0e8') + cloud(36, 46, '#fff');
  else {
    s = cloud(20, 26, '#e3e8ee');
    const snow = c >= 71 && c <= 77 || c === 85 || c === 86;
    for (let i = 0; i < 4; i++) s += snow ? '<circle cx="' + (34 + i * 12) + '" cy="' + (78 + (i % 2) * 8) + '" r="3" fill="#fff"/>' : '<path d="M' + (36 + i * 12) + ' 74l-5 12" stroke="#9fd0ff" stroke-width="3" stroke-linecap="round"/>';
    if (c >= 95) s += '<path d="M62 70l-8 14h8l-6 12" stroke="#ffd34d" stroke-width="3" fill="none"/>';
  }
  return '<svg class="sky" viewBox="0 0 110 110" aria-hidden="true">' + s + '</svg>';
}
const HAVA_MODEL = ['ecmwf_ifs025', 'icon_seamless', 'gfs_seamless', 'ukmo_seamless', 'meteofrance_seamless'];
const GUN = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
function saatlikHTML(h, start, n, d) { // saat saat: sıcaklık eğrisi + simge + yağış çubuğu
  const idx = []; for (let i = start; i < Math.min(start + n, h.time.length); i++) idx.push(i);
  const T = idx.map((i) => h.temperature_2m[i]), lo = Math.min(...T), hi = Math.max(...T), sp = Math.max(1, hi - lo), W = 58, H = 46;
  const gunduz = (t) => { const g = d.time.indexOf(t.slice(0, 10)); if (g < 0) { const hh = +t.slice(11, 13); return hh >= 7 && hh < 18; } return t >= d.sunrise[g].slice(0, 13) && t < d.sunset[g].slice(0, 13); };
  const nokta = T.map((v, k) => [k * W + W / 2, 8 + (1 - (v - lo) / sp) * (H - 16)]);
  const svg = '<svg class="egri" width="' + idx.length * W + '" height="' + H + '" viewBox="0 0 ' + idx.length * W + ' ' + H + '"><polyline points="' + nokta.map((p) => p.join(',')).join(' ') + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>' +
    nokta.map((p, k) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="currentColor"/><text x="' + p[0] + '" y="' + (p[1] - 7 < 9 ? p[1] + 16 : p[1] - 7) + '" text-anchor="middle">' + Math.round(T[k]) + '°</text>').join('') + '</svg>';
  const hucre = idx.map((i, k) => { const p = h.precipitation_probability[i] || 0, t = h.time[i];
    return '<div class="sh"><span class="st">' + (k ? t.slice(11, 13) + ':00' : 'Şimdi') + '</span>' + sky(h.weather_code[i], !gunduz(t)) + '<span class="sy' + (p >= 50 ? ' cok' : '') + '"><i style="height:' + Math.max(2, p * 0.22) + 'px"></i>' + (p >= 10 ? '%' + p : '') + '</span></div>'; }).join('');
  return '<div class="saatlik"><div class="sk">' + svg + '<div class="sr">' + hucre + '</div></div></div>';
}
function havaOzet(h, start, d) { // önümüzdeki 24 saatin kısa özeti: en soğuk/sıcak an, yağış, don uyarısı
  const T = h.temperature_2m.slice(start, start + 24), P = h.precipitation_probability.slice(start, start + 24), Z = h.time.slice(start, start + 24);
  if (!T.length) return '';
  const saat = (i) => Z[i].slice(11, 13) + ':00', gece = (i) => (Z[i].slice(0, 10) !== Z[0].slice(0, 10) ? 'yarın ' : '');
  const iMin = T.indexOf(Math.min(...T)), iMax = T.indexOf(Math.max(...T));
  const parcalar = [];
  parcalar.push('En soğuk ' + gece(iMin) + saat(iMin) + ' civarı ' + Math.round(T[iMin]) + '°');
  if (iMax !== 0) parcalar.push('en sıcak ' + gece(iMax) + saat(iMax) + ' ' + Math.round(T[iMax]) + '°');
  const yag = P.map((p, i) => [p, i]).filter((x) => x[0] >= 50);
  if (yag.length) parcalar.push('yağış ihtimali ' + gece(yag[0][1]) + saat(yag[0][1]) + ' sonrası %' + Math.max(...yag.map((x) => x[0])));
  else if (Math.max(...P) < 20) parcalar.push('yağış beklenmiyor');
  let s = parcalar.join(', ') + '.';
  if (T[iMin] <= 0) s += ' Don ve buzlanma olabilir, sabah yollara dikkat.';
  else if (T[iMin] <= 3) s += ' Gece çok soğuk, kalın giyin.';
  if (yag.length) s += ' Şemsiye almakta fayda var.';
  return s;
}
async function loadWeather() {
  const CITY = WCITY(); // seçili hava şehri
  const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + CITY.lat + '&longitude=' + CITY.lon +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day' +
    '&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset' +
    '&timezone=Europe%2FIstanbul&forecast_days=7';
  try {
    const w = await getJSON(u, 20), c = w.current, d = w.daily, night = !c.is_day;
    // Sıcaklıklar: ECMWF, ICON (Almanya), GFS (ABD), UKMO (İngiltere), Météo-France modellerinin ortancası.
    // Tek modelin sapması sonucu bozmaz; yağış olasılığı Open-Meteo'nun topluluk tahmininden gelir.
    try {
      const mu = 'https://api.open-meteo.com/v1/forecast?latitude=' + CITY.lat + '&longitude=' + CITY.lon + '&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=Europe%2FIstanbul&forecast_days=7&models=' + HAVA_MODEL.join(',');
      const m = await getJSON(mu, 30);
      const ort = (o, k, i) => { const a = HAVA_MODEL.map((x) => (o[k + '_' + x] || [])[i]).filter((v) => v != null).sort((p, q) => p - q); return a.length ? (a.length % 2 ? a[a.length >> 1] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2) : null; };
      w.hourly.temperature_2m = w.hourly.time.map((t, i) => { const j = m.hourly.time.indexOf(t); const v = j < 0 ? null : ort(m.hourly, 'temperature_2m', j); return v == null ? w.hourly.temperature_2m[i] : v; });
      d.time.forEach((t, i) => { const j = m.daily.time.indexOf(t); if (j < 0) return;
        const hi = ort(m.daily, 'temperature_2m_max', j), lo = ort(m.daily, 'temperature_2m_min', j);
        if (hi != null) d.temperature_2m_max[i] = hi; if (lo != null) d.temperature_2m_min[i] = lo;
        const ec = (m.daily['weather_code_ecmwf_ifs025'] || [])[j]; if (ec != null) d.weather_code[i] = ec; });
    } catch (e) { /* tek model ile devam */ }
    const rain = c.weather_code >= 51;
    const hero = $('#heroWeather');
    hero.className = 'hero' + (night ? ' night' : '') + (rain ? ' rain' : '');
    const nowH = new Date().getHours(), todayStr = d.time[0];
    let start = w.hourly.time.findIndex((t) => t === todayStr + 'T' + pad(nowH) + ':00'); if (start < 0) start = 0;
    hero.innerHTML = '<div class="hk">' + sky(c.weather_code, night) + '<div class="hk-t">' + Math.round(c.temperature_2m) + '°</div><div class="hk-b"><b>' + WX(c.weather_code) + '</b><span>' + CITY.ad + ' · En düşük ' + Math.round(d.temperature_2m_min[0]) + '° · En yüksek ' + Math.round(d.temperature_2m_max[0]) + '°</span><span>Hissedilen ' + Math.round(c.apparent_temperature) + '° · Nem %' + c.relative_humidity_2m + ' · Rüzgâr ' + Math.round(c.wind_speed_10m) + ' km/s</span></div></div>' +
      '<div class="hava-ozet">' + esc(havaOzet(w.hourly, start, d)) + '</div>' +
      '<div class="hs">' + w.hourly.time.slice(start, start + 24).map((t, k) => { const i = start + k, p = w.hourly.precipitation_probability[i] || 0, hh = +t.slice(11, 13), g = d.time.indexOf(t.slice(0, 10)), gece = g >= 0 ? !(t >= d.sunrise[g].slice(0, 13) && t < d.sunset[g].slice(0, 13)) : (hh < 7 || hh >= 18);
        return '<div><span>' + (k ? t.slice(11, 13) : 'Şimdi') + '</span>' + sky(w.hourly.weather_code[i], gece) + '<b>' + Math.round(w.hourly.temperature_2m[i]) + '°</b><i class="' + (p >= 50 ? 'cok' : '') + '">' + (p >= 20 ? '%' + p : '') + '</i></div>'; }).join('') + '</div>' +

      '<div class="wx-btn">' + (havaSehirler().length > 1 ? '<button data-sehir title="Sıradaki şehir">⇄ ' + esc(havaSehirler()[((+store.get('havaSehirI', 0) || 0) + 1) % havaSehirler().length].ad) + '</button>' : '') + '<button data-radar title="Yağış, radar, rüzgâr, bulut haritası">🗺 Harita &amp; Radar</button><button data-u="' + (CITY.ad === 'Gaziantep' ? 'https://mgm.gov.tr/sondurum/radar.aspx?rG=img&rR=27' : 'https://mgm.gov.tr/sondurum/radar.aspx') + '" data-t="MGM Radar">MGM Radar</button></div>';
    if (!hero.dataset.tik) { hero.dataset.tik = '1'; hero.addEventListener('click', (e) => { if (e.target.closest('[data-sehir]')) { store.set('havaSehirI', (+store.get('havaSehirI', 0) || 0) + 1); loadWeather(); return; } if (e.target.closest('[data-radar]')) { radarAc(); return; } const b = e.target.closest('button[data-u]'); if (b) openUrl(b.dataset.u, b.dataset.t, false, true); }); }
    // 90 dk kısa vadeli tahmin kutusu kullanıcı isteğiyle tamamen kaldırıldı (12.2026)
    $('#days').innerHTML = d.time.map((t, i) => '<div><span>' + (i ? GUN[new Date(t + 'T12:00').getDay()] : 'Bugün') + '</span>' + sky(d.weather_code[i], false) + '<b>' + Math.round(d.temperature_2m_max[i]) + '°</b><small>' + Math.round(d.temperature_2m_min[i]) + '°</small><i>' + (d.precipitation_probability_max[i] >= 30 ? '%' + d.precipitation_probability_max[i] : '') + '</i></div>').join('');
  } catch (e) { $('#heroWeather').innerHTML = '<div class="hero-in"><div>Hava durumu yüklenemedi.</div></div>'; }
}

/* ================= EZAN ================= */
let DAYS = []; // [{date: Date(gün), t: {Fajr: Date,...}, hicri}]
async function loadPrayer() {
  const now = new Date(), months = [[now.getFullYear(), now.getMonth() + 1]];
  if (now.getDate() > 22) { const n = new Date(now.getFullYear(), now.getMonth() + 1, 1); months.push([n.getFullYear(), n.getMonth() + 1]); }
  try {
    DAYS = [];
    for (const [y, m] of months) {
      const j = await getJSON('https://api.aladhan.com/v1/calendarByCity/' + y + '/' + m + '?city=' + CITY.ad + '&country=Turkey&method=13', 720);
      for (const day of j.data) {
        const [dd, mm, yy] = day.date.gregorian.date.split('-').map(Number), t = {};
        for (const [k] of VAKIT) { const [h, mi] = day.timings[k].slice(0, 5).split(':').map(Number); t[k] = new Date(yy, mm - 1, dd, h, mi); }
        DAYS.push({ date: new Date(yy, mm - 1, dd), t, hicri: day.date.hijri.day + ' ' + HICRI[day.date.hijri.month.number - 1] + ' ' + day.date.hijri.year });
      }
    }
    renderPrayer(); schedulePrayerNotifs();
  } catch (e) { $('#vakitTable').innerHTML = '<div class="empty">Vakitler yüklenemedi.</div>'; }
}
function dayOf(d) { return DAYS.find((x) => x.date.toDateString() === d.toDateString()); }
function renderPrayer() {
  const now = new Date(), today = dayOf(now), tom = dayOf(new Date(now.getTime() + 864e5));
  if (!today) return;
  let cur = -1; VAKIT.forEach(([k], i) => { if (today.t[k] <= now) cur = i; });
  $('#hicri').textContent = today.hicri || '';
  $('#vakitTable').innerHTML = VAKIT.map(([k, ad], i) => '<div class="' + (i === cur ? 'now' : '') + '">' + ad + '<b>' + pad(today.t[k].getHours()) + ':' + pad(today.t[k].getMinutes()) + '</b></div>').join('');
  { const vm = $('#vakitMini'); if (vm) vm.innerHTML = $('#vakitTable').innerHTML; }
  $('#today').textContent = tarihYaz(now);
  let next = null, nextAd = '';
  for (const [k, ad] of VAKIT) if (today.t[k] > now) { next = today.t[k]; nextAd = ad; break; }
  if (!next && tom) { next = tom.t.Fajr; nextAd = 'İmsak'; }
  if (next) { const m = Math.max(0, Math.round((next - now) / 60000)), kalan = (m >= 60 ? Math.floor(m / 60) + ' sa ' : '') + (m % 60) + ' dk'; $('#nextEzan').innerHTML = esc(nextAd) + ' <b>' + kalan + '</b>'; $('#siradaki').innerHTML = 'Sıradaki: <b>' + esc(nextAd) + ' ' + pad(next.getHours()) + ':' + pad(next.getMinutes()) + '</b> · ' + kalan + ' kaldı'; }
}
async function schedulePrayerNotifs() {
  const LN = plug('LocalNotifications'); if (!isNative || !LN) return;
  try {
    const pend = await LN.getPending();
    const ours = (pend.notifications || []).filter((n) => n.id < 900000000);
    if (ours.length) await LN.cancel({ notifications: ours.map((n) => ({ id: n.id })) });
    if (!store.get('ezanNotif', false)) return;
    const off = +store.get('ezanOffset', 0), now = Date.now(), list = [];
    DAYS.forEach((d, di) => VAKIT.forEach(([k, ad], i) => {
      if (k === 'Sunrise') return;
      const at = new Date(d.t[k].getTime() - off * 60000);
      if (at.getTime() > now && at.getTime() < now + 6 * 864e5) list.push({ id: (di + 1) * 10 + i, title: ad + (off ? ' vaktine ' + off + ' dk var' : ' vakti'), body: CITY.ad + ' · ' + pad(d.t[k].getHours()) + ':' + pad(d.t[k].getMinutes()), schedule: { at, allowWhileIdle: true } });
    }));
    if (list.length) await LN.schedule({ notifications: list.slice(0, 60) });
  } catch (e) { /* izin yoksa sessiz geç */ }
}

/* ================= PİYASA ================= */

/* ================= PİYASA: özet + grafik ekranı ================= */
// Veri iki yoldan gelir: (1) GitHub'daki kendi veri dalımız (iş/belediye ağı borsa sitelerini engellese de açılır),
// (2) telefonda/bilgisayarda doğrudan kaynaklar (Truncgil Kapalıçarşı, Yahoo Finance). Hangisi daha tazeyse o gösterilir.
const PIYASA_YF = [['XU100.IS', 'BIST 100', '', ''], ['USDTRY=X', 'Dolar/TL', '', ' ₺'], ['EURTRY=X', 'Euro/TL', '', ' ₺'], ['GC=F', 'Ons altın', '$', ''], ['SI=F', 'Gümüş', '$', ''], ['BZ=F', 'Brent', '$', ''], ['CL=F', 'WTI', '$', ''], ['NG=F', 'Doğalgaz', '$', ''], ['BTC-USD', 'Bitcoin', '$', ''], ['ETH-USD', 'Ethereum', '$', ''], ['^GSPC', 'S&P 500', '', ''], ['^IXIC', 'Nasdaq', '', ''], ['DX-Y.NYB', 'Dolar endeksi', '', ''], ['^VIX', 'VIX', '', '']];
const PIYASA_ALTIN = [['GRA', 'Gram altın'], ['HAS', 'Has altın'], ['CEYREKALTIN', 'Çeyrek'], ['YARIMALTIN', 'Yarım'], ['TAMALTIN', 'Tam'], ['CUMHURIYETALTINI', 'Cumhuriyet'], ['ATAALTIN', 'Ata'], ['RESATALTIN', 'Reşat'], ['GREMSEALTIN', 'Gremse'], ['IKIBUCUKALTIN', 'İkibuçuk'], ['BESLIALTIN', 'Beşli'], ['YIA', '22 ayar bilezik'], ['18AYARALTIN', '18 ayar'], ['14AYARALTIN', '14 ayar'], ['GUMUS', 'Gümüş (gr)'], ['GPL', 'Platin (gr)']];
const PIYASA_DOVIZ = [['USD', 'ABD doları'], ['EUR', 'Euro'], ['GBP', 'Sterlin'], ['CHF', 'İsviçre frangı'], ['SAR', 'Suudi riyali'], ['AED', 'BAE dirhemi'], ['KWD', 'Kuveyt dinarı'], ['CAD', 'Kanada doları'], ['AUD', 'Avustralya doları'], ['JPY', 'Japon yeni (100)'], ['RUB', 'Rus rublesi'], ['AZN', 'Azerbaycan manatı'], ['CNY', 'Çin yuanı'], ['SEK', 'İsveç kronu'], ['NOK', 'Norveç kronu'], ['DKK', 'Danimarka kronu']];
const YF_SPARK = (aralik, adim) => 'https://query1.finance.yahoo.com/v7/finance/spark?symbols=' + PIYASA_YF.map((x) => encodeURIComponent(x[0])).join(',') + '&range=' + aralik + '&interval=' + adim;
const TRUNCGIL = 'https://finans.truncgil.com/v4/today.json';
function piyasaNormal(tr, yf) { // ham Truncgil + Yahoo spark → ortak biçim (GitHub veri betiği de bunu kullanır)
  const o = { t: Date.now(), ozet: [], altin: [], doviz: [], kaynak: [] };
  const by = {}; ((yf && yf.spark && yf.spark.result) || []).forEach((r) => { by[r.symbol] = r.response && r.response[0]; });
  for (const [k, ad, on, son] of PIYASA_YF) {
    const r = by[k]; if (!r || !r.meta) continue;
    const s = ((r.indicators && r.indicators.quote && r.indicators.quote[0].close) || []).filter((v) => v != null).map((v) => +(+v).toPrecision(6));
    o.ozet.push({ k, ad, on, son, f: r.meta.regularMarketPrice, d: r.meta.regularMarketChangePercent, s });
  }
  if (o.ozet.length) o.kaynak.push('Yahoo Finance');
  if (tr && tr.USD) {
    for (const [k, ad] of PIYASA_ALTIN) { const v = tr[k]; if (v && (v.Selling || v.Buying)) o.altin.push({ ad, al: v.Buying || 0, sat: v.Selling || 0, d: v.Change || 0 }); }
    for (const [k, ad] of PIYASA_DOVIZ) { const v = tr[k]; if (!v || !v.Selling) continue; const c = k === 'JPY' ? 100 : 1; o.doviz.push({ k, ad, al: v.Buying * c, sat: v.Selling * c, d: v.Change || 0 }); }
    o.kaynak.push('Kapalıçarşı (Truncgil) ' + String(tr.Update_Date || '').slice(11, 16));
  }
  return o;
}
/*PN-SON*/
const PIYASA_VERI = 'https://raw.githubusercontent.com/Wolfcryptotest/6sinif/piyasa-veri/piyasa.json';
let PIYASA = store.get('piyasaSon', null);
async function piyasaCek() {
  const yollar = [(async () => { const r = await fetch(PIYASA_VERI + '?t=' + Math.floor(Date.now() / 60000), { cache: 'no-store' }); if (!r.ok) throw 0; return r.json(); })()];
  if (!WEB) yollar.push((async () => { // doğrudan: CORS yalnız tarayıcıda engel; uygulamada yok
    const [tr, yf] = await Promise.all([getJSON(TRUNCGIL, 1).catch(() => null), fetch(YF_SPARK('1d', '15m')).then((r) => r.json()).catch(() => null)]);
    const o = piyasaNormal(tr, yf); if (!o.ozet.length && !o.altin.length) throw 0; return o;
  })());
  const sonuc = (await Promise.allSettled(yollar)).filter((x) => x.status === 'fulfilled' && x.value && x.value.t).map((x) => x.value);
  if (!sonuc.length) return PIYASA;
  // doğrudan veri varsa onu, yoksa veri dalını; eksik bölümleri diğerinden tamamla
  const ana = sonuc.sort((a, b) => b.t - a.t)[0];
  for (const x of sonuc) for (const b of ['ozet', 'altin', 'doviz']) if (!ana[b].length && x[b].length) ana[b] = x[b];
  PIYASA = ana; store.set('piyasaSon', ana); return ana;
}
const pBicim = (x) => { const f = Math.abs(x.f), dp = f >= 1000 ? 0 : f >= 100 ? 2 : f >= 10 ? 2 : 3; return x.on + fmt(x.f, x.k.includes('TRY') ? 4 : dp) + x.son; };
const degis = (d) => '<i class="' + (d >= 0 ? 'up' : 'down') + '">' + (d >= 0 ? '▲' : '▼') + ' %' + fmt(Math.abs(d), 2) + '</i>';
function spark(s, w, h, cls) {
  if (!s || s.length < 2) return '';
  const lo = Math.min(...s), hi = Math.max(...s), sp = hi - lo || 1;
  const pts = s.map((v, i) => (i * w / (s.length - 1)).toFixed(1) + ',' + (h - 2 - (v - lo) / sp * (h - 4)).toFixed(1)).join(' ');
  return '<svg class="spark ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" width="100%" height="' + h + '"><polyline points="' + pts + '" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
}
async function loadMarket() {
  const box = $('#piyasa'); const p = await piyasaCek();
  if (!p) { box.innerHTML = '<div class="empty">Piyasa verisi yüklenemedi.</div>'; return; }
  const sec = ['USDTRY=X', 'EURTRY=X', 'XU100.IS', 'GC=F', 'BTC-USD', 'BZ=F'];
  const gram = p.altin.find((x) => x.ad === 'Gram altın');
  const tiles = sec.map((k) => p.ozet.find((x) => x.k === k)).filter(Boolean).map((x) => '<div class="tk ' + (x.d >= 0 ? 'up' : 'down') + '"><span>' + esc(x.ad) + '</span><b>' + pBicim(x) + '</b>' + degis(x.d) + spark(x.s, 100, 22) + '</div>');
  if (gram) tiles.splice(2, 0, '<div class="tk ' + (gram.d >= 0 ? 'up' : 'down') + '"><span>Gram altın</span><b>' + fmt(gram.sat, 0) + ' ₺</b>' + degis(gram.d) + '</div>');
  box.innerHTML = tiles.slice(0, 6).join('');
  $('#piyasaNot').textContent = 'Güncellendi ' + new Date(p.t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + ' · ' + (p.kaynak || []).join(' · ');
  if (!$('#piyasaEkran').hidden) piyasaCiz();
}
let piyasaSek = store.get('piyasaSek', 'ozet'), piyasaSecili = null;
function piyasaCiz() {
  const p = PIYASA, g = $('#pyIcerik'); if (!p) { g.innerHTML = '<p class="note">Veri yükleniyor…</p>'; return; }
  $('#pySeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.p === piyasaSek));
  const zaman = '<p class="note">Güncellendi ' + new Date(p.t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + ' · ' + esc((p.kaynak || []).join(' · ')) + '</p>';
  if (piyasaSek === 'ozet') {
    const sec = piyasaSecili && p.ozet.find((x) => x.k === piyasaSecili);
    g.innerHTML = (sec ? '<div class="card py-buyuk"><div class="card-head"><h2>' + esc(sec.ad) + '</h2><button class="link" id="pyKapat">Kapat</button></div><div class="py-fiyat"><b>' + pBicim(sec) + '</b> ' + degis(sec.d) + '</div><div class="py-aralik" id="pyAralik"><button data-r="1d" class="on">1G</button><button data-r="5d">5G</button><button data-r="1mo">1A</button><button data-r="6mo">6A</button><button data-r="1y">1Y</button></div><div id="pyGrafik">' + spark(sec.s, 300, 140, 'buyuk ' + (sec.d >= 0 ? 'up' : 'down')) + '</div></div>' : '') +
      '<div class="py-grid">' + p.ozet.map((x) => '<button class="py-k ' + (x.d >= 0 ? 'up' : 'down') + (x.k === piyasaSecili ? ' sec' : '') + '" data-k="' + esc(x.k) + '"><span>' + esc(x.ad) + '</span><b>' + pBicim(x) + '</b>' + degis(x.d) + spark(x.s, 100, 26) + '</button>').join('') + '</div>' + zaman;
  } else {
    const l = piyasaSek === 'altin' ? p.altin : p.doviz;
    g.innerHTML = '<div class="card"><table class="py-tablo"><tr><th>' + (piyasaSek === 'altin' ? 'Altın' : 'Döviz') + '</th><th>Alış</th><th>Satış</th><th>%</th></tr>' + l.map((x) => { const dp = x.sat >= 1000 ? 0 : x.sat >= 10 ? 2 : 4; return '<tr><td>' + esc(x.ad) + '</td><td>' + fmt(x.al, dp) + '</td><td><b>' + fmt(x.sat, dp) + '</b></td><td class="' + (x.d >= 0 ? 'up' : 'down') + '">' + (x.d >= 0 ? '+' : '') + fmt(x.d, 2) + '</td></tr>'; }).join('') + '</table></div>' + zaman;
  }
}
async function pyAralik(r) { // büyük grafikte aralık değiştir (doğrudan Yahoo; ağ engelliyse 1G'de kalır)
  const k = piyasaSecili; if (!k) return;
  $('#pyAralik').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.r === r));
  const sec = PIYASA.ozet.find((x) => x.k === k);
  if (r === '1d') { $('#pyGrafik').innerHTML = spark(sec.s, 300, 140, 'buyuk ' + (sec.d >= 0 ? 'up' : 'down')); return; }
  try {
    const adim = { '5d': '1h', '1mo': '1d', '6mo': '1d', '1y': '1wk' }[r];
    const j = await getJSON('https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(k) + '?range=' + r + '&interval=' + adim, 10);
    const s = j.chart.result[0].indicators.quote[0].close.filter((v) => v != null), dd = (s[s.length - 1] - s[0]) / s[0] * 100;
    $('#pyGrafik').innerHTML = spark(s, 300, 140, 'buyuk ' + (dd >= 0 ? 'up' : 'down')) + '<p class="note">Bu aralıkta ' + (dd >= 0 ? '+' : '') + fmt(dd, 2) + '%</p>';
  } catch (e) { $('#pyGrafik').insertAdjacentHTML('beforeend', '<p class="note">Bu aralık şu an alınamadı (ağ engeli olabilir).</p>'); }
}
function piyasaAc() { $('#piyasaEkran').hidden = false; history.pushState({ piyasa: 1 }, ''); piyasaCiz(); loadMarket(); }
function piyasaKapat(g) { const e = $('#piyasaEkran'); if (e.hidden) return; e.hidden = true; if (g !== false && history.state && history.state.piyasa) history.back(); }
window.addEventListener('popstate', () => piyasaKapat(false));
$('#piyasaAc').onclick = piyasaAc; $('#piyasaTum').onclick = piyasaAc; $('#pyGeri').onclick = () => piyasaKapat();
$('#pySeg').addEventListener('click', (e) => { const b = e.target.closest('button[data-p]'); if (b) { piyasaSek = b.dataset.p; store.set('piyasaSek', piyasaSek); piyasaCiz(); } });
$('#pyIcerik').addEventListener('click', (e) => {
  if (e.target.closest('#pyKapat')) { piyasaSecili = null; piyasaCiz(); return; }
  const r = e.target.closest('#pyAralik button'); if (r) { pyAralik(r.dataset.r); return; }
  const k = e.target.closest('.py-k'); if (k) { piyasaSecili = k.dataset.k; piyasaCiz(); $('#pyIcerik').scrollTop = 0; $('#piyasaEkran').scrollTop = 0; }
});
setInterval(() => { if (!document.hidden) loadMarket(); }, 60000);

/* ================= ŞEHİR GÜNDEMİ: Gaziantep'te olan biten, kategorili ================= */
// Kategori: kelime başında eşleşir ("uyandı" yangın, "kazanıyor" kaza sayılmaz); ilk uyan kazanır
const KB = '(?:^|[^a-zçğıöşü])';
const kr = (s) => new RegExp(KB + '(?:' + s + ')');
const SKAT = [
  ['kesinti', '💡', 'Kesintiler', kr('elektrik kesinti|su kesinti|kesinti|enerji verilemeyecek|elektrik verilemeyecek|su verilemeyecek|gaski|toroslar|tedaş|su arıza|arıza bilgisi|planlı çalışma')],
  ['kaza', '🚗', 'Kaza', kr('kaza(?!n)|kazada|kazası|çarpış|devril|takla|şarampol|zincirleme|motosiklet(?:li)? .{0,20}(?:çarp|devril)|yayaya çarp')],
  ['yangin', '🔥', 'Yangın', kr('yangın|alev(?:ler|lere)|yandı|yanarak|kundak|itfaiye')],
  ['asayis', '🚨', 'Asayiş ve adli', /(?:^|[^a-zçğıöşü])(?:silah|bıçak|kavga|çatışma|cinayet|öldürü|cesed|ceset|yaraland|gözaltı|tutuklan|uyuşturucu|hırsız|gasp|dolandır|firari|cezaevi|asliye ceza|ağır ceza|mahkeme|dava(?:sı|sında)?|saldır|kaçakçı|jasat|narkotik|operasyon)/],
  ['duyuru', '📢', 'Duyurular', kr('belediye|büyükşehir|valilik|kaymakam|duyuru|ihale|yol çalışma|trafiğe kapa|ulaşım|otobüs|tramvay|gaziray|meteoroloji|uyarı|okullar tatil|etkinlik|festival|konser|açılış|hizmete açıl|kura')],
  ['gundem', '📰', 'Şehir gündemi', /./]
];
const ASAYIS_DEGIL = /hastane|ameliyat|tıbbi|sağlığına kavuş|doktor|tedavi/;
let SEHIR = [], SEHIR_ACIK = {};
const mahalleler = () => String(store.get('mahalleler', MAHALLE_VARSAYILAN)).split(',').map((x) => x.trim()).filter(Boolean);
const trKucuk = (t) => t.toLocaleLowerCase('tr');
function sehirKat(t) {
  const k = trKucuk(t);
  for (const c of SKAT) { if (!c[3].test(k)) continue; if (c[0] === 'asayis' && ASAYIS_DEGIL.test(k)) continue; return c; }
  return SKAT[SKAT.length - 1];
}
const ILCELER = ['şahinbey', 'şehitkamil', 'nizip', 'islahiye', 'oğuzeli', 'araban', 'yavuzeli', 'nurdağı', 'karkamış'];
async function loadSehir() {
  if (!$('#sehirKartlar')) return;
  const mah = mahalleler(), kaynak = mah.join(',') === MAHALLE_VARSAYILAN.split(',').map((x) => x.trim()).join(',') ? SEHIR_KAYNAK : sehirKaynak(mah.join(','));
  const all = [], now = Date.now();
  const ek = String(store.get('ekRss', '')).split(/[\s,]+/).filter((u) => /^https?:\/\//.test(u));
  await Promise.all(kaynak.concat(ek).map(async (u) => { try { parseRSS(await getText(u, 10)).forEach((x) => { x.ek = ek.includes(u); x.yerel = YEREL_TAM.includes(u); if (!x.src) x.src = YEREL_AD.find((a) => u.includes(a[0]))?.[1] || ''; all.push(x); }); } catch (e) { /* kaynak geç */ } }));
  if (!all.length && SEHIR.length) return;
  const IL = /adana|adıyaman|afyon|ağrı|amasya|ankara|antalya|artvin|aydın|balıkesir|bilecik|bingöl|bitlis|bolu|burdur|bursa|çanakkale|çankırı|çorum|denizli|diyarbakır|edirne|elazığ|erzincan|erzurum|eskişehir|giresun|gümüşhane|hakkari|hatay|ısparta|mersin|istanbul|izmir|kars|kastamonu|kayseri|kırklareli|kırşehir|kocaeli|konya|kütahya|malatya|manisa|kahramanmaraş|mardin|muğla|muş|nevşehir|niğde|ordu|rize|sakarya|samsun|siirt|sinop|sivas|tekirdağ|tokat|trabzon|tunceli|şanlıurfa|uşak|van|yozgat|zonguldak|aksaray|bayburt|karaman|kırıkkale|batman|şırnak|bartın|ardahan|ığdır|yalova|karabük|kilis|osmaniye|düzce/;
  // Mahalle adı başka illerde ilçe/mahalle adı olabilir (ör. Karataş, Adana): başlıkta Gaziantep/ilçe yoksa ancak "mahallesi" diye geçiyorsa ya da Gaziantep yerel kaynağındansa al
  const YEREL_KAYNAK = /antep|gaziantep|memohaber|olay gazetesi|gzt|kent ?antep|şahinbey|sehitkamil|şehitkamil|gaski|postası|27haber|haber27|güneş gazetesi/i;
  const ilgili = (x) => { const k = trKucuk(x.title); if (/gaziantep|antep/.test(k) || ILCELER.some((i) => k.includes(i))) return true; if (x.yerel) return !IL.test(k) && !SPOR_RE.test(k); if (x.ek) return !IL.test(k); if (IL.test(k)) return false;
    return mah.some((m) => { const mk = trKucuk(m); return k.includes(mk) && (k.includes(mk + ' mahalle') || YEREL_KAYNAK.test(x.src || '')); }); };
  // 1) temizle, sınıflandır
  const tekil = new Set(), items = [];
  for (const x of all.sort((a, b) => b.date - a.date)) {
    if (!(now - x.date < 3 * 864e5) || !ilgili(x) || tekil.has(x.title)) continue; tekil.add(x.title);
    const title = x.title.replace(/\s+[-|–]\s+(Gaziantep[^-|–]*|Son Dakika[^-|–]*)$/i, '').trim();
    const k = trKucuk(title), kat = sehirKat(title)[0];
    const yer = mah.filter((m) => k.includes(trKucuk(m))).concat(ILCELER.filter((i) => k.includes(i)));
    const mahYer = (m) => { const mk = trKucuk(m); return k.includes(mk + ' mahalle') || new RegExp(mk + "['’](da|de|ta|te)(\\b|\\s|$)").test(k) || (x.ek && k.includes(mk)); };
    items.push({ ...x, title, kat, mah: mah.find(mahYer) || '', sahinbey: k.includes('şahinbey'), w: kelimeler(title), yer,
      tur: kat === 'kesinti' ? (/elektrik|enerji|toroslar|tedaş/.test(k) ? 'elektrik' : /su |su$|gaski|su arıza|suyu/.test(k + ' ') ? 'su' : 'diger') : '' });
  }
  // 2) aynı olayı veren haberleri birleştir (en yeni başta kalır); kesintide aynı tür + aynı yer = tek haber, en günceli
  const kume = [];
  for (const it of items) {
    let hedef = null;
    if (it.kat === 'kesinti') hedef = kume.find((c) => c.kat === 'kesinti' && c.tur === it.tur && c.yer.join() === it.yer.join());
    if (!hedef && it.kat !== 'kesinti' && it.w.size >= 2) {
      let bs = 0;
      for (const c of kume) { if (c.kat === 'kesinti') continue; if (c.kat !== it.kat && !(c.kat === 'gundem' || it.kat === 'gundem')) continue; let o = 0; for (const x of it.w) if (c.w.has(x)) o++; const sk = o / Math.min(it.w.size, c.w.size); if (o >= 2 && sk >= 0.5 && sk > bs) { bs = sk; hedef = c; } }
    }
    if (hedef) { hedef.items.push(it); hedef.kaynaklar.add(it.src); for (const x of it.w) hedef.w.add(x); if (!hedef.mah && it.mah) hedef.mah = it.mah; if (hedef.kat === 'gundem' && it.kat !== 'gundem') hedef.kat = it.kat; }
    else kume.push({ ...it, items: [it], kaynaklar: new Set([it.src]), w: new Set(it.w) });
  }
  SEHIR = kume.map((c) => ({ ...c, n: c.kaynaklar.size, id: c.link }));
  altKaydet(SEHIR);
  sehirCiz(); sehirOzetle();
}
// Yaver ile her olaya tek cümlelik özet (birden çok gazetenin başlığından); yoksa başka gazetenin başlığı alıntı olarak
async function sehirOzetle() {
  if (!yaverHazir() && !(await ollamaKontrol())) return;
  const oz = store.get('sehirOzet', {}), son = store.get('sehirOzetT', 0);
  const eksik = SEHIR.filter((c) => !oz[c.id] && c.kat !== 'gundem').slice(0, 15);
  if (!eksik.length || Date.now() - son < 15 * 60000) return;
  store.set('sehirOzetT', Date.now());
  const girdi = eksik.map((c, i) => (i + 1) + '. [' + i + '] ' + c.items.slice(0, 4).map((x) => x.title + ' (' + x.src + ')').join(' | ')).join('\n');
  try {
    const r = await _yaverSor(girdi, { aramasiz: true, sistem: 'Gaziantep yerel haber editörüsün. Her satırda aynı olayı veren gazete başlıkları var. Her olay için başlıklardaki bilgiyi birleştirip TEK cümlelik, tarafsız, sade bir mini özet yaz (en fazla 20 kelime): ne oldu, nerede, sonuç (yaralı, gözaltı, saat, etkilenen mahalle gibi). Başlıklarda olmayan bilgi ekleme. Yalnız JSON dizi döndür: [{"i":0,"o":"özet"}]' });
    const j = JSON.parse(r.t.replace(/^[^[]*/, '').replace(/[^\]]*$/, ''));
    for (const x of j) { const c = eksik[+x.i]; if (c && x.o) oz[c.id] = String(x.o).slice(0, 200); }
    const k = Object.keys(oz); for (const id of k.slice(0, Math.max(0, k.length - 300))) delete oz[id];
    store.set('sehirOzet', oz); sehirCiz();
  } catch (e) { /* sonra tekrar */ }
}
function sehirSatir(c) {
  const oz = store.get('sehirOzet', {})[c.id];
  const alinti = !oz && c.items.find((x) => x.src !== c.src && trKucuk(x.title) !== trKucuk(c.title));
  return '<li><a data-open data-title="' + esc(c.src) + '" href="' + esc(c.link) + '">' + esc(c.title) + '</a>' +
    (oz ? '<p class="oz">' + esc(oz) + '</p>' : alinti ? '<p class="oz">“' + esc(alinti.title) + '” <span>— ' + esc(alinti.src) + '</span></p>' : '') +
    '<div class="s">' + (c.mah ? '<b class="mahb">' + esc(c.mah) + '</b> · ' : '') + esc(ago(c.date)) + ' · ' + esc(c.src) + (c.n > 1 ? ' <span class="nk">+' + (c.n - 1) + ' kaynak</span>' : '') + '</div></li>';
}
function sehirCiz() {
  const box = $('#sehirKartlar'); if (!box) return;
  if (!SEHIR.length) { box.innerHTML = '<div class="card"><p class="note">Şehir haberleri yükleniyor ya da şu an alınamadı.</p></div>'; return; }
  const mahListe = SEHIR.filter((c) => c.mah);
  const kartlar = [['mah', '📍', 'Mahallem', mahListe]].concat(SKAT.map((k) => [k[0], k[1], k[2], SEHIR.filter((c) => c.kat === k[0] && !c.mah)]));
  box.innerHTML = kartlar.filter((k) => k[3].length).map(([id, ik, ad, l]) => {
    const acik = SEHIR_ACIK[id], goster = acik ? l : l.slice(0, id === 'gundem' ? 4 : 3);
    return '<div class="card sk sk-' + id + '"><div class="card-head"><h2>' + ik + ' ' + ad + '</h2><span class="note">' + l.length + ' haber</span></div><ul class="sehir-list">' + goster.map(sehirSatir).join('') + '</ul>' +
      (l.length > goster.length || acik ? '<button class="link sk-tum" data-k="' + id + '">' + (acik ? 'Daha az' : 'Tümü (' + l.length + ') ›') + '</button>' : '') + '</div>';
  }).join('');
  const son = SEHIR.find((c) => !['gundem', 'duyuru'].includes(c.kat) && Date.now() - c.date < 6 * 36e5);
  $('#sehirMini').innerHTML = son ? '<a data-open href="' + esc(son.link) + '">' + SKAT.find((k) => k[0] === son.kat)[1] + ' ' + esc(son.title) + '</a> <span class="note">' + esc(ago(son.date)) + '</span>' : '<span class="note">Son 6 saatte kaza, yangın ya da kesinti haberi yok.</span>';
}
$('#sehirKartlar').addEventListener('click', (e) => { const b = e.target.closest('.sk-tum'); if (b) { SEHIR_ACIK[b.dataset.k] = !SEHIR_ACIK[b.dataset.k]; sehirCiz(); } });
$('#sehirYenile').onclick = () => { for (const u of sehirKaynak(mahalleler().join(','))) { try { ST.removeItem('c:' + u); } catch (e) { /* geç */ } } toast('Şehir haberleri yenileniyor…'); loadSehir(); };

/* ================= NÖBETÇİ ECZANE (Şahinbey öncelikli, Şehitkamil) ================= */
function eczaneParse(html, ilceAd) {
  const ent = (t) => t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n));
  const metin = ent(html.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '\n'));
  const satir = metin.split('\n').map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const tarih = (metin.replace(/\s+/g, ' ').match(/\d{1,2} [A-Za-zÇĞİÖŞÜçğıöşü]+ [A-Za-zÇĞİÖŞÜçğıöşü]+ akşamından [^.]{5,60}? sabahına kadar/) || [])[0] || '';
  const out = []; let cur = null;
  for (let i = 0; i < satir.length; i++) {
    const l = satir[i];
    if (/^[A-Za-zÇĞİÖŞÜçğıöşü0-9 .'&-]{2,45} (Eczanesi|ECZANESİ|ECZANESI|Eczanesİ)$/.test(l) && !/nöbetçi|en yakın|bugün/i.test(l)) { const ad = l === l.toLocaleUpperCase('tr') ? l.toLocaleLowerCase('tr').replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toLocaleUpperCase('tr')) : l; cur = { ad: ad.replace(/\s+/g, ' '), adres: '', tel: '' }; out.push(cur); continue; }
    if (!cur) continue;
    let m = l.match(/^Adres\s*:?\s*(.*)$/i); if (m && !cur.adres) { cur.adres = m[1] || satir[i + 1] || ''; continue; }
    m = l.match(/^Telefon\s*:?\s*(.*)$/i); if (m && !cur.tel) { cur.tel = m[1] || satir[i + 1] || ''; continue; }
    if (!cur.tel && /^0?\s*\(?\d{3}\)?[\s-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/.test(l)) cur.tel = l;
    if (!cur.adres && /(mahalle|cadde|sokak|bulvar|no[:.]|nolu)/i.test(l) && l.length > 12) cur.adres = l;
  }
  const tek = new Map();
  for (const e of out) { if (!e.adres) continue; const k = e.ad.toLocaleLowerCase('tr'); if (!tek.has(k)) tek.set(k, e); }
  // şehir geneli listeden (Habertürk) yalnız bu ilçeyi al
  return { tarih, list: [...tek.values()].filter((e) => !ilceAd || !/(şahinbey|şehitkamil|nizip|islahiye|oğuzeli|araban|yavuzeli|nurdağı|karkamış)/i.test(e.adres) || e.adres.toLocaleLowerCase('tr').includes(ilceAd.toLocaleLowerCase('tr'))) };
}
let ECZ = {}, eczaneIlce = store.get('eczaneIlce', 'sahinbey');
async function loadEczane() {
  if (!$('#eczList')) return;
  await Promise.all(ECZANE_ILCE.map(async ([kod, ad]) => {
    for (const u of eczaneKaynak(kod)) {
      try { const r = eczaneParse(await getText(u, 30), ad); if (r.list.length) { ECZ[kod] = { ...r, kaynak: new URL(u).hostname.replace(/^www\./, '') }; store.set('ecz_' + kod, { ...ECZ[kod], t: Date.now() }); return; } } catch (e) { /* sıradaki site */ }
    }
    const eski = store.get('ecz_' + kod, null); if (eski && Date.now() - eski.t < 20 * 36e5) ECZ[kod] = { ...eski, eski: true };
  }));
  eczaneCiz();
}
function eczaneCiz() {
  $('#eczSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.i === eczaneIlce));
  const d = ECZ[eczaneIlce], mah = mahalleler().map((m) => m.toLocaleLowerCase('tr'));
  if (!d) { $('#eczList').innerHTML = '<li class="empty">Nöbetçi eczane listesi alınamadı. <a data-open href="' + eczaneKaynak(eczaneIlce)[0] + '">Sitede aç ›</a></li>'; $('#eczTarih').textContent = ''; return; }
  const l = d.list.map((e) => ({ ...e, yakin: mah.some((m) => e.adres.toLocaleLowerCase('tr').includes(m)) })).sort((a, b) => b.yakin - a.yakin);
  $('#eczTarih').textContent = (d.tarih || 'Bugünkü nöbet') + ' · ' + d.kaynak + (d.eski ? ' (son alınan liste)' : '');
  const acik = $('#eczList').dataset.acik === '1', goster = acik ? l : l.slice(0, 4);
  $('#eczList').innerHTML = goster.map((e) => { const tel = e.tel.replace(/[^\d+]/g, '');
    return '<li><div><b>' + esc(e.ad) + '</b>' + (e.yakin ? ' <span class="mahb">mahallende</span>' : '') + '<div class="s">' + esc(e.adres) + '</div></div><div class="ecz-tus">' + (tel ? '<a class="btn sm" href="tel:' + esc(tel) + '">📞 Ara</a>' : '') + '<button class="btn sm ghost" data-harita="' + esc(e.ad + ', ' + e.adres + ', Gaziantep') + '">🗺 Yol</button></div></li>'; }).join('') + (l.length > 4 ? '<li class="ecz-tum"><button class="link" data-eczTum>' + (acik ? 'Daha az' : 'Tüm nöbetçiler (' + l.length + ') ›') + '</button></li>' : '');
}
$('#eczSeg').addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (!b) return; eczaneIlce = b.dataset.i; store.set('eczaneIlce', eczaneIlce); eczaneCiz(); });
$('#eczList').addEventListener('click', (e) => { if (e.target.closest('[data-eczTum]')) { const L = $('#eczList'); L.dataset.acik = L.dataset.acik === '1' ? '' : '1'; eczaneCiz(); return; } const b = e.target.closest('[data-harita]'); if (b) openUrl('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.dataset.harita), 'Harita', true); });

/* ================= DEPREM ================= */
let QUAKES = [];
function isoTR(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
async function loadQuakes() {
  const end = new Date(), start = new Date(end.getTime() - 30 * 864e5); // yalnız 4 ve üzeri, son 30 gün
  try {
    const a = await getJSON('https://deprem.afad.gov.tr/apiv2/event/filter?start=' + encodeURIComponent(isoTR(start)) + '&end=' + encodeURIComponent(isoTR(end)) + '&minmag=4&orderby=timedesc&limit=100', 5);
    if (!Array.isArray(a) || !a.length) throw new Error('afad boş');
    QUAKES = a.map((q) => ({ id: 'a' + q.eventID, yer: q.location || [q.district, q.province].filter(Boolean).join(', '), mag: +q.magnitude, derin: +q.depth, lat: +q.latitude, lon: +q.longitude, date: new Date(String(q.date || q.eventDate).replace(' ', 'T')) }));
  } catch (e) {
    try {
      const k = await getJSON('https://api.orhanaydogdu.com.tr/deprem/kandilli/live', 5);
      QUAKES = (k.result || []).map((q) => ({ id: 'k' + (q.earthquake_id || q.date_time), yer: q.title, mag: +q.mag, derin: +q.depth, lat: q.geojson ? q.geojson.coordinates[1] : 0, lon: q.geojson ? q.geojson.coordinates[0] : 0, date: new Date(String(q.date_time || q.date).replace(/\./g, '-').replace(' ', 'T')) }));
      if (!QUAKES.some((q) => q.mag >= 4)) throw new Error('kandilli 4+ yok');
    } catch (e2) {
      try { // USGS (ABD Jeoloji): Türkiye ve çevresi, 4+
        const u = await getJSON('https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=4&minlatitude=34&maxlatitude=43&minlongitude=24&maxlongitude=46&orderby=time&starttime=' + start.toISOString().slice(0, 10), 15);
        QUAKES = (u.features || []).map((f) => ({ id: 'u' + f.id, yer: String(f.properties.place || '').replace(/^\d+ km [NSEW]+ of /, ''), mag: +f.properties.mag, derin: Math.round(f.geometry.coordinates[2]), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], date: new Date(f.properties.time) }));
      } catch (e3) { QUAKES = []; }
    }
  }
  QUAKES = QUAKES.filter((q) => q.mag >= 4 && Date.now() - q.date < 30 * 864e5);
  if (QUAKES.length) store.set('sonDeprem', QUAKES.map((q) => ({ ...q, date: +q.date })));
  else QUAKES = (store.get('sonDeprem', []) || []).map((q) => ({ ...q, date: new Date(q.date) })).filter((q) => Date.now() - q.date < 30 * 864e5);
  QUAKES.forEach((q) => { q.km = Math.round(km(CITY.lat, CITY.lon, q.lat, q.lon)); });
  renderQuakes(); quakeAlert();
}
const qRow = (q) => '<li><div class="mag ' + (q.mag >= 5 ? 'm5' : q.mag >= 4 ? 'm4' : q.mag >= 3 ? 'm3' : '') + '">' + fmt(q.mag, 1) + '</div><div><div>' + esc(q.yer) + '</div><div class="s">' + esc(ago(q.date)) + ' · ' + q.derin + ' km derinlik · ' + CITY.ad + '\'e ' + q.km + ' km</div></div></li>';
function renderQuakes() {
  const only = $('#yakinOnly').checked, list = QUAKES.filter((q) => !only || q.km <= 250);
  $('#quakes').innerHTML = list.length ? list.slice(0, 40).map(qRow).join('') : '<li class="empty">Kayıt yok.</li>';
  const near = QUAKES.filter((q) => q.km <= 250)[0], big = QUAKES.slice().sort((a, b) => b.mag - a.mag)[0];
  $('#depremMini').innerHTML = (near || big) ? '<ul class="quakes">' + [near, big].filter((x, i, s) => x && s.indexOf(x) === i).map(qRow).join('') + '</ul><p class="note">Yalnız 4 ve üzeri depremler. İlki Gaziantep\'e 250 km içindeki son deprem, diğeri son 30 günün en büyüğü.</p>' : '<div class="empty">Son 30 günde 4 ve üzeri deprem yok.</div>';
}
async function quakeAlert() {
  const LN = plug('LocalNotifications'); if (!isNative || !LN || !store.get('quakeNotif', false)) return;
  const seen = store.get('seenQuake', ''), hit = QUAKES.find((q) => q.km <= 250 && q.mag >= 4 && Date.now() - q.date < 6 * 36e5);
  if (hit && hit.id !== seen) {
    store.set('seenQuake', hit.id);
    try { await LN.schedule({ notifications: [{ id: 900000001, title: 'Deprem ' + fmt(hit.mag, 1), body: hit.yer + ' · ' + hit.km + ' km uzakta' }] }); } catch (e) { /* geç */ }
  }
}

/* ================= SOSYAL ================= */
function apps() {
  let l = store.get('apps', null);
  if (l && !store.get('appsWeb1', 0)) { // eski kayıt: WhatsApp dışarı açılıyordu → uygulama içinde WhatsApp Web, BiP eklendi
    l = l.map((a) => /wa\.me/.test(a.url) ? { ...a, url: 'https://web.whatsapp.com', disari: false } : a);
    if (!l.some((a) => /bip\.com/.test(a.url))) { const i = l.findIndex((a) => /whatsapp/.test(a.url)); l.splice(i + 1, 0, { ad: 'BiP', url: 'https://web.bip.com', renk: '#00a3e0', kisa: 'BiP' }); }
    store.set('apps', l); store.set('appsWeb1', 1);
  }
  return l || APPS_DEFAULT.map((a) => ({ ad: a[0], url: a[1], renk: a[2], kisa: a[3] }));
}
let editMode = false;
// Uygulamalar adrese göre gruplanır (kayıtlı eski listeler de doğru gruba düşer)
const APP_GRUP = [
  ['Mesajlaşma ve e-posta', /whatsapp|bip\.com|telegram|mail\.google|outlook|signal/],
  ['Sosyal medya', /instagram|facebook|(^|\.)x\.com|twitter|tiktok|linkedin|nsosyal|threads|reddit/],
  ['Video ve müzik', /youtube|trtdinle|spotify|netflix|twitch|tabii/],
  ['Piyasa ve kripto', /binance|tradingview|btcturk|paribu|investing|coinmarketcap|coingecko|okx|bybit/],
  ['Diğer', /./]
];
const appGrup = (u) => { let h = ''; try { h = new URL(u).hostname; } catch (e) { h = u; } return APP_GRUP.findIndex((g) => g[1].test(h)); };
function renderApps() {
  const list = apps(), gruplar = APP_GRUP.map(() => []);
  list.forEach((a, i) => gruplar[appGrup(a.url)].push('<button class="app" data-i="' + i + '"><span class="ic" style="background:' + esc(a.renk) + '">' + esc(a.kisa) + '</span>' + esc(a.ad) + (editMode ? '<span class="x" data-del="' + i + '">×</span>' : '') + '</button>'));
  gruplar[gruplar.length - 1].push('<button class="app" id="editApps"><span class="ic" style="background:#8a847d">' + (editMode ? '✓' : '✎') + '</span>' + (editMode ? 'Bitti' : 'Düzenle') + '</button>');
  $('#apps').innerHTML = gruplar.map((g, k) => g.length ? '<h3 class="app-grup">' + APP_GRUP[k][0] + '</h3><div class="apps">' + g.join('') + '</div>' : '').join('');
}
// Ana sayfadaki kısayollar (ör. Piyasalar → Binance)
document.addEventListener('click', (e) => { const b = e.target.closest('[data-app]'); if (!b) return; const a = apps().find((x) => x.ad.toLowerCase().replace(/\s/g, '') === b.dataset.app) || APPS_DEFAULT.map((x) => ({ ad: x[0], url: x[1] })).find((x) => x.ad.toLowerCase().replace(/\s/g, '') === b.dataset.app); if (a) uygulamaAc(a); });
// Sürüm 37: telefonda ikon, yüklüyse asıl uygulamayı açar (Instagram, WhatsApp vb. uygulama içi tarayıcıda çoğu zaman çalışmıyor); yüklü değilse web sayfası açılır
const UYG_SEMA = [[/web\.whatsapp|whatsapp\.com/, 'whatsapp://'], [/bip\.com/, 'bip://'], [/telegram\.(org|me)/, 'tg://'], [/mail\.google|gmail/, 'googlegmail://'], [/instagram\.com/, 'instagram://app'], [/facebook\.com/, 'fb://'], [/(^|\/\/|\.)x\.com|twitter\.com/, 'twitter://'], [/tiktok\.com/, 'snssdk1233://'], [/linkedin\.com/, 'linkedin://'], [/youtube\.com/, 'youtube://'], [/binance\.com/, 'bnc://'], [/tradingview\.com/, 'tradingview://']];
function uygulamaAc(a) {
  const sema = isNative && (UYG_SEMA.find((x) => x[0].test(a.url)) || [])[1];
  if (!sema) { openUrl(a.url, a.ad, false, true); return; }
  let gitti = false; const izle = () => { if (document.hidden) gitti = true; };
  document.addEventListener('visibilitychange', izle);
  const AL = plug('AppLauncher');
  if (AL && AL.openUrl) AL.openUrl({ url: sema }).then((r) => { if (r && r.completed) gitti = true; }).catch(() => { try { window.location.href = sema; } catch (e) { /* geç */ } });
  else { try { window.location.href = sema; } catch (e) { /* geç */ } }
  setTimeout(() => { document.removeEventListener('visibilitychange', izle); if (!gitti && !document.hidden) openUrl(a.url, a.ad, false, true); }, 1600);
}
// Sosyal alt sekmeleri: Uygulamalar / YouTube
function sosyalAlt(a) {
  store.set('sosyalAlt', a);
  $('#sosyalSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.so === a));
  document.querySelectorAll('#v-sosyal .so').forEach((d) => { d.hidden = d.dataset.so !== a; });
}
$('#sosyalSeg').addEventListener('click', (e) => { const b = e.target.closest('button[data-so]'); if (b) sosyalAlt(b.dataset.so); });
sosyalAlt(store.get('sosyalAlt', 'uyg'));
$('#apps').addEventListener('click', (e) => {
  if (e.target.closest('#editApps')) { editMode = !editMode; renderApps(); return; }
  const del = e.target.closest('[data-del]');
  if (del) { const l = apps(); l.splice(+del.dataset.del, 1); store.set('apps', l); renderApps(); return; }
  const b = e.target.closest('.app[data-i]'); if (!b || editMode) return;
  const a = apps()[+b.dataset.i]; uygulamaAc(a); // telefonda yüklüyse asıl uygulama açılır
});
$('#addApp').addEventListener('submit', (e) => {
  e.preventDefault(); const f = new FormData(e.target), ad = String(f.get('ad')).trim(), url = String(f.get('url')).trim();
  if (!/^https:\/\//.test(url)) { toast('Adres https:// ile başlamalı'); return; }
  const cols = ['#a90f24', '#1f6feb', '#1f8a4c', '#8e44ad', '#d35400', '#2c3e50'];
  const l = apps(); l.push({ ad, url, renk: cols[l.length % cols.length], kisa: ad.slice(0, 2), disari: false });
  store.set('apps', l); e.target.reset(); renderApps(); toast(ad + ' eklendi');
});

/* ================= AYARLAR ================= */
function initSettings() {
  const s = $('#settings'), n = $('#ezanNotif'), o = $('#ezanOffset'), q = $('#quakeNotif'), st = $('#notifStatus');
  n.checked = store.get('ezanNotif', false); o.value = String(store.get('ezanOffset', 0)); q.checked = store.get('quakeNotif', false);
  st.textContent = isNative ? 'Deprem uyarısı uygulama açıldığında ya da yenilendiğinde kontrol edilir.' : 'Bildirimler yalnızca telefona kurulan uygulamada çalışır.';
  const ask = async () => { const LN = plug('LocalNotifications'); if (!isNative || !LN) return true; try { const p = await LN.requestPermissions(); return p.display === 'granted'; } catch (e) { return false; } };
  n.onchange = async () => { if (n.checked && !(await ask())) { n.checked = false; toast('Bildirim izni verilmedi'); } store.set('ezanNotif', n.checked); schedulePrayerNotifs(); if (n.checked) toast('Ezan bildirimleri açık'); };
  o.onchange = () => { store.set('ezanOffset', +o.value); schedulePrayerNotifs(); };
  q.onchange = async () => { if (q.checked && !(await ask())) { q.checked = false; } store.set('quakeNotif', q.checked); };
  $('#openSettings').onclick = () => { s.hidden = false; };
  $('#closeSettings').onclick = () => { s.hidden = true; };
  $('#closeSettingsX').onclick = () => { s.hidden = true; };
  $('#ayarNav').addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  s.onclick = (e) => { if (e.target === s) s.hidden = true; };
}


/* ================= HAVA: 90 DAKİKA (15 dk adım) ================= */
async function loadNowcast() {
  const CITY = WCITY(); // seçili hava şehri
  const el = $('#nowc'); if (!el) return;
  try {
    const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + CITY.lat + '&longitude=' + CITY.lon + '&minutely_15=temperature_2m,precipitation,weather_code,is_day&forecast_minutely_15=12&past_minutely_15=1&timezone=Europe%2FIstanbul';
    const m = await getJSON(u, 20), q = m.minutely_15; if (!q || !q.time) return;
    const simdi = Date.now(); let i0 = 0;
    for (let i = 0; i < q.time.length; i++) if (new Date(q.time[i]).getTime() <= simdi) i0 = i;
    const sec = [0, 2, 4, 6].map((k) => i0 + k).filter((i) => i < q.time.length);
    if (!sec.length) return;
    const yagis = q.precipitation.slice(i0, i0 + 7).reduce((a, b) => a + (b || 0), 0);
    // Yer kaplamasın: yalnız yağış beklenirse tek satır uyarı (kullanıcı isteği, 12.2026)
    el.innerHTML = yagis >= 0.1 ? '<div class="nowc-h">☔ Önümüzdeki 90 dakikada yağış bekleniyor (' + yagis.toFixed(1) + ' mm)</div>' : '';
  } catch (e) { el.innerHTML = ''; }
}

/* ================= HAVA: MODEL KARŞILAŞTIRMASI ================= */
const MODELS = [['ecmwf_ifs025', 'ECMWF'], ['icon_seamless', 'ICON'], ['gfs_seamless', 'GFS']];
async function loadModels() {
  const CITY = WCITY(); // seçili hava şehri
  const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + CITY.lat + '&longitude=' + CITY.lon + '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Europe%2FIstanbul&forecast_days=7&models=' + MODELS.map((m) => m[0]).join(',');
  try {
    const d = (await getJSON(u, 60)).daily;
    const v = (k, m, i) => { const x = d[k + '_' + m]; return x ? x[i] : null; };
    let html = '<tr><th>Gün</th>' + MODELS.map((m) => '<th>' + m[1] + '</th>').join('') + '<th>Güven</th></tr>';
    d.time.forEach((t, i) => {
      const maxs = MODELS.map((m) => v('temperature_2m_max', m[0], i)).filter((x) => x != null);
      const spread = maxs.length ? Math.max(...maxs) - Math.min(...maxs) : 99;
      const g = spread <= 2 ? ['ok', 'Yüksek'] : spread <= 4 ? ['mid', 'Orta'] : ['low', 'Düşük'];
      html += '<tr><td>' + (i ? GUN[new Date(t + 'T12:00').getDay()] : 'Bugün') + '</td>' + MODELS.map((m) => {
        const a = v('temperature_2m_max', m[0], i), b = v('temperature_2m_min', m[0], i), r = v('precipitation_sum', m[0], i);
        return '<td>' + (a == null ? '–' : Math.round(a) + '° / ' + Math.round(b) + '°' + (r >= 0.5 ? ' · ' + fmt(r, 1) : '')) + '</td>';
      }).join('') + '<td class="' + g[0] + '">' + g[1] + '</td></tr>';
    });
    $('#models').innerHTML = html;
  } catch (e) { $('#models').innerHTML = '<tr><td>Model verisi yüklenemedi.</td></tr>'; }
}

/* ================= KUR'AN VE HADİS ================= */
const AYET_SAY = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const SURE = 'Fâtiha,Bakara,Âl-i İmrân,Nisâ,Mâide,En\'âm,A\'râf,Enfâl,Tevbe,Yûnus,Hûd,Yûsuf,Ra\'d,İbrâhîm,Hicr,Nahl,İsrâ,Kehf,Meryem,Tâhâ,Enbiyâ,Hac,Mü\'minûn,Nûr,Furkân,Şuarâ,Neml,Kasas,Ankebût,Rûm,Lokmân,Secde,Ahzâb,Sebe\',Fâtır,Yâsîn,Sâffât,Sâd,Zümer,Mü\'min,Fussilet,Şûrâ,Zuhruf,Duhân,Câsiye,Ahkâf,Muhammed,Fetih,Hucurât,Kâf,Zâriyât,Tûr,Necm,Kamer,Rahmân,Vâkıa,Hadîd,Mücâdele,Haşr,Mümtehine,Saf,Cuma,Münâfikûn,Teğâbün,Talâk,Tahrîm,Mülk,Kalem,Hâkka,Meâric,Nûh,Cin,Müzzemmil,Müddessir,Kıyâme,İnsân,Mürselât,Nebe\',Nâziât,Abese,Tekvîr,İnfitâr,Mutaffifîn,İnşikâk,Bürûc,Târık,A\'lâ,Gâşiye,Fecr,Beled,Şems,Leyl,Duhâ,İnşirâh,Tîn,Alak,Kadr,Beyyine,Zilzâl,Âdiyât,Kâria,Tekâsür,Asr,Hümeze,Fîl,Kureyş,Mâûn,Kevser,Kâfirûn,Nasr,Tebbet,İhlâs,Felak,Nâs'.split(',');
const QAPI = 'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/';
const HAPI = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/tur-nawawi/';
const HADIS_SAY = 42;
let kpos = store.get('kuranPos', { s: 1, a: 1 }), hpos = store.get('hadisPos', 1);
const toplamOnce = (s) => AYET_SAY.slice(0, s - 1).reduce((x, y) => x + y, 0);
async function showAyet() {
  const meal = store.get('dinMeal', 'tur-diyanetisleri');
  $('#kuranPos').textContent = SURE[kpos.s - 1] + ' ' + kpos.a + ' · %' + fmt((toplamOnce(kpos.s) + kpos.a) / 6236 * 100, 1);
  $('#kuranSure').value = String(kpos.s);
  $('#kuranMealAd').textContent = 'Meal: ' + $('#dinMeal').selectedOptions[0].textContent + '.';
  try {
    const [ar, tr] = await Promise.all([getJSON(QAPI + 'ara-quranuthmanihaf/' + kpos.s + '/' + kpos.a + '.json', 99999), getJSON(QAPI + meal + '/' + kpos.s + '/' + kpos.a + '.json', 99999)]);
    $('#kuranAr').textContent = ar.text; $('#kuranTr').textContent = tr.text;
  } catch (e) { $('#kuranTr').textContent = 'Ayet yüklenemedi. İnternet bağlantısını kontrol et.'; }
}
function ayetGit(d) {
  let { s, a } = kpos; a += d;
  if (a > AYET_SAY[s - 1]) { s = s % 114 + 1; a = 1; }
  if (a < 1) { s = s === 1 ? 114 : s - 1; a = AYET_SAY[s - 1]; }
  kpos = { s, a }; store.set('kuranPos', kpos); showAyet();
}
async function showHadis() {
  $('#hadisPos').textContent = hpos + ' / ' + HADIS_SAY;
  try { const h = await getJSON(HAPI + hpos + '.json', 99999); $('#hadisTr').textContent = (h.hadiths && h.hadiths[0] && h.hadiths[0].text) || ''; }
  catch (e) { $('#hadisTr').textContent = 'Hadis yüklenemedi. İnternet bağlantısını kontrol et.'; }
}
function hadisGit(d) { hpos = ((hpos - 1 + d + HADIS_SAY) % HADIS_SAY) + 1; store.set('hadisPos', hpos); showHadis(); }
$('#kuranSure').innerHTML = SURE.map((n, i) => '<option value="' + (i + 1) + '">' + (i + 1) + '. ' + n + ' (' + AYET_SAY[i] + ')</option>').join('');
$('#kuranSure').onchange = (e) => { kpos = { s: +e.target.value, a: 1 }; store.set('kuranPos', kpos); showAyet(); };
$('#kuranNext').onclick = () => ayetGit(1); $('#kuranPrev').onclick = () => ayetGit(-1);
$('#hadisNext').onclick = () => hadisGit(1); $('#hadisPrev').onclick = () => hadisGit(-1);
$('#kuranCard').addEventListener('dblclick', (e) => { if (!e.target.closest('button,select')) { window.getSelection && window.getSelection().removeAllRanges(); ayetGit(1); } });
$('#hadisCard').addEventListener('dblclick', (e) => { if (!e.target.closest('button,select')) { window.getSelection && window.getSelection().removeAllRanges(); hadisGit(1); } });
let dinTimer = null;
function dinSchedule() { clearInterval(dinTimer); const m = +store.get('dinEvery', 0); if (m) dinTimer = setInterval(() => { ayetGit(1); hadisGit(1); }, m * 60000); }
$('#dinEvery').value = String(store.get('dinEvery', 0)); $('#dinMeal').value = store.get('dinMeal', 'tur-diyanetisleri');
$('#dinEvery').onchange = (e) => { store.set('dinEvery', +e.target.value); dinSchedule(); };
$('#dinMeal').onchange = (e) => { store.set('dinMeal', e.target.value); showAyet(); };
if (SURE.length !== 114) console.error('sure listesi hatalı', SURE.length);
showAyet(); showHadis(); dinSchedule();


/* ================= SPOR: PUAN DURUMU, FİKSTÜR, MAÇLAR (ESPN açık verisi) ================= */
const ESPN = 'https://site.api.espn.com/apis/';
const GS_ID = '432';
const TR_TAKIM = { 'Besiktas': 'Beşiktaş', 'Fenerbahce': 'Fenerbahçe', 'Istanbul Basaksehir': 'Başakşehir', 'Kasimpasa': 'Kasımpaşa', 'Caykur Rizespor': 'Ç. Rizespor', 'Goztepe': 'Göztepe', 'Genclerbirligi': 'Gençlerbirliği', 'Erzurum BB': 'Erzurumspor', 'Eyupspor': 'Eyüpspor', 'Fatih Karagumruk': 'Karagümrük', 'Amed SFK': 'Amedspor', 'Çorum FK': 'Çorum FK', 'Gaziantep FK': 'Gaziantep FK', 'Kayserispor': 'Kayserispor', 'Antalyaspor': 'Antalyaspor', 'Konyaspor': 'Konyaspor', 'Samsunspor': 'Samsunspor', 'Alanyaspor': 'Alanyaspor', 'Kocaelispor': 'Kocaelispor', 'Trabzonspor': 'Trabzonspor', 'Galatasaray': 'Galatasaray', 'Sivasspor': 'Sivasspor', 'Hatayspor': 'Hatayspor', 'Bodrumspor': 'Bodrumspor', 'Adana Demirspor': 'Adana Demirspor', 'Pendikspor': 'Pendikspor', 'Ankaragucu': 'Ankaragücü', 'AEK Athens': 'AEK Atina' };
const takim = (t) => TR_TAKIM[t.displayName] || TR_TAKIM[t.location] || t.shortDisplayName || t.displayName;
const logo = (t) => { const l = (t.logos || [])[0]; const h = (l && l.href) || t.logo || ''; return h ? '<img class="lg" loading="lazy" alt="" src="' + esc(h.replace('/500/', '/500/')) + '" onerror="this.style.visibility=\'hidden\'">' : '<span class="lg"></span>'; };
const LIG_AD = { 'tur.1': 'Süper Lig', 'uefa.champions': 'Şampiyonlar Ligi', 'uefa.europa': 'Avrupa Ligi', 'uefa.europa.conf': 'Konferans Ligi', 'tur.cup': 'Türkiye Kupası', 'tur.super_cup': 'Süper Kupa' };
const skor = (c) => { const s = c.score; return s == null ? '' : typeof s === 'object' ? (s.displayValue != null ? s.displayValue : s.value) : s; };
const gunSaat = (d) => d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', weekday: 'short' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
function macHTML(ev, opt = {}) {
  const c = (ev.competitions || [])[0] || {}, st = (c.status || ev.status || {}).type || {}, d = new Date(ev.date);
  const ev2 = (c.competitors || []).slice().sort((a, b) => (a.homeAway === 'home' ? -1 : 1));
  if (ev2.length < 2) return '';
  const [h, a] = ev2, oynandi = st.state === 'post', canli = st.state === 'in';
  const lig = (ev.league && (LIG_AD[ev.league.slug] || ev.league.shortName)) || opt.lig || '';
  const gsSonuc = oynandi && opt.gs ? (() => { const g = ev2.find((x) => x.id === GS_ID); if (!g) return ''; const o = ev2.find((x) => x !== g); const a1 = +skor(g), a2 = +skor(o); return a1 > a2 ? '<i class="sn g">G</i>' : a1 < a2 ? '<i class="sn m">M</i>' : '<i class="sn b">B</i>'; })() : '';
  const orta = oynandi || canli ? '<b class="sk' + (canli ? ' canli' : '') + '">' + esc(skor(h)) + ' - ' + esc(skor(a)) + '</b>' : '<b class="sk saat">' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</b>';
  const alt = canli ? '<span class="canli">● ' + esc((c.status || {}).displayClock || st.shortDetail || 'Canlı') + '</span>' : esc(d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' })) + (lig ? ' · ' + esc(lig) : '') + (!oynandi && c.venue ? ' · ' + esc(c.venue.fullName) : '');
  return '<li class="mac' + (h.id === GS_ID || a.id === GS_ID ? ' gsmac' : '') + '"><div class="mt"><span class="tk1">' + esc(takim(h.team)) + '</span>' + logo(h.team) + orta + logo(a.team) + '<span class="tk2">' + esc(takim(a.team)) + '</span>' + gsSonuc + '</div><div class="ma">' + alt + '</div></li>';
}
async function loadPuan() {
  const el = $('#puanTablo');
  try {
    const j = await getJSON(ESPN + 'v2/sports/soccer/tur.1/standings', 30);
    const ch = (j.children || [])[0] || {}, en = ((ch.standings || {}).entries || []);
    const st = (e, n) => { const x = (e.stats || []).find((s) => s.name === n); return x ? x.displayValue : ''; };
    en.sort((a, b) => +st(a, 'rank') - +st(b, 'rank'));
    $('#puanSezon').textContent = (ch.abbreviation || '').replace('-', '/');
    el.innerHTML = '<tr><th>#</th><th class="l">Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>Av</th><th>P</th></tr>' + en.map((e, i) => {
      const renk = e.note && e.note.color ? ' style="box-shadow:inset 3px 0 0 ' + esc(e.note.color) + '"' : (i >= en.length - 3 ? ' style="box-shadow:inset 3px 0 0 #c62d2d"' : '');
      return '<tr class="' + (e.team.id === GS_ID ? 'gs' : '') + '"' + renk + '><td>' + st(e, 'rank') + '</td><td class="l">' + logo(e.team) + esc(takim(e.team)) + '</td><td>' + st(e, 'gamesPlayed') + '</td><td>' + st(e, 'wins') + '</td><td>' + st(e, 'ties') + '</td><td>' + st(e, 'losses') + '</td><td>' + st(e, 'pointDifferential') + '</td><td><b>' + st(e, 'points') + '</b></td></tr>';
    }).join('');
  } catch (e) { el.innerHTML = '<tr><td class="empty">Puan durumu şu an yüklenemedi.</td></tr>'; }
}
async function gsMaclar() {
  const [sonraki, gecmis] = await Promise.all([
    getJSON(ESPN + 'site/v2/sports/soccer/all/teams/' + GS_ID + '/schedule?fixture=true', 30).then((j) => j.events || []).catch(() => null),
    getJSON(ESPN + 'site/v2/sports/soccer/all/teams/' + GS_ID + '/schedule', 30).then((j) => (j.events || []).filter((e) => (((e.competitions || [])[0] || {}).status || {}).type && e.competitions[0].status.type.state === 'post')).catch(() => null)
  ]);
  return { sonraki, gecmis };
}
// Lig araları: iki maç arasında 12 günden uzun boşluk = ara. 20 Aralık – 15 Ocak'a denk geliyorsa devre arası, değilse milli maç arası
const ARA_GUN = 12;
const araTuru = (a, b) => { for (let t = Math.min(a, b); t <= Math.max(a, b); t += 864e5) { const d = new Date(t), m = d.getMonth(), g = d.getDate(); if ((m === 11 && g >= 20) || (m === 0 && g <= 15)) return 'Devre arası'; } return 'Milli maç arası'; };
const tarihKisa = (t) => new Date(t).toLocaleDateString('tr', { day: 'numeric', month: 'long' });
function araSerit(t1, t2) { const a = Math.min(t1, t2), b = Math.max(t1, t2); return '<li class="ara-serit">⏸ ' + araTuru(a, b) + ' · ' + tarihKisa(a + 864e5) + ' – ' + tarihKisa(b - 864e5) + ' · ' + Math.round((b - a) / 864e5) + ' gün maç yok</li>'; }
function macListesiAralarla(l, opt) {
  let h = '';
  l.forEach((e, i) => { if (i) { const t0 = Date.parse(l[i - 1].date), t1 = Date.parse(e.date); if (Math.abs(t1 - t0) > ARA_GUN * 864e5) h += araSerit(t0, t1); } h += macHTML(e, opt); });
  return h;
}
async function loadFikstur() {
  const { sonraki, gecmis } = await gsMaclar();
  const ilk = sonraki && sonraki[0] && Date.parse(sonraki[0].date);
  $('#gsSonraki').innerHTML = sonraki ? ((ilk && ilk - Date.now() > ARA_GUN * 864e5 ? araSerit(Date.now(), ilk) : '') + macListesiAralarla(sonraki.slice(0, 8), { gs: 1 }) || '<li class="empty">Planlanmış maç yok.</li>') : '<li class="empty">Fikstür yüklenemedi.</li>';
  $('#gsSonuc').innerHTML = gecmis ? (macListesiAralarla(gecmis.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8), { gs: 1 }) || '<li class="empty">Henüz maç yok.</li>') : '<li class="empty">Sonuçlar yüklenemedi.</li>';
}
async function gsSiradaki() { // ana sayfadaki Galatasaray kartı: sıradaki maç + geri sayım
  const el = $('#gsSiradaki'); if (!el) return;
  try {
    const j = await getJSON(ESPN + 'site/v2/sports/soccer/all/teams/' + GS_ID + '/schedule?fixture=true', 30);
    const ev = (j.events || [])[0]; if (!ev) { el.innerHTML = ''; return; }
    const kalan = new Date(ev.date) - Date.now(), g = Math.floor(kalan / 864e5), sa = Math.floor(kalan / 36e5) % 24;
    el.innerHTML = '<ul class="maclar tek">' + macHTML(ev, { gs: 1 }) + '</ul><p class="geri">' + (kalan > 0 ? (g ? g + ' gün ' : '') + sa + ' saat sonra' : 'Maç başladı') + '</p>';
  } catch (e) { el.innerHTML = ''; }
}
let ligT = null;
// Maçlar: solda geçen haftanın sonuçları (tıkla = özet), sağda bu haftanın maçları (bot listesi + ESPN canlı skor)
async function loadLigMaclar() {
  const sol = $('#ligGecen'), el = $('#ligMaclar');
  let oz = null;
  try { oz = JSON.parse(await getText(VERI_URL + 'ozet.json', 15)); } catch (e) { /* yalnız ESPN */ }
  // Sol: en son oynanan hafta
  if (sol) {
    const l = (oz && oz.liste) || [];
    const g = l.length ? l[0].grup : '';
    const hafta = l.filter((x) => x.grup === g);
    $('#ligGecenBaslik').textContent = g ? 'Geçen hafta · ' + g : 'Geçen hafta';
    sol.innerHTML = hafta.length ? hafta.map((x) => '<li class="oz-mac' + (/galatasaray/i.test(x.ev + x.dep) ? ' gs' : '') + '" data-ozet="' + esc(x.url || '') + '" data-ev="' + esc(x.ev) + '" data-dep="' + esc(x.dep) + '" data-tarih="' + esc(x.macTarih || '') + '" data-hafta="' + esc(x.hafta || '') + '" data-kupa="" title="Tıkla: özeti izle"><span class="t ev">' + esc(x.ev) + '</span><b class="skor">' + (x.eg == null ? 'vs' : x.eg + ' - ' + x.dg) + '</b><span class="t dep">' + esc(x.dep) + '</span></li>').join('') : '<li class="empty">Sonuçlar alınamadı.</li>';
  }
  // Sağ: bu haftanın maçları
  const bot = new Map(((oz && oz.gelecek) || []).map((e) => [e.id, e]));
  let canli = [];
  try { const j = await getJSON(ESPN + 'site/v2/sports/soccer/tur.1/scoreboard', 1); canli = j.events || []; } catch (e) { /* ağ ESPN'i engelliyorsa bot listesi yeter */ }
  for (const e of canli) bot.set(e.id, e); // canlı skor bot kaydının üstüne
  const ev = [...bot.values()].filter((e) => Date.parse(e.date) > Date.now() - 4 * 36e5 || (((e.competitions || [])[0] || {}).status || {}).type?.state === 'in').sort((a, b) => new Date(a.date) - new Date(b.date));
  if (!ev.length && !canli.length && !oz) { el.innerHTML = '<li class="empty">Maçlar yüklenemedi.</li>'; return; }
  const sonHafta = oz && oz.liste && oz.liste[0] && oz.liste[0].hafta;
  $('#ligBuBaslik').textContent = 'Bu hafta' + (sonHafta ? ' · ' + (sonHafta + 1) + '. hafta' : '');
  el.innerHTML = macListesiAralarla(ev, { lig: 'Süper Lig' }) || '<li class="ara-serit">⏸ Bu hafta Süper Lig maçı yok · ' + araTuru(Date.now(), Date.now() + 7 * 864e5) + '</li>';
  clearTimeout(ligT); if (ev.some((e) => (((e.competitions || [])[0] || {}).status || {}).type?.state === 'in')) ligT = setTimeout(() => { if (store.get('sporAlt', 'haber') === 'maclar') loadLigMaclar(); }, 60000);
}
/* Sürüm 37: Süper Lig maç özetleri (beIN Sports'un özet sayfasındaki bağlantılardan sade sonuç listesi; çift tık = özet) */
const OZET_SAYFA = 'https://www.beinsports.com.tr/mac-ozetleri-goller/super-lig';
const TAKIM_AD = { galatasaray: 'Galatasaray', fenerbahce: 'Fenerbahçe', besiktas: 'Beşiktaş', trabzonspor: 'Trabzonspor', basaksehir: 'Başakşehir', 'rams-basaksehir': 'Başakşehir', kasimpasa: 'Kasımpaşa', goztepe: 'Göztepe', samsunspor: 'Samsunspor', kocaelispor: 'Kocaelispor', eyupspor: 'Eyüpspor', alanyaspor: 'Alanyaspor', antalyaspor: 'Antalyaspor', 'gaziantep-fk': 'Gaziantep FK', gaziantep: 'Gaziantep FK', kayserispor: 'Kayserispor', konyaspor: 'Konyaspor', rizespor: 'Rizespor', 'caykur-rizespor': 'Rizespor', genclerbirligi: 'Gençlerbirliği', karagumruk: 'Karagümrük', 'fatih-karagumruk': 'Karagümrük', corumspor: 'Çorum FK', 'corum-fk': 'Çorum FK', sivasspor: 'Sivasspor', hatayspor: 'Hatayspor', bodrumspor: 'Bodrum FK', 'bodrum-fk': 'Bodrum FK', amedspor: 'Amedspor', erzurumspor: 'Erzurumspor', 'erzurumspor-fk': 'Erzurumspor', adanaspor: 'Adanaspor', pendikspor: 'Pendikspor', istanbulspor: 'İstanbulspor', boluspor: 'Boluspor', manisaspor: 'Manisa FK', 'manisa-fk': 'Manisa FK', bandirmaspor: 'Bandırmaspor', keciorengucu: 'Keçiörengücü', igdir: 'Iğdır FK', 'igdir-fk': 'Iğdır FK', sakaryaspor: 'Sakaryaspor', esenler: 'Esenler Erokspor', 'esenler-erokspor': 'Esenler Erokspor', vanspor: 'Vanspor' };
const takimAd = (sl) => TAKIM_AD[sl] || sl.split('-').map((w) => w.charAt(0).toLocaleUpperCase('tr') + w.slice(1)).join(' ');
const OZET_KANAL = ['@beINSPORTSTürkiye', '@beINSPORTSTurkiye', '@beinsportsturkiye'];
const OZET_KANAL_ID = { id: 'UCPe9vNjHF1kEExT5kHwc7aw', ad: 'beIN SPORTS Türkiye' }; // sabit: kanal adı çözülemese de çalışsın
async function ozetYouTube() {
  let c = store.get('ozetKanal2', null) || OZET_KANAL_ID;
  if (!c) { for (const h of OZET_KANAL) { try { c = await ytResolve(h); store.set('ozetKanal', c); break; } catch (e) { /* sıradaki */ } } }
  if (!c) return [];
  const x = new DOMParser().parseFromString(await getText('https://www.youtube.com/feeds/videos.xml?channel_id=' + c.id, 20, { bellek: true }), 'text/xml');
  const l = [];
  for (const e of x.getElementsByTagName('entry')) {
    const g = (t) => (e.getElementsByTagName(t)[0] || {}), t = (g('title').textContent || '').trim(), k = t.toLocaleLowerCase('tr');
    if (/highlights/.test(k) || !/özet|ozet/.test(k)) continue; // uluslararası 'Highlights' videoları Türkiye'de engelli
    if (/1\. lig|premier|bundesliga|ligue|la liga|serie a|şampiyonlar|avrupa ligi|konferans|basketbol|nba|euroleague/.test(k)) continue;
    const temiz = t.replace(/\s*[|│].*$/, '').replace(/\s*-?\s*highlights\s*\/?\s*(özet|ozet)?.*$/i, '').replace(/\s*-?\s*maç özeti.*$/i, '').replace(/\s*\((?!\s*\d{1,2}\s*-\s*\d{1,2}\s*\))[^)]*\)\s*$/, '').replace(/\(\s*(\d{1,2})\s*-\s*(\d{1,2})\s*\)/, ' $1-$2 ').replace(/\s+/g, ' ').trim();
    const m = temiz.match(/^(.+?)\s+(\d{1,2})\s*-\s*(\d{1,2})\s+(.+)$/) || temiz.match(/^(.+?)\s+-\s+(.+)$/);
    if (!m) continue;
    const hf = (t.match(/(\d{1,2})\.\s*hafta/i) || [])[1];
    const skorlu = m.length === 5;
    l.push({ url: 'https://www.youtube.com/watch?v=' + g('yt:videoId').textContent, hafta: hf ? +hf : 0, ev: (skorlu ? m[1] : m[1]).trim(), eg: skorlu ? +m[2] : null, dg: skorlu ? +m[3] : null, dep: (skorlu ? m[4] : m[2]).trim(), tarih: new Date(g('published').textContent) });
  }
  return l;
}
const OZET_LIG = [['superlig', 'Süper Lig'], ['avrupaTr', 'Avrupa · Türk takımları'], ['realmadrid', 'Real Madrid'], ['avrupaTum', 'Tüm Avrupa maçları']];
function ozetSegCiz(secim) {
  const s = $('#ozetSeg'); if (!s) return;
  s.innerHTML = OZET_LIG.map((o) => '<button data-oz="' + o[0] + '"' + (o[0] === secim ? ' class="on"' : '') + '>' + o[1] + '</button>').join('');
  const h = $('#ozetBaslik'); if (h) h.textContent = (OZET_LIG.find((o) => o[0] === secim) || OZET_LIG[0])[1] + ' · maç özetleri';
}
document.addEventListener('click', (e) => { const b = e.target.closest('#ozetSeg button[data-oz]'); if (!b) return; store.set('ozetLig', b.dataset.oz); $('#ozetListe').innerHTML = ''; loadOzetler(); });
const KUPA_KISA = { 'Şampiyonlar Ligi': 'ŞL', 'Avrupa Ligi': 'AL', 'Konferans Ligi': 'KL', 'La Liga': 'LaLiga', 'Kral Kupası': 'Kupa' };
function ozetCiz(el, l, not) {
  const kupaGoster = l.some((x) => x.kupa);
  const gruplar = [...new Set(l.map((x) => x.grup))];
  el.innerHTML = gruplar.map((g) => '<h3 class="oz-hafta">' + esc(g) + '</h3><ul class="maclar oz-list">' + l.filter((x) => x.grup === g).map((x) => {
    const gs = /galatasaray/i.test(x.ev + x.dep), vurgu = gs ? ' gs' : x.rm ? ' rm' : x.tr && kupaGoster ? ' trk' : '';
    return '<li class="oz-mac' + vurgu + '" data-ozet="' + esc(x.url || '') + '" data-ev="' + esc(x.ev) + '" data-dep="' + esc(x.dep) + '" data-tarih="' + esc(x.macTarih || '') + '" data-hafta="' + esc(x.hafta || '') + '" data-kupa="' + esc(x.kupa || '') + '" title="Tıkla: özeti izle">' + '<span class="t ev">' + (kupaGoster && x.kupa ? '<small class="oz-kupa" title="' + esc(x.kupa) + '">' + esc(KUPA_KISA[x.kupa] || x.kupa) + '</small>' : '') + esc(x.ev) + '</span><b class="skor">' + (x.eg == null ? 'vs' : x.eg + ' - ' + x.dg) + '</b><span class="t dep">' + esc(x.dep) + '</span></li>';
  }).join('') + '</ul>').join('') + (not ? '<p class="note">' + not + '</p>' : '');
}
async function loadOzetler(zorla) {
  const el0 = $('#ozetListe'); if (!el0) return;
  // 1) Sunucuda (GitHub botu, saatte iki kez) hazırlanan liste: skorlar ESPN'den, videolar beIN SPORTS YouTube'dan
  try {
    if (zorla) { try { store.set('c:' + VERI_URL + 'ozet.json', null); } catch (e) { /* geç */ } }
    if (!el0.querySelector('.oz-list')) el0.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
    const j = JSON.parse(await getText(VERI_URL + 'ozet.json', 15));
    const secim = store.get('ozetLig', 'superlig');
    ozetSegCiz(secim);
    if (secim !== 'superlig') {
      const l = (j.ligler || {})[secim] || [];
      if (l.length) { ozetCiz(el0, l, 'Son güncelleme: ' + new Date(j.zaman).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' }) + ' · Özetler: Avrupa kupaları TRT SPOR, La Liga S Sport'); return; }
      el0.innerHTML = '<p class="note">Bu bölümde son 60 günde oynanmış maç yok.</p>'; return;
    }
    if (j.liste && j.liste.length) { ozetCiz(el0, j.liste.map((x) => Object.assign({ grup: x.hafta ? x.hafta + '. hafta' : 'Son maçlar' }, x)), 'Son güncelleme: ' + new Date(j.zaman).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' })); return; }
  } catch (e) { /* yedek yöntemlere geç */ }
  try {
    const yt = await ozetYouTube();
    if (yt.length) {
      const haftalar = [...new Set(yt.map((x) => x.hafta))].sort((a, b) => b - a);
      el0.innerHTML = haftalar.map((h) => '<h3 class="oz-hafta">' + (h ? h + '. hafta' : 'Son özetler') + '</h3><ul class="maclar oz-list">' + yt.filter((x) => x.hafta === h).map((x) => {
        const gs = /galatasaray/i.test(x.ev + x.dep);
        return '<li class="oz-mac' + (gs ? ' gs' : '') + '" data-ozet="' + esc(x.url) + '" title="Çift tıkla: özeti izle"><span class="t ev">' + esc(x.ev) + '</span><b class="skor">' + (x.eg == null ? 'vs' : x.eg + ' - ' + x.dg) + '</b><span class="t dep">' + esc(x.dep) + '</span></li>';
      }).join('') + '</ul>').join('') + '<p class="note">Kaynak: beIN SPORTS Türkiye YouTube kanalı</p>';
      return;
    }
  } catch (e) { /* beIN sitesine geç */ }
  return loadOzetlerSite(zorla);
}
async function loadOzetlerSite(zorla) {
  const el = $('#ozetListe'); if (!el) return;
  if (zorla) { try { ST.removeItem('c:' + OZET_SAYFA); } catch (e) { /* geç */ } }
  el.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
  try {
    const html = (await getText(OZET_SAYFA, 30)).replace(/\\u002F/gi, '/').replace(/\\\//g, '/');
    const re = /\/mac-ozetleri-goller\/super-lig\/ozet\/(\d{4}-\d{4})\/(\d{1,2})\/([a-z0-9-]+?)-(\d{1,2})-(\d{1,2})-([a-z0-9-]+?)-mac-ozeti/g;
    const gor = new Set(), l = []; let m;
    while ((m = re.exec(html))) { const yol = m[0]; if (gor.has(yol)) continue; gor.add(yol); l.push({ url: 'https://www.beinsports.com.tr' + yol, sezon: m[1], hafta: +m[2], ev: takimAd(m[3]), eg: +m[4], dg: +m[5], dep: takimAd(m[6]) }); }
    if (!l.length) throw new Error('bos');
    const haftalar = [...new Set(l.map((x) => x.hafta))].sort((a, b) => b - a);
    el.innerHTML = haftalar.map((h) => '<h3 class="oz-hafta">' + h + '. hafta</h3><ul class="maclar oz-list">' + l.filter((x) => x.hafta === h).map((x) => {
      const gs = /galatasaray/i.test(x.ev + x.dep);
      return '<li class="oz-mac' + (gs ? ' gs' : '') + '" data-ozet="' + esc(x.url) + '" title="Çift tıkla: özeti izle"><span class="t ev">' + esc(x.ev) + '</span><b class="skor">' + x.eg + ' - ' + x.dg + '</b><span class="t dep">' + esc(x.dep) + '</span></li>';
    }).join('') + '</ul>').join('');
  } catch (e) {
    el.innerHTML = '<p class="note">Özet listesi şu an alınamadı.</p><button class="btn sm" id="ozetSite">beIN Sports özet sayfasını aç</button>';
  }
}
// Videosu listede olmayan maç: beIN SPORTS Türkiye özetini cihazdan (Türkiye'den) ara; bulunamazsa YouTube aramasını aç
const takimK = (x) => String(x).toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i' })[c]).replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w && !['fk', 'sk', 'as', 'jk', 'sf', 'istanbul', 'caykur', 'rams', 'fatih', 'kulubu', 'real', 'fc', 'cf', 'cd', 'ud', 'rcd', 'ac', 'sc', 'club', 'afc'].includes(w))[0] || '';
// YouTube arama sonucundan (JSON ya da sayfa) video kimliği + başlık çiftleri
function ytAdaylar(metin) {
  metin = metin.replace(/\\x([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))); // bazen ytInitialData kaçışlı metin olarak gelir
  const l = [];
  for (const re of [/"videoRenderer":\{"videoId":"([\w-]{11})"[\s\S]{0,4000}?"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/g, /"contentId":"([\w-]{11})"[\s\S]{0,4000}?"title":\{"content":"((?:[^"\\]|\\.)*)"/g]) {
    let m; while ((m = re.exec(metin))) { const kim = (metin.slice(re.lastIndex, re.lastIndex + 3000).match(/"(?:ownerText|longBylineText)":\{"runs":\[\{"text":"([^"]+)"/) || [])[1] || ''; l.push({ id: m[1], t: m[2].replace(/\\u0026/g, '&').replace(/\\"/g, '"'), kim }); }
  }
  return l;
}
// Sezon: Temmuz'dan itibaren yeni sezon (ör. 2026/27)
const sezonOf = (t) => { const d = t ? new Date(t) : new Date(); const y = d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1; return [y, (y + 1) % 100]; };
// Avrupa kupaları (TRT SPOR) ve La Liga / Kral Kupası (S Sport): yalnız resmi yayıncının özeti
const KUPA_YAYINCI = { 'Şampiyonlar Ligi': /^trt spor$/i, 'Avrupa Ligi': /^trt spor$/i, 'Konferans Ligi': /^trt spor$/i, 'La Liga': /^s sport$/i, 'Kral Kupası': /^s sport$/i };
async function kupaOzetBul(ev, dep, tarih, kupa) {
  const [sy, sk] = sezonOf(tarih), k = 'ozBulK:' + sy + ':' + kupa + ':' + takimK(ev) + '|' + takimK(dep), c = store.get(k, null);
  if (c) return c;
  const laliga = /la liga|kral/i.test(kupa);
  const q = laliga ? ev + ' - ' + dep + ' maç özeti LaLiga ' + sy + '/' + String(sk).padStart(2, '0') + ' S Sport' : kupa + ' ' + ev + ' - ' + dep + ' özet TRT SPOR';
  const a = takimK(ev).slice(0, 4), b = takimK(dep).slice(0, 4), yay = KUPA_YAYINCI[kupa] || /^(trt spor|s sport)$/i;
  try {
    let metin = '';
    if (!WEB) { const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 10000); const r = await fetch('https://www.youtube.com/youtubei/v1/search?prettyPrint=false', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: '2.20241201.01.00', hl: 'tr', gl: 'TR' } }, query: q }) }); clearTimeout(tm); metin = r.ok ? await r.text() : ''; }
    if (!metin) metin = await getText('https://www.youtube.com/results?hl=tr&gl=TR&search_query=' + encodeURIComponent(q), 60, { bellek: true });
    let yedek = null;
    for (const v of ytAdaylar(metin)) {
      if (v.kim && !yay.test(v.kim.trim())) continue;
      const tk = v.t.toLocaleLowerCase('tr'); if (!/özet|ozet/.test(tk) || /canlı|maç sonu/.test(tk)) continue;
      const sz = tk.match(/(20\d\d)\s*[\/-]\s*(\d{2,4})/); if (sz && +sz[1] !== sy) continue;
      const govde = v.t.replace(/^[^|]*\|\s*/, '').replace(/\s*\((?:özet|ozet)\)\s*$/i, '').replace(/\s*-\s*maç özeti.*$/i, '');
      const p = govde.split(/\s+-\s+/), x = takimK(p[0] || '').slice(0, 4), y = takimK(p[1] || '').slice(0, 4);
      const puan = (x === a ? 1 : 0) + (y === b ? 1 : 0);
      if (puan === 2) { const u = 'https://www.youtube.com/watch?v=' + v.id; store.set(k, u); return u; }
      if (puan === 1 && !yedek && v.kim) yedek = v;
    }
    if (yedek) return 'https://www.youtube.com/watch?v=' + yedek.id;
  } catch (e) { /* aramayı aç */ }
  return null;
}
async function ozetBul(ev, dep, tarih, hafta) {
  const [sy, sk] = sezonOf(tarih);
  const k = 'ozBul2:' + sy + ':' + takimK(ev) + '|' + takimK(dep), c = store.get(k, null);
  if (c) return c;
  const q = ev + ' - ' + dep + ' ' + (hafta ? hafta + '. ' : '') + 'hafta maç özeti ' + sy + '/' + String(sk).padStart(2, '0') + ' beIN SPORTS Türkiye', a = takimK(ev).slice(0, 5), b = takimK(dep).slice(0, 5);
  const uygun = (l) => {
    let yedek = null;
    for (const v of l) {
      const tk = v.t.toLocaleLowerCase('tr'), parca = v.t.split(/\s+-\s+|\s*\(\d+\s*-\s*\d+\)\s*/);
      const n = takimK(parca[0] || '').slice(0, 5), n2 = takimK(String(parca[1] || '').split('|')[0]).slice(0, 5);
      if (/highlights/.test(tk) || !/hafta\s*maç\s*özet/.test(tk) || n !== a || n2 !== b) continue;
      const sz = tk.match(/(20\d\d)\s*[\/-]\s*(\d{2,4})/); if (sz && +sz[1] !== sy) continue; // başka sezonun özeti
      const hf = (tk.match(/(\d{1,2})\.\s*hafta/) || [])[1]; if (hafta && hf && +hf !== +hafta) { yedek = yedek || v; continue; }
      return 'https://www.youtube.com/watch?v=' + v.id;
    }
    return yedek ? 'https://www.youtube.com/watch?v=' + yedek.id : null;
  };
  const kaynaklar = [];
  // 1) YouTube'un kendi arama servisi (JSON). Bilgisayar ve telefon uygulamasında çalışır (tarayıcıda CORS engeli var).
  if (!WEB) kaynaklar.push(async () => {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 10000);
    const r = await fetch('https://www.youtube.com/youtubei/v1/search?prettyPrint=false', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: '2.20241201.01.00', hl: 'tr', gl: 'TR' } }, query: q }) });
    clearTimeout(tm); return r.ok ? r.text() : '';
  });
  // 2) Arama sayfası
  kaynaklar.push(() => getText('https://www.youtube.com/results?hl=tr&gl=TR&search_query=' + encodeURIComponent(q), 60, { bellek: true }));
  for (const f of kaynaklar) {
    try { const u = uygun(ytAdaylar(await f())); if (u) { store.set(k, u); return u; } } catch (e) { /* sıradaki */ }
  }
  return null;
}
// Telefonda/tablette tek dokunuş yeter (çift dokunma iPhone'da ekranı büyütmeye çalışabilir); bilgisayarda çift tık
const DOKUNMATIK = isNative || (window.matchMedia && matchMedia('(pointer: coarse)').matches);
// Maça (takım adlarına) tek tık/dokunuş: özet açılır (oynat düğmesi kaldırıldı, kullanıcı isteği)
document.addEventListener('click', (e) => { const li = e.target.closest('[data-ozet]'); if (li) ozetOynat(li, e); });
async function ozetOynat(li, e) {
  e.preventDefault();
  if (li.dataset.ozet) { openUrl(li.dataset.ozet, 'Maç özeti', false, true); return; }
  toast('Özet aranıyor…');
  const kupa = li.dataset.kupa || '';
  const u = kupa ? await kupaOzetBul(li.dataset.ev, li.dataset.dep, li.dataset.tarih, kupa) : await ozetBul(li.dataset.ev, li.dataset.dep, li.dataset.tarih, li.dataset.hafta);
  if (u) li.dataset.ozet = u;
  const ara = li.dataset.ev + ' ' + li.dataset.dep + (kupa ? ' ' + kupa + ' maç özeti' : ' hafta maç özeti beIN SPORTS Türkiye');
  openUrl(u || 'https://www.youtube.com/results?search_query=' + encodeURIComponent(ara), 'Maç özeti', false, true);
}
document.addEventListener('click', (e) => { if (e.target.closest('#ozetYenile')) loadOzetler(true); else if (e.target.closest('#ozetSite')) openUrl(OZET_SAYFA, 'beIN Sports', false, true); });
const sporYukle = { puan: loadPuan, fikstur: loadFikstur, maclar: loadLigMaclar, ozet: () => loadOzetler(), haber: () => {} };
// Geniş ekran (bilgisayar): Puan ve Maçlar tek ekranda üç sütun (puan | geçen hafta | bu hafta); GS fikstürü iki sütun
const GENIS_SPOR = window.matchMedia && matchMedia('(min-width: 1200px)').matches;
if (GENIS_SPOR) {
  document.documentElement.classList.add('spor-genis');
  const pb = document.querySelector('#sporSeg button[data-sp="puan"]'); if (pb) pb.hidden = true;
  const mb = document.querySelector('#sporSeg button[data-sp="maclar"]'); if (mb) mb.textContent = 'Puan & Maçlar';
  const puanKart = document.querySelector('#v-spor .sp[data-sp="puan"]'), ikili = document.querySelector('#v-spor .sp[data-sp="maclar"] .mac-iki');
  if (puanKart && ikili) { const k = document.createElement('div'); k.className = 'mac-puan'; k.innerHTML = '<h3>Puan durumu <span class="note" id="puanSezon"></span></h3>'; while (puanKart.firstChild) { const c = puanKart.firstChild; if (c.classList && c.classList.contains('card-head')) { puanKart.removeChild(c); continue; } k.appendChild(c); } ikili.insertBefore(k, ikili.firstChild); ikili.classList.add('mac-uc'); puanKart.remove(); }
}
function sporAlt(a) {
  if (GENIS_SPOR && a === 'puan') a = 'maclar';
  store.set('sporAlt', a);
  $('#sporSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.sp === a));
  document.querySelectorAll('#v-spor .sp').forEach((d) => { d.hidden = d.dataset.sp !== a; });
  sporYukle[a]();
  if (GENIS_SPOR && a === 'maclar') loadPuan();
}
$('#sporSeg').addEventListener('click', (e) => { const b = e.target.closest('button[data-sp]'); if (b) sporAlt(b.dataset.sp); });
$('#maclarYenile').onclick = () => { ST.removeItem('c:' + ESPN + 'site/v2/sports/soccer/tur.1/scoreboard'); loadLigMaclar(); };
document.addEventListener('click', (e) => { const g = e.target.closest('#gsSiradaki'); if (g) { go('spor'); sporAlt('fikstur'); } });

/* ================= YOUTUBE: TAKİP ETTİĞİM KANALLAR ================= */
let ytSortBy = store.get('ytSort', 'hiz');
const ytChans = () => store.get('ytChans', []);
const kisaSayi = (n) => n >= 1e6 ? fmt(n / 1e6, 1) + ' Mn' : n >= 1e3 ? fmt(n / 1e3, n >= 1e4 ? 0 : 1) + ' B' : String(n);
async function ytResolve(k) {
  k = k.trim();
  let m = k.match(/(UC[\w-]{22})/); if (m) return { id: m[1], ad: k };
  m = k.match(/@([\w.\-]+)/) || [null, k.replace(/^https?:\/\/(www\.)?youtube\.com\//, '')];
  if (WEB) { try { const kj = JSON.parse(await getText(VERI_URL + 'kanal.json', 720)); const kk = kj[m[1].replace(/^@/, '').toLowerCase()]; if (kk) return kk; } catch (e) { /* vekille dene */ } }
  const html = await getText('https://www.youtube.com/@' + encodeURIComponent(m[1].replace(/^@/, '')), 99999, { bellek: true });
  const id = (html.match(/"channelId":"(UC[\w-]{22})"/) || html.match(/channel\/(UC[\w-]{22})/) || [])[1];
  const ad = ((html.match(/<meta property="og:title" content="([^"]+)"/) || [])[1] || '@' + m[1]).replace(/&amp;/g, '&');
  if (!id) throw new Error('kanal bulunamadı');
  return { id, ad };
}
async function loadYT() {
  const ul = $('#ytList'), ch = ytChans();
  ytChansCiz();
  if (!ch.length) { ul.innerHTML = '<li class="note">' + (store.get('ytBekleyen', []).length ? 'Abone olduğun kanallar ekleniyor…' : 'Henüz kanal yok. Ayarlar → YouTube kanallarım\'dan ekle.') + '</li>'; return; }
  ul.innerHTML = '<li><div class="skeleton"></div></li>';
  const now = Date.now(), all = [];
  await Promise.all(ch.map(async (c) => {
    try {
      const x = new DOMParser().parseFromString(await getText('https://www.youtube.com/feeds/videos.xml?channel_id=' + c.id, 20, { bellek: true }), 'text/xml');
      for (const e of x.getElementsByTagName('entry')) {
        const g = (t) => (e.getElementsByTagName(t)[0] || {});
        const vid = g('yt:videoId').textContent, pub = new Date(g('published').textContent);
        const views = +(g('media:statistics').getAttribute ? g('media:statistics').getAttribute('views') : 0) || 0;
        const saat = Math.max(1, (now - pub) / 36e5);
        if (/\/shorts\//.test(g('link').getAttribute ? g('link').getAttribute('href') : '')) continue;
        all.push({ vid, t: g('title').textContent, kanal: c.ad, pub, views, hiz: views / saat });
      }
    } catch (e) { /* kanal okunamadı */ }
  }));
  const recent = all.filter((v) => now - v.pub < 14 * 864e5);
  const list = (ytSortBy === 'yeni' ? all.sort((a, b) => b.pub - a.pub) : ytSortBy === 'cok' ? recent.sort((a, b) => b.views - a.views) : recent.sort((a, b) => b.hiz - a.hiz)).slice(0, 25);
  const top = list.length ? Math.max(...list.map((v) => v.hiz)) : 0;
  ul.innerHTML = list.length ? list.map((v) => '<li><a data-open data-title="YouTube" href="https://www.youtube.com/watch?v=' + esc(v.vid) + '"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + esc(v.vid) + '/mqdefault.jpg"><div><div class="t">' + esc(v.t) + '</div><div class="s">' + esc(v.kanal) + ' · ' + kisaSayi(v.views) + ' izlenme · ' + esc(ago(v.pub)) + '</div><div class="s' + (v.hiz >= top * 0.5 && v.hiz > 50 ? ' hot' : '') + '">saatte ' + kisaSayi(Math.round(v.hiz)) + ' izlenme</div></div></a></li>').join('') : '<li class="note">Son 14 günde video yok.</li>';
  $('#ytNote').textContent = ch.length + ' kanal · "Hızla yükselen": yayınlandığından beri saatte aldığı izlenmeye göre (son 14 gün).';
}
$('#ytSort').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; ytSortBy = b.dataset.s; store.set('ytSort', ytSortBy); $('#ytSort').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); loadYT(); });
$('#ytSort').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x.dataset.s === ytSortBy));
$('#ytAdd').addEventListener('submit', async (e) => {
  e.preventDefault(); const k = new FormData(e.target).get('k'); toast('Kanal aranıyor…');
  try { const c = await ytResolve(String(k)); const l = ytChans(); if (!l.some((x) => x.id === c.id)) { l.push(c); store.set('ytChans', l); } e.target.reset(); toast(c.ad + ' eklendi'); loadYT(); }
  catch (err) { toast('Kanal bulunamadı. @kanaladi ya da kanal linkini dene.'); }
});
function ytChansCiz() {
  const el = $('#ytChans'); if (!el) return;
  const l = ytChans(), bek = store.get('ytBekleyen', []);
  el.innerHTML = (l.map((c, i) => '<span>' + esc(c.ad) + '<button data-del="' + i + '" aria-label="' + esc(c.ad) + ' kaldır">×</button></span>').join('') + (bek.length ? '<span class="bek">' + bek.length + ' kanal ekleniyor…</span>' : '')) || '<span class="bek">Henüz kanal yok.</span>';
}
$('#ytChans').addEventListener('click', (e) => { const d = e.target.closest('[data-del]'); if (!d) return; const l = ytChans(); const c = l.splice(+d.dataset.del, 1)[0]; store.set('ytChans', l); toast(c.ad + ' kaldırıldı'); loadYT(); });
$('#ytDuzenle').onclick = () => { $('#settings').hidden = false; setTimeout(() => $('#a-youtube').scrollIntoView({ block: 'start' }), 60); };
// Adem'in YouTube abonelikleri (3 Aralık 2026 ekran görüntülerinden); ilk açılışta arka planda kanal kimlikleri bulunur
const YT_ABONE = ['aydinsule1', 'SavasKurtbaba', 'ridvankevrek', 'expertengineering340', 'MucizeDoktor', 'Fuzulev', 'OrhanUslu27', 'scalpertolga', 'teacherrakibe770', 'caylakkriptocu', 'ÇokGüzelHareketler', 'KriptonGezegeni', 'Ekoanalizz', 'matrikstrader', 'tarihocan', 'borsadanhisse', 'GoldenBayTourOfficial', 'furkanozbekyt', 'CoinMuhendisi', 'cryptokemal', 'Matcihaci', 'emredereyt', 'finanscıbaba', 'BesteNazSüllü', 'CilginProfesor', 'Wolfman_00', 'ahirgenclik', 'FilmHayaleti', 'ForexTURKEY', 'burakbozdagofficial', 'mehmetilgar9497', 'emirusahin', 'aksuevren', 'KivancOzbilgic', 'XOXBorsa', 'Mamiproo', 'KriptoLevo', 'erdalerdogan_7', 'dogancakirli', 'FİNANSVEBORSA', 'By.YesilbaG', 'izzetemmi5602', 'BGulkara', 'MesutCevik', 'dolubatarya', 'DogukanLive', 'MyTeciTv', 'otomobildunyası', 'teknikkariyer', 'mahsunkaraca'];
if (!store.get('ytTohum1', false)) { store.set('ytTohum1', true); const var0 = new Set(ytChans().map((c) => (c.h || '').toLowerCase())); store.set('ytBekleyen', YT_ABONE.filter((h) => !var0.has(h.toLowerCase()))); }
let ytTohumCalisiyor = false;
async function ytTohumla() { // 3'er 3'er çözer, her 6 kanalda listeyi yeniler; yarıda kalırsa sonraki açılışta devam eder
  if (ytTohumCalisiyor) return; ytTohumCalisiyor = true;
  let say = 0;
  while (store.get('ytBekleyen', []).length) {
    const grup = store.get('ytBekleyen', []).slice(0, 3);
    await Promise.all(grup.map(async (h) => {
      try { const c = await ytResolve('@' + h); c.h = h; const l = ytChans(); if (!l.some((x) => x.id === c.id)) { l.push(c); store.set('ytChans', l); } } catch (e) { /* bulunamadı, geç */ }
    }));
    store.set('ytBekleyen', store.get('ytBekleyen', []).filter((h) => !grup.includes(h)));
    ytChansCiz(); if ((say += grup.length) % 6 === 0) loadYT();
  }
  ytTohumCalisiyor = false; loadYT();
}
$('#ytSubs').onclick = () => openUrl('https://www.youtube.com/feed/subscriptions', 'YouTube');
loadYT(); if (store.get('ytBekleyen', []).length) setTimeout(ytTohumla, 4000);


/* ================= BİLGİSAYARI TELEFONLA AÇ ================= */
const RELAY = 'https://ntfy.sh/';
const pcs = () => store.get('pcs', []);
const fromB64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
async function hmacHex(keyB64u, msg) {
  const k = await crypto.subtle.importKey('raw', fromB64u(keyB64u), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, '0')).join('');
}
function renderPcs() {
  const l = pcs();
  $('#pcList').innerHTML = l.length ? 'Eşleşen bilgisayarlar: ' + l.map((p, i) => esc(p.ad || 'Bilgisayar') + ' <a href="#" data-pcdel="' + i + '">(kaldır)</a>').join(', ') : 'Henüz eşleşen bilgisayar yok. Bilgisayarda Ayarlar → Telefonla kilit → Telefonla eşleştir.';
}
$('#pcList').addEventListener('click', (e) => { const a = e.target.closest('[data-pcdel]'); if (!a) return; e.preventDefault(); const l = pcs(); l.splice(+a.dataset.pcdel, 1); store.set('pcs', l); renderPcs(); });
function ayarPaketi() {
  const AYAR = ['ytChans', 'ytSort', 'dinMeal', 'dinEvery', 'kuranPos', 'hadisPos', 'haberSel', 'sporSel', 'apps', 'vhIds', 'radioFav', 'yaverNot', 'mahalleler'];
  const paket = {}; AYAR.forEach((k) => { const v = store.get(k, null); if (v != null) paket[k] = v; });
  let json = JSON.stringify(paket); if (json.length > 2400) { delete paket.vhIds; delete paket.apps; }
  return paket; // eşleşme anahtarları ('pcs') ASLA gönderilmez
}
const b64uEnc = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const KOD_SURE = 90; // saniye
// ntfy 4 KB üstünü ek dosyaya çeviriyor; paketi sıkıştırıp küçük tut (k2/w2 = sıkıştırılmış)
async function sikistir(str) {
  try { if (!window.CompressionStream) return null; return new Uint8Array(await new Response(new Blob([str]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); } catch (e) { return null; }
}
async function acSikisik(bytes) { return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); }
async function paketCoz(tur, duz) { return tur.endsWith('2') ? acSikisik(new Uint8Array(duz)) : new TextDecoder().decode(duz); }
async function kodTuret(kod) { // 6 haneli koddan kanal adı + AES anahtarı (PBKDF2)
  const temel = await crypto.subtle.importKey('raw', new TextEncoder().encode(kod), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode('wolf-web-kod-v1'), iterations: 150000, hash: 'SHA-256' }, temel, 384));
  const topic = 'wolfkod-' + Array.from(bits.slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('');
  const key = await crypto.subtle.importKey('raw', bits.slice(16), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  return { topic, key };
}
let kodSayac = null;
async function pcKodVer() {
  const kod = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');
  const box = $('#pcKodBox'); box.hidden = false; $('#pcKodNo').textContent = kod.slice(0, 3) + ' ' + kod.slice(3); $('#pcKodSn').textContent = 'Hazırlanıyor…';
  try {
    const { topic, key } = await kodTuret(kod), iv = crypto.getRandomValues(new Uint8Array(12));
    const paket = ayarPaketi(); paket._t = Date.now();
    const js = JSON.stringify(paket), z = await sikistir(js);
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, z || new TextEncoder().encode(js));
    await fetch(RELAY + topic, { method: 'POST', body: (z ? 'k2:' : 'k:') + b64uEnc(iv) + ':' + b64uEnc(ct) });
    // eşleşmiş bilgisayarlar bu kodla kamerasız açılabilsin
    await Promise.all(pcs().map(async (p) => { try { await fetch(RELAY + p.topic, { method: 'POST', body: 'c:' + await hmacHex(p.k, 'kod:' + kod) }); } catch (e) { /* geç */ } }));
  } catch (e) { $('#pcKodSn').textContent = 'Gönderilemedi, interneti kontrol et'; return; }
  let kalan = KOD_SURE; clearInterval(kodSayac);
  const yaz = () => { $('#pcKodSn').textContent = kalan > 0 ? 'Bilgisayarda bu kodu yaz · ' + kalan + ' sn' : 'Süresi doldu'; if (kalan-- <= 0) { clearInterval(kodSayac); setTimeout(() => { box.hidden = true; }, 1500); } };
  yaz(); kodSayac = setInterval(yaz, 1000);
}
async function handleCode(txt) {
  let d;
  const wu = /^WU1:([\w-]+):([0-9a-f]+):([0-9a-f]+)$/.exec(String(txt).trim()); // kısa kilit açma karekodu
  if (wu) d = { t: 'wolf-unlock', topic: wu[1], sid: wu[2], n: wu[3] };
  else { try { d = JSON.parse(txt); } catch (e) { return false; } }
  if (d.t === 'wolf-pair' && d.topic && d.k) {
    const l = pcs().filter((p) => p.topic !== d.topic); l.push({ topic: d.topic, k: d.k, ad: d.ad || 'Bilgisayar' }); store.set('pcs', l);
    await fetch(RELAY + d.topic, { method: 'POST', body: 'p:' + await hmacHex(d.k, 'pair:' + d.topic) });
    toast((d.ad || 'Bilgisayar') + ' eşleşti'); renderPcs(); return true;
  }
  if (d.t === 'wolf-web' && d.topic && d.sid && d.pk) {
    const paket = ayarPaketi();
    const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveKey']);
    const pagePub = await crypto.subtle.importKey('raw', fromB64u(d.pk), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const aes = await crypto.subtle.deriveKey({ name: 'ECDH', public: pagePub }, kp.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const json = JSON.stringify(paket), z = await sikistir(json);
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, z || new TextEncoder().encode(json));
    const myPub = await crypto.subtle.exportKey('raw', kp.publicKey);
    await fetch(RELAY + d.topic, { method: 'POST', body: (z ? 'w2:' : 'w:') + d.sid + ':' + b64u(myPub) + ':' + b64u(iv) + ':' + b64u(ct) });
    toast('Web portalı açılıyor…'); return true;
  }
  if (d.t === 'wolf-unlock' && d.topic && d.sid && d.n) {
    const p = pcs().find((x) => x.topic === d.topic);
    if (!p) { toast('Bu telefon o bilgisayarla eşleşmemiş. Bilgisayarda şifreyle açıp Ayarlar → Kilit → Başka cihaz ekle ile eşleştir.'); return true; }
    toast('Karekod okundu, ' + (p.ad || 'bilgisayar') + ' açılıyor…');
    const r = await fetch(RELAY + d.topic, { method: 'POST', body: 'u:' + d.sid + ':' + await hmacHex(p.k, d.sid + ':' + d.n) });
    toast(r.ok ? (p.ad || 'Bilgisayar') + ' açıldı ✓' : 'Gönderilemedi (' + r.status + '). İnterneti kontrol et.'); return true;
  }
  return false;
}
let scanStream = null, scanRaf = 0;
function stopScan() { cancelAnimationFrame(scanRaf); if (scanStream) scanStream.getTracks().forEach((t) => t.stop()); scanStream = null; $('#scanner').hidden = true; }
async function startScan() {
  if (!window.jsQR) { toast('Okuyucu yüklenemedi'); return; }
  try { scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 }, advanced: [{ focusMode: 'continuous' }] }, audio: false }); }
  catch (e) { toast('Kamera izni gerekli. Telefon ayarlarından Wolf Portal\'a kamera izni ver.'); return; }
  $('#settings').hidden = true; $('#scanner').hidden = false;
  const v = $('#scanVideo'); v.srcObject = scanStream; await v.play().catch(() => {});
  const c = document.createElement('canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
  let busy = false, tur = 0;
  const BD = ('BarcodeDetector' in window) ? (() => { try { return new window.BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { return null; } })() : null;
  // jsQR denemeleri: orta %55, orta %80, tüm görüntü; farklı çözünürlükler; arada ters renk
  const DENEME = [[0.55, 700], [0.8, 900], [1, 1000], [0.65, 560], [0.8, 700, 'attemptBoth'], [1, 760, 'attemptBoth']];
  const bul = async () => {
    if (BD) { try { const r = await BD.detect(v); if (r && r[0] && r[0].rawValue) return r[0].rawValue; } catch (e) { /* jsQR'a geç */ } }
    const [oran, en, ters] = DENEME[tur++ % DENEME.length], vw = v.videoWidth, vh = v.videoHeight;
    const kenar = oran === 1 ? null : Math.min(vw, vh) * oran;
    const sw = kenar || vw, sh = kenar || vh, sx = (vw - sw) / 2, sy = (vh - sh) / 2;
    const w = Math.round(Math.min(en, sw)), h = Math.round(sh * w / sw); c.width = w; c.height = h;
    ctx.drawImage(v, sx, sy, sw, sh, 0, 0, w, h);
    const code = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: ters || 'dontInvert' });
    return code && code.data;
  };
  let sonUyari = Date.now();
  const tick = async () => {
    if (!scanStream) return;
    if (v.readyState >= 2 && !busy) {
      busy = true;
      const data = await bul();
      if (data) { try { if (await handleCode(data)) { stopScan(); return; } } catch (e) { toast('Gönderilemedi, interneti kontrol et'); } }
      else if (Date.now() - sonUyari > 12000) { sonUyari = Date.now(); $('#scanTip').textContent = 'Okuyamadım: telefonu biraz uzaklaştır, ekran parlaklığını artır. Olmazsa Kapat → "Bilgisayara 6 haneli kod ver".'; }
      busy = false;
    }
    scanRaf = requestAnimationFrame(tick);
  };
  $('#scanTip').textContent = 'Bilgisayardaki karekodu çerçeveye getir';
  tick();
}
if (/[?&]test=1/.test(location.search)) window.__wolfHandleCode = handleCode;
$('#pcScan').onclick = startScan; $('#pcKod').onclick = pcKodVer; $('#scanClose').onclick = stopScan;
renderPcs();


/* ================= TÜRKİYE'DE BU SAAT + GÜN ÖZETİ ================= */
const OZET_KAYNAK = [
  GT('NATION'), 'https://news.google.com/rss?hl=tr&gl=TR&ceid=TR:tr', GN('when:1h Türkiye'),
  'https://www.aa.com.tr/tr/rss/default?cat=guncel', 'https://feeds.bbci.co.uk/turkce/rss.xml',
  'https://www.trthaber.com/manset_articles.rss', 'https://www.ntv.com.tr/gundem.rss',
  'https://www.cnnturk.com/feed/rss/all/news', 'https://www.haberturk.com/rss', 'https://www.hurriyet.com.tr/rss/gundem'
];
const DUR = new Set('ve ile için bir bu da de ki mi mu mı en çok daha olan oldu olarak gibi sonra ne var yok son dakika ilk yeni göre kadar karşı üzere ise ama her şu o diye etti eden edildi açıklama açıkladı'.split(' '));
const kok = (w) => w.slice(0, 6);
function kelimeler(t) { return new Set(t.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !DUR.has(w)).map(kok)); }
function kumele(items, hepsi) {
  const k = [];
  for (const it of items) {
    const w = kelimeler(it.title); if (w.size < 2) { if (hepsi) k.push({ w, items: [it], src: new Set([it.src || it.host]), son: it.date, ilk: it }); continue; }
    let best = null, bs = 0;
    for (const c of k) { let ort = 0; for (const x of w) if (c.w.has(x)) ort++; const sk = ort / Math.min(w.size, c.w.size); if (ort >= 2 && sk > bs) { bs = sk; best = c; } }
    if (best && bs >= 0.45) { best.items.push(it); best.src.add(it.src || it.host); for (const x of w) best.w.add(x); if (it.date > best.son) best.son = it.date; }
    else k.push({ w, items: [it], src: new Set([it.src || it.host]), son: it.date, ilk: it });
  }
  altKaydet(k);
  return k.map((c) => ({ t: c.ilk.title, link: c.ilk.link, src: c.ilk.src || c.ilk.host, n: c.src.size, son: +c.son || 0, img: (c.items.find((x) => x.img) || {}).img || '' })).sort((a, b) => b.n - a.n || b.son - a.son);
}
async function saatOzet() {
  const now = Date.now(), all = [];
  const kaynaklar = WEB && !store.get('vekil', '') && !(await VERI) ? OZET_KAYNAK.slice(0, 3) : OZET_KAYNAK;
  await Promise.all(kaynaklar.map(async (u) => {
    try { const host = new URL(u).hostname.replace(/^www\.|^feeds\./, ''); parseRSS(await getText(u, 8)).forEach((x) => { x.host = host; all.push(x); }); } catch (e) { /* kaynak geç */ }
  }));
  const seen = new Set(), uniq = all.filter((x) => { const k = x.title.toLocaleLowerCase('tr'); if (seen.has(k)) return false; seen.add(k); return true; });
  let pencere = 60, son = uniq.filter((x) => now - x.date < pencere * 60000);
  if (son.length < 12) { pencere = 180; son = uniq.filter((x) => now - x.date < pencere * 60000); }
  const top = kumele(son).slice(0, 5);
  const saat = new Date(); $('#saatBaslik').textContent = "Türkiye'de bu saat · " + pad(saat.getHours()) + ':' + pad(saat.getMinutes());
  $('#saatList').innerHTML = top.length ? top.map((c, i) => '<li>' + (i === 0 && c.img ? '<a data-open data-title="' + esc(c.src) + '" href="' + esc(c.link) + '" class="oimg"><img loading="lazy" alt="" src="' + esc(c.img) + '" onerror="this.parentNode.remove()"></a>' : '') + '<a data-open data-title="' + esc(c.src) + '" href="' + esc(c.link) + '">' + esc(c.t) + '</a><div class="s"><span class="n">' + c.n + '</span>kaynak · ' + esc(ago(new Date(c.son))) + (c.src ? ' · ' + esc(c.src) : '') + '</div></li>').join('') : '<li class="empty">Haberler yüklenemedi.</li>';
  if (top.length) gunEkle(top.slice(0, 3));
}
const gunAnahtar = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
function gunEkle(top) {
  const g = store.get('gunOzet', {}), d = new Date(), gun = gunAnahtar(d), sa = pad(d.getHours()) + ':00';
  g[gun] = g[gun] || {};
  const onceki = new Set(Object.values(g[gun]).flat().map((x) => x.t));
  const yeni = top.filter((x) => !onceki.has(x.t)).map((x) => ({ t: x.t, link: x.link, n: x.n }));
  if (yeni.length || !g[gun][sa]) g[gun][sa] = (g[gun][sa] || []).concat(yeni).slice(0, 4);
  const gunler = Object.keys(g).sort().slice(-7); const g2 = {}; gunler.forEach((k) => { g2[k] = g[k]; });
  store.set('gunOzet', g2); gunCiz();
}
function gunCiz() {
  const g = store.get('gunOzet', {}), bugun = g[gunAnahtar(new Date())] || {};
  const saatler = Object.keys(bugun).sort().reverse().filter((h) => bugun[h].length);
  const say = saatler.reduce((a, h) => a + bugun[h].length, 0);
  $('#gunSay').textContent = say ? say + ' başlık, ' + saatler.length + ' saat' : 'henüz boş';
  $('#gunList').innerHTML = saatler.length ? saatler.map((h) => '<h3>' + h + '</h3><ul>' + bugun[h].map((x) => '<li><a data-open href="' + esc(x.link) + '">' + esc(x.t) + '</a> <span class="note">(' + x.n + ' kaynak)</span></li>').join('') + '</ul>').join('') : '<p class="note">Gün içinde saat saat dolacak.</p>';
}
$('#saatYenile').onclick = () => { for (const u of OZET_KAYNAK) { try { ST.removeItem('c:' + u); } catch (e) { /* geç */ } } saatOzet(); };

/* ================= VİDEO HABER: saat saat, en yeni üstte, kısa özetli + art arda izle ================= */
// Haber kanalları (kanal kimliğiyle; eski @ntv/@cnnturk/@SozcuTelevizyonu adları magazin kanallarına gidiyordu). 12.2026'da denendi.
// Yelpaze: devlet/iktidara yakın + ana akım + muhalif + uluslararası. A Haber kullanıcının isteğiyle yok.
const HABER_KANAL = [
  { ad: 'Gün Özeti', id: 'UCXjEo88xEwWlx9BdoYWeEgQ', ozet: true },
  { ad: 'TRT Haber', id: 'UCBgTP2LOFVPmq15W-RH-WXA' }, { ad: 'NTV', id: 'UC9TDTjbOjFB9jADmPhSAPsw' },
  { ad: 'Habertürk', id: 'UCn6dNfiRE_Xunu7iMyvD7AA' }, { ad: 'Habertürk Shorts', id: 'UCtTiOaItUMyfD2G3PA5eXDg' },
  { ad: 'CNN TÜRK', id: 'UCV6zcRug6Hqp1UX_FdyUeBg' }, { ad: 'Sözcü TV', id: 'UCOulx_rep5O4i9y6AyDqVvw' },
  { ad: 'Halk TV', id: 'UC5avms4sytWlJ5HEpMLNXWg' }, { ad: 'BBC News Türkçe', id: 'UCeMQiXmFNTtN3OHlNJxnnUw' },
  { ad: 'DW Türkçe', id: 'UCpi_jv70749NkAmkdugyiPQ' }
];
// Hazır özet videoları: günün özeti / ana haber bülteni (kanalların kendi hazırladığı toplu özet)
const OZET_VIDEO = /gün(?:ün)? özeti|gun ozeti|gündem özeti|günün haberleri|haber bülteni|ana haber|ana haberi|akşam haberleri|sabah haberleri|bir bakışta|dakikada gündem/i;
const CANLI_VIDEO = /canlı yayın|canlı yayını|#canlı|\bcanli\b|\| canlı|full hd|meclis.*görüşme/i;
let VH = []; // son 24 saatin videoları
// Açıklamadan düz bir özet (Yaver yokken ya da beklerken)
function vhAciklamaOzet(d) {
  const cumle = String(d || '').replace(/https?:\/\/\S+/g, ' ').split(/\n+|(?<=[.!?])\s+/).map((x) => x.trim())
    .filter((x) => x.length > 20 && !/abone|subscribe|takip et|#\w|instagram|twitter|facebook|tiktok|whatsapp|canlı yayın|©|@/i.test(x));
  return (cumle[0] || '').slice(0, 180);
}
async function vhOzetle() { // Yaver (Gemini) ile saatte bir, özetlenmemiş videolara tek cümlelik özet
  if (!yaverHazir() && !(await ollamaKontrol())) return;
  const oz = store.get('vhOzet', {}), son = store.get('vhOzetT', 0);
  const eksik = VH.filter((v) => !oz[v.vid]).slice(0, 20);
  if (!eksik.length || Date.now() - son < 20 * 60000) return;
  store.set('vhOzetT', Date.now());
  const girdi = eksik.map((v, i) => (i + 1) + '. [' + v.vid + '] ' + v.kanal + ' — ' + v.t + '\nAçıklama: ' + String(v.d || '').replace(/https?:\/\/\S+/g, '').slice(0, 500)).join('\n\n');
  try {
    const r = await _yaverSor(girdi, { aramasiz: true, sistem: 'Türkçe haber editörüsün. Her video için başlık ve açıklamaya bakarak haberin gerçekte ne olduğunu anlatan TEK cümlelik, tarafsız, sade bir özet yaz (en fazla 22 kelime). Başlığı tekrar etme; kim, ne, nerede bilgisini ver. Bilgi yetersizse başlığı sadeleştir. Abartı, yorum, emoji yok. Yalnız JSON dizi döndür: [{"id":"video kimliği","o":"özet"}]' });
    const j = JSON.parse(r.t.replace(/^[^[]*/, '').replace(/[^\]]*$/, ''));
    for (const x of j) if (x && x.id && x.o) oz[x.id] = String(x.o).slice(0, 220);
    const k = Object.keys(oz); for (const id of k.slice(0, Math.max(0, k.length - 400))) delete oz[id];
    store.set('vhOzet', oz); vhCiz();
  } catch (e) { /* özet sonra tekrar denenir */ }
}
function vhCiz() {
  const box = $('#vhList'); if (!box) return;
  if (!VH.length) { box.innerHTML = '<p class="note">Video haber yüklenemedi.</p>'; return; }
  const oz = store.get('vhOzet', {}), acik = box.dataset.tum === '1', gruplar = [];
  for (const v of VH) { const h = v.pub.toLocaleDateString('tr-TR', { weekday: 'short' }) + ' ' + String(v.pub.getHours()).padStart(2, '0') + ':00'; let g = gruplar[gruplar.length - 1]; if (!g || g.h !== h) gruplar.push(g = { h, l: [] }); g.l.push(v); }
  let kalan = 8; const goster = acik ? gruplar : gruplar.slice(0, 2).map((g) => { const l = g.l.slice(0, Math.max(0, kalan)); kalan -= l.length; return { h: g.h, l }; }).filter((g) => g.l.length);
  box.innerHTML = goster.map((g) => '<h3 class="vh-saat">' + esc(g.h) + '</h3>' + g.l.map((v) => {
    const o = oz[v.vid] || vhAciklamaOzet(v.d);
    return '<a class="vh-it" data-open data-title="YouTube" href="https://www.youtube.com/' + (v.kisa ? 'shorts/' : 'watch?v=') + esc(v.vid) + '"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + esc(v.vid) + '/mqdefault.jpg"><div><div class="t">' + (v.kisa ? '<span class="k">Kısa</span>' : '') + esc(v.t) + '</div>' + (o ? '<div class="o">' + esc(o) + '</div>' : '') + '<div class="s">' + esc(v.kanal) + ' · ' + esc(ago(v.pub)) + '</div></div></a>';
  }).join('')).join('') + (VH.length > 8 ? '<button class="link vh-tum">' + (acik ? 'Daha az göster' : 'Son 24 saatin tümü (' + VH.length + ' video) ›') + '</button>' : '');
  const hazir = VH.filter((v) => v.ozet && !v.canli).slice(0, 4), hk = $('#vhHazir');
  if (hk) { hk.hidden = !hazir.length; hk.innerHTML = '<h3>📋 Hazır günün özeti</h3>' + hazir.map((v) => '<a class="vh-it" data-open data-title="YouTube" href="https://www.youtube.com/' + (v.kisa ? 'shorts/' : 'watch?v=') + esc(v.vid) + '"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + esc(v.vid) + '/mqdefault.jpg"><div><div class="t">' + esc(v.t) + '</div><div class="note">' + esc(v.kanal) + ' · ' + esc(ago(v.pub)) + '</div></div></a>').join(''); }
  const n = vhBultenListe().length; $('#vhBulten').hidden = n < 2; $('#vhBulten').textContent = '▶ Art arda izle (' + n + ')';
  sabahKart();
}
$('#vhList').addEventListener('click', (e) => { if (e.target.closest('.vh-tum')) { const b = $('#vhList'); b.dataset.tum = b.dataset.tum === '1' ? '' : '1'; vhCiz(); } });
// Art arda izleme listesi: önce kısa videolar, kanallar karışık sırada, en yeni başta (en fazla 30)
function vhBultenListe() {
  const oz = VH.filter((v) => v.ozet && !v.canli).slice(0, 3);
  const kisa = VH.filter((v) => v.kisa && !v.ozet), kaynak = (kisa.length >= 6 ? kisa : VH.filter((v) => !v.canli && !v.ozet)).slice(0, 60);
  const kanallar = {}; for (const v of kaynak) (kanallar[v.kanal] = kanallar[v.kanal] || []).push(v);
  const out = []; const ks = Object.values(kanallar);
  for (let i = 0; out.length < 30 && ks.some((k) => k[i]); i++) for (const k of ks) if (k[i] && out.length < 30) out.push(k[i]);
  return oz.concat(out);
}
function vhBultenAc() {
  const l = vhBultenListe(); if (!l.length) { toast('Şu an video yok'); return; }
  openUrl('https://www.youtube.com/watch_videos?video_ids=' + l.map((v) => v.vid).join(','), 'Video bülten', false, true);
}
// Sabah 05-11 arası ana sayfanın en üstünde "sabah bülteni" kartı
function sabahKart() {
  const k = $('#sabahKart'); if (!k) return; const s = new Date().getHours(), n = vhBultenListe().length;
  k.hidden = !(s >= 5 && s < 11 && n >= 2);
  $('#sabahSay').textContent = n + ' kısa haber videosu art arda oynar; biri bitince sıradaki başlar.';
}
async function videoHaber() {
  const now = Date.now(), all = [];
  await Promise.all(HABER_KANAL.map(async (c) => {
    try {
      const x = new DOMParser().parseFromString(await getText('https://www.youtube.com/feeds/videos.xml?channel_id=' + c.id, 20, { bellek: true }), 'text/xml');
      for (const e of x.getElementsByTagName('entry')) {
        const g = (t) => (e.getElementsByTagName(t)[0] || {});
        const pub = new Date(g('published').textContent); if (now - pub > 864e5) continue;
        const href = g('link').getAttribute ? g('link').getAttribute('href') : '';
        const t = g('title').textContent;
        all.push({ vid: g('yt:videoId').textContent, t, d: g('media:description').textContent || '', kanal: c.ad, pub, kisa: /\/shorts\//.test(href), ozet: !!c.ozet || OZET_VIDEO.test(t), canli: CANLI_VIDEO.test(t) });
      }
    } catch (e) { /* kanal geç */ }
  }));
  if (!all.length && VH.length) return; // ağ yoksa eldekini koru
  all.sort((a, b) => b.pub - a.pub); VH = all; vhCiz(); vhOzetle();
}
// Saat başında (xx:02) yenile; yeni videolar en üste gelir
(function saatBasi() { const d = new Date(), bekle = ((62 - d.getMinutes()) % 60 || 60) * 60000 - d.getSeconds() * 1000; setTimeout(() => { videoHaber(); saatBasi(); }, bekle); })();
gunCiz();


/* ================= WEB SÜRÜMÜ: KAREKOD KAPISI ================= */
if (WEB) {
  $('#pcScan').parentElement.hidden = true; $('#webExit').hidden = false;
  const IDLE = 10 * 60000;
  const cikis = () => { try { sessionStorage.clear(); } catch (e) { /* geç */ } location.reload(); };
  $('#webExit').onclick = cikis;
  let son = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { son = Date.now(); }, { passive: true }));
  /* Sürüm 202612080830: "Bu cihazı hatırla" — ayarlar bu cihazda kullanıcının PIN'iyle şifrelenip saklanır (PIN sitede değil, yalnız cihazda) */
  const CIHAZ = 'wpCihaz';
  const pinAnahtar = async (pin, salt) => crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const cihazOku = () => { try { return JSON.parse(localStorage.getItem(CIHAZ) || 'null'); } catch (e) { return null; } };
  let cihazKey = null, cihazSalt = null;
  const oturumKopya = () => { const o = {}; for (let i = 0; i < sessionStorage.length; i++) { const k = sessionStorage.key(i); if (k && !/^c:/.test(k) && k !== 'wpPinK') o[k] = sessionStorage.getItem(k); } return o; };
  async function cihazKaydet() {
    if (!cihazKey) return;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cihazKey, new TextEncoder().encode(JSON.stringify(oturumKopya())));
    const eski = cihazOku() || {};
    localStorage.setItem(CIHAZ, JSON.stringify({ s: b64uE(cihazSalt), iv: b64uE(iv), ct: b64uE(ct), t: Date.now(), yanlis: 0, v: eski.v || 1 }));
  }
  const b64uE = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  // Ayarlar → Bilgisayar ve web girişi: PIN belirleme
  { const pa = $('#pinAyar'); if (pa) { pa.hidden = false;
      const durum = () => { const c = cihazOku(); $('#pinOto').checked = !!localStorage.getItem('wpOto'); $('#pinDurum').innerHTML = c ? 'Bu cihaz hatırlanıyor' + (localStorage.getItem('wpOto') ? ' (PIN sorulmuyor)' : ' (girişte PIN soruluyor)') + '. Değiştirmek için yeni PIN yazıp kaydet. <a href="#" id="pinSil">Bu cihazı unut</a>' : 'Bu cihaz hatırlanmıyor: her girişte karekod ya da kod istenir.'; const sil = $('#pinSil'); if (sil) sil.onclick = (e) => { e.preventDefault(); localStorage.removeItem(CIHAZ); localStorage.removeItem('wpOto'); sessionStorage.removeItem('wpPinK'); cihazKey = null; durum(); toast('Bu cihaz unutuldu'); }; };
      durum();
      $('#pinKaydet').onclick = async () => {
        const pin = $('#pinYeni').value.trim();
        if (!/^\d{4,12}$/.test(pin)) { toast('PIN 4-12 rakam olmalı'); return; }
        cihazSalt = crypto.getRandomValues(new Uint8Array(16));
        const ham = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: cihazSalt, iterations: 250000, hash: 'SHA-256' }, await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']), 256);
        cihazKey = await crypto.subtle.importKey('raw', ham, 'AES-GCM', false, ['encrypt', 'decrypt']);
        sessionStorage.setItem('wpPinK', JSON.stringify({ s: b64uE(cihazSalt), k: b64uE(ham) }));
        if ($('#pinOto').checked) localStorage.setItem('wpOto', b64uE(ham)); else localStorage.removeItem('wpOto');
        await cihazKaydet(); $('#pinYeni').value = ''; durum();
        toast($('#pinOto').checked ? 'Bu cihaz hatırlandı. Bir daha PIN ya da karekod sorulmayacak.' : 'Bu cihaz hatırlandı. Sonraki girişte yalnız PIN sorulacak.');
      };
  } }
  const SURE = localStorage.getItem('wpOto') && cihazOku() ? 30 * 864e5 : cihazOku() ? 2 * 36e5 : IDLE; // hatırlanan cihazda boşta kilit gevşek
  const ok = store.get('webOk', 0);
  if (ok && Date.now() - ok < SURE) {
    // PIN ile açıldıysa anahtar bu sekmede tutulur; ayarlar her yarım dakikada cihaz kaydına da yazılır
    (async () => { try { const raw = sessionStorage.getItem('wpPinK'); if (raw && cihazOku()) { const j = JSON.parse(raw); cihazSalt = fromB64u(j.s); cihazKey = await crypto.subtle.importKey('raw', fromB64u(j.k), 'AES-GCM', false, ['encrypt', 'decrypt']); } } catch (e) { /* geç */ } })();
    setInterval(() => { if (Date.now() - son > SURE) cikis(); else { store.set('webOk', Date.now()); cihazKaydet().catch(() => {}); } }, 30000);
  } else {
    const gate = $('#webGate'); gate.hidden = false; document.body.style.overflow = 'hidden';
    const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    let poll = null, cd = null;
    // ntfy 4 KB'tan büyük mesajı ek dosyaya çevirir; o zaman içeriği ekten oku
    const metin = async (m) => (m.attachment && m.attachment.url ? (await fetch(m.attachment.url)).text() : String(m.message || ''));
    const agHata = (e) => e instanceof TypeError; // fetch ağa ulaşamadı
    const yeniKod = async () => {
      clearInterval(poll); clearInterval(cd);
      const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']);
      const pub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
      const topic = 'wolfweb-' + b64u(crypto.getRandomValues(new Uint8Array(12))).replace(/[-_]/g, 'x');
      const sid = b64u(crypto.getRandomValues(new Uint8Array(8))).replace(/[-_]/g, 'x');
      const q = qrcode(0, 'L'); q.addData(JSON.stringify({ t: 'wolf-web', topic, sid, pk: pub })); q.make();
      $('#wgQr').innerHTML = q.createSvgTag({ cellSize: 8, margin: 3, scalable: true });
      let kalan = 120; // since sunucu saatine göre (bilgisayar saati yanlış olabilir)
      cd = setInterval(() => { kalan--; $('#wgCount').textContent = kalan > 0 ? 'Kod ' + kalan + ' sn geçerli' : 'Yenileniyor…'; if (kalan <= 0) yeniKod(); }, 1000);
      poll = setInterval(async () => {
        try {
          const lines = (await (await fetch(RELAY + topic + '/json?poll=1&since=' + (125 - kalan + 10) + 's')).text()).split('\n').filter(Boolean);
          for (const l of lines) {
            const m = JSON.parse(l); if (m.event !== 'message') continue;
            const p = (await metin(m)).split(':'); if ((p[0] !== 'w' && p[0] !== 'w2') || p[1] !== sid) continue;
            const phonePub = await crypto.subtle.importKey('raw', fromB64u(p[2]), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
            const aes = await crypto.subtle.deriveKey({ name: 'ECDH', public: phonePub }, kp.privateKey, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
            const json = await paketCoz(p[0], await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64u(p[3]) }, aes, fromB64u(p[4])));
            const paket = JSON.parse(json);
            clearInterval(poll); clearInterval(cd);
            Object.entries(paket).forEach(([k, v]) => store.set(k, v));
            store.set('webOk', Date.now()); location.reload(); return;
          }
        } catch (e) { /* bir sonraki turda tekrar dener */ }
      }, 2000);
    };
    $('#wgNew').onclick = yeniKod; yeniKod();
    const kayit = cihazOku();
    if (kayit) {
      const oto = localStorage.getItem('wpOto');
      if (oto) { (async () => { try {
        const key = await crypto.subtle.importKey('raw', fromB64u(oto), 'AES-GCM', false, ['decrypt']);
        const veri = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64u(kayit.iv) }, key, fromB64u(kayit.ct))));
        clearInterval(poll); clearInterval(cd);
        Object.entries(veri).forEach(([k, v]) => { try { sessionStorage.setItem(k, v); } catch (e) { /* geç */ } });
        sessionStorage.setItem('wpPinK', JSON.stringify({ s: kayit.s, k: oto }));
        store.set('webOk', Date.now()); location.reload();
      } catch (e) { localStorage.removeItem('wpOto'); } })(); }
      $('#wgPin').hidden = false; setTimeout(() => $('#wgPinIn').focus(), 100);
      const pinAc = async () => {
        const pin = $('#wgPinIn').value.trim(), msg = $('#wgPinMsg'); if (!pin) return;
        msg.textContent = 'Açılıyor…'; $('#wgPinAc').disabled = true;
        try {
          const salt = fromB64u(kayit.s), rawKey = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']), 256);
          const key = await crypto.subtle.importKey('raw', rawKey, 'AES-GCM', false, ['decrypt']);
          const veri = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64u(kayit.iv) }, key, fromB64u(kayit.ct))));
          clearInterval(poll); clearInterval(cd);
          Object.entries(veri).forEach(([k, v]) => { try { sessionStorage.setItem(k, v); } catch (e) { /* geç */ } });
          sessionStorage.setItem('wpPinK', JSON.stringify({ s: kayit.s, k: b64u(rawKey) }));
          kayit.yanlis = 0; localStorage.setItem(CIHAZ, JSON.stringify(kayit));
          store.set('webOk', Date.now()); location.reload();
        } catch (e) {
          kayit.yanlis = (kayit.yanlis || 0) + 1;
          if (kayit.yanlis >= 5) { localStorage.removeItem(CIHAZ); msg.textContent = '5 kez yanlış PIN: bu cihazın kaydı silindi. Karekodla gir ve PIN\'i yeniden belirle.'; $('#wgPinIn').disabled = true; }
          else { localStorage.setItem(CIHAZ, JSON.stringify(kayit)); msg.textContent = 'PIN yanlış (' + (5 - kayit.yanlis) + ' hakkın kaldı).'; }
          $('#wgPinIn').value = '';
        }
        $('#wgPinAc').disabled = false;
      };
      $('#wgPinAc').onclick = pinAc;
      $('#wgPinIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') pinAc(); });
      $('#wgPinUnut').onclick = (e) => { e.preventDefault(); if (confirm('Bu cihazdaki kayıtlı ayarlar silinsin mi?')) { localStorage.removeItem(CIHAZ); location.reload(); } };
    }
    const kodGir = async () => {
      const kod = $('#wgKod').value.replace(/\D/g, ''); const msg = $('#wgKodMsg');
      if (kod.length !== 6) { msg.textContent = '6 haneli kodu yaz'; return; }
      msg.textContent = 'Kontrol ediliyor…'; $('#wgKodAc').disabled = true;
      try {
        const { topic, key } = await kodTuret(kod);
        const lines = (await (await fetch(RELAY + topic + '/json?poll=1&since=' + (KOD_SURE + 15) + 's')).text()).split('\n').filter(Boolean);
        for (const l of lines.reverse()) {
          const m = JSON.parse(l); if (m.event !== 'message') continue;
          const p = (await metin(m)).split(':'); if (p[0] !== 'k' && p[0] !== 'k2') continue;
          const paket = JSON.parse(await paketCoz(p[0], await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64u(p[1]) }, key, fromB64u(p[2]))));
          if (!paket._t) continue; // süre kontrolünü since=…s (sunucu saati) yapıyor; bilgisayar saati yanlış olabilir
          delete paket._t; clearInterval(poll); clearInterval(cd);
          Object.entries(paket).forEach(([k, v]) => store.set(k, v));
          store.set('webOk', Date.now()); location.reload(); return;
        }
        msg.textContent = 'Kod yanlış ya da süresi geçti. Telefonda yeni kod al.';
      } catch (e) { msg.textContent = agHata(e) ? 'Bağlantı sunucusuna (ntfy.sh) ulaşılamadı. İnterneti ya da ağ engelini kontrol et.' : 'Kod yanlış ya da süresi geçti. Telefonda yeni kod al.'; }
      $('#wgKodAc').disabled = false;
    };
    $('#wgKodAc').onclick = kodGir;
    $('#wgKod').addEventListener('input', (e) => { const v = e.target.value.replace(/\D/g, '').slice(0, 6); e.target.value = v; if (v.length === 6) kodGir(); });
    $('#wgMisafir').onclick = (e) => { e.preventDefault(); store.set('webOk', Date.now()); store.set('misafir', 1); location.reload(); };
  }
}


/* ================= RADYO VE SESLİ KİTAP (telefon, web, masaüstü portalı) ================= */
const RB = 'https://all.api.radio-browser.info/json/stations/search?hidebroken=true&order=clickcount&reverse=true&limit=60&countrycode=TR';
const RFILT = [['pop', 'Popüler', ''], ['fav', 'Favoriler', null], ['trt', 'TRT', '&name=TRT'], ['haber', 'Haber', '&tag=news'], ['spor', 'Spor', '&tag=sports'], ['dini', 'Dini', '&tag=religious'], ['gaziantep', 'Gaziantep', '&state=Gaziantep']];
const RADIO = { list: [], filter: store.get('rFilt', 'pop'), cur: null };
const rFavs = () => store.get('radioFav', []);
function rFilters() { $('#rFilters').innerHTML = RFILT.map((f) => '<button data-f="' + f[0] + '"' + (RADIO.filter === f[0] ? ' class="on"' : '') + '>' + f[1] + '</button>').join(''); }
async function loadRadio(extra) {
  rFilters();
  const f = RFILT.find((x) => x[0] === RADIO.filter) || RFILT[0];
  if (f[2] === null) { RADIO.list = rFavs(); renderRadio(); return; }
  $('#rList').innerHTML = '<li class="note">Yükleniyor…</li>';
  try {
    const arr = JSON.parse(await getText(RB + f[2] + (extra || ''), 60));
    const seen = new Set();
    RADIO.list = arr.filter((x) => x.url_resolved && (!WEB || /^https:/.test(x.url_resolved)) && !seen.has(x.name.trim().toLowerCase()) && seen.add(x.name.trim().toLowerCase()))
      .map((x) => ({ id: x.stationuuid, ad: x.name.trim(), url: x.url_resolved, logo: x.favicon, etiket: (x.tags || '').split(',').slice(0, 3).join(', '), sehir: x.state || '' }));
    renderRadio();
  } catch (e) { $('#rList').innerHTML = '<li class="note">İstasyon listesi yüklenemedi.</li>'; }
}
function renderRadio() {
  const q = $('#rSearch').value.trim().toLocaleLowerCase('tr'), fv = rFavs().map((x) => x.id);
  const list = RADIO.list.filter((x) => !q || x.ad.toLocaleLowerCase('tr').includes(q));
  $('#rList').innerHTML = list.length ? list.map((x) => '<li data-id="' + esc(x.id) + '"' + (RADIO.cur && RADIO.cur.id === x.id ? ' class="on"' : '') + '><span class="logo2">' + esc(x.ad[0] || '?') + (/^https:/.test(x.logo || '') ? '<img loading="lazy" src="' + esc(x.logo) + '" alt="" onerror="this.remove()">' : '') + '</span><span class="t"><b>' + esc(x.ad) + '</b><small>' + esc([x.sehir, x.etiket].filter(Boolean).join(' · ')) + '</small></span><button class="fav" data-fav="' + esc(x.id) + '" aria-label="Favori">' + (fv.includes(x.id) ? '★' : '☆') + '</button></li>').join('') : '<li class="note">' + (RADIO.filter === 'fav' ? 'Henüz favori yok. Bir istasyonun yıldızına bas.' : 'İstasyon bulunamadı.') + '</li>';
}
$('#rFilters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { RADIO.filter = b.dataset.f; store.set('rFilt', RADIO.filter); loadRadio(); } });
let rT = null;
$('#rSearch').addEventListener('input', () => { renderRadio(); clearTimeout(rT); const q = $('#rSearch').value.trim(); if (q.length >= 3 && RADIO.filter === 'pop') rT = setTimeout(async () => { const keep = $('#rSearch').value; await loadRadio('&name=' + encodeURIComponent(q)); $('#rSearch').value = keep; renderRadio(); }, 600); });
$('#rList').addEventListener('click', (e) => {
  const fb = e.target.closest('[data-fav]');
  if (fb) { const x = RADIO.list.find((s) => s.id === fb.dataset.fav); let l = rFavs(); l = l.some((s) => s.id === x.id) ? l.filter((s) => s.id !== x.id) : l.concat([x]); store.set('radioFav', l); renderRadio(); return; }
  const li = e.target.closest('li[data-id]'); if (li) oynat(RADIO.list.find((s) => s.id === li.dataset.id));
});
const audio = $('#audio');
function oynat(x) {
  RADIO.cur = x;
  audio.src = x.url; audio.play().then(() => { $('#pToggle').textContent = '❚❚'; }).catch(() => toast('Bu yayın şu an açılmadı, başka istasyon dene'));
  $('#pName').textContent = x.ad; $('#player').hidden = false; renderRadio(); if (KITAP.book) renderBooks();
  if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: x.ad, artist: x.kitap ? 'Sesli kitap' : 'Radyo' }); } catch (e) { /* geç */ } }
}
$('#pToggle').onclick = () => { if (audio.paused) { audio.play(); $('#pToggle').textContent = '❚❚'; } else { audio.pause(); $('#pToggle').textContent = '▶'; } };
$('#pClose').onclick = () => { audio.pause(); audio.removeAttribute('src'); audio.load(); RADIO.cur = null; $('#player').hidden = true; renderRadio(); };
audio.addEventListener('error', () => { if (RADIO.cur && audio.getAttribute('src')) toast(RADIO.cur.ad + ' yayınına ulaşılamadı'); });
$('#trtAc').onclick = () => openUrl('https://www.trtdinle.com/radyolar', 'TRT Dinle', false, true);
$('#kTrt').onclick = () => openUrl('https://www.trtdinle.com/sesli-kitaplar', 'TRT Dinle', false, true);

const KITAP = { books: [], book: null };
const LV = 'https://librivox.org/api/feed/audiobooks/?format=json&extended=1&limit=30';
async function loadBooks(q) {
  KITAP.book = null;
  $('#kBody').innerHTML = '<ul class="stations"><li class="note">Yükleniyor…</li></ul>';
  const urls = q ? [LV + '&title=%5E' + encodeURIComponent(q), LV + '&author=%5E' + encodeURIComponent(q)] : [LV + '&language=Turkish', LV];
  const res = await Promise.all(urls.map((u) => getText(u, 720).then((t) => JSON.parse(t)).catch(() => ({ books: [] }))));
  const seen = new Set();
  KITAP.books = res.flatMap((r) => r.books || []).filter((b) => !seen.has(b.id) && seen.add(b.id)).map((b) => ({
    id: b.id, ad: b.title, yazar: (b.authors || []).map((a) => (a.first_name + ' ' + a.last_name).trim()).join(', '), dil: b.language || '',
    bolumler: (b.sections || []).filter((x) => x.listen_url).map((x) => ({ id: 'lv' + x.id, ad: x.title || ('Bölüm ' + x.section_number), url: x.listen_url.replace(/^http:/, 'https:') }))
  })).filter((b) => b.bolumler.length);
  renderBooks();
}
function renderBooks() {
  if (KITAP.book) {
    const b = KITAP.book, pos = store.get('kitapPos', {});
    $('#kBody').innerHTML = '<button class="link" id="kBack">‹ Listeye dön</button><p><b>' + esc(b.ad) + '</b><br><span class="note">' + esc([b.yazar, b.dil].filter(Boolean).join(' · ')) + '</span></p><ul class="stations">' +
      b.bolumler.map((x, i) => '<li data-sec="' + i + '"' + (RADIO.cur && RADIO.cur.id === x.id ? ' class="on"' : '') + '><span class="logo2">' + (i + 1) + '</span><span class="t"><b>' + esc(x.ad) + '</b><small>' + (pos[x.id] ? 'Kaldığın yer: ' + Math.floor(pos[x.id] / 60) + ' dk' : '') + '</small></span></li>').join('') + '</ul>';
    return;
  }
  $('#kBody').innerHTML = '<ul class="stations">' + (KITAP.books.length ? KITAP.books.map((b, i) => '<li data-book="' + i + '"><span class="logo2">' + esc((b.ad || '?')[0]) + '</span><span class="t"><b>' + esc(b.ad) + '</b><small>' + esc([b.yazar, b.dil, b.bolumler.length + ' bölüm'].filter(Boolean).join(' · ')) + '</small></span></li>').join('') : '<li class="note">Kitap bulunamadı. Türkçe sesli kitaplar için "TRT sesli kitaplar"a bas.</li>') + '</ul>';
}
$('#kBody').addEventListener('click', (e) => {
  if (e.target.closest('#kBack')) { KITAP.book = null; renderBooks(); return; }
  const bk = e.target.closest('[data-book]'); if (bk) { KITAP.book = KITAP.books[+bk.dataset.book]; renderBooks(); return; }
  const sc = e.target.closest('[data-sec]'); if (sc) { const x = KITAP.book.bolumler[+sc.dataset.sec]; oynat({ id: x.id, ad: KITAP.book.ad + ' · ' + x.ad, url: x.url, kitap: true }); }
});
let kT = null;
$('#kSearch').addEventListener('input', () => { clearTimeout(kT); const q = $('#kSearch').value.trim(); kT = setTimeout(() => loadBooks(q.length >= 3 ? q : ''), 600); });
audio.addEventListener('loadedmetadata', () => { const c = RADIO.cur; if (c && c.kitap) { const p = store.get('kitapPos', {})[c.id]; if (p && p < audio.duration - 5) audio.currentTime = p; } });
setInterval(() => { const c = RADIO.cur; if (c && c.kitap && !audio.paused) { const p = store.get('kitapPos', {}); p[c.id] = Math.floor(audio.currentTime); store.set('kitapPos', p); } }, 5000);

/* ---- Müzik: türe göre müzik yayınları ---- */
const MFILT = [['pop', 'Türkçe Pop', '&tag=pop'], ['turku', 'Türkü', '&tag=turku'], ['arabesk', 'Arabesk', '&tag=arabesk'], ['tsm', 'Türk Sanat', '&tag=turkish%20classical'], ['rock', 'Rock', '&tag=rock'], ['slow', 'Slow', '&tag=slow'], ['klasik', 'Klasik', '&tag=classical&countrycode='], ['caz', 'Caz', '&tag=jazz&countrycode='], ['lofi', 'Rahatlama', '&tag=lounge&countrycode='], ['cocuk', 'Çocuk', '&tag=kids&countrycode=']];
const MUZIK = { filter: store.get('mFilt', 'pop'), list: [] };
async function loadMuzik() {
  $('#mFilters').innerHTML = MFILT.map((f) => '<button data-f="' + f[0] + '"' + (MUZIK.filter === f[0] ? ' class="on"' : '') + '>' + f[1] + '</button>').join('');
  const f = MFILT.find((x) => x[0] === MUZIK.filter) || MFILT[0];
  $('#mList').innerHTML = '<li class="note">Yükleniyor…</li>';
  try {
    const url = RB.replace('countrycode=TR', '') + f[2] + (f[2].includes('countrycode=') ? '' : '&countrycode=TR');
    const arr = JSON.parse(await getText(url.replace(/&&+/g, '&').replace(/&countrycode=(&|$)/, '$1'), 120)), seen = new Set();
    MUZIK.list = arr.filter((x) => x.url_resolved && (!WEB || /^https:/.test(x.url_resolved)) && !seen.has(x.name.trim().toLowerCase()) && seen.add(x.name.trim().toLowerCase()))
      .slice(0, 40).map((x) => ({ id: x.stationuuid, ad: x.name.trim(), url: x.url_resolved, logo: x.favicon, etiket: (x.tags || '').split(',').slice(0, 3).join(', '), sehir: x.country || '' }));
    $('#mList').innerHTML = MUZIK.list.length ? MUZIK.list.map((x) => '<li data-id="' + esc(x.id) + '"' + (RADIO.cur && RADIO.cur.id === x.id ? ' class="on"' : '') + '><span class="logo2">' + esc(x.ad[0] || '?') + (/^https:/.test(x.logo || '') ? '<img loading="lazy" src="' + esc(x.logo) + '" alt="" onerror="this.remove()">' : '') + '</span><span class="t"><b>' + esc(x.ad) + '</b><small>' + esc([x.sehir, x.etiket].filter(Boolean).join(' · ')) + '</small></span></li>').join('') : '<li class="note">Bu türde yayın bulunamadı.</li>';
  } catch (e) { $('#mList').innerHTML = '<li class="note">Liste yüklenemedi.</li>'; }
}
$('#mFilters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { MUZIK.filter = b.dataset.f; store.set('mFilt', MUZIK.filter); loadMuzik(); } });
$('#mList').addEventListener('click', (e) => { const li = e.target.closest('li[data-id]'); if (li) { oynat(MUZIK.list.find((s) => s.id === li.dataset.id)); $('#mList').querySelectorAll('li').forEach((x) => x.classList.toggle('on', x === li)); } });
$('#mTrt').onclick = () => openUrl('https://www.trtdinle.com/muzik', 'TRT Dinle', false, true);
const dinleYukle = { muzik: () => loadMuzik(), radyo: () => loadRadio(), kitap: () => loadBooks('') }, dinleHazir = {};
function dinleAlt(a) {
  store.set('dinleAlt', a);
  $('#dinleSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.alt === a));
  document.querySelectorAll('#v-dinle .card[data-alt]').forEach((c) => c.classList.toggle('on', c.dataset.alt === a));
  if (!dinleHazir[a]) { dinleHazir[a] = 1; dinleYukle[a](); }
}
$('#dinleSeg').addEventListener('click', (e) => { const b = e.target.closest('button[data-alt]'); if (b) dinleAlt(b.dataset.alt); });
document.addEventListener('click', (e) => { if (e.target.closest('[data-go="dinle"]')) dinleAlt(store.get('dinleAlt', 'muzik')); });


/* ================= YAVER YEREL: bilgisayardaki Ollama (limitsiz, hızlı) + Yaver ses sunucusu ================= */
// Bilgisayarda Ollama çalışıyorsa Yaver onu kullanır: anahtar yok, günlük sınır yok, cevap yazılırken akar.
// Gemini anahtarı varsa yalnız Ollama'ya ulaşılamadığında yedek olarak devreye girer.
// Ses: YAVER_BASLAT.bat ile açılan Yaver sunucusu (port 8765) konuşmayı yazıya çevirir (Whisper) ve doğal Türkçe sesle okur.
const OLLAMA = { ok: null, model: '', t: 0 };
const YSES = { ok: null, dinle: false, konus: false, t: 0 };
const ollamaAdres = () => (store.get('ollamaAdres', '') || (isNative ? '' : 'http://127.0.0.1:11434')).replace(/\/+$/, '');
const yaverSunucu = () => (store.get('yaverSunucu', '') || (isNative ? '' : 'http://127.0.0.1:8765')).replace(/\/+$/, '');
async function zamanliFetch(url, ms, o = {}) { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); try { return await fetch(url, { ...o, signal: c.signal }); } finally { clearTimeout(t); } }
let _ollamaSoz = null;
async function ollamaKontrol(zorla) {
  const a = ollamaAdres(); if (!a) { OLLAMA.ok = false; return false; }
  if (!zorla && OLLAMA.ok !== null && Date.now() - OLLAMA.t < (OLLAMA.ok ? 300000 : 15000)) return OLLAMA.ok;
  if (_ollamaSoz) return _ollamaSoz;
  _ollamaSoz = (async () => {
    try {
      const r = await zamanliFetch(a + '/api/tags', 1500);
      const ad = ((await r.json()).models || []).map((m) => m.name).filter((n) => !/embed/i.test(n));
      const tercih = store.get('ollamaModel', '');
      OLLAMA.model = ad.find((n) => n === tercih) || ad.find((n) => /^yaver(:|$)/.test(n)) || ad.find((n) => /^qwen/.test(n)) || ad[0] || '';
      OLLAMA.ok = !!OLLAMA.model;
    } catch (e) { OLLAMA.ok = false; }
    OLLAMA.t = Date.now(); _ollamaSoz = null; return OLLAMA.ok;
  })();
  return _ollamaSoz;
}
async function yerelSesKontrol(zorla) {
  const a = yaverSunucu(); if (!a) { YSES.ok = false; return false; }
  if (!zorla && YSES.ok !== null && Date.now() - YSES.t < (YSES.ok && YSES.dinle ? 300000 : 15000)) return YSES.ok;
  try { const j = await (await zamanliFetch(a + '/api/durum', 1500)).json(); YSES.ok = true; YSES.dinle = !!j.dinle; YSES.konus = !!j.konus; YSES.dinleDurum = j.dinle_durum || ''; }
  catch (e) { YSES.ok = false; YSES.dinle = false; YSES.konus = false; }
  YSES.t = Date.now(); return YSES.ok;
}
const yaverHazir = () => !!store.get('yaverKey', '') || OLLAMA.ok === true;
const yaverTemizle = (t) => t.replace(/<think>[\s\S]*?(<\/think>|$)/g, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '').replace(/^\s*[*-]\s+/gm, '• ').trim();
async function ollamaSor(soru, opt = {}) {
  const sistem = opt.sistem || yaverBaglam();
  let g = opt.sistem ? [] : yaverGecmis.slice(-13);
  if (g.length && g[g.length - 1].r === 'user') g = g.slice(0, -1); // son soru aşağıda ayrıca ekleniyor
  const mesajlar = [{ role: 'system', content: sistem }].concat(g.map((m) => ({ role: m.r === 'user' ? 'user' : 'assistant', content: m.t })), [{ role: 'user', content: soru }]);
  let r;
  try {
    r = await fetch(ollamaAdres() + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: OLLAMA.model, messages: mesajlar, stream: true, keep_alive: '60m', options: { num_ctx: 8192, temperature: 0.7 } }) });
  } catch (e) { OLLAMA.ok = false; OLLAMA.t = Date.now(); throw new Error('ollama'); }
  if (!r.ok) throw new Error('ollama');
  let t = '';
  const isle = (s) => { s = s.trim(); if (!s) return; let j; try { j = JSON.parse(s); } catch (e) { return; } if (j.error) throw new Error('ollama'); if (j.message && j.message.content) { t += j.message.content; if (opt.parca) opt.parca(yaverTemizle(t)); } };
  if (r.body && r.body.getReader) {
    const ok = r.body.getReader(), dc = new TextDecoder(); let tam = '';
    for (;;) { const { done, value } = await ok.read(); if (done) break; tam += dc.decode(value, { stream: true }); let i; while ((i = tam.indexOf('\n')) >= 0) { isle(tam.slice(0, i)); tam = tam.slice(i + 1); } }
    isle(tam);
  } else (await r.text()).split('\n').forEach(isle);
  t = yaverTemizle(t); if (!t) throw new Error('ollama');
  return { t, kaynak: [], model: OLLAMA.model + ' · bilgisayarda' };
}
/* ---- doğal Türkçe ses: cümle cümle üretip çalar (ilk cümle hemen başlar) ---- */
let sesCalan = null, sesJeton = 0;
function yerelSus() { sesJeton++; if (sesCalan) { const a = sesCalan; sesCalan = null; try { a.pause(); } catch (e) { /* geç */ } if (a._bitir) a._bitir(); } }
function cumleGrupla(t) {
  const c = t.replace(/[*_#>`]/g, '').replace(/https?:\/\/\S+/g, '').replace(/•/g, '').match(/[^.!?…\n]+[.!?…]*/g) || [];
  const g = []; let s = '';
  for (const x of c.map((y) => y.trim()).filter(Boolean)) { if (s && (s + ' ' + x).length > (g.length ? 260 : 120)) { g.push(s); s = x; } else s = s ? s + ' ' + x : x; }
  if (s) g.push(s); return g;
}
async function yerelKonus(t) { // true: okundu · false: ses sunucusu yok, tarayıcı sesine düş
  if (!(await yerelSesKontrol()) || !YSES.konus) return false;
  const jeton = ++sesJeton, gruplar = cumleGrupla(t); if (!gruplar.length) return true;
  const getir = (m) => zamanliFetch(yaverSunucu() + '/api/seslendir', 25000, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ metin: m }) }).then((r) => (r.ok ? r.blob() : null)).catch(() => null);
  let sonraki = getir(gruplar[0]);
  for (let i = 0; i < gruplar.length; i++) {
    const blob = await sonraki; if (jeton !== sesJeton) return true;
    if (!blob) return i > 0;
    if (i + 1 < gruplar.length) sonraki = getir(gruplar[i + 1]);
    const u = URL.createObjectURL(blob), a = new Audio(u); sesCalan = a;
    await new Promise((res) => { a._bitir = res; a.onended = a.onerror = () => res(); a.play().catch(() => res()); });
    URL.revokeObjectURL(u); if (sesCalan === a) sesCalan = null; if (jeton !== sesJeton) return true;
  }
  return true;
}
/* ---- mikrofon: konuşmayı kaydeder, susunca (1,2 sn) Yaver sunucusunda yazıya çevirir ---- */
let kayitBitir = null;
async function kayitAl(cozerken) {
  let akis;
  try { akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { toast('Mikrofona erişilemedi. Mikrofon takılı mı?'); return ''; }
  const ctx = new (window.AudioContext || window.webkitAudioContext)(), an = ctx.createAnalyser(); an.fftSize = 1024;
  ctx.createMediaStreamSource(akis).connect(an);
  const buf = new Float32Array(an.fftSize), parc = [];
  const rec = new MediaRecorder(akis, MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? { mimeType: 'audio/webm;codecs=opus' } : undefined);
  rec.ondataavailable = (e) => { if (e.data && e.data.size) parc.push(e.data); }; rec.start(250);
  let konustu = false, iptal = false, sessizBas = 0, ortam = 0, ornek = 0; const bas = Date.now();
  await new Promise((res) => {
    let bitti = false; const son = () => { if (!bitti) { bitti = true; res(); } };
    sohbetIptal = () => { iptal = true; son(); }; kayitBitir = son;
    const tik = () => {
      if (bitti) return;
      an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
      const rms = Math.sqrt(s / buf.length), now = Date.now();
      if (now - bas < 350) { ortam += rms; ornek++; return setTimeout(tik, 50); } // ortam gürültüsünü ölç
      const esik = Math.max(0.012, (ortam / Math.max(1, ornek)) * 2.8);
      if (rms > esik) { konustu = true; sessizBas = 0; } else if (konustu) { if (!sessizBas) sessizBas = now; else if (now - sessizBas > 1200) return son(); }
      if ((!konustu && now - bas > 9000) || now - bas > 45000) return son();
      setTimeout(tik, 50);
    };
    tik();
  });
  sohbetIptal = null; kayitBitir = null;
  await new Promise((r) => { rec.onstop = r; try { rec.stop(); } catch (e) { r(); } });
  akis.getTracks().forEach((x) => x.stop()); try { ctx.close(); } catch (e) { /* geç */ }
  if (!konustu || iptal || !parc.length) return '';
  if (cozerken) cozerken();
  try {
    const r = await zamanliFetch(yaverSunucu() + '/api/dinle', 90000, { method: 'POST', headers: { 'Content-Type': 'audio/webm' }, body: new Blob(parc, { type: 'audio/webm' }) });
    const j = await r.json(); return (j.metin || '').trim();
  } catch (e) { return ''; }
}
ollamaKontrol(); yerelSesKontrol();

/* ================= YAVER: Gemini (ücretsiz katman) ile sohbet eden kişisel asistan ================= */
// Model sırası: Gemini Flash → Flash-Lite → Gemma. Ücretsiz katmanda Flash'ın günlük hakkı az (≈20), Gemma'nınki çok yüksek;
// biri dolunca otomatik sonrakine geçilir. Anahtarın gerçekte hangi modelleri açtığı Google'dan bir kez sorulur (günde bir).
const YAVER_MODELLER = ['gemini-flash-latest', 'gemini-flash-lite-latest'];
const YAVER_URL = 'https://generativelanguage.googleapis.com/v1beta/models/';
let yaverGecmis = store.get('yaverGecmis', []); // [{r:'user'|'model', t:'...'}]
const metin = (sel, n = 900) => { const el = $(sel); return el ? el.innerText.replace(/\n{2,}/g, '\n').trim().slice(0, n) : ''; };
// Günlük kota Pasifik gece yarısı yenilenir (Türkiye kışın 11:00 = 08:00 UTC).
function kotaYenilenme() { const d = new Date(); d.setUTCHours(8, 0, 0, 0); if (d <= new Date()) d.setUTCDate(d.getUTCDate() + 1); return +d; }
const yaverDolu = () => { const o = store.get('yaverDolu', {}), now = Date.now(), y = {}; for (const k in o) if (o[k] > now) y[k] = o[k]; return y; };
function yaverDoluYaz(model, sure) { const o = yaverDolu(); o[model] = sure || kotaYenilenme(); store.set('yaverDolu', o); }
function yaverSay() { const g = new Date().toDateString(), s = store.get('yaverSayac', {}); const n = s.g === g ? s.n + 1 : 1; store.set('yaverSayac', { g, n }); }
async function yaverModeller(key) {
  const c = store.get('yaverModelListe', null);
  if (c && c.key === key.slice(-6) && Date.now() - c.t < 864e5 && c.m.length) return c.m;
  let m = YAVER_MODELLER.slice();
  try {
    const r = await fetch(YAVER_URL + '?pageSize=200', { headers: { 'x-goog-api-key': key } });
    if (r.ok) {
      const ad = ((await r.json()).models || []).filter((x) => (x.supportedGenerationMethods || []).includes('generateContent')).map((x) => x.name.replace(/^models\//, ''))
        .filter((n) => !/image|tts|audio|live|embed|vision|robotics|computer|native|thinking|exp|learnlm|aqa|veo|imagen|nano/i.test(n));
      const flash = ad.filter((n) => /^gemini-.*flash(?!-lite)/.test(n) && !/latest/.test(n)).sort().reverse().slice(0, 2);
      const lite = ad.filter((n) => /^gemini-.*flash-lite/.test(n) && !/latest/.test(n)).sort().reverse().slice(0, 2);
      const boy = (n) => +((n.match(/(\d+)b/) || [])[1] || 0);
      const gemma = ad.filter((n) => /^gemma-/.test(n) && boy(n) >= 4).sort((a, b) => b.localeCompare(a) || boy(b) - boy(a)).slice(0, 3);
      m = [...new Set(m.filter((n) => ad.includes(n)).concat(flash, lite, gemma))];
      if (!m.length) m = YAVER_MODELLER.slice();
      store.set('yaverModelListe', { key: key.slice(-6), t: Date.now(), m });
    }
  } catch (e) { /* listeyi alamazsak sabit sırayla dene */ }
  return m;
}
// 429 ayrıntısı: günlük mü, dakikalık mı, bu model ücretsizde hiç yok mu (limit 0)?
function kotaNe(j) {
  const det = ((j.error || {}).details) || [], msg = (j.error || {}).message || '';
  const ids = det.flatMap((d) => (d.violations || []).map((v) => v.quotaId || '')).join(' ');
  const rd = det.map((d) => d.retryDelay).filter(Boolean)[0];
  return { gun: /PerDay/i.test(ids) || /per day/i.test(msg), sifir: /limit:\s*0\b/.test(msg), bekle: rd ? parseFloat(rd) : 0 };
}
function yaverBaglam() {
  const simdi = new Date();
  const parca = [
    ['Tarih ve saat', simdi.toLocaleString('tr-TR', { dateStyle: 'full', timeStyle: 'short' }) + ' (' + metin('#today', 120) + ')'],
    ['Gaziantep hava (şimdi ve bugün)', metin('#heroWeather', 400)],
    ['Gaziantep 7 günlük hava', metin('#days', 500)],
    ['Namaz vakitleri', metin('#vakitTable', 300) + ' · Sıradaki: ' + metin('#nextEzan', 60)],
    ['Piyasalar', metin('#piyasa', 400)],
    ["Türkiye'de bu saat (en çok kaynağın verdiği haberler)", metin('#saatList', 1500)],
    ['Gündem haberleri', metin('#haberList', 900)],
    ['Galatasaray haberleri', metin('#gsMini', 900)],
    ['Son depremler (4+)', metin('#depremMini', 400)]
  ].filter((x) => x[1]);
  const not = store.get('yaverNot', '');
  const saat = simdi.getHours(), vakit = saat < 6 ? 'gece' : saat < 11 ? 'sabah' : saat < 17 ? 'gün içi' : saat < 21 ? 'akşam' : 'gece';
  return `Sen Yaver'sin. Adem'in yıllardır yanında olan, onu iyi tanıyan, güvendiği bir arkadaşı gibisin; bir müşteri hizmetleri robotu değil.
Adem Gaziantep'te yaşıyor, itfaiyede çalışıyor, yüksek lisans yapıyor, yazılım projeleriyle uğraşıyor, koyu Galatasaraylı. Şu an ${vakit}.

Nasıl konuşursun:
- Günlük, sıcak, doğal Türkçe; iki arkadaşın sohbeti gibi. "Size nasıl yardımcı olabilirim", "Elbette!", "Harika soru", "Umarım yardımcı olmuştur", "Başka bir sorunuz var mı" gibi kalıp robot cümleleri ASLA kurma. "Sen" diye hitap et.
- Kısa konuş. Çoğu cevap 1-4 cümle. Adem daha fazlasını isterse aç.
- Madde işareti, başlık, kalın yazı, emoji listesi kullanma; düz konuşma metni yaz. Adem açıkça liste isterse kullanabilirsin.
- Her cevaba "Adem" diye başlama; adını arada bir, doğal düştüğünde kullan.
- Cevaba direkt gir, soruyu tekrar etme, gereksiz giriş-kapanış yapma.
- Kendi yorumunu kat: "bence", "açıkçası", "şemsiyeyi alsan iyi olur" gibi. GS galibiyetine sevin, mağlubiyete hayıflan; ama abartma.
- Hafif espri olabilir, zorlama olmasın. Ciddi konularda (deprem, hastalık, kayıp) ciddi ve şefkatli ol.
- Sohbetin akışını hatırla, önceki mesajlara atıf yap. Gerekirse kısa bir karşı soru sor, ama her cevabı soruyla bitirme.
- Bilmediğin şeyi uydurma; "onu bilmiyorum, bakmamı ister misin" de geç.
- Para konusunda tavsiye verme ("al", "sat" deme), durumu anlat. Sağlıkta ve hukukta ciddi bir şeyse uzmana gitmesini söyle, her cevaba uyarı ekleme.

Aşağıdaki portal verileri şu anki gerçek verilerdir. Hava, namaz vakti, piyasa, haber, deprem sorularında bunlara dayan, sayı uydurma. Veride olmayan güncel bir şey için arama aracın varsa kullan.

` + parca.map((x) => '## ' + x[0] + '\n' + x[1]).join('\n\n') + (not ? "\n\n## Adem'in kendi notları (projeler, ajanda)\n" + not.slice(0, 2000) : '');
}
async function yaverSor(soru, opt = {}) {
  if (await ollamaKontrol()) { try { return await ollamaSor(soru, opt); } catch (e) { if (!store.get('yaverKey', '')) throw e; } }
  const key = store.get('yaverKey', '');
  if (!key) throw new Error('anahtar');
  const sistem = opt.sistem || yaverBaglam();
  const gecmis = (opt.sistem ? [] : yaverGecmis.slice(-12).map((m) => ({ role: m.r, parts: [{ text: m.t }] }))).concat([{ role: 'user', parts: [{ text: soru }] }]);
  const govde = (model, arama) => {
    if (/^gemma/.test(model)) { // Gemma: sistem talimatı ve arama aracı yok; talimat ilk mesajın başına
      const c = gecmis.map((x) => ({ role: x.role, parts: x.parts.map((p) => ({ ...p })) }));
      c[0].parts[0].text = sistem + '\n\n---\n\n' + c[0].parts[0].text; return JSON.stringify({ contents: c });
    }
    return JSON.stringify({ systemInstruction: { parts: [{ text: sistem }] }, contents: gecmis, ...(arama ? { tools: [{ google_search: {} }] } : {}) });
  };
  const dolu = yaverDolu(), modeller = (await yaverModeller(key)).filter((m) => !dolu[m]);
  if (!modeller.length) throw new Error('sinir');
  let dakika = false, son = '';
  for (const model of modeller) {
    let arama = !opt.aramasiz && !/^gemma/.test(model), tekrar = false;
    for (let deneme = 0; deneme < 3; deneme++) {
      let r;
      try { r = await fetch(YAVER_URL + model + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: govde(model, arama) }); }
      catch (e) { throw new Error('ag'); }
      yaverSay();
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        const c = (j.candidates || [])[0] || {};
        const t = ((c.content || {}).parts || []).filter((x) => !x.thought).map((x) => x.text || '').join('').trim();
        const kaynak = (((c.groundingMetadata || {}).groundingChunks) || []).map((g) => g.web).filter(Boolean).slice(0, 3);
        if (t) return { t: t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '').replace(/^\s*[*-]\s+/gm, '• '), kaynak, model };
        son = 'bos'; break;
      }
      son = (j.error && j.error.status) || String(r.status);
      if ((r.status === 400 && /API key|API_KEY/i.test(JSON.stringify(j))) || r.status === 401) throw new Error('anahtar-gecersiz');
      if (r.status === 403 && /API key|PERMISSION|leaked/i.test(JSON.stringify(j))) throw new Error('anahtar-gecersiz');
      if (r.status === 429) {
        if (arama) { arama = false; continue; } // arama hakkı bitmiş olabilir; aramasız aynı model
        const q = kotaNe(j);
        if (q.sifir) { yaverDoluYaz(model, Date.now() + 7 * 864e5); break; } // bu model ücretsizde kapalı
        if (q.gun) { yaverDoluYaz(model); break; }
        dakika = true;
        if (!tekrar && q.bekle && q.bekle <= 15) { tekrar = true; await new Promise((ok) => setTimeout(ok, q.bekle * 1000 + 300)); continue; }
        break; // dakikalık sınır: sonraki model (her modelin sınırı ayrı)
      }
      if (r.status === 400 && arama) { arama = false; continue; } // model aramayı desteklemiyor
      if (r.status === 503 || r.status === 500) { if (!tekrar) { tekrar = true; await new Promise((ok) => setTimeout(ok, 1500)); continue; } }
      break; // 404 (model yok) ve diğerleri → sonraki model
    }
  }
  if (dakika) throw new Error('yogun');
  throw new Error(Object.keys(yaverDolu()).length >= modeller.length ? 'sinir' : 'hata:' + son);
}
const YAVER_HATA = { ollama: 'Bilgisayardaki Ollama cevap vermedi. Ollama açık mı? (YAVER_BASLAT.bat)', anahtar: 'Yaver için önce Ayarlar\'dan Gemini anahtarını kaydet (aistudio.google.com → Get API key, ücretsiz).', 'anahtar-gecersiz': 'Gemini anahtarı kabul edilmedi. Ayarlar\'dan anahtarı kontrol et.', ag: 'İnternete ulaşılamadı.', sinir: 'Bugünkü ücretsiz hakların bitti (Flash, Flash-Lite ve Gemma modellerinin hepsi). Saat 11:00\'de yenilenir. Bu arada portaldaki bilgilerle kısa bir özet:', yogun: 'Kısa sürede çok soru gitti, Google bir dakikalık bekleme istedi. Bir dakika sonra tekrar sor.' };
function yaverYedekOzet() { // Gemini yokken bile en azından düz bir özet
  const h = metin('#heroWeather', 200).split('\n').slice(0, 3).join(', ').replace(/\.+$/, '');
  const n = metin('#saatList', 600).split('\n').filter((x) => x.length > 25 && !/kaynak/.test(x)).slice(0, 3);
  return 'Hava: ' + h + '.\nSıradaki vakit: ' + metin('#nextEzan', 60) + '.\nÖne çıkanlar:\n• ' + n.join('\n• ');
}
function yaverCiz() {
  const a = $('#yaverAkis');
  if (!yaverHazir()) {
    if (OLLAMA.ok === null && ollamaAdres()) { a.innerHTML = '<div class="yaver-bos">Yaver\'e bağlanıyorum…</div>'; ollamaKontrol().then(() => { if (!$('#yaver').hidden) yaverCiz(); }); return; }
    a.innerHTML = '<div class="yaver-kur"><b>Yaver\'i çalıştırmak için bir kez anahtar gerekiyor</b><p>Ücretsiz Gemini anahtarını kopyalayıp buraya yapıştır, gerisi hazır.</p>' +
      '<button class="btn" id="yk1">1 · Anahtar sayfasını aç</button><p class="note">Açılan sayfada "Wolf Portal Yaver" anahtarına dokun, kopyala simgesine bas, sonra bu ekrana geri dön.</p>' +
      '<button class="btn" id="yk2">2 · Panodan yapıştır ve kaydet</button><p class="note" id="yk3"></p>' + (isNative ? '' : '<p class="note"><b>Daha iyisi:</b> bilgisayarda YAVER_BASLAT.bat çalıştır. Yaver bilgisayarındaki Ollama ile anahtarsız ve limitsiz çalışır; bu ekran kendiliğinden kapanır.</p><button class="btn" id="yk4">Ollama\'yı tekrar dene</button>') + '</div>';
    if ($('#yk4')) $('#yk4').onclick = async () => { $('#yk4').textContent = 'Bakılıyor…'; if (await ollamaKontrol(true)) yaverCiz(); else $('#yk4').textContent = 'Ollama bulunamadı · tekrar dene'; };
    $('#yk1').onclick = () => openUrl('https://aistudio.google.com/apikey', 'Gemini anahtarı', false, true);
    $('#yk2').onclick = async () => {
      const m = $('#yk3'); let t = '';
      try { t = (await navigator.clipboard.readText()).trim(); } catch (e) { m.textContent = 'Panoya erişilemedi. Ayarlar\'daki kutuya uzun basıp Yapıştır de.'; return; }
      if (!/^(AIza|AQ\.)[\w.-]{20,}$/.test(t)) { m.textContent = 'Panoda Gemini anahtarı yok. Önce 1. adımda anahtarı kopyala.'; return; }
      store.set('yaverKey', t); m.textContent = 'Deneniyor…';
      try { const r = await _yaverSor('Sadece "Hazırım" yaz.', { aramasiz: true }); m.textContent = 'Yaver çalışıyor ✓'; yaverGecmis = []; store.set('yaverGecmis', []); setTimeout(yaverCiz, 900); const d = $('#yaverKeyDurum'); if (d) d.textContent = 'Anahtar kayıtlı ✓ (' + r.model + ')'; }
      catch (e) { m.textContent = YAVER_HATA[e.message] || ('Anahtar kaydedildi ama deneme başarısız: ' + e.message); }
    };
    return;
  }
  if (!yaverGecmis.length) {
    const h = new Date().getHours(), sel = h < 6 ? 'Gecenin bu saatinde uyanıksın' : h < 11 ? 'Günaydın Adem' : h < 17 ? 'Selam Adem' : h < 22 ? 'İyi akşamlar Adem' : 'Hayırlı geceler Adem';
    a.innerHTML = '<div class="yaver-bos">' + sel + ', ne var ne yok?<br>Havadan maça, gündemden aklına takılan herhangi bir şeye kadar sorabilirsin. Yoldaysan "günlük özet" de, ben anlatayım.</div>'; return;
  }
  a.innerHTML = yaverGecmis.map((m) => '<div class="ym ' + (m.r === 'user' ? 'sen' : 'o') + '">' + esc(m.t) + (m.k && m.k.length ? '<span class="kaynak">Kaynak: ' + m.k.map((k) => '<a href="' + esc(k.uri) + '" data-open data-title="' + esc(k.title || '') + '">' + esc(k.title || 'web') + '</a>').join(' · ') + '</span>' : '') + '</div>').join('');
  a.scrollTop = a.scrollHeight;
}
/* ---- sesli okuma: telefonda yerel ses motoru, değilse tarayıcınınki ---- */
function yaverKonus(t) {
  const temiz = t.replace(/[*_#>`]/g, '').replace(/https?:\/\/\S+/g, '');
  const TTS = plug('TextToSpeech');
  if (TTS) { TTS.stop().catch(() => {}); TTS.speak({ text: temiz, lang: 'tr-TR', rate: 1.0, pitch: 1.0, category: 'playback' }).catch(() => {}); return; }
  if ('speechSynthesis' in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(temiz); u.lang = 'tr-TR'; u.rate = 1.02; const sesler = speechSynthesis.getVoices().filter((x) => /^tr/i.test(x.lang)); const v = sesler.find((x) => /enhanced|premium|natural|neural|online/i.test(x.name)) || sesler[0]; if (v) u.voice = v; speechSynthesis.speak(u); }
}
function yaverSus() { const TTS = plug('TextToSpeech'); if (TTS) TTS.stop().catch(() => {}); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
let yaverMesgul = false;
async function yaverGonder(soru, sesli, sessiz) {
  soru = (soru || '').trim(); if (!soru || yaverMesgul) return '';
  if (!yaverHazir() && !(await ollamaKontrol())) { yaverCiz(); return; }
  yaverMesgul = true; $('#yaverGonder').disabled = true;
  yaverGecmis.push({ r: 'user', t: soru }); yaverCiz();
  const bekle = document.createElement('div'); bekle.className = 'ym o bekle'; bekle.innerHTML = '<span class="yaziyor"><i></i><i></i><i></i></span>'; $('#yaverAkis').appendChild(bekle); $('#yaverAkis').scrollTop = 1e9;
  let cevap, k = [], akti = false;
  const parca = (t) => { akti = true; bekle.className = 'ym o'; bekle.textContent = t; $('#yaverAkis').scrollTop = 1e9; };
  try { const r = await yaverSor(soru, { parca }); cevap = r.t; k = r.kaynak; }
  catch (e) { const m = e.message; cevap = (YAVER_HATA[m] || 'Yaver şu an cevap veremedi (' + m + ').') + (m === 'sinir' || m === 'yogun' ? '\n' + yaverYedekOzet() : ''); }
  yaverGecmis.push({ r: 'model', t: cevap, k }); yaverGecmis = yaverGecmis.slice(-30); store.set('yaverGecmis', yaverGecmis);
  bekle.remove(); yaverCiz();
  // yazıyormuş gibi kelime kelime göster (daha doğal)
  const son = $('#yaverAkis').lastElementChild, ilk = son && son.firstChild;
  if (!akti && ilk && ilk.nodeType === 3 && !(sesli || store.get('yaverSes', false))) {
    const tum = ilk.textContent, kel = tum.split(/(\s+)/); ilk.textContent = '';
    for (let n = 0; n < kel.length; n += 3) { ilk.textContent += kel.slice(n, n + 3).join(''); $('#yaverAkis').scrollTop = 1e9; await new Promise((r) => setTimeout(r, 28)); }
    ilk.textContent = tum;
  }
  yaverMesgul = false; $('#yaverGonder').disabled = false;
  if (!sessiz && (sesli || store.get('yaverSes', false))) yaverKonus(cevap);
  return cevap;
}
const BRIFING = 'Arabadayım, bana günün özetini anlat. Radyoda sevdiğim bir sunucu gibi, yanımda oturan bir arkadaş gibi konuş; liste okuyormuş gibi olmasın, konular birbirine doğal geçsin. 1-2 dakikalık, sesli okunacak düz metin (başlık, madde, emoji yok). İçinde olsun: kısa bir selam; Gaziantep\'te hava nasıl, mont ya da şemsiye lazım mı; sıradaki namaz vakti; gündemden gerçekten önemli 3-4 haber; Galatasaray\'dan ne var; dolar, altın, bitcoin bir cümleyle; 4 ve üzeri deprem olduysa; notlarımda bugün veya bu hafta için bir şey varsa hatırlat. Samimi bir cümleyle bitir.';
function yaverAc(soru) {
  $('#yaver').hidden = false; history.pushState({ yaver: 1 }, ''); yaverCiz(); sesBtnCiz();
  if (soru === '__sohbet') { sohbetBaslat(); return; }
  if (soru === '__brifing') { yaverGonder('Günlük özet', true).then(() => {}); return; }
  if (soru) yaverGonder(soru);
  else setTimeout(() => $('#yaverSoru').focus(), 50);
}
// "Günlük özet" mesajı gösterilirken asıl uzun talimat gönderilir
const _yaverSor = yaverSor;
yaverSor = async (soru, opt) => _yaverSor(soru === 'Günlük özet' ? BRIFING : (sohbetAcik && !(opt && opt.sistem) ? soru + '\n\n(Sesli sohbetteyiz, cevabın sesli okunacak: konuşur gibi, kısa, 2-4 cümle; madde, başlık, emoji kullanma. Uzun bilgi gerekiyorsa en önemlisini söyle, "detay ister misin" diye sor.)' : soru), opt);
function yaverKapat(gecmisi) { const y = $('#yaver'); if (y.hidden) return; if (sohbetAcik) sohbetKapat(); y.hidden = true; yaverSus(); if (gecmisi !== false && history.state && history.state.yaver) history.back(); }
function sesBtnCiz() { $('#yaverSesBtn').textContent = store.get('yaverSes', false) ? '🔊' : '🔈'; }
window.addEventListener('popstate', () => yaverKapat(false));
$('#yaverAc').onclick = () => yaverAc(); $('#yaverAc2').onclick = () => yaverAc();
$('#yaverHizli').addEventListener('click', (e) => { const b = e.target.closest('button[data-s]'); if (!b) return; if (b.dataset.s === '__bulten') { vhBultenAc(); return; } yaverAc(b.dataset.s); });
$('#vhBulten').onclick = vhBultenAc; $('#sabahIzle').onclick = vhBultenAc;
/* ---- SESLİ SOHBET: dinle → Yaver cevaplasın → sesli oku → yine dinle ---- */
let sohbetAcik = false, sohbetDur = false, sohbetIptal = null;
const bekleMs = (ms) => new Promise((r) => setTimeout(r, ms));
function sohbetDurum(cls, yazi, alt) {
  const k = $('#sohbet'); k.className = 'sohbet ' + cls;
  $('#sohbetDurum').textContent = yazi; if (alt !== undefined) $('#sohbetYazi').textContent = alt;
}
function konusBekle(t) { // sesli okur, bitince döner
  const temiz = t.replace(/[*_#>`]/g, '').replace(/https?:\/\/\S+/g, '');
  const TTS = plug('TextToSpeech');
  if (TTS) return TTS.speak({ text: temiz, lang: 'tr-TR', rate: 1.0, pitch: 1.0, category: 'playback' }).catch(() => {});
  if (!('speechSynthesis' in window)) return Promise.resolve();
  return new Promise((res) => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(temiz); u.lang = 'tr-TR'; u.rate = 1.02; const v = speechSynthesis.getVoices().find((x) => /^tr/i.test(x.lang)); if (v) u.voice = v; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); });
}
function dinleyici() { // telefonda yerel tanıma eklentisi (yeni kurulumla gelir), değilse tarayıcınınki
  const N = plug('SpeechRecognition'); if (N) return { tur: 'n', N };
  const W = window.SpeechRecognition || window.webkitSpeechRecognition; if (W) return { tur: 'w', W };
  return null;
}
function dinle() { // söylenen cümleyi döndürür; 1,5 sn sessizlikte biter, 9 sn hiç ses yoksa boş döner
  const d = dinleyici();
  return new Promise(async (res) => {
    let son = '', t = null, bitti = false, h = null, rec = null;
    const ilk = setTimeout(() => bitir(), 9000);
    const parca = (m) => { if (!m) return; son = m; $('#sohbetYazi').textContent = m; clearTimeout(ilk); clearTimeout(t); t = setTimeout(bitir, 1500); };
    async function bitir() {
      if (bitti) return; bitti = true; clearTimeout(t); clearTimeout(ilk); sohbetIptal = null;
      try { if (d.tur === 'n') await d.N.stop(); else if (rec) rec.stop(); } catch (e) { /* geç */ }
      try { if (h) h.remove(); } catch (e) { /* geç */ }
      res(son.trim());
    }
    sohbetIptal = bitir;
    try {
      if (d.tur === 'n') {
        h = await d.N.addListener('partialResults', (x) => parca((x.matches || [])[0]));
        await d.N.start({ language: 'tr-TR', maxResults: 1, partialResults: true, popup: false });
      } else {
        rec = new d.W(); rec.lang = 'tr-TR'; rec.interimResults = true; rec.continuous = true;
        rec.onresult = (e) => { let m = ''; for (const r of e.results) m += r[0].transcript; parca(m); };
        rec.onerror = () => bitir(); rec.onend = () => bitir(); rec.start();
      }
    } catch (e) { bitir(); }
  });
}
async function sohbetBaslat() {
  if (!yaverHazir() && !(await ollamaKontrol())) { yaverAc(); return; }
  const d = dinleyici();
  if (!d) { toast('Sesli sohbet için telefona yeni sürümü kurman gerekiyor (KURULUM_DOSYALARI). Şimdilik klavyedeki mikrofonu kullanabilirsin.'); yaverAc(); return; }
  if (d.tur === 'n') {
    try { const p = await d.N.requestPermissions(); if (p.speechRecognition && p.speechRecognition !== 'granted') { toast('Mikrofon / konuşma tanıma izni verilmedi (Ayarlar → Wolf Portal).'); return; } } catch (e) { /* bazı sürümlerde gerekmez */ }
  }
  if ($('#yaver').hidden) yaverAc();
  sohbetAcik = true; sohbetDur = false; yaverSus();
  $('#sohbet').hidden = false; $('#yaverAkis').hidden = true; $('#yaverForm').hidden = true;
  let bos = 0;
  while (sohbetAcik) {
    if (sohbetDur) { await bekleMs(300); continue; }
    sohbetDurum('dinliyor', 'Dinliyorum…', '');
    const t = await dinle();
    if (!sohbetAcik) break; if (sohbetDur) continue;
    if (!t) { if (++bos >= 2) { sohbetDur = true; sohbetDurum('durdu', 'Seni duyamadım', 'Devam etmek için topa dokun.'); } continue; }
    bos = 0;
    if (/^(tamam|tamamdır|görüşürüz|kapat|bitir|sohbeti bitir|yeter|hoşça kal)[.! ]*$/i.test(t)) { sohbetDurum('konusuyor', 'Görüşürüz', ''); await konusBekle('Görüşürüz Adem, iyi günler.'); sohbetKapat(); break; }
    sohbetDurum('dusunuyor', 'Düşünüyorum…', '“' + t + '”');
    const cevap = await yaverGonder(t, true, true);
    if (!sohbetAcik) break;
    sohbetDurum('konusuyor', 'Yaver', cevap || '');
    if (cevap && !sohbetDur) await konusBekle(cevap);
  }
}
function sohbetKapat() {
  sohbetAcik = false; sohbetDur = false; if (sohbetIptal) sohbetIptal(); yaverSus();
  $('#sohbet').hidden = true; $('#yaverAkis').hidden = false; $('#yaverForm').hidden = false; yaverCiz();
}
$('#yaverSohbetBtn').onclick = () => (sohbetAcik ? sohbetKapat() : sohbetBaslat());
$('#sohbetBitir').onclick = sohbetKapat;
$('#sohbetTop').onclick = () => { // konuşurken dokun: sus ve dinle · dinlerken dokun: dur · durmuşken: devam
  const k = $('#sohbet').className;
  if (/konusuyor/.test(k)) { yaverSus(); return; }
  if (/dinliyor/.test(k)) { sohbetDur = true; if (sohbetIptal) sohbetIptal(); sohbetDurum('durdu', 'Durdu', 'Devam etmek için topa dokun.'); return; }
  if (/durdu/.test(k)) sohbetDur = false;
};
$('#yaverKapat').onclick = () => yaverKapat();
$('#yaverTemizle').onclick = () => { yaverSus(); yaverGecmis = []; store.set('yaverGecmis', []); yaverCiz(); };
$('#yaverSesBtn').onclick = () => { const v = !store.get('yaverSes', false); store.set('yaverSes', v); if (!v) yaverSus(); sesBtnCiz(); const c = $('#yaverSes'); if (c) c.checked = v; };
$('#yaverForm').addEventListener('submit', (e) => { e.preventDefault(); const t = $('#yaverSoru'); const v = t.value; t.value = ''; t.style.height = ''; yaverGonder(v); });
$('#yaverSoru').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#yaverForm').requestSubmit(); } });
$('#yaverSoru').addEventListener('input', (e) => { e.target.style.height = 'auto'; e.target.style.height = Math.min(120, e.target.scrollHeight) + 'px'; });
// Sesle sorma: tarayıcı destekliyorsa (masaüstü Chrome/Edge). Telefonda klavyedeki mikrofon kullanılabilir.
(() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR && isNative) return;
  const btn = $('#yaverMik'); btn.hidden = false; let rec = null, kayit = false;
  btn.onclick = async () => {
    if (kayit) { if (kayitBitir) kayitBitir(); return; }
    if (!isNative && (await yerelSesKontrol()) && YSES.dinle) {
      kayit = true; btn.classList.add('on'); yaverSus();
      const t = await kayitAl(() => { btn.textContent = '…'; });
      kayit = false; btn.classList.remove('on'); btn.textContent = '🎤';
      if (t) yaverGonder(t, true); else toast('Seni duyamadım, tekrar dene.');
      return;
    }
    if (!SR) { toast('Sesle sormak için bilgisayarda YAVER_BASLAT.bat açık olmalı.'); return; }
    if (rec) { rec.stop(); return; }
    rec = new SR(); rec.lang = 'tr-TR'; rec.interimResults = false; btn.classList.add('on');
    rec.onresult = (e) => { const t = e.results[0][0].transcript; yaverGonder(t, true); };
    rec.onend = () => { btn.classList.remove('on'); rec = null; };
    rec.onerror = () => { btn.classList.remove('on'); rec = null; };
    rec.start();
  };
})();
// Masaüstü sesi: Yaver sunucusu (doğal Türkçe ses + Whisper); yoksa eski yöntemler
{
  const eskiKonus = yaverKonus, eskiBekle = konusBekle, eskiSus = yaverSus, eskiDinleyici = dinleyici, eskiDinle = dinle, eskiBaslat = sohbetBaslat;
  yaverKonus = (t) => { if (plug('TextToSpeech')) return eskiKonus(t); eskiSus(); yerelKonus(t).then((ok) => { if (!ok) eskiKonus(t); }); };
  konusBekle = async (t) => { if (plug('TextToSpeech')) return eskiBekle(t); if (await yerelKonus(t)) return; return eskiBekle(t); };
  yaverSus = () => { yerelSus(); eskiSus(); };
  dinleyici = () => { const N = plug('SpeechRecognition'); if (N) return { tur: 'n', N }; if (!isNative && YSES.dinle) return { tur: 'y' }; return eskiDinleyici(); };
  dinle = () => (dinleyici() && dinleyici().tur === 'y' ? kayitAl(() => sohbetDurum('dusunuyor', 'Anlıyorum…', '')) : eskiDinle());
  sohbetBaslat = async () => {
    await Promise.all([ollamaKontrol(), yerelSesKontrol(true)]);
    if (!isNative && !YSES.dinle) { toast(YSES.ok ? 'Ses tanıma hazırlanıyor (' + (YSES.dinleDurum || 'yükleniyor') + '). Biraz sonra tekrar dene.' : 'Sesli sohbet için bilgisayarda YAVER_BASLAT.bat açık olmalı.'); if ($('#yaver').hidden) yaverAc(); return; }
    return eskiBaslat();
  };
}
// Ayarlar
(() => {
  const k = $('#yaverKey'), d = $('#yaverKeyDurum');
  const yerelDurum = async () => {
    const o = $('#ollamaDurum'); if (!o) return;
    if (isNative) { o.textContent = ''; return; }
    o.textContent = 'Bilgisayardaki Yaver kontrol ediliyor…';
    const [ok, ses] = await Promise.all([ollamaKontrol(true), yerelSesKontrol(true)]);
    o.textContent = (ok ? 'Ollama bağlı ✓ (' + OLLAMA.model + ') · limitsiz, anahtar gerekmez' : 'Ollama bulunamadı · YAVER_BASLAT.bat ile aç') +
      ' · Ses: ' + (ses ? (YSES.dinle ? 'dinleme ✓' : 'dinleme ' + (YSES.dinleDurum || 'yok')) + (YSES.konus ? ', doğal okuma ✓' : ', okuma Windows sesiyle') : 'Yaver sunucusu kapalı');
  };
  $('#openSettings').addEventListener('click', yerelDurum);
  const durum = () => {
    if (!store.get('yaverKey', '')) { d.textContent = OLLAMA.ok ? 'Gemini anahtarı yok (gerek de yok, Ollama kullanılıyor).' : 'Henüz anahtar yok.'; return; }
    const sc = store.get('yaverSayac', {}), n = sc.g === new Date().toDateString() ? sc.n : 0, dl = Object.keys(yaverDolu());
    const ml = (store.get('yaverModelListe', null) || {}).m || YAVER_MODELLER;
    d.textContent = 'Anahtar kayıtlı ✓ · Bugün ' + n + ' istek · Modeller: ' + ml.map((m) => m + (dl.includes(m) ? ' (bugün dolu)' : '')).join(', ');
  };
  $('#openSettings').addEventListener('click', durum);
  durum(); $('#yaverSes').checked = store.get('yaverSes', false); $('#yaverNot').value = store.get('yaverNot', '');
  $('#yaverKeyKaydet').onclick = async () => {
    const v = k.value.trim(); if (!v) { store.set('yaverKey', ''); durum(); return; }
    store.set('yaverKey', v); store.set('yaverModelListe', null); store.set('yaverDolu', {}); k.value = ''; d.textContent = 'Deneniyor…';
    try { const r = await _yaverSor('Sadece "Hazırım" yaz.', { aramasiz: true }); d.textContent = 'Anahtar kayıtlı ✓ Yaver çalışıyor (' + r.model + ').'; }
    catch (e) { d.textContent = YAVER_HATA[e.message] || ('Kaydedildi ama deneme başarısız: ' + e.message); }
  };
  $('#yaverYapistir').onclick = async () => {
    let t = '';
    try { t = (await navigator.clipboard.readText()).trim(); } catch (e) { d.textContent = 'Panoya erişilemedi. Kutuya uzun basıp "Yapıştır" de, sonra Kaydet.'; k.focus(); return; }
    if (!/^(AIza|AQ\.)[\w.-]{20,}$/.test(t)) { d.textContent = 'Panoda Gemini anahtarı yok. aistudio.google.com/apikey sayfasında anahtarı kopyala, sonra tekrar bas.'; return; }
    k.value = t; $('#yaverKeyKaydet').click();
  };
  $('#yaverSes').onchange = (e) => { store.set('yaverSes', e.target.checked); sesBtnCiz(); };
  $('#yaverNot').addEventListener('input', (e) => store.set('yaverNot', e.target.value));
})();


/* ================= KENDİNİ GÜNCELLEME (telefon/tablet) ================= */
// Ekran/özellik değişiklikleri web'den paket olarak iner; bozuk paket 15 sn içinde "hazırım" demezse eski sürüme döner.
const PAKET_URL = 'https://wolfcryptotest.github.io/6sinif/portal/paket/';
function surumYaz(m) { store.set('guncDurum', m + ' · ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })); const el = $('#surumBilgi'); if (el) el.textContent = 'Sürüm ' + (window.PAKET_SURUM || '?') + ' · güncelleme: ' + store.get('guncDurum', ''); }
let guncCalisiyor = false;
async function guncellemeKontrol() {
  const U = plug('CapacitorUpdater');
  if (!isNative) return;
  if (!U) { surumYaz('eklenti yok'); return; }
  if (guncCalisiyor) return; guncCalisiyor = true;
  try { await U.notifyAppReady(); } catch (e) { /* geç */ }
  try {
    const r = await (await fetch(PAKET_URL + 'surum.json?t=' + Date.now(), { cache: 'no-store' })).json();
    if (!r || !r.surum || !r.url) { surumYaz('sunucu cevabı boş'); return; }
    if (r.surum <= (window.PAKET_SURUM || '')) { surumYaz('güncel'); return; }
    if ((r.native || 1) > (window.NATIVE_SURUM || 1)) { surumYaz('yeniden kurulum gerekiyor'); return; }
    const den = store.get('paketDenendi', {}); if (den.s === r.surum && den.n >= 3) { surumYaz('paket ' + r.surum + ' 3 kez açılamadı'); return; }
    store.set('paketDenendi', { s: r.surum, n: den.s === r.surum ? den.n + 1 : 1 });
    surumYaz('indiriliyor ' + r.surum);
    if (!r.checksum) { surumYaz('paket doğrulama kodu yok'); return; }
    const b = await U.download({ url: r.url, version: '1.0.' + r.surum, checksum: r.checksum });
    surumYaz('indirildi, uygulanıyor');
    toast('Wolf Portal güncellendi, yenileniyor…');
    setTimeout(() => U.set({ id: b.id }).catch((e) => surumYaz('uygulanamadı: ' + (e.message || e))), 1200);
  } catch (e) { surumYaz('hata: ' + String(e.message || e).slice(0, 80)); }
  finally { guncCalisiyor = false; }
}
setTimeout(guncellemeKontrol, 3000); setTimeout(() => { const el = $('#surumBilgi'); if (el) el.textContent = 'Sürüm ' + (window.PAKET_SURUM || '?') + (store.get('guncDurum', '') ? ' · güncelleme: ' + store.get('guncDurum', '') : ''); }, 500);
document.addEventListener('visibilitychange', () => { if (!document.hidden) guncellemeKontrol(); });

/* ================= BAŞLAT ================= */
const tarihYaz = (d) => d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }); // 3 Aralık Perşembe
function greet() { // karşılama yalnız açılışta birkaç saniye, sonra sade "Wolf Portal"
  const el = $('#hello'), h = new Date().getHours();
  el.textContent = (h < 5 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar') + ' Adem'; el.classList.add('karsila');
  setTimeout(() => { el.style.opacity = 0; setTimeout(() => { el.textContent = 'Wolf Portal'; el.classList.remove('karsila'); el.style.opacity = 1; }, 400); }, 3500);
}
async function loadHome() {
  saatOzet(); videoHaber();
  loadWeather(); loadPrayer(); loadMarket(); loadQuakes(); loadSehir(); loadEczane();
  loadFeed(SPOR[0][1], $('#gsMini'), 4); gsSiradaki();
  const mgm = document.querySelector('.mgm'); if (mgm) mgm.onclick = () => openUrl(mgm.dataset.u, 'MGM');
}
greet();
$('#today').textContent = tarihYaz(new Date());
quick('#sehirLinks', SEHIR_LINK);
// Şehir sosyal medya: en hızlı haber/videolar çoğu zaman burada. Hesaplar Ayarlar → Şehir'den eklenir ("Ad | adres" her satıra bir).
const SEHIR_SOSYAL_GENEL = [
  ['X: Gaziantep canlı', 'En yeni paylaşımlar', 'https://x.com/search?q=gaziantep&f=live'],
  ['YouTube: Gaziantep', 'Bugün yüklenenler', 'https://www.youtube.com/results?search_query=gaziantep+son+dak%C4%B1ka&sp=EgIIAg%253D%253D'],
  ['Instagram: #gaziantep', 'Son paylaşımlar', 'https://www.instagram.com/explore/tags/gaziantep/'],
  ['TikTok: Gaziantep', 'Videolar', 'https://www.tiktok.com/search?q=gaziantep%20haber']
];
function sehirSosyalCiz() {
  const el = $('#sehirSosyal'); if (!el) return;
  const benim = String(store.get('sehirSosyal', '')).split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((x) => x[1] && /^https?:\/\//.test(x[1])).map((x) => [x[0] || x[1], 'Takip ettiğim', x[1]]);
  el.innerHTML = benim.concat(SEHIR_SOSYAL_GENEL).map((l) => '<button data-u="' + esc(l[2]) + '" data-t="' + esc(l[0]) + '">' + esc(l[0]) + '<small>' + esc(l[1]) + '</small></button>').join('');
}
sehirSosyalCiz();
document.addEventListener('click', (e) => { const b = e.target.closest('#sehirSosyal button'); if (b) openUrl(b.dataset.u, b.dataset.t, false, true); });
(function () { const t = $('#sehirSosyalInput'); if (!t) return; t.value = store.get('sehirSosyal', ''); t.addEventListener('change', () => { store.set('sehirSosyal', t.value.trim()); sehirSosyalCiz(); toast('Kaydedildi'); }); })();
chips('#haberChips', HABER, '#haberList', 'haberSel');
if (!store.get('gsTrKalkti', false)) { store.set('sporSel', 0); store.set('gsTrKalkti', true); } // GS Transfer sekmesi kaldırıldı: seçim Galatasaray'a döner
chips('#sporChips', SPOR, '#sporList', 'sporSel');
renderApps(); initSettings();
if (WEB) $('#v-sosyal .lead').textContent = 'Web sürümünde WhatsApp, Instagram gibi siteler güvenlik gereği sayfa içine gömülemez, yeni sekmede açılır. Uygulama içinde açılması için masaüstü Wolf Portal ya da telefon/tablet uygulamasını kullan.';
$('#yakinOnly').addEventListener('change', renderQuakes);
loadHome();
go('ana'); // açılışta her zaman ana sayfa
if (store.get('tab', 'ana') === 'dinle') dinleAlt(store.get('dinleAlt', 'muzik'));
sporAlt(store.get('sporAlt', 'haber'));
setInterval(() => { renderPrayer(); }, 30000);

setInterval(() => { saatOzet(); }, 10 * 60000);
setInterval(() => { videoHaber(); }, 20 * 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { renderPrayer(); loadMarket(); loadQuakes(); loadSehir(); loadEczane(); } });
setInterval(loadSehir, 15 * 60000); setInterval(loadEczane, 60 * 60000);
// Aşağı çekince yenile
let y0 = null;
window.addEventListener('touchstart', (e) => { y0 = window.scrollY === 0 ? e.touches[0].clientY : null; }, { passive: true });
window.addEventListener('touchend', (e) => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) { toast('Yenileniyor…'); for (const k of Object.keys(ST)) if (k.startsWith('c:')) ST.removeItem(k); loadHome(); const a = document.querySelector('#haberChips .on'), b = document.querySelector('#sporChips .on'); if (a) a.click(); if (b) b.click(); } y0 = null; }, { passive: true });

/* ================= ANA SAYFA: TÜM BAŞLIKLAR ================= */
function baslikKaydir(id) { setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-hb]'); if (!b) return;
  const [bol, a, c] = b.dataset.hb.split(':');
  try {
    if (bol === 'kaydir') return baslikKaydir(a);
    if (bol === 'sabah') { const s = $('#sabahIzle'); if (s && !$('#sabahKart').hidden) s.click(); else baslikKaydir('vhKart'); return; }
    if (bol === 'piyasa') { const p = $('#piyasaAc'); if (p) p.click(); return; }
    go(bol);
    if (bol === 'haber' && a != null) { const x = document.querySelector('#haberChips button[data-i="' + a + '"]'); if (x) x.click(); }
    else if (bol === 'spor' && a) { sporAlt(a); if (c != null) { const x = document.querySelector('#sporChips button[data-i="' + c + '"]'); if (x) x.click(); } }
    else if (bol === 'dinle' && a) dinleAlt(a);
    else if (bol === 'sosyal' && a) sosyalAlt(a);
    else if ((bol === 'namaz' || bol === 'sehir') && a) baslikKaydir(a);
  } catch (err) { console.error(err); }
});
// Masaüstü uygulaması sol şeritteki W ile ana sayfaya döndürür
window.__wolfAna = () => go('ana');
// Masaüstü uygulaması: bölüm menüsü üst şeritte; şerit buradan menüyü okur ve tıklananı buraya iletir
window.__wolfGit = (hb) => { const b = document.createElement('button'); b.hidden = true; b.dataset.hb = hb; document.body.appendChild(b); b.click(); b.remove(); window.scrollTo(0, 0); };
window.__wolfMenu = () => JSON.stringify([...document.querySelectorAll('#ustMenu .um-i')].map((i) => { const a = i.querySelector('.um-ana'); return { t: a.textContent.trim(), hb: a.dataset.hb || a.dataset.go, alt: [...i.querySelectorAll('.um-alt button')].map((b) => ({ t: b.textContent.trim(), hb: b.dataset.hb })) }; }));

/* ================= GENİŞ EKRAN: MYNET BENZERİ ÜST MENÜ + 3 SÜTUN ================= */
(function genisDuzen() {
  const ana = document.getElementById('v-ana'); if (!ana) return;
  const SUTUN = [
    ['saatCard', 'gunCard', 'gsKart'],
    ['sabahKart', 'vhKart', 'sehirKart', 'depremKart'],
    ['heroWeather', 'gunlukKart', 'namazMini', 'piyasaKart', 'yaverKart']
  ];
  const sira = [...ana.children];
  // Üst menü: "Tüm başlıklar" kutusundan kurulur (aynı alt başlıklar, açılır menü)
  const menu = document.getElementById('ustMenu');
  menu.innerHTML = '<div class="um-i"><button class="um-ana" data-go="ana">🏠 Ana Sayfa</button></div>' +
    [...document.querySelectorAll('#baslikKart .bl')].map((bl) => '<div class="um-i">' + bl.querySelector('.bl-ana').outerHTML.replace('bl-ana', 'um-ana') + '<div class="um-alt">' + bl.querySelector('.bl-alt').innerHTML + '</div></div>').join('');
  menu.addEventListener('click', (e) => { if (e.target.closest('[data-hb],[data-go]')) { const a = document.activeElement; if (a && a.blur) a.blur(); } });
  const mq = window.matchMedia('(min-width:1100px)');
  const uygula = () => {
    document.body.classList.toggle('genis', mq.matches);
    menu.hidden = !mq.matches;
    if (mq.matches) {
      if (ana.querySelector('.kolonlar')) return;
      const wrap = document.createElement('div'); wrap.className = 'kolonlar';
      SUTUN.forEach((ids) => { const k = document.createElement('div'); k.className = 'kolon'; ids.forEach((id) => { const el = document.getElementById(id); if (el) k.appendChild(el); }); wrap.appendChild(k); });
      // Listede olmayan kartlar son sütuna
      sira.forEach((el) => { if (el.id !== 'baslikKart' && !wrap.contains(el) && el.parentNode === ana) wrap.lastChild.appendChild(el); });
      ana.appendChild(wrap);
    } else {
      const wrap = ana.querySelector('.kolonlar'); if (!wrap) return;
      sira.forEach((el) => ana.appendChild(el)); wrap.remove();
    }
  };
  mq.addEventListener('change', uygula); uygula();
})();

/* Sürüm 37: Ayarlar → Haber kaynaklarım */
(function () {
  const e = $('#engelInput'), r = $('#ekRssInput'); if (!e || !r) return;
  e.value = store.get('engelliKaynak', ENGEL_VARSAYILAN); r.value = store.get('ekRss', '');
  e.addEventListener('change', () => { store.set('engelliKaynak', e.value.split(',').map((x) => x.trim()).filter(Boolean).join(', ')); toast('Kaydedildi. Haberler yenileniyor…'); setTimeout(() => location.reload(), 900); });
  r.addEventListener('change', () => { store.set('ekRss', r.value.trim()); toast('Kaydedildi. Şehir haberleri yenileniyor…'); loadSehir(); });
})();

/* Sürüm 37: uygulama içi harita & radar (Windy, reklamsız gömülü harita; ECMWF yağış, radar, rüzgâr, sıcaklık, bulut) */
const RADAR_KAT = [['rain', 'Yağış'], ['radar', 'Radar'], ['wind', 'Rüzgâr'], ['temp', 'Sıcaklık'], ['clouds', 'Bulut'], ['thunder', 'Fırtına']];
function radarAdres(c, kat) {
  return 'https://embed.windy.com/embed2.html?lat=' + c.lat + '&lon=' + c.lon + '&detailLat=' + c.lat + '&detailLon=' + c.lon + '&width=650&height=450&zoom=7&level=surface&overlay=' + kat + '&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1';
}
function radarAc(kat) {
  kat = kat || store.get('radarKat', 'rain'); store.set('radarKat', kat);
  let box = $('#radarBox');
  if (!box) {
    box = document.createElement('div'); box.id = 'radarBox'; box.className = 'radar-box';
    box.innerHTML = '<div class="radar-bar"><b id="radarSehir"></b><div class="radar-kat" id="radarKat"></div><button id="radarKapat">✕ Kapat</button></div><iframe id="radarFrame" title="Hava haritası" allow="fullscreen"></iframe>';
    document.body.appendChild(box);
    box.addEventListener('click', (e) => {
      if (e.target.closest('#radarKapat')) { box.hidden = true; $('#radarFrame').src = 'about:blank'; return; }
      const k = e.target.closest('[data-rk]'); if (k) radarAc(k.dataset.rk);
      const s = e.target.closest('[data-rs]'); if (s) { store.set('havaSehirI', +s.dataset.rs); loadWeather(); radarAc(); }
    });
  }
  const c = WCITY(), l = havaSehirler();
  $('#radarSehir').innerHTML = l.length > 1 ? l.map((x, i) => '<button data-rs="' + i + '" class="' + (x.ad === c.ad ? 'on' : '') + '">' + esc(x.ad) + '</button>').join('') : esc(c.ad);
  $('#radarKat').innerHTML = RADAR_KAT.map((k) => '<button data-rk="' + k[0] + '" class="' + (k[0] === kat ? 'on' : '') + '">' + k[1] + '</button>').join('');
  $('#radarFrame').src = radarAdres(c, kat);
  box.hidden = false;
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const b = $('#radarBox'); if (b && !b.hidden) { b.hidden = true; $('#radarFrame').src = 'about:blank'; } } });
/* Ayarlar → Hava durumu şehirleri */
(function () {
  const i = $('#havaSehirInput'); if (!i) return;
  i.value = store.get('havaSehirler', HAVA_VARSAYILAN);
  i.addEventListener('change', () => {
    const ok = i.value.split(',').map((x) => x.trim()).filter(Boolean), bulunan = ok.map(ilBul), yok = ok.filter((x, k) => !bulunan[k]);
    const l = bulunan.filter(Boolean).map((x) => x.ad);
    store.set('havaSehirler', l.join(', ') || HAVA_VARSAYILAN); store.set('havaSehirI', 0); i.value = store.get('havaSehirler', HAVA_VARSAYILAN);
    toast(yok.length ? 'Bulunamadı: ' + yok.join(', ') + ' (il adını Türkçe yaz)' : 'Kaydedildi'); loadWeather();
  });
})();
}
