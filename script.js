const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
/* services */
const SVC=[["💻","Software Development","Technology","Custom web platforms built for speed and scale."],["🤖","Artificial Intelligence","Technology","AI assistants, automation and smart workflows."],["☁️","SaaS Products","Technology","Subscription portals with dashboards and payments."],["🌐","Web Development","Technology","Fast, mobile-first websites that convert."],["📱","Mobile App Development","Technology","App-style experiences for every screen."],["⚙️","Automation Solutions","Technology","Remove manual work with smart systems."],["🚀","Digital Transformation","Business","Move your business online, end to end."],["☁️","Cloud Solutions","Technology","Hosting, domains, SSL and deployment."],["🧭","Business Consulting","Business","Practical growth and operations guidance."],["🌱","Startup Solutions","Business","MVP to launch for new founders."],["🎨","UI/UX Design","Growth","Premium interfaces users love."],["👥","CRM Development","Business","Leads, follow-ups and pipelines in one place."],["🏭","ERP Solutions","Business","Inventory, billing and team operations."],["🛒","E-commerce Solutions","Growth","Stores with payments and order management."],["🔍","SEO & Marketing","Growth","Rank on Google, grow on social."],["🛡","Cyber Guidance","Business","Account-freeze and fraud-case guidance."],["📅","Booking Systems","Technology","Appointments, slots and reminders."],["💼","Hiring Solutions","Business","Remote talent pipelines for growing teams."]];
let filter='All';
function renderSvc(){
 const q=($('#search').value||'').toLowerCase();
 const list=SVC.filter(s=>(filter==='All'||s[2]===filter)&&(s[1]+' '+s[3]).toLowerCase().includes(q));
 $('#grid').innerHTML=list.map((s,i)=>`<article class="svc" style="animation-delay:${Math.min(i,8)*35}ms"><span class="ic">${s[0]}</span><small>${s[2]}</small><h3>${s[1]}</h3><p>${s[3]}</p></article>`).join('');
 $('#none').hidden=list.length>0;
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
['fBrand','fName','fBiz','fReq'].forEach(id=>$('#'+id).addEventListener('input',summary));
summary();
let lastFocus=null;
function openModal(){lastFocus=document.activeElement;modal.hidden=false;document.body.style.overflow='hidden';summary();$('#fBrand').focus()}
function closeModal(){modal.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
$$('.enq').forEach(b=>b.onclick=openModal);
$('#mClose').onclick=closeModal;
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#summary').textContent);$('#copyMsg').textContent='Message copied. Please paste it into LinkedIn.'}catch(e){$('#copyMsg').textContent='Copy failed. Please select the message text manually.'}};

/* animated layer: scroll reveal + stagger, stat count-up, progress bar,
   header shadow. All skipped/static under reduced motion; content is
   fully visible without JS. Transform/opacity only, rAF-throttled. */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});
 $$('.section>.kick,.section>h2,.section>.sub,.card,.svc,.step,.t,.cert-list li,.engage div,.faq details,.founder,.finale,.ind span,.tools')
  .forEach(el=>{const sib=el.parentElement?[...el.parentElement.children].indexOf(el):0;
   el.style.setProperty('--d',(Math.min(sib,5)*60)+'ms');el.classList.add('rv');io.observe(el)});
 /* count-up panel stats once, ending on the exact printed number */
 const stats=$$('.panel-stats strong');
 if(stats.length){const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.disconnect();
   stats.forEach(el=>{const m=el.textContent.trim().match(/^(\d+)(.*)$/);if(!m)return;
    const end=+m[1],suf=m[2],t0=performance.now(),dur=900;
    const tick=t=>{const k=Math.min((t-t0)/dur,1),ease=1-Math.pow(1-k,3);
     el.textContent=Math.round(end*ease)+suf;if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick)})}),{threshold:.4});
  cio.observe(stats[0])}
}
/* progress bar + header shadow (user-driven, rAF-throttled) */
(()=>{const top=$('.top');let ticking=false;
 const update=()=>{ticking=false;const h=document.documentElement,
  max=h.scrollHeight-innerHeight;
  h.style.setProperty('--scroll',max>0?Math.min(scrollY/max,1):0);
  if(top)top.classList.toggle('scrolled',scrollY>8)};
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 addEventListener('resize',update,{passive:true});update()})();
