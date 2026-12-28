const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const guess=async(ses,id)=>{await p.click(`[data-ses="${ses}"]`);await p.click(`[data-pc="${id}"][data-j="0"]`);const v=await p.inputValue('#pcb');await p.click('#pcn');return id+'='+v};
await p.click('[data-day="0"]');
const out=[];
for(const id of ['incl','plano','aper','mil','elev','extp','extn'])out.push(await guess(0,id));
for(const id of ['jal','remc','rema','apt','cpred','cinc','cmart'])out.push(await guess(1,id));
for(const id of ['sent','prensa','extq','fem','abd','gem','crunch'])out.push(await guess(2,id));
for(const id of ['rum','gems'])out.push(await guess(5,id));
console.log(out.join(' '));
await p.click('[data-ses="1"]');await p.click('[data-pc="jal"][data-j="0"]');
console.log('label',await p.textContent('#pcml'),'step',await p.locator('#pcst .on').textContent());
await p.fill('#pcmv','47,3');console.log('free',await p.textContent('#pctot'));await p.click('#pcm\\+');console.log('+5',await p.textContent('#pctot'));
await p.screenshot({path:'s1.png'});await p.click('#pcy');console.log('w',await p.inputValue('[data-w="jal"][data-j="0"]'));
// variant En máquina on plano
await p.click('[data-ses="0"]');await p.selectOption('[data-var="plano"]','En máquina');await p.click('[data-pc="plano"][data-j="0"]');console.log('plano maquina',await p.inputValue('#pcb'));await p.click('#pcn');
console.log('ERRS',errs);await b.close()})();
