// Janela de boas-vindas com um guia de uso em 4 passos. Aparece na primeira visita e pode ser reaberta em "Como usar".
(() => {
  const dlg = document.getElementById('boasvindas');
  if (!dlg || !dlg.showModal) return;

  const PASSOS = [
    { ico: ['i-folha', '0 0 40 64'], t: 'Comece pela sua aula', d: 'Preencha matéria, tema e turma. Depois, use os temas ou a busca para achar a ferramenta.',
      mock: '<div class="gm-chips"><span class="on">Todas</span><span>Células</span><span>Biodiversidade</span><span>Avaliar</span></div>' },
    { ico: ['i-borboleta', '0 0 64 48'], t: 'Veja funcionando', d: 'Clique em um cartão. A demonstração mostra a ferramenta em ação, com legenda e narração.',
      mock: '<div class="gm-card"><b>Kahoot</b><i>▶ Ver funcionando →</i></div>' },
    { ico: ['i-ipe', '0 0 48 48'], t: 'Treine e leve o prompt', d: 'Na aba Treino, pratique cada passo. Em Prompt pronto, copie o texto para o ChatGPT, o Gemini ou o Claude.',
      mock: '<div class="gm-abas"><span>Veja</span><span>Tutorial</span><span class="on">Treino</span><span>Prompt</span></div>' },
    { ico: ['i-beijaflor', '0 0 90 64'], t: 'Mais recursos', d: 'Pergunte à IA sobre o seu PDF (em desenvolvimento), troque entre tema claro e escuro e veja outras ferramentas em "Mais ferramentas".',
      mock: '<div class="gm-icones"><span>🤖 IA</span><span>☀️ Tema</span><span>➕ Mais</span></div>' },
  ];

  let i = 0;
  const corpo = dlg.querySelector('#bv-corpo'), pontos = dlg.querySelector('#bv-pontos');
  const ant = dlg.querySelector('#bv-ant'), prox = dlg.querySelector('#bv-prox');
  pontos.innerHTML = PASSOS.map(() => '<i></i>').join('');

  function mostrar(k, sentido = 1) {
    i = Math.max(0, Math.min(PASSOS.length - 1, k));
    const p = PASSOS[i];
    corpo.className = 'bv-corpo ' + (sentido > 0 ? 'vai' : 'volta');
    corpo.innerHTML = `<svg class="bv-ico" viewBox="${p.ico[1]}" aria-hidden="true"><use href="#${p.ico[0]}"/></svg>
      <p class="bv-n">Passo ${i + 1} de ${PASSOS.length}</p><h3>${p.t}</h3><p>${p.d}</p><div class="bv-mock" aria-hidden="true">${p.mock}</div>`;
    void corpo.offsetWidth; corpo.classList.add('ok');
    pontos.querySelectorAll('i').forEach((d, j) => d.className = j === i ? 'on' : j < i ? 'feito' : '');
    ant.hidden = i === 0;
    prox.textContent = i === PASSOS.length - 1 ? 'Começar a usar' : 'Próximo';
  }

  const fechar = () => dlg.close();
  const marcarVisto = () => { try { localStorage.setItem('guia-visto', '1'); } catch {} };
  prox.addEventListener('click', () => (i === PASSOS.length - 1 ? fechar() : mostrar(i + 1)));
  ant.addEventListener('click', () => mostrar(i - 1, -1));
  dlg.querySelector('#bv-pular').addEventListener('click', fechar);
  dlg.addEventListener('close', marcarVisto);
  dlg.addEventListener('click', e => { if (e.target === dlg) fechar(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') prox.click(); if (e.key === 'ArrowLeft' && i > 0) ant.click(); });

  const abrir = () => { mostrar(0); if (!dlg.open) dlg.showModal(); prox.focus(); };
  document.querySelectorAll('[data-abrir-guia]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); abrir(); }));

  // Primeira visita: abre sozinho, a não ser que o link já aponte para uma ficha ou para outra página.
  let visto = false; try { visto = !!localStorage.getItem('guia-visto'); } catch {}
  if (!visto && !/^#(f=|mais)/.test(location.hash)) setTimeout(abrir, 900);
})();
