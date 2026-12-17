/* =====================================================================
   /documents — registre des documents + comportements partagés

   Ajouter un document :
     1. déposer le PDF dans /documents/files/
     2. dupliquer le dossier d'un document existant (ex. /documents/tp-agilite-burndown/)
        sous un nouveau nom, et adapter titre, textes et chemin du PDF dans son index.html
     3. ajouter une entrée dans DOCUMENTS ci-dessous (l'ordre = ordre d'affichage)
   ===================================================================== */

/* Polices Google chargées sans bloquer le rendu (remplace l'ancien onload="this.media='all'" en ligne, interdit par la CSP) */
document.querySelectorAll('link[rel="stylesheet"][data-async]').forEach(l => {
  const enable = () => { l.media = 'all'; };
  if (l.sheet) enable(); else l.addEventListener('load', enable);
});

const DOCUMENTS = [
  {
    slug: 'tp-agilite-burndown',
    title: 'TP Agilité — Partie 3 : Burndown du Sprint 1',
    summary: "Suivi du Sprint 1 (B3 + B8 + B6-1) : cinq scénarios de burndown comparés, graphique final, analyse des écarts, causes et impacts.",
    type: 'PDF',
    meta: 'PDF · 2 pages · 475 Ko · décembre 2026',
  },
];

(() => {
  // ── Liste (page /documents/) ─────────────────────────
  const list = document.getElementById('docList');
  if (list) {
    list.innerHTML = '';
    DOCUMENTS.forEach(d => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'doc-item';
      a.href = `/documents/${d.slug}/`;
      a.innerHTML = `
        <span class="doc-icon" aria-hidden="true">${d.type}</span>
        <span class="doc-body">
          <h3></h3>
          <p></p>
          <span class="doc-meta"></span>
        </span>
        <span class="doc-arrow" aria-hidden="true">→</span>`;
      a.querySelector('h3').textContent = d.title;
      a.querySelector('p').textContent = d.summary;
      a.querySelector('.doc-meta').textContent = d.meta;
      li.appendChild(a);
      list.appendChild(li);
    });
    const count = document.getElementById('docCount');
    if (count) count.textContent = `${DOCUMENTS.length} document${DOCUMENTS.length > 1 ? 's' : ''}`;
  }

  // ── Précédent / suivant (pages document) ─────────────
  const nav = document.getElementById('docNav');
  if (nav) {
    const i = DOCUMENTS.findIndex(d => d.slug === nav.dataset.slug);
    const cell = (d, cls, lbl) => d
      ? `<a class="${cls}" href="/documents/${d.slug}/"><span class="lbl">${lbl}</span><span class="ttl"></span></a>`
      : `<span class="${cls}"><span class="lbl">${lbl}</span><span class="ttl">—</span></span>`;
    const prev = i > 0 ? DOCUMENTS[i - 1] : null;
    const next = i >= 0 && i < DOCUMENTS.length - 1 ? DOCUMENTS[i + 1] : null;
    if (prev || next) {
      nav.innerHTML = cell(prev, 'prev', '← Précédent') + cell(next, 'next', 'Suivant →');
      if (prev) nav.querySelector('.prev .ttl').textContent = prev.title;
      if (next) nav.querySelector('.next .ttl').textContent = next.title;
    } else {
      nav.remove();
    }
  }
})();

// ── Curseur personnalisé (identique au reste du site) ──
(() => {
  const dot = document.getElementById('cursor-dot');
  if (!dot) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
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

// ── Menu mobile (identique au reste du site) ───────────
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
