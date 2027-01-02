// Yazılı kapsamındaki (SINIF.kapsam['1-2']) konuları tarar: sabit sorular + her üreteçten 300 üretim; soru sayısı ve açık uçlu soru sayısı.
// Kullanım: repo klasörünün üst klasörünü 8765'te servis et (cd .. && python3 -m http.server 8765), sonra: node araclar/yazili-tara.js çıktı.json
// Dönem/yazılı değişince aşağıdaki '1-2' anahtarını güncelle.
const { chromium } = require('playwright'); const fs=require('fs');
const SIN = ['5sinif/','','7sinif/','9sinif/','10sinif/','11sinif/'];
(async () => { const b = await chromium.launch(); const out={};
 for (const s of SIN) { const p = await b.newPage();
  await p.route(/jsdelivr|cdnjs|googleapis|goatcounter|wikisource|youtube/, r => r.abort());
  await p.goto('http://localhost:8765/6sinif/'+s+'index.html'); await p.waitForTimeout(1800);
  out[s||'6']=await p.evaluate(() => {
   const konu={}; Object.entries(ICERIK).forEach(([d,x])=>x.uniteler.forEach(u=>u.konular.forEach(k=>konu[k.id]={d,k})));
   const kotu=(q)=>{ const e=[]; if(!q||!q.soru) return ['soru yok']; const sc=q.secenekler||[]; if(sc.length<2) e.push('şık<2');
     const n=sc.map(x=>String(x).trim()); if(new Set(n).size!==n.length) e.push('aynı şık');
     if(!(q.dogru>=0&&q.dogru<sc.length)) e.push('doğru indeks');
     const t=JSON.stringify([q.soru,sc,q.cozum||'']); if(/undefined|NaN|\[object|null,|Infinity/.test(t)) e.push('bozuk: '+t.match(/undefined|NaN|\[object|null,|Infinity/)[0]);
     if(/\d\.\d{4,}/.test(JSON.stringify(sc))) e.push('uzun ondalık'); return e; };
   const K=SINIF.kapsam||{}, r=[];
   Object.entries(K).forEach(([ders,o])=>{ const l=o['1-2']; if(!l) return; (l==='*'?[]:l).forEach(id=>{ const z=konu[id]; if(!z){r.push({ders,id,yok:1});return;}
     const sab=(z.k.sorular||[]).length; const hata=[]; (z.k.sorular||[]).forEach((q,i)=>kotu(q).forEach(e=>hata.push('sabit#'+i+': '+e+' | '+q.soru.slice(0,60))));
     let ur=0, farkli=new Set(); if(URETEC[id]) { for(let i=0;i<300;i++){ let q; try{q=URETEC[id]()}catch(e){hata.push('üreteç hata: '+e.message);break;} if(!q) continue; ur++; farkli.add(q.soru); kotu(q).forEach(e=>hata.length<15&&hata.push('üreteç: '+e+' | '+String(q.soru).slice(0,70)));} }
     const ac=(window.ACIK&&ACIK[id]||[]).length+(z.k.acik||[]).length;
     r.push({ders,id,ad:z.k.ad,sab,uretec:URETEC[id]?farkli.size:0,acik:ac,hata:[...new Set(hata)].slice(0,8)}); }); });
   return r; });
  await p.close(); }
 fs.writeFileSync(process.argv[2], JSON.stringify(out,null,1)); await b.close(); })();
