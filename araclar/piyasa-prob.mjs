const j=await (await fetch('https://finans.truncgil.com/v4/today.json')).json();
for(const [k,v] of Object.entries(j)) if(v&&v.Type&&v.Type!=='Currency') console.log('ALAN',k,JSON.stringify(v));
console.log('TIPLER',[...new Set(Object.values(j).map(v=>v&&v.Type))].join(','));
const s=await (await fetch('https://query1.finance.yahoo.com/v7/finance/spark?symbols=XU100.IS,%5EGSPC,%5EIXIC,DX-Y.NYB,BZ%3DF,CL%3DF,NG%3DF,SI%3DF,GC%3DF,%5EVIX,USDTRY%3DX,EURTRY%3DX,BTC-USD,ETH-USD&range=1d&interval=30m',{headers:{'user-agent':'Mozilla/5.0'}})).json();
for(const r of s.spark.result) console.log('YF',r.symbol,r.response[0].meta.regularMarketPrice,r.response[0].meta.regularMarketChangePercent,(r.response[0].indicators.quote[0].close||[]).length);
