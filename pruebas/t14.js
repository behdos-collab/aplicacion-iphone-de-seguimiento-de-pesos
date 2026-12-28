const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts/,r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-t="prog"]');console.log('km card (no run days):',await p.locator('h3',{hasText:'Kilómetros'}).count());
await p.click('[data-t="rut"]');await p.selectOption('[data-rf="kind"]','run');await p.click('[data-t="prog"]');console.log('km card (with run day):',await p.locator('h3',{hasText:'Kilómetros'}).count());
console.log('ERRS',errs);await b.close()})();
