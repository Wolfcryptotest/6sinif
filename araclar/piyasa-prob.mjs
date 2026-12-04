const UA={'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131 Safari/537.36','accept':'application/json,*/*'};
const al=async(u)=>{try{const r=await fetch(u,{headers:UA,signal:AbortSignal.timeout(15000)});const t=await r.text();console.log('\n=== '+u+' '+r.status+' '+t.length);console.log(t.slice(0,1500));}catch(e){console.log('\n=== '+u+' HATA '+e.message)}};
await al('https://finans.truncgil.com/v4/today.json');
await al('https://query1.finance.yahoo.com/v8/finance/chart/XU100.IS?range=1d&interval=15m');
await al('https://query1.finance.yahoo.com/v7/finance/spark?symbols=XU100.IS,%5EGSPC,BZ%3DF,GC%3DF&range=1d&interval=30m');
await al('https://www.getmidas.com/wp-json/midas-api/v1/midas_table_data?sortId=&return=table');
