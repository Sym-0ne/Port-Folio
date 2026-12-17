/* Scripts communs (alternance, mentions légales, projets) — extrait du <script> en ligne pour la CSP */
/* Polices Google chargées sans bloquer le rendu (remplace l'ancien onload="this.media='all'" en ligne, interdit par la CSP) */
document.querySelectorAll('link[rel="stylesheet"][data-async]').forEach(l => {
  const enable = () => { l.media = 'all'; };
  if (l.sheet) enable(); else l.addEventListener('load', enable);
});

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

(() => {
  const dot = document.getElementById('cursor-dot');
  if (reduceMotion || !matchMedia('(pointer: fine)').matches) {
    dot.style.display = 'none';
    return;
  }
  let mx = -100, my = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function loop() {
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, button, input, textarea, label').forEach(el => {
    el.addEventListener('mouseenter', () => dot.classList.add('hover'));
    el.addEventListener('mouseleave', () => dot.classList.remove('hover'));
  });
})();

(() => {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');
  if (!btn || !nav || !overlay) return;

  function toggle() {
    const open = btn.classList.toggle('open');
    nav.classList.toggle('open');
    overlay.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  function close() {
    btn.classList.remove('open');
    nav.classList.remove('open');
    overlay.classList.remove('open');
    btn.setAttribute('aria-expanded', false);
    btn.setAttribute('aria-label', 'Ouvrir le menu');
  }
  btn.addEventListener('click', toggle);
  overlay.addEventListener('click', close);
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) close();
  });
})();
