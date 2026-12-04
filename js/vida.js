// Tema claro/escuro, contador de visitas e detalhes de movimento (voltar ao topo, temas, busca).
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const raiz = document.documentElement;

  // ---------- Tema claro e escuro ----------
  const sistemaEscuro = () => matchMedia('(prefers-color-scheme: dark)').matches;
  const atual = () => raiz.dataset.tema || (sistemaEscuro() ? 'escuro' : 'claro');
  const bt = document.getElementById('tema-bt');
  if (bt) bt.addEventListener('click', () => {
    const novo = atual() === 'escuro' ? 'claro' : 'escuro';
    const aplicar = () => { raiz.dataset.tema = novo; };
    try { localStorage.setItem('tema-site', novo); } catch {}
    if (document.startViewTransition && !reduz) {
      const r = bt.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      document.startViewTransition(aplicar).ready.then(() => raiz.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(150vmax at ${x}px ${y}px)`] },
        { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    } else aplicar();
    setTimeout(() => { if (typeof desenharRamos === 'function') desenharRamos(); }, 50);
    if (typeof contar === 'function') contar('tema-' + novo);
  });


  // ---------- Voltar ao topo ----------
  const topoBt = document.getElementById('topo-bt');
  if (topoBt) {
    topoBt.addEventListener('click', () => scrollTo({ top: 0, behavior: reduz ? 'auto' : 'smooth' }));
    let esp = false;
    addEventListener('scroll', () => { if (esp) return; esp = true; requestAnimationFrame(() => { topoBt.hidden = scrollY < 700; esp = false; }); }, { passive: true });
  }

  if (reduz) return;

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
