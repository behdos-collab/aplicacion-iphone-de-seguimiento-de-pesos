const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const strip=p=>p.evaluate(()=>[...document.querySelectorAll('#strip .tile')].map(t=>t.querySelector('.d').textContent+':'+t.querySelector('.ab').textContent+(t.classList.contains('plan')?'~':'')).join(' '));
async function run(name,weeks,next){const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts/,r=>r.abort());
 await p.addInitScript(w=>{if(localStorage.getItem('seeded'))return;localStorage.setItem('seeded','1');localStorage.setItem('rutina-hibrida-v1',JSON.stringify({routine:{v:1,days:[]},weeks:w}))},weeks);
 await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
 console.log(name,'w51',await strip(p));await p.click('#nw');await p.waitForTimeout(100);console.log(name,'w52',await strip(p));return {c,p}}
const W={'w2026-51':{d:{4:{s:3,done:true},5:{s:4,done:true},6:{s:5,done:true}}}};
const {c,p}=await run('A user',W);
await p.click('[data-day="0"]');await p.waitForTimeout(150);console.log('Mon21 hero:',(await p.locator('.hero').innerText()).slice(0,60).replace(/\n/g,' | '));
await p.click('[data-day="1"]');await p.waitForTimeout(150);console.log('Tue22 hero:',(await p.locator('.hero').innerText()).slice(0,60).replace(/\n/g,' | '));
await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:'v1.png'});
await run('B fem wed',{'w2026-51':{d:{2:{s:5,done:true}}}});
await run('C pierna thu',{'w2026-51':{d:{3:{s:2,done:true}}}});
await run('D empty',{});
await run('E pierna today',{'w2026-51':{d:{6:{s:2,done:true}}}});
console.log('ERRS',errs);await b.close()})();
