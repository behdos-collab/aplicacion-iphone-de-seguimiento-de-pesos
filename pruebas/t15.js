const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:2});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts/,r=>r.abort());
const W={'w2026-51':{d:{0:{s:0,done:true,ex:{
 incl:{v:'',s:[{w:'60',r:'10'},{w:'60',r:'10'},{w:'60',r:'10'}]},
 plano:{v:'',s:[{w:'30',r:'9'},{w:'30',r:'8'}]},
 aper:{v:'',s:[{w:'20',r:'8'},{w:'20',r:'9'}]},
 mil:{v:'',s:[{w:'40',r:'7'}]}}}}}};
await p.addInitScript(w=>{if(localStorage.getItem('seeded'))return;localStorage.setItem('seeded','1');localStorage.setItem('rutina-hibrida-v1',JSON.stringify({routine:{v:1,days:[]},weeks:w}))},W);
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-day="1"]');await p.click('[data-ses="0"]');await p.waitForTimeout(150);
for(const t of await p.locator('.ref').allInnerTexts())console.log('---\n'+t);
console.log('placeholder incl0',await p.getAttribute('[data-w="incl"][data-j="0"]','placeholder'));
await p.locator('.card',{has:p.locator('[data-var="incl"]')}).screenshot({path:'w1.png'});
await p.click('[data-sug="incl"]');await p.waitForTimeout(150);
console.log('after use',await p.locator('[data-w="incl"]').evaluateAll(a=>a.map(x=>x.value)));
await p.selectOption('[data-var="incl"]',{index:1});await p.waitForTimeout(150);
console.log('alt ref:',await p.locator('.card',{has:p.locator('[data-var="incl"]')}).locator('.ref').innerText());
console.log('ERRS',errs);await b.close()})();
