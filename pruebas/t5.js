const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const strip=async()=>(await p.locator('.tile .ab').allTextContents()).join(' ');
const hero=async()=>(await p.textContent('.hero .kind'))+' | '+(await p.textContent('.hero h2'));
console.log('today (Fri 18) no history:',await hero(),'| strip',await strip());
// Mark Mon(14) Empuje done, Tue Tirón done, Wed Pierna done (fixed weekdays via order? past days are unlogged -> choose session)
for(const [d,sx] of [[0,0],[1,1],[2,2]]){await p.click(`[data-day="${d}"]`);await p.click(`[data-ses="${sx}"]`);await p.click('#done');}
console.log('strip after Mon-Wed',await strip());
await p.click('[data-day="4"]');console.log('Fri suggested:',await hero());
// skip Fri; Sat suggestion
await p.click('[data-day="5"]');console.log('Sat (future) shows:',await hero());
// do it on Sat: enter weight on first exercise
await p.fill('[data-w="incl-v"][data-j="0"]','50');await p.waitForTimeout(100);await p.click('#done');
console.log('strip after Sat',await strip());
await p.click('[data-day="6"]');console.log('Sun next:',await hero());
// swap Sunday to Femoral and back
await p.click('[data-ses="5"]');console.log('Sun swapped:',await hero());
// fixed mode
await p.click('[data-t="rut"]');await p.click('[data-mode="fixed"]');await p.click('[data-t="dia"]');
console.log('fixed strip',await strip());
await p.click('[data-day="4"]');console.log('fixed Fri:',await hero());
// unassigned past day in order mode
await p.click('[data-t="rut"]');await p.click('[data-mode="order"]');await p.click('[data-t="dia"]');await p.click('#pw');await p.click('[data-day="3"]');
console.log('past empty:',await p.textContent('.hero h2'));
await p.click('#nw');await p.click('[data-t="prog"]');console.log('big',(await p.locator('.big').textContent()).replace(/\s+/g,' '));
await p.click('[data-t="dia"]');await p.click('[data-day="5"]');await p.screenshot({path:'h1.png'});
console.log('scrollW',await p.evaluate(()=>document.documentElement.scrollWidth));
console.log('ERRS',errs);await b.close()})();
