const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer=matchMedia('(pointer: fine)').matches;
$('#year').textContent=new Date().getFullYear();

// services (rendered to keep HTML light)
const SERVICES=[
['Software Development','Technology','Custom web platforms, dashboards and business systems.'],
['AI Solutions','Technology','AI-powered workflows, assistants and smart automation.'],
['SaaS Products','Technology','Multi-tenant portals with subscriptions and admin panels.'],
['Web Development','Technology','Fast, mobile-first websites that convert visitors.'],
['Mobile App Development','Technology','App-style experiences for customers and teams.'],
['Automation','Technology','Remove repetitive work with connected workflows.'],
['Cloud Solutions','Technology','Hosting, deployment and scalable cloud setup.'],
['Digital Transformation','Business','Digitise operations end to end.'],
['UI/UX Design','Growth','Clean product design people enjoy using.'],
['CRM Development','Business','Customer pipelines, follow-ups and reporting.'],
['ERP Solutions','Business','Operations, inventory and team management systems.'],
['E-commerce Solutions','Growth','Online stores with payments and order flows.'],
['Business Consulting','Business','Digital strategy for startups and SMEs.'],
['B2B Portal SaaS','Business','ZenovaBiz booking portals for local businesses.'],
['Bank Account Unfreeze Consultancy','Business','CyberShieldX guidance after cyber-fraud complaints.'],
['Remote Hiring & HR','Business','Zenova Consultancy hiring for support and sales roles.'],
['SEO & Digital Marketing','Growth','Search visibility and growth campaigns.'],
['Branding & Graphic Design','Growth','Logos, posters and brand identity.']];
$('#serviceGrid').innerHTML=SERVICES.map(([n,c,d])=>`<article class="card glass tilt service reveal" data-cat="${c}" data-name="${n.toLowerCase()}"><span class="tag">${c}</span><h3>${n}</h3><p>${d}</p><button class="link enquire-btn" data-service="${n}">Enquire →</button></article>`).join('');

// theme (dark hi-tech default, remembers choice)
const saved=localStorage.getItem('tg-theme');if(saved)document.documentElement.dataset.theme=saved;
$('#themeBtn').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('tg-theme',t);drawChart()};

// progress + top
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';$('#topBtn').style.display=h.scrollTop>600?'block':'none'},{passive:true});
$('#topBtn').onclick=()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'});

// cursor glow + magnetic + tilt (fine pointers only)
if(finePointer&&!reduced){
 const glow=$('#cursorGlow');
 addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';glow.style.opacity=1},{passive:true});
 $$('.magnetic').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
  el.addEventListener('pointerleave',()=>el.style.transform='');
 });
 $$('.tilt').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-3px)`});
  el.addEventListener('pointerleave',()=>el.style.transform='');
 });
}

// reveal + counters (true numbers only)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=+e.target.dataset.count,suf=e.target.dataset.suffix||'';
 if(reduced){e.target.textContent=end+suf;return}
 let n=0;const iv=setInterval(()=>{n++;e.target.textContent=n+suf;if(n>=end)clearInterval(iv)},28)}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));

// product tabs
$$('.tab').forEach(t=>t.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('active',x===t));
 $$('.panel').forEach(p=>p.hidden=p.dataset.panel!==t.dataset.tab)});

// filter + search
let filter='All';
function applyFilter(){let visible=0;$$('.service').forEach(c=>{const ok=(filter==='All'||c.dataset.cat===filter)&&c.dataset.name.includes($('#search').value.toLowerCase());c.style.display=ok?'':'none';if(ok)visible++});$('#noResult').hidden=visible>0}
$$('.chip').forEach(ch=>ch.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('active'));ch.classList.add('active');filter=ch.dataset.filter;applyFilter()});
$('#search').addEventListener('input',applyFilter);

// featured art lightbox
function openArt(card){$('#lbArt').innerHTML=card.querySelector('.art').outerHTML;$('#lbCaption').textContent=card.dataset.art;$('#lightbox').hidden=false}
$$('.art-card').forEach(c=>{c.onclick=()=>openArt(c);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openArt(c)}}});
$('#lbClose').onclick=()=>$('#lightbox').hidden=true;
$('#lightbox').addEventListener('click',e=>{if(e.target.id==='lightbox')$('#lightbox').hidden=true});

// enquiry multi-step
let brand='Tech Genesis Global LLC';
function showStep(n){$$('.step').forEach(s=>s.hidden=+s.dataset.step!==n);$$('.dot').forEach((d,i)=>d.classList.toggle('active',i<n))}
function openModal(service){if(service)$('#fService').value=service;$('#modal').hidden=false;showStep(1)}
document.addEventListener('click',e=>{const b=e.target.closest('.enquire-btn');if(b)openModal(b.dataset.service)});
$('#closeModal').onclick=()=>$('#modal').hidden=true;
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')$('#modal').hidden=true});
$$('.logo-pick button').forEach(b=>b.onclick=()=>{$$('.logo-pick button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');brand=b.dataset.brand});
$('#toStep2').onclick=()=>showStep(2);$('#back1').onclick=()=>showStep(1);
$('#toStep3').onclick=()=>{$('#summary').textContent=`Hello, I want to enquire about ${brand}.\nService: ${$('#fService').value||'-'}\nRequirement: ${$('#fReq').value||'-'}\nName: ${$('#fName').value||'-'}\nBusiness/City: ${$('#fBiz').value||'-'}\nPreferred reply: ${$('#fReply').value}`;showStep(3)};
$('#copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('#summary').textContent);$('#copyMsg').textContent='Copied. Paste it in LinkedIn message.'}catch{$('#copyMsg').textContent='Select the text above and copy manually.'}};
addEventListener('keydown',e=>{if(e.key==='Escape'){$('#modal').hidden=true;$('#lightbox').hidden=true;$('#aiBox').hidden=true}});

// assistant demo (rule-based, honest)
const RULES=[
[/zenovabiz|portal|booking|salon|clinic/i,'ZenovaBiz™ gives your business an online booking portal — 12 categories, 120 designs, plans from ₹999/month with a 7-day free trial. Visit zenovabiz.indevs.in to start.'],
[/cyber|blocked|freeze|frozen|unfreeze|bank/i,'CyberShieldX helps with bank accounts blocked after cyber-fraud complaints. It starts at ₹498 per complaint with a callback in 2–3 hours. No outcome is guaranteed — the bank/cyber cell decides. Portal: cybershieldnexgen.lovable.app'],
[/hir|job|consultancy|recruit|staff/i,'Zenova Consultancy hires for BPO, customer support, telecalling, inside sales and remote roles. Candidates never pay; companies pay commission on joining. Portal: zenodaglobal.indevs.in'],
[/price|pricing|cost|plan/i,'ZenovaBiz from ₹999/month (7-day trial) · CyberShieldX ₹498/complaint to start · Zenova Consultancy ₹0 for candidates. See the Pricing section for details.'],
[/project|website|software|app|saas|start/i,'Tap Enquire, pick a service and send the ready message via LinkedIn — Suman replies with next steps and a quote after understanding your requirement.'],
[/founder|suman|who/i,'Suman Kundu is Founder & CEO of CyberShieldX, ZenovaBiz™ and Zenova Consultancy under Tech Genesis Global LLC, based in Chandigarh.'],
[/hello|hi|hey/i,'Hello! Ask me about ZenovaBiz pricing, a blocked bank account, hiring, or starting a project.']];
function aiReply(q){const hit=RULES.find(([r])=>r.test(q));return hit?hit[1]:'I am a simple rule-based demo, so I may not know that. Try asking about ZenovaBiz, CyberShieldX, hiring or pricing — or tap Enquire to reach Suman directly.'}
function aiAdd(text,who){const d=document.createElement('div');d.className='ai-msg '+who;d.textContent=text;$('#aiLog').appendChild(d);$('#aiLog').scrollTop=1e6}
$('#aiFab').onclick=()=>{$('#aiBox').hidden=!$('#aiBox').hidden;if(!$('#aiBox').hidden)$('#aiInput').focus()};
$('#aiClose').onclick=()=>$('#aiBox').hidden=true;
$('#aiForm').onsubmit=e=>{e.preventDefault();const q=$('#aiInput').value.trim();if(!q)return;aiAdd(q,'user');$('#aiInput').value='';setTimeout(()=>aiAdd(aiReply(q),'bot'),reduced?0:350)};
$$('.ai-quick button').forEach(b=>b.onclick=()=>{aiAdd(b.textContent,'user');setTimeout(()=>aiAdd(aiReply(b.dataset.q),'bot'),reduced?0:300)});

// particle network hero (canvas; pauses off-screen / hidden tab; static if reduced motion)
const cv=$('#particleCanvas'),ctx=cv.getContext('2d');let W,H,pts=[],running=true;
function resize(){const dpr=Math.min(devicePixelRatio||1,1.6);W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const n=Math.min(90,Math.max(34,Math.floor(W*H/16000)));
 pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1+Math.random()*1.8}))}
function drawParticles(){
 ctx.clearRect(0,0,W,H);
 for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle='rgba(0,200,255,.85)';ctx.fill()}
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
  if(d<13000){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(37,99,235,${.34*(1-d/13000)})`;ctx.lineWidth=1;ctx.stroke()}}
 if(running&&!reduced)requestAnimationFrame(drawParticles)}
resize();drawParticles();
let rT;addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{resize();drawChart();if(reduced)drawParticles()},180)});
new IntersectionObserver(es=>{const vis=es[0].isIntersecting;if(vis&&!running){running=true;if(!reduced)drawParticles()}else if(!vis)running=false}).observe(cv);
document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running&&!reduced)drawParticles()});

// dashboard demo chart (illustrative data only)
function drawChart(){const c=$('#dashChart');if(!c)return;const dpr=Math.min(devicePixelRatio||1,2),w=c.offsetWidth,h=140;
 c.width=w*dpr;c.height=h*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 const data=[22,34,30,46,42,58,54,72,66,84,78,95],max=100,pad=10;
 const px=i=>pad+i*(w-pad*2)/(data.length-1),py=v=>h-14-(v/max)*(h-34);
 x.strokeStyle='rgba(0,180,255,.18)';for(let g=0;g<4;g++){x.beginPath();x.moveTo(pad,14+g*(h-28)/3);x.lineTo(w-pad,14+g*(h-28)/3);x.stroke()}
 const grad=x.createLinearGradient(0,0,0,h);grad.addColorStop(0,'rgba(0,200,255,.4)');grad.addColorStop(1,'rgba(124,58,237,0)');
 x.beginPath();data.forEach((v,i)=>i?x.lineTo(px(i),py(v)):x.moveTo(px(i),py(v)));
 x.lineTo(px(data.length-1),h-14);x.lineTo(px(0),h-14);x.closePath();x.fillStyle=grad;x.fill();
 x.beginPath();data.forEach((v,i)=>i?x.lineTo(px(i),py(v)):x.moveTo(px(i),py(v)));
 x.strokeStyle='#00c8ff';x.lineWidth=2.6;x.lineJoin='round';x.stroke();
 data.forEach((v,i)=>{x.beginPath();x.arc(px(i),py(v),3,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle='#2563eb';x.lineWidth=1.6;x.stroke()})}
drawChart();
