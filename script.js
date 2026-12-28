const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
$('#year').textContent=new Date().getFullYear();
/* theme */
$('#theme').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'light':'dark';drawChart(curMode)};
/* progress + top */
addEventListener('scroll',()=>{const d=document.documentElement;$('#progress').style.width=(d.scrollTop/(d.scrollHeight-innerHeight)*100)+'%';$('#top').classList.toggle('show',d.scrollTop>700)},{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'});
/* cursor glow + magnetic */
if(fine&&!reduced){addEventListener('pointermove',e=>{$('#glow').style.left=e.clientX+'px';$('#glow').style.top=e.clientY+'px'});
$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});}
/* reveal + counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('inview');io.unobserve(e.target)}}),{threshold:.14});
$$('.rv,.console').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||'';let t0=performance.now();const tick=t=>{const p=reduced?1:Math.min(1,(t-t0)/1500);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.5});
$$('[data-n]').forEach(el=>cio.observe(el));
/* NEURAL GLOBE */
(function(){const c=$('#globe'),x=c.getContext('2d');let W,H,pts=[],rot=0,mx=0,my=0,run=true;
function size(){const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size);
const N=innerWidth<640?260:460;
for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=i*2.399963;pts.push({x:Math.cos(th)*r,y,z:Math.sin(th)*r})}
if(fine)addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*.7;my=(e.clientY/innerHeight-.5)*.5});
new IntersectionObserver(e=>run=e[0].isIntersecting).observe(c);
document.addEventListener('visibilitychange',()=>run=!document.hidden);
function frame(){requestAnimationFrame(frame);if(!run)return;rot+=reduced?0:.0022;
 const cx=W/2,cy=H*.52,R=Math.min(W,H)*.42,cr=Math.cos(rot+mx),sr=Math.sin(rot+mx),ct=Math.cos(.42+my),st=Math.sin(.42+my);
 x.clearRect(0,0,W,H);const P=pts.map(p=>{let X=p.x*cr-p.z*sr,Z=p.x*sr+p.z*cr,Y=p.y*ct-Z*st;Z=p.y*st+Z*ct;const s=1/(1.9-Z*.55);return{x:cx+X*R*s,y:cy+Y*R*s,z:Z,s}});
 x.lineWidth=1;
 for(let i=0;i<P.length;i+=3){const a=P[i];if(a.z<-.15)continue;for(let j=i+3;j<Math.min(i+42,P.length);j+=3){const b=P[j];const dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<5200){x.strokeStyle=`rgba(0,229,255,${(1-d2/5200)*.34*(a.z+.6)})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
 P.forEach((p,i)=>{const a=.25+Math.max(0,p.z)*.75;x.fillStyle=i%17===0?`rgba(255,138,0,${a})`:i%11===0?`rgba(168,85,247,${a})`:`rgba(0,229,255,${a})`;x.beginPath();x.arc(p.x,p.y,(i%17===0?2.6:1.7)*p.s,0,7);x.fill()});
 const g=x.createRadialGradient(cx,cy,R*.1,cx,cy,R*1.25);g.addColorStop(0,'rgba(59,130,246,.16)');g.addColorStop(1,'transparent');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*1.25,0,7);x.fill();
}frame();})();
/* services */
const SVC=[["💻","Software Development","Technology","Custom web platforms built for speed and scale."],["🤖","Artificial Intelligence","Technology","AI assistants, automation and smart workflows."],["☁️","SaaS Products","Technology","Subscription portals with dashboards and payments."],["🌐","Web Development","Technology","Fast, mobile-first websites that convert."],["📱","Mobile App Development","Technology","App-style experiences for every screen."],["⚙️","Automation Solutions","Technology","Remove manual work with smart systems."],["🚀","Digital Transformation","Business","Move your business online, end to end."],["☁️","Cloud Solutions","Technology","Hosting, domains, SSL and deployment."],["🧭","Business Consulting","Business","Practical growth and operations guidance."],["🌱","Startup Solutions","Business","MVP to launch for new founders."],["🎨","UI/UX Design","Growth","Premium interfaces users love."],["👥","CRM Development","Business","Leads, follow-ups and pipelines in one place."],["🏭","ERP Solutions","Business","Inventory, billing and team operations."],["🛒","E-commerce Solutions","Growth","Stores with payments and order management."],["🔍","SEO & Marketing","Growth","Rank on Google, grow on social."],["🛡","Cyber Guidance","Business","Account-freeze and fraud-case guidance."],["📅","Booking Systems","Technology","Appointments, slots and reminders."],["💼","Hiring Solutions","Business","Remote talent pipelines for growing teams."]];
let filter='All';
function render(){const q=$('#search').value.toLowerCase();const list=SVC.filter(s=>(filter==='All'||s[2]===filter)&&(s[1]+s[3]).toLowerCase().includes(q));
$('#grid').innerHTML=list.map(s=>`<article class="svc"><span class="cat">${s[2].toUpperCase()}</span><div class="ic">${s[0]}</div><h3>${s[1]}</h3><p>${s[3]}</p></article>`).join('');
$('#none').hidden=list.length>0}
render();$('#search').oninput=render;
$$('.chip').forEach(ch=>ch.onclick=()=>{$$('.chip').forEach(c=>c.classList.remove('active'));ch.classList.add('active');filter=ch.dataset.f;render()});
/* console chart */
let curMode='activity';
const DATA={activity:[22,35,30,48,42,60,55,74,68,88,82,100],bookings:[12,18,16,26,24,34,31,42,39,52,48,61],cases:[30,26,34,29,38,33,42,37,45,41,50,47]};
function drawChart(mode){curMode=mode;const c=$('#chart'),x=c.getContext('2d');const d=Math.min(devicePixelRatio||1,2);const W=c.clientWidth||640,H=190;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
const data=DATA[mode],max=Math.max(...data)*1.15,pad=26;
x.strokeStyle='rgba(148,184,255,.18)';x.lineWidth=1;
for(let i=0;i<4;i++){const y=pad+i*(H-2*pad)/3;x.beginPath();x.moveTo(pad,y);x.lineTo(W-pad,y);x.stroke()}
const pts=data.map((v,i)=>[pad+i*(W-2*pad)/(data.length-1),H-pad-(v/max)*(H-2*pad)]);
const grad=x.createLinearGradient(0,0,W,0);grad.addColorStop(0,'#00e5ff');grad.addColorStop(.55,'#3b82f6');grad.addColorStop(1,'#ec4899');
const fill=x.createLinearGradient(0,0,0,H);fill.addColorStop(0,'rgba(0,229,255,.32)');fill.addColorStop(1,'transparent');
x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.lineTo(W-pad,H-pad);x.lineTo(pad,H-pad);x.closePath();x.fillStyle=fill;x.fill();
x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.strokeStyle=grad;x.lineWidth=3;x.lineJoin='round';x.stroke();
pts.forEach(p=>{x.fillStyle='#fff';x.beginPath();x.arc(p[0],p[1],3.4,0,7);x.fill()});}
$$('.ct').forEach(b=>b.onclick=()=>{$$('.ct').forEach(t=>t.classList.remove('active'));b.classList.add('active');drawChart(b.dataset.m);log('view → '+b.dataset.m+' (demo)')});
addEventListener('resize',()=>drawChart(curMode));setTimeout(()=>drawChart('activity'),60);
const LINES=['▸ zenovabiz portal · health OK (demo)','▸ cybershieldx · case queue synced (demo)','▸ consultancy · pipeline refreshed (demo)','▸ genesis-os · all brands nominal (demo)'];let li=0;
function log(m){const el=$('#conLog');const d=document.createElement('div');d.textContent=m||LINES[li++%LINES.length];el.prepend(d);while(el.children.length>4)el.lastChild.remove()}
log();if(!reduced)setInterval(log,3400);
setInterval(()=>{$('#clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour12:false})},1000);
/* art lightbox */
$$('.art-card').forEach(card=>{const open=()=>{$('#lbArt').innerHTML=card.querySelector('.art').outerHTML;$('#lbCap').textContent=card.dataset.art;$('#lb').hidden=false};
card.onclick=open;card.onkeydown=e=>{if(e.key==='Enter')open()}});
$('#lbClose').onclick=()=>$('#lb').hidden=true;$('#lb').onclick=e=>{if(e.target.id==='lb')$('#lb').hidden=true};
/* assistant */
const ai=$('#aiBox');$('#aiFab').onclick=()=>ai.hidden=!ai.hidden;$('#aiClose').onclick=()=>ai.hidden=true;
function reply(q){q=q.toLowerCase();
 if(q.includes('zenova')||q.includes('price')||q.includes('portal'))return 'ZenovaBiz™ plans: ₹999 / ₹1,499 / ₹1,999 per month, 7-day free trial, 12 categories & 120 designs. Founding discount on 6-month advance (first 50, by 31 Mar 2027). Start at zenovabiz.indevs.in';
 if(q.includes('block')||q.includes('cyber')||q.includes('account')||q.includes('freeze'))return 'CyberShieldX helps with accounts blocked after cyber-fraud complaints: ₹498 per complaint to start, callback in 2–3 hours, ₹1,999 representation only if needed. No outcome is guaranteed.';
 if(q.includes('hir')||q.includes('job')||q.includes('consult'))return 'Zenova Consultancy hires for BPO, support, telecalling, inside sales & remote roles. Candidates pay ₹0; companies pay commission on joining.';
 if(q.includes('project')||q.includes('start')||q.includes('website'))return 'Tap Enquire, pick a brand, and send the ready message via LinkedIn — Suman replies with next steps.';
 if(q.includes('founder')||q.includes('suman'))return 'Suman Kundu is Founder & CEO of CyberShieldX, ZenovaBiz™ and Zenova Consultancy under Tech Genesis Global LLC, based in Chandigarh.';
 return 'I am a rule-based demo. Try: ZenovaBiz price, account blocked, hiring, or start project.'}
function ask(q){if(!q.trim())return;const logEl=$('#aiLog');
 logEl.insertAdjacentHTML('beforeend',`<div class="msg me"></div>`);logEl.lastChild.textContent=q;
 setTimeout(()=>{logEl.insertAdjacentHTML('beforeend',`<div class="msg bot"></div>`);logEl.lastChild.textContent=reply(q);logEl.scrollTop=1e6},reduced?0:420);
 logEl.scrollTop=1e6}
$('#aiForm').onsubmit=e=>{e.preventDefault();ask($('#aiInput').value);$('#aiInput').value=''};
$$('.ai-quick button').forEach(b=>b.onclick=()=>ask(b.dataset.q));
/* enquiry */
let brand='Tech Genesis Global LLC';
$$('.pick button').forEach(b=>b.onclick=()=>{$$('.pick button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');brand=b.dataset.b});
function step(n){$$('.mstep').forEach(s=>s.hidden=+s.dataset.s!==n);$$('.mdots span').forEach((d,i)=>d.classList.toggle('on',i<n))}
$$('.enq').forEach(b=>b.onclick=()=>{$('#modal').hidden=false;step(1)});
$('#mClose').onclick=()=>$('#modal').hidden=true;$('#modal').onclick=e=>{if(e.target.id==='modal')$('#modal').hidden=true};
$('#to2').onclick=()=>step(2);$('#back1').onclick=()=>step(1);
$('#to3').onclick=()=>{step(3);$('#summary').textContent=
`Hello Suman, I want to enquire about ${brand}.
Service: ${$('#fService').value||'-'}
Requirement: ${$('#fReq').value||'-'}
Name: ${$('#fName').value||'-'}
Business/City: ${$('#fBiz').value||'-'}
Preferred reply: ${$('#fReply').value}`};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#summary').textContent);$('#copyMsg').textContent='Copied ✓ Paste it on LinkedIn.'}catch{$('#copyMsg').textContent='Select the text above and copy manually.'}};
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#modal').hidden=true;$('#lb').hidden=true;ai.hidden=true}});
