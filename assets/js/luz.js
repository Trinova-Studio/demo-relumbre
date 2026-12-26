/*! Copyright (c) 2026 Trinova Studio. Todos los derechos reservados. Ver LICENSE. */
/* Luz en directo. Cada lámpara se renderizó sola, en luz lineal; aquí se suman con su intensidad y su tono.
   Solo se dibuja cuando algo cambia: en reposo no gasta nada. */
(() => {
  const VS = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FS = n => `precision highp float;varying vec2 u;uniform sampler2D t[${n}];uniform vec3 c[${n}];uniform float e;
vec3 L(sampler2D s){vec3 v=texture2D(s,u).rgb;v=mix(v/12.92,pow((v+.055)/1.055,vec3(2.4)),step(.04045,v));v=min(v,.985);return v/(1.-v);}
void main(){vec3 x=vec3(0.);${Array.from({ length: n }, (_, i) => `x+=L(t[${i}])*c[${i}];`).join('')}x*=e;float m=max(x.r,max(x.g,x.b));float y=m/(1.+m*.82)*1.18;float h=pow(clamp((m-1.1)/5.,0.,1.),.8)*.85;vec3 k=x/max(m,1e-6);x=clamp((k*(1.-h)+h)*y,0.,1.);
x=mix(x*12.92,1.055*pow(max(x,1e-6),vec3(1./2.4))-.055,step(.0031308,x));x+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.;gl_FragColor=vec4(x,1.);}`;
  const TONOS = [[2200, 1, .46, .13], [2700, 1, .58, .25], [3000, 1, .65, .34], [4000, 1, .81, .62]];
  function tono(k) { let i = 0; while (i < 2 && k > TONOS[i + 1][0]) i++; const a = TONOS[i], b = TONOS[i + 1], t = (k - a[0]) / (b[0] - a[0]), c = [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * t), l = c[0] * .2126 + c[1] * .7152 + c[2] * .0722; return c.map(x => x / l); }
  const carga = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }), calma = matchMedia('(prefers-reduced-motion: reduce)');
  /* escena(lienzo, base, luces, estado): estado = { noche, k, luz: { nombre: 0–1 } }. Devuelve una función para pedir un cambio */
  window.escena = async (cv, base, luces, estado) => {
    const g = cv.getContext('webgl', { antialias: false, alpha: false }); if (!g) throw Error('sin WebGL');
    const im = await Promise.all(['dia', ...luces].map(l => carga(`${base}-${l}.webp`))), n = im.length; cv.width = im[0].naturalWidth; cv.height = im[0].naturalHeight; g.viewport(0, 0, cv.width, cv.height);
    const pr = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS(n)]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); g.attachShader(pr, x); } g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(pr)); g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); const a = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    im.forEach((i, k) => { g.activeTexture(g.TEXTURE0 + k); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i); for (const [p, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, p, v); });
    g.uniform1iv(g.getUniformLocation(pr, 't'), im.map((_, k) => k)); const uc = g.getUniformLocation(pr, 'c'), ue = g.getUniformLocation(pr, 'e');
    const meta = () => { const N = estado.noche, c = tono(estado.k), v = [...(N ? [.05, .066, .098] : [1, 1, 1])]; for (const l of luces) v.push(...c.map(x => x * (estado.luz[l] || 0) * (N ? 1 : .5))); v.push(N ? 1 : 1.45); return v; };
    let v = [1, 1, 1, ...luces.flatMap(() => [0, 0, 0]), 1.45], vivo = false, ant = 0;
    const dibuja = () => { g.uniform3fv(uc, v.slice(0, -1)); g.uniform1f(ue, v.at(-1)); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
    const paso = t => { const m = meta(), q = calma.matches ? 1 : 1 - Math.exp(-Math.min(200, t - ant) / 130); ant = t; let d = 0; v = v.map((x, i) => { const y = x + (m[i] - x) * q; d = Math.max(d, Math.abs(m[i] - y)); return y; }); if (d < .002) v = m; dibuja(); d < .002 ? vivo = false : requestAnimationFrame(paso); };
    cv.addEventListener('webglcontextlost', () => cv.classList.remove('lista')); dibuja(); cv.classList.add('lista'); return () => { if (!vivo) { vivo = true; ant = performance.now(); requestAnimationFrame(paso); } };
  };
})();
