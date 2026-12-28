const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));
await p.click('#pw');await p.click('[data-day="0"]');await p.fill('[data-w="banca"][data-j="0"]','60');await p.fill('[data-r="banca"][data-j="0"]','8');
await p.click('#nw');await p.click('[data-day="0"]');await p.click('[data-copy="banca"]');
await p.screenshot({path:'e1.png'});
await p.click('[data-t="rut"]');await p.screenshot({path:'e2.png'});await b.close()})();
