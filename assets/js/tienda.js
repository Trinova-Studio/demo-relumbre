/*! Copyright (c) 2026 Trinova Studio. Todos los derechos reservados. Ver LICENSE. */
(() => {
  const { C, $, $$, pieza } = T, q = new URLSearchParams(location.search), ul = $('#todas'); let s = C.sitios[q.get('s')] ? q.get('s') : ''; const P = Object.fromEntries(C.lamparas.map((l, i) => [l.id, pieza(l, i)]));
  function pinta(g) { const ls = C.lamparas.filter(l => !s || l.s === s); ul.replaceChildren(...ls.map(l => P[l.id])); ul.classList.toggle('mural--corto', !!s); $$('.sitios a').forEach(a => a.dataset.s === s ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); const t = s ? { techo: 'Lámparas de techo', mesa: 'Lámparas de mesa', pie: 'Lámparas de pie', pared: 'Apliques de pared' }[s] : 'Todas las lámparas'; $('h1').textContent = t; $('.tienda__n').textContent = `${ls.length} modelos`; document.title = `${t} | Relumbre`; if (g) history.replaceState(null, '', s ? `?s=${s}` : location.pathname); }
  $('.sitios').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); s = a.dataset.s; pinta(true); }; pinta();
})();
