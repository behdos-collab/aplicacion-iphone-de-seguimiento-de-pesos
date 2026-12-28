const {chromium,devices}=require('playwright');
(async()=>{
const b=await chromium.launch();
const errs=[];
async function page(mock){
 const c=await b.newContext({...devices['iPhone 13']});
 const p=await c.newPage();
 p.on('pageerror',e=>errs.push('pageerror '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
 await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 if(mock) await p.addInitScript(()=>{
  const store=window.__store={};const subs=[];
  const emit=()=>{const docs=Object.keys(store).map(id=>({id,exists:true,data:()=>JSON.parse(JSON.stringify(store[id])),metadata:{fromCache:false}}));subs.forEach(f=>f({docs,metadata:{fromCache:false,hasPendingWrites:false}}))};
  const coll={doc:id=>({set:async b=>{store[id]=JSON.parse(JSON.stringify(b));setTimeout(emit,10)}}),onSnapshot:(n)=>{subs.push(n);setTimeout(emit,50);return()=>{}}};
  window.claude={use:async n=>n==='db'?{collection:p=>{if(p!=='data/users/u1')throw new Error('bad '+p);return coll}}:n==='user'?{id:async()=>'u1'}:null};
 });
 await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));
 return {c,p};
}
let {c,p}=await page(false);
await p.waitForTimeout(300);
// go to Monday of previous week, log bench
await p.click('#pw');await p.click('[data-day="0"]');
await p.click('#done');
await p.fill('[data-w="banca"][data-j="0"]','60');await p.fill('[data-r="banca"][data-j="0"]','8');
await p.fill('[data-w="banca"][data-j="1"]','60');await p.fill('[data-r="banca"][data-j="1"]','7');
// variant
await p.selectOption('[data-var="domin"]','Sin lastre');
// run tuesday
await p.click('[data-day="1"]');await p.click('#done');await p.fill('[data-run="min"]','40');await p.fill('[data-run="km"]','7');
console.log('pace',await p.textContent('#pace'));
// current week monday: repeat & stepper
await p.click('#nw');await p.click('[data-day="0"]');
console.log('prev line',await p.locator('.prev').first().textContent());
await p.click('[data-copy="banca"]');
await p.click('[data-st="w"][data-ex="banca"][data-j="0"][data-d="2.5"]');
console.log('stepped',await p.inputValue('[data-w="banca"][data-j="0"]'));
console.log('record?',await p.locator('.rec').count());
// new variant
await p.selectOption('[data-var="incl"]','__new');await p.fill('.nv input','Máquina convergente');await p.click('.nv button');
console.log('variant sel',await p.inputValue('[data-var="incl"]'));
await p.click('#done');
// rest day checklist
await p.click('[data-day="6"]');await p.check('[data-chk="0"]');
await p.screenshot({path:'d1.png',fullPage:false});
// progress
await p.click('[data-t="prog"]');await p.waitForTimeout(200);
console.log('big',await p.locator('.big').textContent());
console.log('svg circles',await p.locator('#ch circle').count());
await p.screenshot({path:'d2.png',fullPage:true});
await p.click('[data-met="rm"]');
// routine
await p.click('[data-t="rut"]');await p.click('[data-rd="2"]');await p.click('#radd');await p.keyboard.type('Hip thrust');
await p.click('[data-del="0"]');await p.click('#my');
console.log('lower ex',await p.locator('[data-ef="name"]').evaluateAll(a=>a.map(x=>x.value).join('|')));
await p.screenshot({path:'d3.png',fullPage:true});
// reload persists
await p.reload();await p.waitForTimeout(300);
console.log('after reload tab',await p.locator('#tabs .on').textContent());
await p.click('[data-t="dia"]');await p.click('[data-day="0"]');
console.log('persist w',await p.inputValue('[data-w="banca"][data-j="0"]'));
const sw=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('scrollW',sw);
// dark mode
await p.evaluate(()=>document.documentElement.dataset.theme='dark');await p.screenshot({path:'d4.png'});
await c.close();
// mock db
({c,p}=await page(true));
await p.waitForTimeout(400);
console.log('sync',await p.textContent('#sync'));
await p.click('[data-day="0"]');await p.click('#done');await p.fill('[data-w="banca"][data-j="0"]','70');
await p.waitForTimeout(1500);
console.log('sync2',await p.textContent('#sync'));
console.log('store keys',await p.evaluate(()=>Object.keys(window.__store)));
console.log('store w',await p.evaluate(()=>JSON.stringify(Object.entries(window.__store).find(([k])=>k.startsWith('w'))[1].d)));
console.log('still value',await p.inputValue('[data-w="banca"][data-j="0"]'));
await c.close();
console.log('ERRS',errs);
await b.close();
})();
