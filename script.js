const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
// theme
const saved=localStorage.getItem('tg-theme');if(saved)document.documentElement.dataset.theme=saved;
$('#themeBtn').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('tg-theme',t)};
// progress + top
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';$('#topBtn').style.display=h.scrollTop>600?'block':'none'},{passive:true});
$('#topBtn').onclick=()=>scrollTo({top:0,behavior:'smooth'});
// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=+e.target.dataset.count,suf=e.target.dataset.suffix||'';let n=0;const iv=setInterval(()=>{n++;e.target.textContent=n+suf;if(n>=end)clearInterval(iv)},28)}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));
// filter + search
let filter='All';
function applyFilter(){let visible=0;$$('.service').forEach(c=>{const ok=(filter==='All'||c.dataset.cat===filter)&&c.dataset.name.includes($('#search').value.toLowerCase());c.style.display=ok?'':'none';if(ok)visible++});$('#noResult').hidden=visible>0}
$$('.chip').forEach(ch=>ch.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('active'));ch.classList.add('active');filter=ch.dataset.filter;applyFilter()});
$('#search').addEventListener('input',applyFilter);
// modal multi-step
let brand='Tech Genesis Global LLC';
function showStep(n){$$('.step').forEach(s=>s.hidden=+s.dataset.step!==n);$$('.dot').forEach((d,i)=>d.classList.toggle('active',i<n))}
function openModal(service){if(service)$('#fService').value=service;$('#modal').hidden=false;showStep(1)}
$$('.enquire-btn').forEach(b=>b.onclick=()=>openModal(b.dataset.service));
$('#closeModal').onclick=()=>$('#modal').hidden=true;
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')$('#modal').hidden=true});
$$('.logo-pick button').forEach(b=>b.onclick=()=>{$$('.logo-pick button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');brand=b.dataset.brand});
$('#toStep2').onclick=()=>showStep(2);$('#back1').onclick=()=>showStep(1);
$('#toStep3').onclick=()=>{$('#summary').textContent=`Hello, I want to enquire about ${brand}.\nService: ${$('#fService').value||'-'}\nRequirement: ${$('#fReq').value||'-'}\nName: ${$('#fName').value||'-'}\nBusiness/City: ${$('#fBiz').value||'-'}\nPreferred reply: ${$('#fReply').value}`;showStep(3)};
$('#copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('#summary').textContent);$('#copyMsg').textContent='Copied. Paste it in LinkedIn message.'}catch{$('#copyMsg').textContent='Select the text above and copy manually.'}};
// hexagon canvas
const cv=$('#hexCanvas'),ctx=cv.getContext('2d');let W,H,pts=[];
function resize(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;pts=Array.from({length:42},()=>({x:Math.random()*W,y:Math.random()*H,r:8+Math.random()*22,s:.15+Math.random()*.35}))}
resize();addEventListener('resize',resize);
(function draw(){ctx.clearRect(0,0,W,H);ctx.strokeStyle='rgba(37,99,235,.28)';pts.forEach(p=>{ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6,x=p.x+p.r*Math.cos(a),y=p.y+p.r*Math.sin(a);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.stroke();p.y-=p.s;if(p.y<-30){p.y=H+30;p.x=Math.random()*W}});requestAnimationFrame(draw)})();
