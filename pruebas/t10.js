const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
async function page(init){const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());if(init)await p.addInitScript(init);await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(400);return {c,p}}
// v2 routine with old equipment variants + custom one + logs with 'Agarre neutro'
let {c,p}=await page(()=>{if(localStorage.getItem('seeded'))return;localStorage.setItem('seeded','1');
 const r={v:2,_t:5,days:[0,1,2,3,4,5,6].map(i=>({kind:i===3||i===6?'rest':'gym',title:'D'+i,sub:'',steps:[],focus:'',ex:i===1?[{id:'jal',name:'Jalón',sets:3,reps:'8-12',variants:['Agarre neutro','Agarre prono','Unilateral','Mi jalón raro'],b:true}]:[]}))};
 localStorage.setItem('rutina-hibrida-v1',JSON.stringify({routine:r,weeks:{'w2026-50':{_t:5,d:{1:{done:true,s:1,ex:{jal:{v:'Agarre neutro',s:[{w:'50',r:'12'},{w:'50',r:'12'},{w:'50',r:'12'}]}}}}}}}))});
await p.click('[data-day="1"]');await p.click('[data-ses="1"]');
console.log('opts',(await p.locator('[data-var="jal"] option').allTextContents()).join(' | '));
console.log('prev',await p.locator('.prev').allTextContents());
// pick Dominadas
await p.selectOption('[data-var="jal"]','Dominadas');
console.log('title',await p.locator('.exh b').first().textContent(),'| sub',await p.locator('.exh .tgt').first().textContent(),'| prev count',await p.locator('.card .prev').count());
await p.click('[data-pc="jal"][data-j="0"]');console.log('calc',await p.inputValue('#pcb'),await p.textContent('#pcml'));await p.fill('#pcmv','10');await p.click('#pcy');
await p.fill('[data-r="jal"][data-j="0"]','8');await p.click('#done');
// next week: Dominadas history separate
await p.click('#nw');await p.click('[data-day="1"]');await p.click('[data-ses="1"]');
console.log('nw base prev',await p.locator('.ref').first().textContent());
await p.selectOption('[data-var="jal"]','Dominadas');console.log('nw dom prev',await p.locator('.ref').first().textContent());
await p.selectOption('[data-var="jal"]','');console.log('back',await p.locator('.exh b').first().textContent());
await p.click('#pw');
await p.click('[data-t="prog"]');await p.selectOption('#exsel','jal');
console.log('alt chips',(await p.locator('[data-alt]').allTextContents()).join('|'),'pts',await p.locator('#ch circle').count());
await p.click('[data-alt="Dominadas"]');console.log('dom pts',await p.locator('#ch circle').count());
await p.screenshot({path:'u1.png',fullPage:true});
await p.click('[data-t="rut"]');await p.click('[data-rd="1"]');console.log('rut alts',await p.inputValue('[data-ef="variants"][data-j="0"]'));
console.log('v',await p.evaluate(()=>JSON.parse(localStorage.getItem('rutina-hibrida-v1')).routine.v));
await c.close();
// fresh: guesses for all alternatives
({c,p}=await page());await p.click('[data-day="0"]');
const res=[];for(const [ses,id] of [[0,'incl'],[0,'plano'],[0,'aper'],[0,'mil'],[0,'elev'],[0,'extp'],[0,'extn'],[1,'jal'],[1,'remc'],[1,'rema'],[1,'apt'],[1,'cpred'],[1,'cinc'],[1,'cmart'],[2,'sent'],[2,'prensa'],[2,'extq'],[2,'fem'],[2,'abd'],[2,'gem'],[2,'crunch'],[5,'rum'],[5,'gems']]){
 await p.click(`[data-ses="${ses}"]`);const alts=await p.locator(`[data-var="${id}"] option`).evaluateAll(a=>a.map(o=>o.value).filter(v=>v&&v!=='__new'));
 const g=[];for(const a of ['',...alts]){await p.selectOption(`[data-var="${id}"]`,a);await p.click(`[data-pc="${id}"][data-j="0"]`);g.push((a||'·base')+'='+await p.inputValue('#pcb'));await p.click('#pcn')}
 res.push(id+': '+g.join(', '))}
console.log(res.join('\n'));
console.log('ERRS',errs);await b.close()})();
