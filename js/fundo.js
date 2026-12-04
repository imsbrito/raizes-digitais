// Fundo com a identidade do site: raízes crescem pelas laterais, pulsos "digitais" percorrem
// os caminhos e folhas/flores de ipê flutuam. Fica atrás do conteúdo.
(() => {
  const tela = document.createElement('canvas');
  tela.id = 'fundo-vivo'; tela.setAttribute('aria-hidden', 'true');
  document.body.prepend(tela);
  const g = tela.getContext('2d');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  let L, A, raizes = [], folhas = [], quadro = 0, antes = 0, t = 0;
  const entre = (a, b) => a + Math.random() * (b - a);

  // cada raiz é uma linha de pontos; ramos nascem no meio da raiz-mãe
  const raiz = (x, y, ang, n, largura, atraso, saida) => {
    const p = [[x, y]];
    for (let i = 0; i < n; i++) {
      ang += entre(-.32, .32);
      x += Math.cos(ang) * 16; y += Math.sin(ang) * 16;
      p.push([x, y]);
    }
    saida.push({ p, largura, atraso, fase: Math.random() });
    if (largura > 1.2) for (let i = 5; i < n - 3; i += 7) raiz(...p[i], ang + (Math.random() < .5 ? -1 : 1) * entre(.6, 1.1), Math.round(n * .45), largura * .55, atraso + i / 14, saida);
  };

  const montar = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    L = innerWidth; A = innerHeight;
    tela.width = L * d; tela.height = A * d; g.setTransform(d, 0, 0, d, 0, 0);
    raizes = [];
    const n = Math.round(A / 22);
    raiz(-10, A * .12, .75, n, 4, 0, raizes);
    raiz(L + 10, A * .3, 2.35, n, 4, .6, raizes);
    raiz(-10, A * .7, .2, Math.round(n * .6), 2.6, 1.2, raizes);
    raiz(L + 10, A * .82, 3.3, Math.round(n * .6), 2.6, 1.6, raizes);
    folhas = Array.from({ length: L < 700 ? 9 : 20 }, (_, i) => ({ x: Math.random() * L, y: Math.random() * A, v: entre(8, 22), r: entre(5, 10), giro: entre(0, 6.3), flor: i % 5 === 0 }));
  };

  const desenhar = dt => {
    const claro = getComputedStyle(document.body).backgroundColor.match(/\d+/g).slice(0, 3).reduce((s, v) => s + +v, 0) > 380;
    const verde = claro ? '35,110,70' : '110,205,145';
    g.clearRect(0, 0, L, A);
    g.lineCap = g.lineJoin = 'round';
    for (const r of raizes) {
      const ate = Math.min(r.p.length - 1, Math.max(0, (t - r.atraso) * 14));
      if (ate < 1) continue;
      g.strokeStyle = `rgba(${verde},${claro ? .22 : .2})`; g.lineWidth = r.largura;
      g.beginPath(); g.moveTo(...r.p[0]);
      for (let i = 1; i <= ate; i++) g.lineTo(...r.p[i]);
      g.stroke();
      // nó "digital" na ponta que cresce
      const [px, py] = r.p[Math.floor(ate)];
      g.fillStyle = `rgba(${verde},.5)`; g.beginPath(); g.arc(px, py, r.largura * .7 + 1, 0, 6.3); g.fill();
      // pulso de luz subindo pela raiz
      const k = Math.floor(((t * .12 + r.fase) % 1) * ate);
      for (let j = 0; j < 5 && k - j >= 0; j++) {
        g.fillStyle = `rgba(242,${claro ? 160 : 201},${claro ? 20 : 76},${.85 - j * .17})`;
        g.beginPath(); g.arc(...r.p[k - j], 3 - j * .4, 0, 6.3); g.fill();
      }
    }
    for (const f of folhas) {
      f.y -= f.v * dt; f.x += Math.sin(t * .7 + f.giro) * 12 * dt; f.giro += dt * .4;
      if (f.y < -20) { f.y = A + 20; f.x = Math.random() * L; }
      g.save(); g.translate(f.x, f.y); g.rotate(Math.sin(f.giro) * 1.2);
      if (f.flor) {
        g.fillStyle = `rgba(242,${claro ? 170 : 201},40,.45)`;
        for (let i = 0; i < 5; i++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -f.r * .6, f.r * .38, f.r * .6, 0, 0, 6.3); g.fill(); }
      } else {
        g.fillStyle = `rgba(${verde},.3)`;
        g.beginPath(); g.moveTo(0, -f.r); g.quadraticCurveTo(f.r, 0, 0, f.r); g.quadraticCurveTo(-f.r, 0, 0, -f.r); g.fill();
      }
      g.restore();
    }
  };

  const passo = agora => {
    const dt = Math.min((agora - antes) / 1000, .05); antes = agora; t += dt;
    desenhar(dt); quadro = requestAnimationFrame(passo);
  };
  // com "reduzir movimento", mostra só um desenho parado
  const ligar = () => {
    cancelAnimationFrame(quadro);
    if (calmo.matches) { t = 30; desenhar(0); return; }
    antes = performance.now(); quadro = requestAnimationFrame(passo);
  };
  let largura = 0;
  addEventListener('resize', () => { if (innerWidth !== largura || Math.abs(innerHeight - A) > 150) { largura = innerWidth; montar(); ligar(); } });
  calmo.addEventListener?.('change', ligar);
  largura = innerWidth; montar(); ligar();
})();
