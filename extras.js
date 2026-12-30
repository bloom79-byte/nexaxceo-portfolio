import C from './config.js';

// ===== EDIT HERE. Empty lists stay hidden. Use real content only. =====
const shots = [];   // ["https://i.ibb.co/SXkmdbbG/file-1798593792153.jpg","shot2.jpg"]
const reviews = []; // [["i really loves all saleem projects","dev micheal"]]
const plans = [     // [title, label, [features]]
  ["🤖 Smart Bot Launch","Price on request",["A WhatsApp or Telegram bot built around your needs","Custom commands and interactive menus","Automatic replies","Guided setup so you can start confidently"]],
  ["🌐 Digital Presence","Price on request",["A sleek website that looks sharp on every screen","Smooth animations and a modern design","Direct WhatsApp and social links","Deployed online and ready to share"]],
  ["⚡ AI & Automation","Price on request",["Workflows that handle repetitive tasks","AI features tailored to your idea","Connections to the APIs you need","Testing and support at launch"]]
];
// =====================================================================

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wa = C.contact.whatsapp;

document.head.insertAdjacentHTML('beforeend', `<style>
.marquee{overflow:hidden;border-block:1px solid var(--line);padding:14px 0;white-space:nowrap}
.marquee div{display:inline-block;animation:slide 25s linear infinite;font:700 1.3rem 'Chakra Petch';color:var(--soft)}
@keyframes slide{to{transform:translateX(-50%)}}
.card{background-image:radial-gradient(220px at var(--x,-300px) var(--y,-300px),#8b5cf640,transparent)}
.strip{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px}
.strip img{height:420px;border-radius:18px;border:1px solid var(--line);scroll-snap-align:center;transition:transform .3s}
.strip img:hover{transform:scale(1.03) rotate(-1deg)}
.price{font:700 1.8rem 'Chakra Petch';color:#fff;margin:10px 0}
.plan{position:relative;overflow:hidden}
.plan:after{content:"";position:absolute;top:0;left:-80%;width:50%;height:100%;background:linear-gradient(100deg,transparent,#ffffff18,transparent);transition:left .6s}
.plan:hover:after{left:130%}
.orb:before{content:"";position:absolute;inset:-12px;border-radius:50%;padding:3px;background:conic-gradient(var(--blue),transparent,var(--purple),transparent,var(--blue));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:spin 6s linear infinite}
@keyframes spin{to{rotate:360deg}}
</style>`);

const contact = document.querySelector('#contact');
const add = (id, title, body) => contact.insertAdjacentHTML('beforebegin', `<section id="${id}"><h2>${title}</h2>${body}</section>`);

if (shots.length) add('screens', 'Bots in action', `<div class="strip">${shots.map(s => `<img src="${s}" alt="Bot screenshot" loading="lazy">`).join('')}</div>`);
if (reviews.length) add('reviews', 'What users say', `<div class="grid">${reviews.map(([t, n]) => `<div class="card"><p>“${t}”</p><h3>${n}</h3></div>`).join('')}</div>`);
add('pricing', 'Hire me', `<div class="grid">${plans.map(([t, p, f]) => `<div class="card plan"><h3>${t}</h3><div class="price">${p}</div>${f.map(x => `<p>✓ ${x}</p>`).join('')}<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent('Hi Saleem, what is the price for: ' + t + '?')}">WhatsApp me</a> <a class="btn ghost" target="_blank" rel="noopener" href="https://t.me/${C.contact.telegram}">Telegram me</a></div>`).join('')}</div>`);

const words = C.roles.join(' ✦ ') + ' ✦ ';
document.querySelector('#home').insertAdjacentHTML('afterend', `<div class="marquee" aria-hidden="true"><div>${words}${words}</div></div>`);

// Spotlight that follows the pointer on cards
addEventListener('pointermove', e => {
  const c = e.target.closest?.('.card');
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px');
  c.style.setProperty('--y', e.clientY - r.top + 'px');
});

// Headings "decode" and stats count up when scrolled into view
if (!calm) {
  const io = new IntersectionObserver(list => list.forEach(({ target: el, isIntersecting }) => {
    if (!isIntersecting) return;
    io.unobserve(el);
    const text = el.textContent, num = /^\d+/.exec(text);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      el.textContent = el.tagName === 'H2'
        ? [...text].map((ch, n) => n < i || ch === ' ' ? ch : '<>/#01X'[Math.random() * 7 | 0]).join('')
        : text.replace(num[0], Math.round(num[0] * Math.min(i / 30, 1)));
      if (i >= (el.tagName === 'H2' ? text.length : 30)) { clearInterval(timer); el.textContent = text; }
    }, 35);
  }));
  document.querySelectorAll('h2').forEach(h => io.observe(h));
  document.querySelectorAll('#stats h3').forEach(h => /^\d/.test(h.textContent) && io.observe(h));
}
