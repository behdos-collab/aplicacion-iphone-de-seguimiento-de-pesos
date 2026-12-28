const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-day="1"]');await p.click('[data-ses="1"]');
await p.evaluate(()=>window.scrollTo(0,700));const y0=await p.evaluate(()=>scrollY);
await p.selectOption('[data-var="jal"]','Dominadas');await p.waitForTimeout(200);console.log('scroll before/after',y0,await p.evaluate(()=>scrollY));
await p.addStyleTag({content:'header{position:static!important}'});await p.locator('.card',{has:p.locator('[data-var="jal"]')}).screenshot({path:'u3.png'});await b.close()})();
