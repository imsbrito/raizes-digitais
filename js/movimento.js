// Animações ligadas à rolagem, ao ponteiro e ao toque. Não roda com "reduzir movimento".
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const raiz = document.documentElement;
  raiz.classList.add('mov');

  // Entrada ao rolar: cartões em sequência e blocos das seções.
  const io = new IntersectionObserver(entradas => {
    let k = 0;
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--atraso', (k++ % 6) * 70 + 'ms');
      e.target.classList.add('visto'); io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -5% 0px' });
  const observar = (sel, classe) => document.querySelectorAll(sel).forEach(el => { if (classe) el.classList.add(classe); io.observe(el); });
  observar('.aula, .passo-cab, #prompts .etapa, .mais-info', 'entrar');
  observar('.card');
  // a grade é refeita a cada filtro ou busca
  ['grade', 'grade-mais'].forEach(id => new MutationObserver(() => observar('#' + id + ' .card')).observe(document.getElementById(id), { childList: true }));

  // Luz que segue o ponteiro nos cartões.
  document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  }, { passive: true });

  // Onda no ponto do clique (dentro da ficha, a onda precisa ficar dentro da janela).
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest?.('button, .btn, summary, .card')) return;
    const o = document.createElement('span'); o.className = 'onda-toque';
    o.style.left = e.clientX + 'px'; o.style.top = e.clientY + 'px';
    const dlg = e.target.closest('dialog');
    (dlg || document.body).append(o);
    if (dlg) { const r = o.getBoundingClientRect(); o.style.left = 2 * e.clientX - r.left - 7 + 'px'; o.style.top = 2 * e.clientY - r.top - 7 + 'px'; }
    setTimeout(() => o.remove(), 600);
  });

  // Profundidade leve no início durante a rolagem (em pixels inteiros, para o texto não borrar).
  const txt = document.querySelector('.hero-txt'), ramos = document.getElementById('ramos');
  let marcado = false;
  addEventListener('scroll', () => {
    if (marcado) return; marcado = true;
    requestAnimationFrame(() => {
      const y = Math.min(scrollY, 600);
      txt?.style.setProperty('--par', Math.round(y * .12));
      ramos?.style.setProperty('--par', Math.round(y * .04));
      marcado = false;
    });
  }, { passive: true });
})();
