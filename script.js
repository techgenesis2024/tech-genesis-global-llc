const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
/* services */
const SVC=[["💻","Software Development","Technology","Custom web platforms built for speed and scale."],["🤖","Artificial Intelligence","Technology","AI assistants, automation and smart workflows."],["☁️","SaaS Products","Technology","Subscription portals with dashboards and payments."],["🌐","Web Development","Technology","Fast, mobile-first websites that convert."],["📱","Mobile App Development","Technology","App-style experiences for every screen."],["⚙️","Automation Solutions","Technology","Remove manual work with smart systems."],["🚀","Digital Transformation","Business","Move your business online, end to end."],["☁️","Cloud Solutions","Technology","Hosting, domains, SSL and deployment."],["🧭","Business Consulting","Business","Practical growth and operations guidance."],["🌱","Startup Solutions","Business","MVP to launch for new founders."],["🎨","UI/UX Design","Growth","Premium interfaces users love."],["👥","CRM Development","Business","Leads, follow-ups and pipelines in one place."],["🏭","ERP Solutions","Business","Inventory, billing and team operations."],["🛒","E-commerce Solutions","Growth","Stores with payments and order management."],["🔍","SEO & Marketing","Growth","Rank on Google, grow on social."],["🛡","Cyber Guidance","Business","Account-freeze and fraud-case guidance."],["📅","Booking Systems","Technology","Appointments, slots and reminders."],["💼","Hiring Solutions","Business","Remote talent pipelines for growing teams."]];
let filter='All';
function renderSvc(){
 const q=($('#search').value||'').toLowerCase();
 const list=SVC.filter(s=>(filter==='All'||s[2]===filter)&&(s[1]+' '+s[3]).toLowerCase().includes(q));
 $('#grid').innerHTML=list.map((s,i)=>`<article class="svc" style="animation-delay:${Math.min(i,8)*30}ms"><div class="svc-top"><span class="ic" aria-hidden="true">${s[0]}</span><small>${s[2]}</small></div><h3>${s[1]}</h3><p>${s[3]}</p></article>`).join('');
 $('#none').hidden=list.length>0;
 const st=$('#svcStatus');if(st)st.textContent=list.length+' of '+SVC.length+' services shown';
}
$('#search').addEventListener('input',renderSvc);
$$('.chip').forEach(c=>{c.setAttribute('aria-pressed',c.classList.contains('active'));c.onclick=()=>{$$('.chip').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});c.classList.add('active');c.setAttribute('aria-pressed','true');filter=c.dataset.f;renderSvc()}});
renderSvc();
/* enquiry modal — one simple step, sends via LinkedIn */
const modal=$('#modal');
function summary(){
 const b=$('#fBrand').value,n=$('#fName').value.trim(),biz=$('#fBiz').value.trim(),r=$('#fReq').value.trim();
 $('#summary').textContent=`Hello, I would like to enquire about ${b} (Tech Genesis Global LLC).`+(n?`\nName: ${n}`:'')+(biz?`\nBusiness / City: ${biz}`:'')+(r?`\nRequirement: ${r}`:'')+`\nPlease share the next steps.`;
}
['fBrand','fName','fBiz','fReq'].forEach(id=>$('#'+id).addEventListener('input',()=>{summary();const m=$('#copyMsg');m.textContent='';m.className='fine'}));
summary();
let lastFocus=null;
const bgEls=$$('header,main,footer,.bottom');
function openModal(){lastFocus=document.activeElement;modal.hidden=false;
 document.documentElement.classList.add('modal-open');document.body.style.overflow='hidden';
 bgEls.forEach(el=>{try{el.inert=true}catch(e){}});summary();$('#fBrand').focus()}
function closeModal(){modal.hidden=true;document.documentElement.classList.remove('modal-open');
 document.body.style.overflow='';bgEls.forEach(el=>{try{el.inert=false}catch(e){}});
 if(lastFocus&&document.contains(lastFocus))lastFocus.focus()}
modal.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return;
 const f=$$('#modal button,#modal select,#modal input,#modal textarea,#modal a[href]')
  .filter(el=>!el.disabled&&el.offsetParent!==null);
 if(!f.length)return;
 const first=f[0],last=f[f.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
$$('.enq').forEach(b=>b.onclick=openModal);
$('#mClose').onclick=closeModal;
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
$('#copy').onclick=async()=>{const m=$('#copyMsg');
 try{await navigator.clipboard.writeText($('#summary').textContent);
  m.textContent='Message copied. Please paste it into LinkedIn.';m.className='fine ok'}
 catch(e){m.textContent='Copy failed. Please select the message text manually.';m.className='fine err';
  const r=document.createRange();r.selectNodeContents($('#summary'));
  const sel=getSelection();sel.removeAllRanges();sel.addRange(r)}};

/* animated layer: scroll reveal + stagger, stat count-up, progress bar,
   header shadow. All skipped/static under reduced motion; content is
   fully visible without JS. Transform/opacity only, rAF-throttled. */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.04,rootMargin:'0px 0px -2% 0px'});
 $$('.section>.kick,.section>h2,.section>.sub,.card,.svc,.step,.t,.cert-list li,.engage div,.faq details,.founder,.finale,.ind span,.tools')
  .forEach(el=>{const sib=el.parentElement?[...el.parentElement.children].indexOf(el):0;
   el.style.setProperty('--d',(Math.min(sib,5)*45)+'ms');el.classList.add('rv');io.observe(el)});
 /* panel stats stay exact (no count-up) */
 setTimeout(()=>$$('.rv:not(.in)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in')}),1800);
}
/* progress bar + header shadow (user-driven, rAF-throttled) */
(()=>{const top=$('.top');let ticking=false;
 const update=()=>{ticking=false;const h=document.documentElement,
  max=h.scrollHeight-innerHeight;
  h.style.setProperty('--scroll',max>0?Math.min(scrollY/max,1):0);
  if(top)top.classList.toggle('scrolled',scrollY>8)};
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 addEventListener('resize',update,{passive:true});update()})();

/* premium layer: pointer spotlight + gentle tilt (fine pointer only),
   hero parallax var, scrollspy nav highlighting. All motion guarded by
   prefers-reduced-motion; no content or behaviour change. */
(()=>{const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 if(fine&&!reduced){
  const grid=$('#grid');
  if(grid)grid.addEventListener('pointermove',e=>{const el=e.target.closest('.svc');if(!el)return;
   const r=el.getBoundingClientRect();
   el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
   el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')},{passive:true});
  const spot=$$('.card,.step,.t,.engage div,.cert-list li,.faq details');
  spot.forEach(el=>el.addEventListener('pointermove',e=>{
   const r=el.getBoundingClientRect();
   el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
   el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
  },{passive:true}));
  /* smoothed tilt: lerp toward the pointer target each frame, settle
     back to flat on leave (transform vars only, fine pointer only) */
  const tilt=(el,max)=>{if(!el)return;
   let tx=0,ty=0,cx=0,cy=0,raf=0,inside=false;
   const loop=()=>{cx+=(tx-cx)*.16;cy+=(ty-cy)*.16;
    el.style.setProperty('--ry',(cx*max*2).toFixed(2)+'deg');
    el.style.setProperty('--rx',(-cy*max*2).toFixed(2)+'deg');
    if(inside||Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001)raf=requestAnimationFrame(loop);
    else{raf=0;el.classList.remove('tilting')}};
   el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
    inside=true;el.classList.add('tilting');
    tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;
    if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
   el.addEventListener('pointerleave',()=>{inside=false;tx=0;ty=0;
    if(!raf)raf=requestAnimationFrame(loop)})};
  tilt($('.panel'),2);tilt($('.f-photo'),3);
  $$('.card').forEach(c=>tilt(c,1.4));
  /* hero parallax: --sy feeds .deco-hero translateY (rAF-throttled) */
  let ticking=false;const par=()=>{ticking=false;
   document.documentElement.style.setProperty('--sy',Math.min(scrollY,900)+'px')};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(par)}},{passive:true});par();
  /* hero pointer parallax: --px/--py (-.5..5) drift the orbit art a
     few px against the copy; rAF-throttled, resets on leave */
  const hero=$('.hero');
  if(hero){let tick=false;
   hero.addEventListener('pointermove',e=>{if(tick)return;tick=true;
    requestAnimationFrame(()=>{tick=false;const r=hero.getBoundingClientRect();
     hero.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));
     hero.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))})},{passive:true});
   hero.addEventListener('pointerleave',()=>{
    hero.style.setProperty('--px',0);hero.style.setProperty('--py',0)})}
 }
 /* scrollspy: highlight current section in top + bottom nav */
 if('IntersectionObserver' in window){
  const links=$$('.top nav a,.bottom a');
  const spy=new IntersectionObserver(es=>es.forEach(e=>{
   if(!e.isIntersecting)return;const id='#'+e.target.id;
   links.forEach(a=>{const on=a.getAttribute('href')===id;
    a.classList.toggle('active',on);
    if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  }),{rootMargin:'-38% 0px -55% 0px'});
  ['home','brands','services','pricing','founder','faq'].forEach(id=>{
   const s=document.getElementById(id);if(s)spy.observe(s)});
 }
})();
