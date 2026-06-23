/* ══════════════════════════════
   HERO NAME — letter-by-letter reveal (fires on page load, no loader)
══════════════════════════════ */
function animateHeroName() {
  const heroEl = document.getElementById('hero-name-el');
  if (!heroEl) return;

  const firstText = "Suvetha\u00A0";
  heroEl.innerHTML = '';

  /* Wrap each letter of "Suvetha " */
  firstText.split('').forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'name-char';
    s.textContent = ch;
    s.style.animationDelay = (0.1 * i + 0.2) + 's';
    heroEl.appendChild(s);
  });

  /* Re-add the gradient SP span */
  const sp = document.createElement('span');
  sp.className = 'grad';
  'SP'.split('').forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'name-char';
    s.textContent = ch;
    s.style.animationDelay = (0.1 * (firstText.length + i) + 0.2) + 's';
    s.style.background = 'linear-gradient(135deg,var(--accent),var(--pink))';
    s.style.webkitBackgroundClip = 'text';
    s.style.webkitTextFillColor = 'transparent';
    s.style.backgroundClip = 'text';
    sp.appendChild(s);
  });
  heroEl.appendChild(sp);
}

/* ══════════════════════════════
   NAV LOGO — letter shimmer reveal
══════════════════════════════ */
function animateNavLogo() {
  const logoEl = document.querySelector('.nav-logo');
  if (!logoEl) return;
  /* CSS handles the animation via navLogoIn keyframe */
}

/* ══════════════════════════════
   PHOTO FRAME — subtle entrance shimmer
══════════════════════════════ */
function animatePhotoFrame() {
  const frame = document.querySelector('.photo-frame');
  if (!frame) return;
  /* CSS handles the animation via photoReveal keyframe on .photo-wrap */
}

/* Run animations immediately on DOMContentLoaded */
document.addEventListener('DOMContentLoaded', () => {
  animateHeroName();
  animateNavLogo();
  animatePhotoFrame();
});

/* ══════════════════════════════
   PARTICLES
══════════════════════════════ */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W, H, pts = [];

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

function mkPt() {
  return {
    x: Math.random() * W, y: H + 10,
    r: Math.random() * 2 + 0.4,
    sp: Math.random() * 0.55 + 0.28,
    op: 0, maxOp: Math.random() * 0.3 + 0.06,
    col: ['#7c6fff','#f472b6','#b49fff','#fbbf24'][Math.floor(Math.random()*4)]
  };
}
for(let i=0;i<60;i++){ let p=mkPt(); p.y=Math.random()*H; pts.push(p); }

function animPts() {
  ctx.clearRect(0,0,W,H);
  pts.forEach((p,i)=>{
    p.y -= p.sp;
    p.op = p.y < H*0.1 ? Math.max(0,p.op-0.005) : Math.min(p.maxOp,p.op+0.003);
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = p.col; ctx.globalAlpha = p.op; ctx.fill();
    if(p.y < -10) pts[i] = mkPt();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animPts);
}
animPts();

/* ══════════════════════════════
   SCROLL REVEAL
══════════════════════════════ */
const io = new IntersectionObserver(
  es => es.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(r => io.observe(r));

/* ══════════════════════════════
   SKILL BARS — animate on scroll into view
══════════════════════════════ */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.sbar-item');
      bars.forEach((bar, i) => {
        setTimeout(() => bar.classList.add('animated'), i * 220);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const skillBarsEl = document.getElementById('skill-bars');
if (skillBarsEl) barObserver.observe(skillBarsEl);

/* ══════════════════════════════
   NAV ACTIVE ON SCROLL
══════════════════════════════ */
const secs  = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if(scrollY >= s.offsetTop - 120) cur = s.id; });
  navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+cur));
});
