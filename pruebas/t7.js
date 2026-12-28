const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-day="0"]');await p.click('[data-ses="0"]');
// Press inclinado variant Con mancuernas -> mc guess
await p.selectOption('[data-var="incl"]','Con mancuernas');
await p.click('[data-pc="incl"][data-j="0"]');console.log('guess',await p.inputValue('#pcb'),await p.inputValue('#pco'));
await p.click('[data-pp="10"]');await p.click('[data-pp="2.5"]');console.log('mc tot',await p.textContent('#pctot'),'|',await p.textContent('#pcs'));
await p.screenshot({path:'q1.png'});await p.click('#pcy');console.log('w',await p.inputValue('[data-w="incl"][data-j="0"]'));
// Pierna: sentadilla variant Hack squat -> maq
await p.click('[data-ses="2"]');await p.selectOption('[data-var="sent"]','Hack squat');
await p.click('[data-pc="sent"][data-j="0"]');console.log('hack guess',await p.inputValue('#pcb'),'['+await p.inputValue('#pco')+']',await p.textContent('#pcs'));
await p.fill('#pco','40');await p.click('[data-pp="20"]');await p.click('[data-pp="20"]');console.log('with sled',await p.textContent('#pctot'));
await p.uncheck('#pci');console.log('without',await p.textContent('#pctot'));await p.check('#pci');
await p.screenshot({path:'q2.png'});await p.click('#pcy');
await p.click('[data-pc="sent"][data-j="1"]');console.log('remembered',await p.inputValue('#pcb'),await p.inputValue('#pco'),await p.isChecked('#pci'));await p.click('#pcn');
// prensa
await p.click('[data-pc="prensa"][data-j="0"]');console.log('prensa',await p.inputValue('#pcb'));await p.click('#pcn');
// reopen set 0 prefill with sled
await p.click('[data-pc="sent"][data-j="0"]');console.log('prefill',await p.textContent('#pcs'));
console.log('ERRS',errs);await b.close()})();
