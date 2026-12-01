// Animações de navegação: entrada ao rolar, título animado, progresso da rolagem, movimento leve da fauna.
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Título do início: cada palavra vira um <span> que sobe com atraso.
  const h1 = document.querySelector('.hero h1');
  if (h1 && !reduz) {
    let k = 0;
    const percorre = no => [...no.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(p => {
          if (!p.trim()) { frag.append(p); return; }
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--w', k++); s.textContent = p; frag.append(s);
        });
        c.replaceWith(frag);
      } else percorre(c);
    });
    percorre(h1);
  }

  // Entrada ao rolar: blocos ganham .rev e recebem .in quando aparecem na tela.
  const alvos = document.querySelectorAll('.sec-cab, .comece, .filtros, .contagem, .equipe-in > *, .autora, #ia .etapa, #ia .resultado');
  alvos.forEach(el => { el.classList.add('rev'); const irmaos = [...el.parentElement.children].filter(x => x.classList.contains('rev')); el.style.setProperty('--d', Math.min(irmaos.indexOf(el), 4)); });
  if ('IntersectionObserver' in window && !reduz) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    alvos.forEach(el => io.observe(el));
  } else alvos.forEach(el => el.classList.add('in'));

  // Progresso da rolagem, sombra do cabeçalho, movimento da fauna e seção ativa no menu.
  const barra = document.createElement('div'); barra.className = 'progresso'; barra.setAttribute('aria-hidden', 'true'); document.body.prepend(barra);
  const topo = document.querySelector('.topo'), cena = document.querySelector('.hero-cena');
  const links = [...document.querySelectorAll('.topo nav a')].map(a => [a, document.querySelector(a.getAttribute('href'))]).filter(([, s]) => s);
  let esperando = false;
  const atualiza = () => {
    esperando = false;
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    barra.style.setProperty('--prog', h > 0 ? (y / h).toFixed(4) : 0);
    topo.classList.toggle('rolou', y > 8);
    if (cena && !reduz) cena.style.setProperty('--py', (y * 0.12).toFixed(1));
    let ativo = null; links.forEach(([a, s]) => { const r = s.getBoundingClientRect(); if (!s.hidden && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.2) ativo = a; });
    links.forEach(([a]) => a.classList.toggle('ativo', a === ativo));
  };
  addEventListener('scroll', () => { if (!esperando) { esperando = true; requestAnimationFrame(atualiza); } }, { passive: true });
  atualiza();

  // Contagem de ferramentas: o número "rola" quando o filtro muda.
  const cont = document.getElementById('contagem');
  if (cont && !reduz) {
    let mostrado = 0, escrito = '', quadro = 0;
    const escreve = (n, resto) => { escrito = n + resto; cont.textContent = escrito; };
    new MutationObserver(() => {
      if (cont.textContent === escrito) return; // mudança feita por nós mesmos
      const para = parseInt(cont.textContent, 10); if (isNaN(para)) return;
      const resto = cont.textContent.replace(/^\d+/, ''), de = mostrado, t0 = performance.now();
      cancelAnimationFrame(quadro);
      const passo = t => {
        const f = Math.min((t - t0) / 450, 1); mostrado = Math.round(de + (para - de) * f); escreve(mostrado, resto);
        if (f < 1) quadro = requestAnimationFrame(passo);
      };
      escreve(de, resto); quadro = requestAnimationFrame(passo);
    }).observe(cont, { childList: true, characterData: true, subtree: true });
  }
})();
