const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
async function page(init){const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
 p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 if(init)await p.addInitScript(init);await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(400);return {c,p}}
// 1. old v1 local data with logs
let {c,p}=await page(()=>{if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem('rutina-hibrida-v1',JSON.stringify({routine:{v:1,_t:5,days:Array(7).fill(0).map(()=>({kind:'gym',title:'Viejo',sub:'',ex:[{id:'elev',name:'Elev',sets:3,reps:'12-15',variants:[]}],steps:[],focus:''}))},weeks:{'w2026-50':{_t:5,d:{0:{done:true,ex:{elev:{v:'',s:[{w:'10',r:'20'},{w:'10',r:'20'},{w:'10',r:'20'}]}}}}}}}))}});
await p.click('[data-day="0"]');if(await p.locator('[data-ses="0"]').count()&&!(await p.locator('[data-ses="0"].on').count()))await p.click('[data-ses="0"]');
console.log('title',await p.textContent('.hero h2'));
console.log('names',await p.locator('.exh b').allTextContents());
console.log('tgt',await p.locator('.tgt').first().textContent());
await p.click('[data-day="3"]');console.log('thu',await p.textContent('.hero h2'));
await p.click('[data-day="6"]');console.log('sun',await p.textContent('.hero h2'));
// next week monday: hint for elev
await p.click('#nw');await p.click('[data-day="0"]');if(await p.locator('[data-ses="0"]').count()&&!(await p.locator('[data-ses="0"].on').count()))await p.click('[data-ses="0"]');
console.log('hints',await p.locator('.prev').allTextContents());
await p.screenshot({path:'f1.png',fullPage:true});
await p.click('[data-t="prog"]');console.log('big',(await p.locator('.big').textContent()).replace(/\s+/g,' '));
await p.screenshot({path:'f2.png'});
await p.click('[data-t="rut"]');await p.click('[data-rd="4"]');
console.log('fri ex',await p.locator('[data-ef="name"]').evaluateAll(a=>a.map(x=>x.value).join('|')));
await p.reload();await p.waitForTimeout(300);console.log('v after reload',await p.evaluate(()=>JSON.parse(localStorage.getItem('rutina-hibrida-v1')).routine.v));
await c.close();
// 2. remote v1 routine, no local
({c,p}=await page(()=>{const store=window.__store={routine:{v:1,_t:999999999999999,days:Array(7).fill(0).map(()=>({kind:'gym',title:'Remoto viejo',sub:'',ex:[],steps:[],focus:''}))}};const subs=[];
 const emit=()=>{const docs=Object.keys(store).map(id=>({id,data:()=>JSON.parse(JSON.stringify(store[id]))}));subs.forEach(f=>f({docs,metadata:{fromCache:false}}))};
 const coll={doc:id=>({set:async b=>{store[id]=JSON.parse(JSON.stringify(b));setTimeout(emit,10)}}),onSnapshot:n=>{subs.push(n);setTimeout(emit,50);return()=>{}}};
 window.claude={use:async n=>n==='db'?{collection:()=>coll}:n==='user'?{id:async()=>'u1'}:null}}));
await p.waitForTimeout(1500);
await p.click('[data-day="1"]');console.log('remote tue',await p.textContent('.hero h2'),'store v',await p.evaluate(()=>window.__store.routine.v),await p.textContent('#sync'));
console.log('scrollW',await p.evaluate(()=>document.documentElement.scrollWidth));
console.log('ERRS',errs);await b.close()})();
