/*! Copyright (c) 2026 Trinova Studio. Todos los derechos reservados. Ver LICENSE. */
/* Relumbre: día y noche, cesta y piezas comunes. Sin librerías. */
(() => {
  const C = window.CATALOGO, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], raiz = document.documentElement;
  const euros = n => n.toLocaleString('es-ES') + ' €', lam = id => C.lamparas.find(l => l.id === id), url = l => `lampara.html?id=${l.id}`, mem = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
  /* Día y noche valen para toda la web */
  const noche = () => raiz.dataset.luz !== 'dia'; function ponLuz(n) { raiz.dataset.luz = n ? 'noche' : 'dia'; mem('relumbre-luz', raiz.dataset.luz); $$('.dianoche button').forEach(b => b.setAttribute('aria-pressed', (b.value === 'noche') === n)); $$('.lam').forEach(x => marca(x, n)); document.dispatchEvent(new Event('luz')); }
  $$('.dianoche button').forEach(b => { b.setAttribute('aria-pressed', (b.value === 'noche') === noche()); b.onclick = () => ponLuz(b.value === 'noche'); });
  /* Cesta */
  let cesta = []; const lee = () => { try { cesta = (JSON.parse(mem('relumbre-cesta')) || []).filter(l => lam(l.id) && l.c > 0); } catch { cesta = []; } };
  const total = () => cesta.reduce((t, l) => t + lam(l.id).p * l.c, 0), piezas = () => cesta.reduce((t, l) => t + l.c, 0);
  const pinta = () => { const n = piezas(), b = $('.cab__cesta'); b.textContent = n ? `Cesta (${n})` : 'Cesta'; b.setAttribute('aria-label', n ? `Cesta, ${n} ${n === 1 ? 'lámpara' : 'lámparas'}, ${euros(total())}` : 'Cesta vacía'); }, guarda = () => { mem('relumbre-cesta', JSON.stringify(cesta)); pinta(); document.dispatchEvent(new Event('cesta')); };
  function mete(id, c = 1, callado) { const l = cesta.find(l => l.id === id); l ? l.c = Math.min(20, l.c + c) : cesta.push({ id, c }); guarda(); if (!callado) avisa(`${lam(id).n}, en la cesta`, id); }
  function cambia(id, c) { const l = cesta.find(l => l.id === id); if (!l) return; c > 0 ? l.c = Math.min(20, c) : cesta = cesta.filter(x => x !== l); guarda(); }
  let reloj; function avisa(t, id) { const a = $('.aviso'); a.innerHTML = `${id ? `<img src="assets/lamparas/${id}-on.webp" alt="" width="48" height="60">` : ''}<span></span><a href="cesta.html">Ver la cesta</a>`; $('span', a).textContent = t; a.classList.add('ve'); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove('ve'), 4000); }
  /* Una lámpara del catálogo: dos fotos, apagada de día y encendida de noche */
  const marca = (x, on) => { x.classList.toggle('on', on); const b = $('.lam__i', x); b.setAttribute('aria-checked', on); };
  function pieza(l, i = 9) {
    const x = document.createElement('li'); x.className = 'lam'; x.innerHTML = `<a class="lam__f" href="${url(l)}" tabindex="-1" aria-hidden="true"><img src="assets/lamparas/${l.id}.webp" alt="" width="640" height="800" ${i < 3 ? '' : 'loading="lazy"'} decoding="async"><img class="lam__on" src="assets/lamparas/${l.id}-on.webp" alt="" width="640" height="800" ${i < 3 ? '' : 'loading="lazy"'} decoding="async"></a><button class="lam__i" type="button" role="switch" aria-label="Encender ${l.n}"><i></i></button><div class="lam__t"><h3><a href="${url(l)}">${l.n}</a></h3><span>${euros(l.p)}</span><p>${l.t}</p></div>`;
    marca(x, noche()); $('.lam__i', x).onclick = () => marca(x, !x.classList.contains('on')); return x;
  }
  addEventListener('storage', e => { if (e.key === 'relumbre-cesta') { lee(); pinta(); document.dispatchEvent(new Event('cesta')); } }); addEventListener('pageshow', () => { lee(); pinta(); }); lee(); pinta();
  window.T = { C, $, $$, euros, lam, url, mem, noche, ponLuz, mete, cambia, total, piezas, avisa, pieza, get cesta() { return cesta; }, vacia() { cesta = []; guarda(); } };
})();
