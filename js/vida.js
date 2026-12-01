// Tema claro/escuro, contador de visitas e movimento extra (pétalas, inclinação dos cartões, voltar ao topo).
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const raiz = document.documentElement;

  // ---------- Tema claro e escuro ----------
  const sistemaEscuro = () => matchMedia('(prefers-color-scheme: dark)').matches;
  const atual = () => raiz.dataset.tema || (sistemaEscuro() ? 'escuro' : 'claro');
  const bt = document.getElementById('tema-bt');
  if (bt) bt.addEventListener('click', () => {
    const novo = atual() === 'escuro' ? 'claro' : 'escuro';
    raiz.classList.add('troca-tema');
    raiz.dataset.tema = novo;
    try { localStorage.setItem('tema-site', novo); } catch {}
    setTimeout(() => raiz.classList.remove('troca-tema'), 700);
    if (typeof contar === 'function') contar('tema-' + novo);
  });

  // ---------- Contador de visitas (GoatCounter, sem cookies) ----------
  // O script de contagem é carregado por js/app.js. Aqui só mostramos o total no rodapé, se o painel permitir.
  const vis = document.getElementById('visitas');
  if (vis && typeof CONTADOR !== 'undefined' && CONTADOR) {
    fetch(`https://${CONTADOR}.goatcounter.com/counter/TOTAL.json`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => { vis.innerHTML = `<b>${d.count}</b> visitas ao site`; vis.hidden = false; })
      .catch(() => {});
  }

  // ---------- Voltar ao topo ----------
  const topoBt = document.getElementById('topo-bt');
  if (topoBt) {
    topoBt.addEventListener('click', () => scrollTo({ top: 0, behavior: reduz ? 'auto' : 'smooth' }));
    let esp = false;
    addEventListener('scroll', () => { if (esp) return; esp = true; requestAnimationFrame(() => { topoBt.hidden = scrollY < 700; esp = false; }); }, { passive: true });
  }

  if (reduz) return;

  // ---------- Pétalas de ipê caindo no início ----------
  const hero = document.querySelector('.hero');
  if (hero) {
    const petala = '<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#i-ipe"/></svg>';
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('span');
      p.className = 'pet'; p.innerHTML = petala; p.style.color = i % 3 ? '#E5AE10' : '#A8437E';
      p.style.left = (4 + i * 11 + Math.random() * 6) + '%';
      p.style.setProperty('--dur', (11 + Math.random() * 8).toFixed(1) + 's');
      p.style.setProperty('--atraso', (-Math.random() * 14).toFixed(1) + 's');
      p.style.setProperty('--x', (Math.random() * 120 - 40).toFixed(0) + 'px');
      p.style.setProperty('--giro', (4 + Math.random() * 5).toFixed(1) + 's');
      p.style.width = p.style.height = (11 + Math.random() * 10).toFixed(0) + 'px';
      hero.append(p);
    }
  }

  // ---------- Cartões acompanham o ponteiro (só com mouse) ----------
  if (matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.card');
      document.querySelectorAll('.card.tilt').forEach(x => { if (x !== c) { x.classList.remove('tilt'); x.style.removeProperty('--rx'); x.style.removeProperty('--ry'); } });
      if (!c) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      c.classList.add('tilt'); c.style.setProperty('--ry', (px * 7).toFixed(1) + 'deg'); c.style.setProperty('--rx', (-py * 7).toFixed(1) + 'deg');
    });
  }

  // ---------- Ondinha ao clicar nos temas ----------
  document.getElementById('chips')?.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--cx', ((e.clientX - r.left) / r.width * 100).toFixed(0) + '%'); b.style.setProperty('--cy', ((e.clientY - r.top) / r.height * 100).toFixed(0) + '%');
    b.classList.remove('onda'); void b.offsetWidth; b.classList.add('onda');
  });

  // ---------- Busca com exemplos que se alternam ----------
  const busca = document.getElementById('busca');
  if (busca) {
    const ex = ['Buscar: quiz', 'Buscar: aves', 'Buscar: microscópio', 'Buscar: plano de aula', 'Buscar: jogo', 'Buscar: Libras'];
    let i = 0;
    setInterval(() => { if (document.activeElement !== busca && !busca.value) { busca.placeholder = ex[++i % ex.length]; } }, 2600);
  }
})();
