// YKS_GEN üreteçlerini yks/index.html içinde 3000'er kez çalıştırıp yapısal hata arar. Kullanım: 8765 sunucusu açıkken node araclar/yks-gen-tara.js
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const hat=[]; p.on('pageerror',e=>hat.push(e.message));
 await p.route(/jsdelivr|cdnjs|googleapis|goatcounter|youtube/, r => r.abort());
 await p.goto('http://localhost:8765/6sinif/yks/index.html'); await p.waitForTimeout(2500);
 console.log(await p.evaluate(() => { const o=[]; for (const g of YKS_GEN) { let n=0,e={},ornek=null; for(let i=0;i<3000;i++){ let q; try{q=g.f()}catch(x){e['hata:'+x.message]=1;break} n++;
   const sk=q.o||q.opts||q.s||q.secenekler; const keys=Object.keys(q); if(!ornek) ornek=JSON.stringify(q).slice(0,200);
   const arr=Array.isArray(sk)?sk:null; if(!arr){e['şık alanı? '+keys]=1;continue}
   const t=arr.map(x=>String(x).trim()); if(new Set(t).size!==t.length) e['aynı şık']=(e['aynı şık']||0)+1;
   const d=q.a??q.d??q.dogru; if(!(d>=0&&d<arr.length)) e['doğru indeks']=(e['doğru indeks']||0)+1;
   if(/NaN|undefined|Infinity|\d\.\d{4,}/.test(JSON.stringify(q))) e['bozuk']=(e['bozuk']||0)+1; }
   o.push(g.id+' '+n+' '+JSON.stringify(e)+(Object.keys(e).length?' | '+ornek:'')); } return o.join('\n'); }));
 console.log('sayfa hataları',hat); await b.close(); })();
