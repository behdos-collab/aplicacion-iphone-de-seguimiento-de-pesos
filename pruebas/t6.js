const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.googleapis.com/**',r=>r.abort());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
await p.click('[data-day="0"]');await p.click('[data-ses="2"]'); // Pierna: sentadilla
await p.click('[data-pc="sent"][data-j="0"]');
await p.click('[data-pp="25"]');await p.click('[data-pp="2.5"]');
console.log('tot',await p.textContent('#pctot'),'|',await p.textContent('#pcs'));
await p.screenshot({path:'p1.png'});
await p.click('#pcy');console.log('set',await p.inputValue('[data-w="sent"][data-j="0"]'));
// reopen same set: prefilled
await p.click('[data-pc="sent"][data-j="0"]');console.log('prefill',await p.textContent('#pcs'));
await p.selectOption('#pcb','other');await p.fill('#pco','15');console.log('other bar',await p.textContent('#pctot'));
await p.click('#pcn');
// prensa default 0
await p.click('[data-pc="prensa"][data-j="0"]');console.log('prensa bar',await p.inputValue('#pcb'));await p.click('[data-pp="20"]');await p.click('[data-pp="20"]');await p.click('#pcy');console.log('prensa',await p.inputValue('[data-w="prensa"][data-j="0"]'));
console.log('ERRS',errs);await b.close()})();
