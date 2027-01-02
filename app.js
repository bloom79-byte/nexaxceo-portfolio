import C from './config.js';
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(t.h);t.h=setTimeout(()=>t.className='',3500)};
const link=(label,url)=>url?`<a href="${url}" target="_blank" rel="noopener">${label}</a>`:'';
$$('[data-t]').forEach(e=>e.textContent=C[e.dataset.t]);
$$('header nav,footer nav').forEach(n=>n.innerHTML=['Home','About','Skills','Services','Projects','Experience','Contact'].map(x=>`<a href="#${x.toLowerCase()}">${x}</a>`).join('')+'<a href="#pricing">Hire me</a>');
$$('.social').forEach(e=>e.innerHTML=Object.entries(C.socials).map(([k,v])=>link(k,v)).join(''));
if(C.photo)$('#visual b').outerHTML=`<img src="${C.photo}" alt="">`;
$('#stats').innerHTML=C.stats.map(([n,l])=>`<div class="card"><h3>${n}</h3><p>${l}</p></div>`).join('');
$('#sv').innerHTML=C.services.map(([i,t,d])=>`<article class="card">${i}<h3>${t}</h3><p>${d}</p></article>`).join('');
$('#tl').innerHTML=C.journey.map(([d,t,x])=>`<li><p>${d}</p><h3>${t}</h3><p>${x}</p></li>`).join('');
function filters(box,keys,draw){box.innerHTML=['All',...keys].map(k=>`<button>${k}</button>`).join('');box.onclick=e=>{const b=e.target.closest('button');if(!b)return;[...box.children].forEach(c=>{c.classList.toggle('on',c===b);c.setAttribute('aria-pressed',c===b)});draw(b.textContent)};box.firstChild.click()}
filters($('#sf'),Object.keys(C.skills),k=>$('#sk').innerHTML=Object.entries(C.skills).filter(([g])=>k==='All'||g===k).flatMap(([,v])=>v).map(s=>`<div class="card">◆ ${s}</div>`).join(''));
filters($('#pf'),['Completed','In Development','Experimental'],k=>{
$('#pr').innerHTML=C.projects.map((p,i)=>k==='All'||p.status===k?`<article class="card tilt">${p.image?`<img class="art" src="${p.image}" alt="${p.name}">`:`<div class="art">${p.name.split(' ').map(w=>w[0]).join('')}</div>`}<span class="tag">${p.status}</span><h3>${p.name}</h3><p>${p.text}</p><p>${p.stack}</p><div class="links"><button data-i="${i}">View details</button>${link('Live demo',p.demo)}${link('GitHub',p.github)}</div></article>`:'').join('')||'<p>No projects with this status yet.</p>';tilt()});
function tilt(){if(calm||!fine)return;$$('.tilt').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${(e.clientX-r.x)/r.width*8-4}deg) rotateX(${4-(e.clientY-r.y)/r.height*8}deg)`};c.onmouseleave=()=>c.style.transform=''})}
$('#pr').onclick=e=>{const p=C.projects[e.target.dataset.i];if(!p)return;const m=$('#modal');m.innerHTML=`<h3>${p.name}</h3><p>${p.status}</p><p>${p.text}</p><p>${p.stack}</p><div class="links">${link('Live demo',p.demo)}${link('GitHub',p.github)}</div><form method="dialog" style="all:unset"><button>Close</button></form>`;m.showModal()};
const {email,whatsapp,telegram,formEndpoint}=C.contact;
$('#direct').innerHTML=link('WhatsApp',whatsapp&&`https://wa.me/${whatsapp}`)+link('Telegram',telegram&&`https://t.me/${telegram}`)+(email?`<a href="mailto:${email}">${email}</a><button id="copy">Copy email</button>`:link('Email',''));
if(email)$('#copy').onclick=()=>navigator.clipboard.writeText(email).then(()=>toast('Email copied'),()=>toast('Copy failed. Select the address instead.'));
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,d=new FormData(f),b=f.querySelector('button');
if(!formEndpoint){if(!email)return toast('Not sent: contact details are not set up yet.');location.href=`mailto:${email}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(`${d.get('message')}\n\n${d.get('name')} (${d.get('email')})`)}`;return toast('Opening your email app. Press send there.')}
b.disabled=true;try{const r=await fetch(formEndpoint,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();toast('Message sent')}catch{toast('Message not sent. Please try again.')}b.disabled=false};
$('#year').textContent=new Date().getFullYear();
const menu=$('#menu'),nav=$('#nav'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=()=>setMenu(false);
const scroll=()=>{$('header').classList.toggle('on',scrollY>20);$('#progress').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';let id='home';$$('section').forEach(s=>{if(s.getBoundingClientRect().top<200)id=s.id});$$('header nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id))};
addEventListener('scroll',scroll,{passive:true});scroll();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))));
$$('h2,.lead,#sv .card,#tl li,form#form').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=i%4*80+'ms';io.observe(el)});
let r=0,n=0,del=false;(function type(){const w=C.roles[r];if(calm){$('#typed').textContent=w;return}n+=del?-1:1;$('#typed').textContent=w.slice(0,n);let t=del?40:80;if(n===w.length){del=true;t=1500}else if(!n){del=false;r=(r+1)%C.roles.length}setTimeout(type,t)})();
if(!calm){const c=$('#dots'),x=c.getContext('2d');const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
const P=Array.from({length:45},()=>[Math.random(),Math.random(),Math.random()+.2]);(function draw(){x.clearRect(0,0,c.width,c.height);x.fillStyle='#8b5cf699';P.forEach(p=>{p[1]=(p[1]-p[2]/3000+1)%1;x.beginPath();x.arc(p[0]*c.width,p[1]*c.height,p[2]*1.6,0,7);x.fill()});requestAnimationFrame(draw)})();
if(fine){addEventListener('mousemove',e=>{$('#glow').style.left=e.clientX+'px';$('#glow').style.top=e.clientY+'px'});$$('.btn').forEach(b=>{b.onmousemove=e=>{const q=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-q.x-q.width/2)/6}px,${(e.clientY-q.y-q.height/2)/4}px)`};b.onmouseleave=()=>b.style.transform=''})}}
