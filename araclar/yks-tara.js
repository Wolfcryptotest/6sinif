// YKS soru bankalarını (havuz, YKS_EK, YKS_SINAV) yapısal olarak tarar: şık sayısı, aynı şık, doğru indeks, NaN/undefined, uzun ondalık, yinelenen soru.
// Kullanım (repo kökünde): node araclar/yks-tara.js
const vm=require('vm'),fs=require('fs');const w={};w.window=w;vm.createContext(w);
for(const f of ['havuz.js','yks-ek.js','yks-ek2.js','yks-sinav.js']) vm.runInContext(fs.readFileSync('yks/'+f,'utf8'),w);
const sorun=[]; const kontrol=(kaynak,soru,siklar,dg,coz)=>{ const e=[];
 if(!soru||!String(soru).trim()) e.push('soru boş');
 if(!Array.isArray(siklar)||siklar.length<4) e.push('şık<4');
 const n=(siklar||[]).map(x=>String(x).replace(/<[^>]+>/g,'').trim()); if(new Set(n).size!==n.length) e.push('aynı şık');
 if(n.some(x=>!x)) e.push('boş şık');
 if(!(dg>=0&&dg<(siklar||[]).length)) e.push('doğru indeks');
 const t=JSON.stringify([soru,siklar,coz||'']); const m=t.match(/undefined|NaN|\[object|Infinity|\bnull\b/); if(m) e.push('bozuk: '+m[0]);
 if(/(?<![\d.])\d+\.\d{5,}(?![\d.])/.test(JSON.stringify(siklar))) e.push('uzun ondalık');
 if(e.length) sorun.push([kaynak,e.join(', '),String(soru).replace(/<[^>]+>/g,' ').slice(0,90),JSON.stringify(siklar).slice(0,120)]); };
let say={havuz:0,ek:0,sinav:0};
for(const [k,l] of Object.entries(w.HAVUZ)) l.forEach(q=>{say.havuz++;kontrol('havuz '+k,q[0],q[1],q[2],q[3])});
w.YKS_EK.forEach(q=>{say.ek++;kontrol('ek '+q[0]+' / '+q[1],q[3],q[4],0,q[5])});
w.YKS_SINAV.forEach(q=>{say.sinav++;kontrol('sınav '+q[0]+' / '+q[1],q[3],q[4],q[5],q[6])});
// yinelenen soru metni
const gor={};const tek=(k,s)=>{const x=String(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(); (gor[x]=gor[x]||[]).push(k)};
w.YKS_EK.forEach(q=>tek('ek:'+q[1],q[3])); w.YKS_SINAV.forEach(q=>tek('sınav:'+q[1],q[3]));
const cift=Object.entries(gor).filter(([,v])=>v.length>1);
// doğru şık en uzun mu (ipucu)
let uzun=0,top=0; const uz=(siklar,dg)=>{const L=siklar.map(x=>String(x).length);top++; if(L[dg]===Math.max(...L)&&L.filter(x=>x===L[dg]).length===1&&L[dg]>20) uzun++;};
w.YKS_EK.forEach(q=>uz(q[4],0)); w.YKS_SINAV.forEach(q=>uz(q[4],q[5]));
console.log(JSON.stringify(say),'sorun:',sorun.length,'yinelenen:',cift.length,'doğru şık tek başına en uzun (>20 harf):',uzun,'/',top);
sorun.slice(0,40).forEach(x=>console.log(' -',x.join(' | ')));
cift.slice(0,15).forEach(x=>console.log(' = ',x[1].join(', '),'|',x[0].slice(0,80)));
