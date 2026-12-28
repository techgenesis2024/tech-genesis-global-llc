const services=[
["⬡","Software Development","Custom software and platforms built around your business process.","tech"],
["✦","AI-Powered Solutions","Practical AI features — assistants, automation and smart workflows.","tech"],
["▦","SaaS Products","Multi-tenant SaaS like ZenovaBiz — booking, payments, CRM and dashboards.","tech"],
["⌘","Web Development","Fast, mobile-first websites and WordPress / WooCommerce stores.","tech"],
["▣","Mobile App Development","App-style experiences your customers can use anywhere.","tech"],
["⚙","Automation Systems","Remove repetitive work with smart, reliable automation.","tech"],
["☁","Cloud Solutions","Cloud hosting, deployment and scalable infrastructure.","tech"],
["↗","Digital Transformation","Move offline operations online — step by step, properly.","business"],
["◐","UI / UX Design","Clean, premium interfaces people understand instantly.","growth"],
["◎","CRM Development","Customer pipelines, follow-ups and team workflows in one place.","business"],
["▤","ERP Solutions","Operations, invoicing and reporting for growing businesses.","business"],
["🛒","E-commerce Solutions","Online stores with payments, orders and customer management.","growth"],
["◆","Business Consulting","Startup and growth guidance grounded in real operations.","business"],
["⬡","B2B Booking Portals","ZenovaBiz portals for salons, clinics, hotels, PGs and 12 industries.","business"],
["🛡","Bank Unfreeze Consultancy","CyberShieldX guidance for accounts blocked after cyber-fraud complaints.","business"],
["👥","Hiring & HR Consultancy","Zenova Consultancy — BPO, support, telecalling and remote hiring.","business"],
["⌕","SEO & Digital Marketing","Get found on Google and grow with measurable marketing.","growth"],
["🎨","Graphic Design & Branding","Logos, posters and brand identity that look professional.","growth"]
];
const grid=document.getElementById('serviceGrid');
grid.innerHTML=services.map(s=>`<article class="service reveal in" data-cat="${s[3]}"><div class="icon">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></article>`).join('');
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  const f=t.dataset.filter;
  document.querySelectorAll('.service').forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f));
}));
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Progress bar + bottom nav active
const sections=['home','brands','services','founder','contact'];
addEventListener('scroll',()=>{
  const h=document.documentElement;
  document.getElementById('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  let cur='home';
  sections.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.45)cur=id});
  document.querySelectorAll('.bottom-nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
},{passive:true});
// Hexagon canvas
const cv=document.getElementById('hexCanvas'),ctx=cv.getContext('2d');
let hexes=[];
function size(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;
  hexes=[];const r=34,w=r*Math.sqrt(3);
  for(let y=0;y<cv.height+r;y+=r*1.5)for(let x=0;x<cv.width+w;x+=w)
    hexes.push({x:x+((Math.round(y/(r*1.5))%2)?w/2:0),y,r,ph:Math.random()*6.28});
}
function draw(t){
  ctx.clearRect(0,0,cv.width,cv.height);
  hexes.forEach(h=>{
    const a=.05+.09*(0.5+0.5*Math.sin(t/1400+h.ph));
    ctx.beginPath();
    for(let i=0;i<6;i++){const ang=Math.PI/3*i+Math.PI/6;const px=h.x+h.r*Math.cos(ang),py=h.y+h.r*Math.sin(ang);i?ctx.lineTo(px,py):ctx.moveTo(px,py)}
    ctx.closePath();ctx.strokeStyle=`rgba(10,10,10,${a})`;ctx.lineWidth=1.2;ctx.stroke();
  });
  requestAnimationFrame(draw);
}
size();addEventListener('resize',size);requestAnimationFrame(draw);
// Enquiry form
document.getElementById('enquiryForm').addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  const text=`Hello Tech Genesis Global LLC,\n\nName: ${d.get('name')}\nService: ${d.get('service')}\nMessage: ${d.get('message')}\n\n— Sent from the Tech Genesis Global LLC website`;
  document.getElementById('enquiryText').value=text;
  document.getElementById('enquiryOut').hidden=false;
  document.getElementById('enquiryOut').scrollIntoView({behavior:'smooth',block:'nearest'});
});
document.getElementById('copyBtn').addEventListener('click',async()=>{
  const ta=document.getElementById('enquiryText');
  try{await navigator.clipboard.writeText(ta.value)}catch(e){ta.select();document.execCommand('copy')}
  document.getElementById('copyHint').textContent='✓ Copied — now paste it in LinkedIn message.';
});
document.getElementById('year').textContent=new Date().getFullYear();
