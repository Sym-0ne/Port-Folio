/* Scripts de la page d'accueil — extrait du <script> en ligne pour la CSP */
/* Polices Google chargées sans bloquer le rendu (remplace l'ancien onload="this.media='all'" en ligne, interdit par la CSP) */
document.querySelectorAll('link[rel="stylesheet"][data-async]').forEach(l => {
  const enable = () => { l.media = 'all'; };
  if (l.sheet) enable(); else l.addEventListener('load', enable);
});

/* Photo de profil : affiche le monogramme si l'image ne charge pas (remplace l'ancien onerror en ligne) */
(() => {
  const img = document.querySelector('.hero-photo img');
  if (!img) return;
  const fallback = () => {
    img.style.display = 'none';
    img.nextElementSibling.style.display = 'flex';
  };
  if (img.complete && img.naturalWidth === 0) fallback();
  else img.addEventListener('error', fallback);
})();

/* Respect de prefers-reduced-motion */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ═══════════════════════════════════════════
   CUSTOM CURSOR
   ═══════════════════════════════════════════ */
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

/* ═══════════════════════════════════════════
   HAMBURGER MENU
   ═══════════════════════════════════════════ */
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

  /* Fermer avec Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) close();
  });
})();

/* ═══════════════════════════════════════════
   ACTIVE NAV LINK ON SCROLL
   ═══════════════════════════════════════════ */
(() => {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* ═══════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════ */
(() => {
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion) {
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
})();

/* ═══════════════════════════════════════════
   TYPEWRITER EFFECT
   ═══════════════════════════════════════════ */
(() => {
  const phrases = [
    'Étudiant BTS SIO · SISR',
    'Futur alternant Licence ASRC',
    "Passionné d'infrastructure réseau"
  ];
  const el = document.getElementById('typewriterText');
  if (!el) return;

  /* Si l'utilisateur a demandé à réduire les animations : on affiche la 1re phrase figée */
  if (reduceMotion) {
    el.textContent = phrases[0];
    document.querySelector('.hero-typewriter .cursor')?.remove();
    return;
  }

  let phraseIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        setTimeout(() => { deleting = true; tick(); }, 2000);
        return;
      }
      setTimeout(tick, 60);
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 30);
    }
  }

  tick();
})();
