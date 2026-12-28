const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-day="0"]');await p.click('[data-ses="0"]');
await p.selectOption('[data-var="incl"]','Con mancuernas');
await p.click('[data-pc="incl"][data-j="0"]');console.log('guess',await p.inputValue('#pcb'),'visible plates?',await p.isVisible('#pcp'));
await p.fill('#pcmv','22');await p.click('#pcm\\+');console.log('tot',await p.textContent('#pctot'));
await p.click('[data-stp="2.5"]');await p.click('#pcm\\+');console.log('tot2',await p.textContent('#pctot'));
await p.screenshot({path:'r1.png'});
await p.click('#pcy');console.log('w',await p.inputValue('[data-w="incl"][data-j="0"]'));
await p.click('[data-pc="incl"][data-j="1"]');console.log('set2 bt',await p.inputValue('#pcb'),'val',await p.inputValue('#pcmv'),'step on',await p.locator('#pcst .on').textContent());await p.click('#pcn');
// elevaciones laterales: Con mancuernas
await p.selectOption('[data-var="elev"]','Con mancuernas');await p.click('[data-pc="elev"][data-j="0"]');console.log('elev',await p.inputValue('#pcb'));
// switch to cargable
await p.selectOption('#pcb','mc');console.log('mc plates visible',await p.isVisible('#pcp'),await p.inputValue('#pco'));await p.click('#pcn');
console.log('ERRS',errs);await b.close()})();
