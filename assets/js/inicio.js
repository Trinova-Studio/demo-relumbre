/*! Copyright (c) 2026 Trinova Studio. Todos los derechos reservados. Ver LICENSE. */
(() => {
  const { C, $, $$, euros, lam, url, mem, noche, ponLuz, mete, avisa, pieza } = T, L = ['luna', 'halo', 'seta', 'vara'], sala = $('.sala'), calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* La sala */
  const E = { noche: noche(), k: 2700, luz: Object.fromEntries(L.map(l => [l, 1])) }; let pide = () => { }, intro = !mem('relumbre-visto') && !calma && noche(); if (intro) { E.noche = false; L.forEach(l => E.luz[l] = 0); }
  const plano = () => sala.classList.toggle('sala--on', E.noche), sw = $$('[data-l]'), pinta = () => { sw.forEach(b => { const on = E.luz[b.dataset.l] > 0; b.setAttribute('aria-checked', on); }); plano(); pide(); };
  sw.forEach(b => b.onclick = () => { intro = false; E.luz[b.dataset.l] = E.luz[b.dataset.l] > 0 ? 0 : 1; pinta(); });
  const k = $('#tono'); k.oninput = () => { E.k = +k.value; k.setAttribute('aria-valuetext', E.k < 2500 ? 'Muy cálida' : E.k < 3000 ? 'Cálida' : E.k < 3500 ? 'Neutra cálida' : 'Neutra'); pide(); };
  document.addEventListener('luz', () => { intro = false; E.noche = noche(); if (E.noche && !L.some(l => E.luz[l])) L.forEach(l => E.luz[l] = 1); if (!E.noche) L.forEach(l => E.luz[l] = 0); pinta(); }); if (!E.noche) L.forEach(l => E.luz[l] = 0); pinta();
  const movil = matchMedia('(max-width: 760px) and (max-aspect-ratio: 7/10)'), lienzo = $('.sala canvas'); let puesto; const arma = async () => { const q = movil.matches ? 'sala-movil' : 'sala'; if (puesto === q) return; puesto = q; const c = lienzo.isConnected && !lienzo.dataset.usado ? lienzo : (() => { const n = document.createElement('canvas'); n.setAttribute('aria-hidden', 'true'); $('.sala canvas').replaceWith(n); return n; })(); c.dataset.usado = 1; try { pide = await escena(c, `assets/sala/${q}`, L, E); pide(); } catch { sala.classList.add('sala--foto'); } }; movil.addEventListener('change', arma);
  // La primera vez anochece y las lámparas se encienden una a una
  arma().then(async () => { if (!intro) return; mem('relumbre-visto', 1); const w = ms => new Promise(r => setTimeout(r, ms)); await w(500); if (!intro) return; E.noche = true; pinta(); await w(650); for (const l of L) { if (!intro) return; E.luz[l] = 1; pinta(); await w(330); } });
  /* Colección */
  $('#coleccion').append(...['peana', 'campana', 'vara', 'halo', 'lino', 'regla'].map(id => pieza(lam(id))));
  /* Cuánta luz */
  const m = $('#metros'), out = $('.calc__r'); let pack = [];
  function calcula() {
    const [n, x, ids] = C.salas[$('[name=sala]:checked').value], g = +m.value, pide = Math.round(g * x / 100) * 100; let falta = pide; pack = [];
    // Se empieza por la primera y se añaden puntos de luz distintos hasta llegar
    for (let i = 0; falta > 90 && i < 24; i++) { const l = lam(ids[i % ids.length]), y = pack.find(p => p.l === l); if (l.lm > falta * 1.9 && i) { const c = ids.map(lam).sort((a, b) => Math.abs(a.lm - falta) - Math.abs(b.lm - falta))[0], z = pack.find(p => p.l === c); z ? z.c++ : pack.push({ l: c, c: 1 }); falta -= c.lm; } else { y ? y.c++ : pack.push({ l, c: 1 }); falta -= l.lm; } }
    m.style.setProperty('--p', (g - m.min) / (m.max - m.min)); m.setAttribute('aria-valuetext', `${g} metros cuadrados`); $('#metros-n').textContent = `${g} m²`; const lm = pack.reduce((t, p) => t + p.l.lm * p.c, 0), e = pack.reduce((t, p) => t + p.l.p * p.c, 0);
    $('.calc__f').innerHTML = `Un ${n.toLowerCase()} de ${g} m² pide unos <b>${pide.toLocaleString('es-ES')} lúmenes</b>. Con esto llegas a ${lm.toLocaleString('es-ES')}, repartidos en ${pack.reduce((t, p) => t + p.c, 0) === 1 ? 'un punto' : 'varios puntos'} de luz.`;
    out.replaceChildren(...pack.map(p => { const li = document.createElement('li'); li.innerHTML = `<a href="${url(p.l)}"><img src="assets/lamparas/${p.l.id}-on.webp" alt="" width="160" height="200" loading="lazy"><b>${p.l.n}${p.c > 1 ? ` <i>× ${p.c}</i>` : ''}</b></a>`; return li; })); $('.calc .boton').textContent = `Añadir el conjunto, ${euros(e)}`;
  }
  m.oninput = calcula; $$('[name=sala]').forEach(i => i.onchange = calcula); calcula(); $('.calc .boton').onclick = () => { pack.forEach(p => mete(p.l.id, p.c, true)); avisa('El conjunto está en la cesta', pack[0].l.id); };
})();
