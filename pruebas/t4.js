const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-day="0"]');if(await p.locator('[data-ses="0"]').count()&&!(await p.locator('[data-ses="0"].on').count()))await p.click('[data-ses="0"]');
console.log('btn',await p.locator('[data-tm="incl"]').textContent(),await p.locator('[data-tm="aper"]').textContent());
await p.fill('[data-w="incl"][data-j="0"]','60');await p.fill('[data-r="incl"][data-j="0"]','8');
await p.locator('[data-r="incl"][data-j="0"]').blur();await p.waitForTimeout(400);
console.log('timer',await p.isVisible('#tmr'),await p.textContent('#tmn'),await p.textContent('#tmt'));
await p.click('#tm\\+');console.log('+15',await p.textContent('#tmt'));
await p.screenshot({path:'g1.png'});
// stepper on isolation
await p.click('[data-st="r"][data-ex="aper"][data-j="0"][data-d="1"]');await p.waitForTimeout(300);
console.log('iso',await p.textContent('#tmn'),await p.textContent('#tmt'));
// fast-forward to end
await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('rutina-hibrida-v1-timer'));});
await p.click('#tm-');for(let n=0;n<6;n++)await p.click('#tm-');await p.waitForTimeout(400);
console.log('end',await p.textContent('#tmn'),await p.getAttribute('#tmr','class'));
await p.screenshot({path:'g2.png'});
await p.click('#tmx');console.log('closed',await p.isVisible('#tmr'));
// persistence across reload
await p.click('[data-tm="incl"]');await p.reload();await p.waitForTimeout(500);console.log('after reload',await p.isVisible('#tmr'),await p.textContent('#tmt'));
// routine setting
await p.click('[data-t="rut"]');await p.fill('[data-rs="restI"]','75');await p.click('[data-t="dia"]');await p.click('[data-day="0"]');if(await p.locator('[data-ses="0"]').count()&&!(await p.locator('[data-ses="0"].on').count()))await p.click('[data-ses="0"]');
console.log('btn2',await p.locator('[data-tm="aper"]').textContent());
console.log('ERRS',errs);await b.close()})();
