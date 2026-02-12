/* ─── Falling petals ─── */
const symbols = ['🌸', '🌺', '💮', '🌷', '💕', '🌹'];
const bg = document.getElementById('petalsBg');

for (let i = 0; i < 22; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  p.style.left            = Math.random() * 100 + 'vw';
  p.style.animationDuration = (5 + Math.random() * 8) + 's';
  p.style.animationDelay  = (Math.random() * 10) + 's';
  p.style.fontSize        = (.8 + Math.random() * 1) + 'rem';
  bg.appendChild(p);
}

/* ─── Open letter ─── */
function openLetter() {
  document.getElementById('envelopeWrap').style.display = 'none';
  const lw = document.getElementById('letterWrap');
  lw.style.display = 'block';
  requestAnimationFrame(() => lw.classList.add('visible'));
}

/* ─── NO button runs away on click, YES grows bigger ─── */
let noClicks = 0;

function runAway() {
  noClicks++;
  const btnNo  = document.getElementById('btnNo');
  const btnYes = document.getElementById('btnYes');
  const bw = btnNo.offsetWidth;
  const bh = btnNo.offsetHeight;

  // Shrink the NO button gradually
  const noScale = Math.max(0.3, 1 - noClicks * 0.09);
  btnNo.style.transform   = `scale(${noScale})`;
  btnNo.style.transition  = 'left .22s ease, top .22s ease, transform .3s ease';

  // Grow the YES button gradually
  const yesScale = 1 + noClicks * 0.12;
  btnYes.style.transform  = `scale(${yesScale})`;
  btnYes.style.transition = 'transform .3s cubic-bezier(.34,1.56,.64,1)';

  // Move NO to a random spot on screen
  const margin = 20;
  const maxX = window.innerWidth  - bw - margin;
  const maxY = window.innerHeight - bh - margin;
  const x = margin + Math.random() * maxX;
  const y = margin + Math.random() * maxY;

  btnNo.style.position = 'fixed';
  btnNo.style.left     = x + 'px';
  btnNo.style.top      = y + 'px';

  // After 8 clicks hide it completely
  if (noClicks >= 8) {
    btnNo.style.opacity       = '0';
    btnNo.style.pointerEvents = 'none';
  }
}

/* ─── YES ─── */
function onYes() {
  document.getElementById('questionSection').style.display = 'none';
  document.getElementById('btnNo').style.display = 'none';
  const ys = document.getElementById('yesScreen');
  ys.style.display = 'block';
  launchConfetti();
}

/* ─── Confetti ─── */
function launchConfetti() {
  const colors = ['#f2c4c4', '#c0404a', '#f7e0e0', '#7a1a22', '#ffd6d6', '#ff8fa3'];
  for (let i = 0; i < 90; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      c.style.left              = Math.random() * 100 + 'vw';
      c.style.background        = colors[Math.floor(Math.random() * colors.length)];
      c.style.animationDuration = (1.5 + Math.random() * 2) + 's';
      c.style.animationDelay    = '0s';
      c.style.width             = (6 + Math.random() * 8) + 'px';
      c.style.height            = (6 + Math.random() * 8) + 'px';
      c.style.borderRadius      = Math.random() > .5 ? '50%' : '2px';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }, i * 30);
  }
}