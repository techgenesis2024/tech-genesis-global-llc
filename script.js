const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
/* services */
const SVC=[["💻","Software Development","Technology","Custom web platforms built for speed and scale."],["🤖","Artificial Intelligence","Technology","AI assistants, automation and smart workflows."],["☁️","SaaS Products","Technology","Subscription portals with dashboards and payments."],["🌐","Web Development","Technology","Fast, mobile-first websites that convert."],["📱","Mobile App Development","Technology","App-style experiences for every screen."],["⚙️","Automation Solutions","Technology","Remove manual work with smart systems."],["🚀","Digital Transformation","Business","Move your business online, end to end."],["☁️","Cloud Solutions","Technology","Hosting, domains, SSL and deployment."],["🧭","Business Consulting","Business","Practical growth and operations guidance."],["🌱","Startup Solutions","Business","MVP to launch for new founders."],["🎨","UI/UX Design","Growth","Premium interfaces users love."],["👥","CRM Development","Business","Leads, follow-ups and pipelines in one place."],["🏭","ERP Solutions","Business","Inventory, billing and team operations."],["🛒","E-commerce Solutions","Growth","Stores with payments and order management."],["🔍","SEO & Marketing","Growth","Rank on Google, grow on social."],["🛡","Cyber Guidance","Business","Account-freeze and fraud-case guidance."],["📅","Booking Systems","Technology","Appointments, slots and reminders."],["💼","Hiring Solutions","Business","Remote talent pipelines for growing teams."]];
let filter='All';
function renderSvc(){
 const q=($('#search').value||'').toLowerCase();
 const list=SVC.filter(s=>(filter==='All'||s[2]===filter)&&(s[1]+' '+s[3]).toLowerCase().includes(q));
 $('#grid').innerHTML=list.map(s=>`<article class="svc"><span class="ic">${s[0]}</span><small>${s[2]}</small><h3>${s[1]}</h3><p>${s[3]}</p></article>`).join('');
 $('#none').hidden=list.length>0;
}
$('#search').addEventListener('input',renderSvc);
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');filter=c.dataset.f;renderSvc()});
renderSvc();
/* enquiry modal — one simple step, sends via LinkedIn */
const modal=$('#modal');
function summary(){
 const b=$('#fBrand').value,n=$('#fName').value.trim(),biz=$('#fBiz').value.trim(),r=$('#fReq').value.trim();
 $('#summary').textContent=`Hello, I would like to enquire about ${b} (Tech Genesis Global LLC).`+(n?`\nName: ${n}`:'')+(biz?`\nBusiness / City: ${biz}`:'')+(r?`\nRequirement: ${r}`:'')+`\nPlease share the next steps.`;
}
['fBrand','fName','fBiz','fReq'].forEach(id=>$('#'+id).addEventListener('input',summary));
summary();
$$('.enq').forEach(b=>b.onclick=()=>{modal.hidden=false;summary();$('#fBrand').focus()});
$('#mClose').onclick=()=>modal.hidden=true;
modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')modal.hidden=true});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#summary').textContent);$('#copyMsg').textContent='Message copied. Please paste it into LinkedIn.'}catch(e){$('#copyMsg').textContent='Copy failed. Please select the message text manually.'}};
