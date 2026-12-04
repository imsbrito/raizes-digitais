const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const ler = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

const contar = () => {}; // sem contador de visitas por enquanto

// Copia texto; se o navegador recusar, seleciona o elemento para Ctrl+C.
function copiar(texto, el, status) {
  const selecionar = () => {
    if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    status.textContent = 'Texto selecionado. Use Ctrl+C para copiar.';
  };
  try { navigator.clipboard.writeText(texto).then(() => { status.textContent = 'Copiado.'; }, selecionar); } catch { selecionar(); }
}

// ---------- Sua aula ----------
document.querySelectorAll('.sel-serie').forEach(sel => {
  sel.innerHTML = SERIES.map(s => `<option>${esc(s)}</option>`).join('');
  sel.value = '8º ano do Ensino Fundamental';
});
const CAMPOS = ['f-materia', 'f-tema', 'f-serie', 'f-n'];
const salvo = ler('aula');
if (salvo) CAMPOS.forEach(k => { if (salvo[k] != null) $(k).value = salvo[k]; });
const aula = () => ({
  materia: $('f-materia').value.trim() || '[matéria]',
  tema: $('f-tema').value.trim() || '[tema]',
  serie: $('f-serie').value,
  n: Math.min(40, Math.max(1, parseInt($('f-n').value, 10) || 10)),
});
CAMPOS.forEach(k => $(k).addEventListener('input', () => {
  guardar('aula', Object.fromEntries(CAMPOS.map(c => [c, $(c).value])));
  if (atual) $('fi-prompt').textContent = atual.prompt(aula());
}));

// Cor e ícone de cada ficha: pelo objetivo principal (ou pela ferramenta, se tiver cor própria).
const OBJ_COR = { quiz: '#6B3FA0', jogo: '#C75A1A', aovivo: '#2F74B0', colab: '#A8437E', video: '#B2362B', plano: '#1F5A3C', campo: '#5E8A2A', simulacao: '#1F6F8B', inclusao: '#8E2F63', gestao: '#6B5236' };
const OBJ_ICONE = { quiz: ['i-folha', '0 0 40 64'], jogo: ['i-joaninha', '0 0 40 40'], aovivo: ['i-borboleta', '0 0 64 48'], colab: ['i-ipe', '0 0 48 48'], video: ['i-sapo', '0 0 72 48'], plano: ['i-folha', '0 0 40 64'], campo: ['i-beijaflor', '0 0 90 64'], simulacao: ['i-araucaria', '0 0 90 110'], inclusao: ['i-ipe', '0 0 48 48'], gestao: ['i-folha', '0 0 40 64'] };
const corDe = t => OBJ_COR[t.objetivos[0]] || '#1F5A3C';
const iconeDe = t => { const [id, vb] = OBJ_ICONE[t.objetivos[0]] || OBJ_ICONE.plano; return `<svg class="card-ico" viewBox="${vb}" aria-hidden="true"><use href="#${id}"/></svg>`; };
const hostDe = t => { try { return new URL(t.links[0][1]).host.replace(/^www\./, ''); } catch { return ''; } };

// ---------- Catálogo ----------
// Filtro simples: temas da aula (botões) e busca. Só as ferramentas do Mini Guia aparecem aqui.
let atual = null, temaSel = '';
$('chips').innerHTML = `<button class="chip" type="button" data-t="" aria-pressed="true">Todas</button>` +
  Object.entries(TEMAS).map(([k, [n]]) => `<button class="chip" type="button" data-t="${k}" aria-pressed="false">${esc(n)}</button>`).join('');
$('chips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  temaSel = b.dataset.t;
  $('chips').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
  renderGrade();
});
$('busca').addEventListener('input', renderGrade);

const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cardHtml = (t, i) => `
    <button class="card" type="button" data-id="${t.id}" style="--marca-card:${corDe(t)};--i:${i}">${iconeDe(t)}
      <span class="tag">${esc(OBJETIVOS[t.objetivos[0]])}</span>
      <span class="card-nome">${esc(t.nome)}</span>
      <span class="card-faz">${esc(t.faz)}</span>
      <span class="abrir">Ver funcionando →</span>
    </button>`;
function renderGrade() {
  const q = semAcento($('busca').value.trim());
  const lista = FERRAMENTAS.filter(t => t.guia && (!temaSel || TEMAS[temaSel][1].includes(t.id)) &&
    (!q || semAcento([t.nome, t.faz, ...t.objetivos.map(o => OBJETIVOS[o])].join(' ')).includes(q)));
  $('contagem').textContent = `${lista.length} ${lista.length === 1 ? 'ferramenta' : 'ferramentas'}`;
  $('grade').innerHTML = lista.length ? lista.map(cardHtml).join('') : '<p class="vazio">Nenhuma ferramenta com esse filtro. Escolha "Todas" ou tente outra palavra.</p>';
}
const clicarCard = e => { const b = e.target.closest('.card'); if (b) abrirFicha(FERRAMENTAS.find(t => t.id === b.dataset.id)); };
$('grade').addEventListener('click', clicarCard);
$('grade-mais').addEventListener('click', clicarCard);

// ---------- "Comece por aqui" ----------
$('comece').innerHTML = COMECE.map(([id, frase]) => { const t = FERRAMENTAS.find(x => x.id === id); return `<button class="comece-card" type="button" data-id="${id}" style="--marca-card:${corDe(t)}">${iconeDe(t)}<span class="comece-frase">${esc(frase)}</span><b>${esc(t.nome)} →</b></button>`; }).join('');
$('comece').addEventListener('click', e => { const b = e.target.closest('.comece-card'); if (b) abrirFicha(FERRAMENTAS.find(t => t.id === b.dataset.id)); });

// ---------- Ficha ----------
const ABAS = [['aba-demo', 'pn-demo'], ['aba-tutorial', 'pn-tutorial'], ['aba-sim', 'pn-sim'], ['aba-prompt', 'pn-prompt']];
function mostrarAba(id) {
  ABAS.forEach(([a, p]) => { const on = a === id; $(a).setAttribute('aria-selected', String(on)); $(a).tabIndex = on ? 0 : -1; $(p).hidden = !on; });
  pararFalas();
  if (id === 'aba-demo') tocarDemo($('pn-demo'), atual); else pararDemo();
  if (id === 'aba-sim') simular(atual);
}
ABAS.forEach(([a], i) => {
  $(a).addEventListener('click', () => mostrarAba(a));
  $(a).addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    const prox = ABAS[(i + d + ABAS.length) % ABAS.length][0]; $(prox).focus(); $(prox).click();
  });
});

function abrirFicha(t) {
  atual = t;
  $('fi-nome').textContent = t.nome;
  $('fi-tags').textContent = t.objetivos.map(o => OBJETIVOS[o]).concat(t.extra || []).join(' · ');
  $('fi-faz').textContent = t.faz;
  $('fi-custo').textContent = t.custo || '';
  $('fi-custo').hidden = !t.custo;
  const linkFicha = location.origin + location.pathname + '#f=' + t.id;
  $('fi-whats').href = 'https://wa.me/?text=' + encodeURIComponent('Olha esta ferramenta para a sala de aula: ' + t.nome + ' – ' + t.faz + ' ' + linkFicha);
  contar('ferramenta-' + t.id);
  $('fi-passos').innerHTML = t.passos.map(p => `<li>${esc(p)}</li>`).join('');
  $('fi-dica').textContent = t.dica;
  $('fi-links').innerHTML = t.links.map(([txt, url], i) => `<a class="btn ${i ? 'contorno' : 'primario'}" href="${esc(url)}" target="_blank" rel="noopener">${esc(txt)}</a>`).join('');
  $('fi-prompt').textContent = t.prompt(aula());
  $('fi-copiado').textContent = '';
  $('ficha').showModal();
  mostrarAba('aba-demo');
}
$('fi-fechar').addEventListener('click', () => $('ficha').close());
$('ficha').addEventListener('click', e => { if (e.target === $('ficha')) $('ficha').close(); });
$('ficha').addEventListener('close', () => { atual = null; pararDemo(); pararFalas(); });
$('fi-copiar').addEventListener('click', () => copiar($('fi-prompt').textContent, $('fi-prompt'), $('fi-copiado')));

// ---------- Narração do tutorial ----------
let lendoTutorial = false, esperaTreino = null;
function pararTutorial() {
  lendoTutorial = false;
  $('fi-ouvir').textContent = '🔊 Ouvir o tutorial';
  $('pn-tutorial').querySelectorAll('.lendo').forEach(e => e.classList.remove('lendo'));
}
function pararFalas() { clearTimeout(esperaTreino); pararTutorial(); if (typeof calar === 'function') calar(); }
$('fi-ouvir').addEventListener('click', () => {
  if (lendoTutorial) return pararFalas();
  narrar = true; guardar('demo-som', true); lendoTutorial = true;
  $('fi-ouvir').textContent = '⏹ Parar a narração';
  const falas = falasDoTutorial(atual), alvos = [...$('fi-passos').children, $('fi-dica')];
  const ler1 = k => {
    alvos.forEach((e, j) => e.classList.toggle('lendo', j === k));
    if (k >= falas.length) return pararTutorial();
    alvos[k].scrollIntoView({ block: 'nearest' });
    falar(falas[k], () => ler1(k + 1));
  };
  ler1(0);
});

// ---------- Simulador ----------
// Treino com telas genéricas: o professor segue as missões clicando na opção certa ou digitando.
// Cada etapa mostra uma "tela" da ferramenta, diz o que fazer e explica o resultado. Depois de 2 erros, a resposta certa aparece.
function simular(t) {
  const pn = $('pn-sim');
  let i = 0, acertosDeCara = 0, erros = 0;
  const N = t.sim.length;
  const barra = () => `<div class="sim-prog" aria-label="Etapa ${i + 1} de ${N}">${t.sim.map((_, k) => `<span class="${k < i ? 'feito' : k === i ? 'agora' : ''}"></span>`).join('')}</div>`;
  const esqueleto = '<div class="sim-esq" aria-hidden="true"><i style="width:62%"></i><i style="width:86%"></i><i style="width:48%"></i></div>';

  const som = () => `<button type="button" class="btn texto sim-som" aria-pressed="${narrar}">${narrar ? '🔊 Narração ligada' : '🔇 Ouvir a narração'}</button>`;
  // Avança depois da fala de retorno (com narração) ou após um tempo fixo.
  const dizer = (frase, depois, ms) => {
    clearTimeout(esperaTreino);
    if (!narrar) { if (depois) esperaTreino = setTimeout(depois, ms); return; }
    falar(frase, depois && (() => { esperaTreino = setTimeout(depois, 300); }));
  };

  const fim = () => {
    falar(FRASES.fimTreino);
    const nota = acertosDeCara === N ? 'Perfeito: todas de primeira!' : `Você acertou ${acertosDeCara} de ${N} de primeira.`;
    pn.innerHTML = `<div class="sim-fim" style="--marca:${corDe(t)}">
      <svg viewBox="0 0 90 64" aria-hidden="true" class="sim-fim-bicho"><use href="#i-beijaflor"/></svg>
      <h3>Treino concluído!</h3>
      <p class="sim-nota">${nota}</p>
      <ol class="sim-resumo">${t.sim.map(([tela, missao]) => `<li><b>${esc(tela)}</b> ${esc(missao)}</li>`).join('')}</ol>
      <p>Agora é só repetir no site de verdade.</p>
      <div class="linha"><a class="btn primario" href="${esc(t.links[0][1])}" target="_blank" rel="noopener">${esc(t.links[0][0])}</a>
      <button class="btn contorno" type="button" id="sim-de-novo">Treinar de novo</button></div></div>`;
    $('sim-de-novo').onclick = () => simular(t);
  };

  const passo = () => {
    if (i >= N) return fim();
    erros = 0;
    const [tela, missao, ops] = t.sim[i];
    const campo = ops.startsWith('campo:');
    const opcoes = campo ? [] : ops.split('|').map(o => ({ txt: o.replace(/^\*/, ''), certa: o.startsWith('*') }));
    pn.innerHTML = `<div class="sim" style="--marca:${corDe(t)}">
      ${barra()}
      ${som()}
      <div class="sim-tela">
        <div class="sim-barra"><span class="bolinhas" aria-hidden="true"><i></i><i></i><i></i></span><span class="sim-url">${esc(hostDe(t) || t.nome)}</span><b>${esc(tela)}</b></div>
        <div class="sim-mesa"><div class="sim-lado" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <div class="sim-corpo">
            <p class="sim-etapa">Etapa ${i + 1} de ${N}</p>
            <p class="sim-missao"><i class="sim-icone" aria-hidden="true">▶</i>${esc(missao)}</p>
            ${esqueleto}
            ${campo
              ? `<form class="sim-campo" id="sim-form"><label class="vis-oculto" for="sim-in">Sua resposta</label><input id="sim-in" placeholder="${esc(ops.slice(6))}" autocomplete="off"><button class="btn primario" type="submit">Confirmar</button></form><p class="nota">Pode digitar o exemplo do campo ou o seu próprio.</p>`
              : `<div class="sim-ops">${opcoes.map((o, k) => `<button type="button" class="sim-op" data-k="${k}">${esc(o.txt)}</button>`).join('')}</div>`}
          </div>
        </div>
      </div>
      <p class="sim-retorno" id="sim-ret" role="status"></p>
    </div>`;
    const ret = $('sim-ret');
    const proxima = () => { i++; passo(); };
    pn.querySelector('.sim-som').onclick = e => {
      narrar = !narrar; guardar('demo-som', narrar);
      e.target.textContent = narrar ? '🔊 Narração ligada' : '🔇 Ouvir a narração'; e.target.setAttribute('aria-pressed', String(narrar));
      if (narrar) falar(missao); else calar();
    };
    falar(missao);
    if (campo) {
      $('sim-form').onsubmit = e => {
        e.preventDefault();
        if (!$('sim-in').value.trim()) { ret.textContent = FRASES.digite; ret.className = 'sim-retorno erro'; dizer(FRASES.digite); return; }
        acertosDeCara++; ret.textContent = FRASES.certo; ret.className = 'sim-retorno ok';
        $('sim-form').querySelector('button').disabled = true; dizer(FRASES.certo, proxima, 700);
      };
      $('sim-in').focus();
    } else {
      pn.querySelector('.sim-ops').onclick = e => {
        const b = e.target.closest('.sim-op'); if (!b || b.disabled) return;
        const todos = pn.querySelectorAll('.sim-op');
        if (opcoes[b.dataset.k].certa) {
          b.classList.add('certa'); todos.forEach(x => { x.disabled = true; });
          if (!erros) acertosDeCara++;
          ret.textContent = erros ? FRASES.agoraSabe : FRASES.certo; ret.className = 'sim-retorno ok'; dizer(ret.textContent, proxima, erros ? 1500 : 800);
        } else {
          erros++; b.classList.add('errada'); b.disabled = true;
          if (erros >= 2) {
            todos.forEach(x => { if (opcoes[x.dataset.k].certa) x.classList.add('revela'); });
            ret.textContent = FRASES.revela; ret.className = 'sim-retorno erro';
          } else { ret.textContent = FRASES.tente; ret.className = 'sim-retorno erro'; }
          dizer(ret.textContent);
        }
      };
    }
  };
  passo();
}

// ---------- Botões "Copiar" da seção de prompts ----------
document.querySelectorAll('[data-copiar]').forEach(b => b.addEventListener('click', () => {
  const el = $(b.dataset.copiar); copiar(el.textContent, el, b.nextElementSibling);
}));

// ---------- Ramos do topo (decorativo) ----------
function desenharRamos() {
  const cv = $('ramos'); if (!cv || !cv.getContext) return;
  const css = getComputedStyle(document.documentElement);
  const cor = n => css.getPropertyValue(n).trim();
  const w = cv.clientWidth, h = cv.clientHeight, dpr = devicePixelRatio || 1;
  if (!w || !h) return;
  cv.width = w * dpr; cv.height = h * dpr;
  const c = cv.getContext('2d'); c.scale(dpr, dpr); c.clearRect(0, 0, w, h);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const folhas = [cor('--folha'), cor('--musgo'), cor('--broto')];
  const flores = [cor('--ipe'), cor('--flor')];
  const s = Math.min(w, h) / 420;
  const folha = (x, y, ang, tam) => {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.fillStyle = folhas[Math.floor(rnd() * folhas.length)];
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(tam * .5, -tam * .35, tam, 0); c.quadraticCurveTo(tam * .5, tam * .35, 0, 0); c.fill();
    c.strokeStyle = cor('--papel'); c.globalAlpha = .35; c.lineWidth = 1; c.beginPath(); c.moveTo(tam * .1, 0); c.lineTo(tam * .9, 0); c.stroke();
    c.restore();
  };
  const flor = (x, y, r) => {
    c.fillStyle = flores[Math.floor(rnd() * flores.length)];
    for (let p = 0; p < 5; p++) { const a = p * Math.PI * 2 / 5 + rnd(); c.beginPath(); c.ellipse(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .55, r * .32, a, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = cor('--mata'); c.beginPath(); c.arc(x, y, r * .22, 0, Math.PI * 2); c.fill();
  };
  const galho = (x, y, ang, len, prof) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    const cx = (x + x2) / 2 + Math.cos(ang + Math.PI / 2) * len * .15, cy = (y + y2) / 2 + Math.sin(ang + Math.PI / 2) * len * .15;
    c.strokeStyle = cor('--caule'); c.lineWidth = Math.max(1, prof * 1.6 * s); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke();
    const nf = 2 + Math.floor(rnd() * 3);
    for (let k = 1; k <= nf; k++) {
      const t = k / (nf + 1), px = (1 - t) ** 2 * x + 2 * (1 - t) * t * cx + t * t * x2, py = (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * y2;
      folha(px, py, ang + (k % 2 ? -1 : 1) * (0.7 + rnd() * .5), (14 + rnd() * 16) * s);
    }
    if (prof <= 1) { if (rnd() < .55) flor(x2, y2, (8 + rnd() * 7) * s); else folha(x2, y2, ang, 22 * s); return; }
    galho(x2, y2, ang - .35 - rnd() * .3, len * (.68 + rnd() * .12), prof - 1);
    galho(x2, y2, ang + .3 + rnd() * .3, len * (.62 + rnd() * .12), prof - 1);
    if (rnd() < .3) galho(x2, y2, ang + (rnd() - .5) * .3, len * .5, prof - 2);
  };
  galho(w * .55, h, -Math.PI / 2 - .12, h * .3, 5);
  galho(w * .95, h * .85, -Math.PI / 2 - .7, h * .22, 4);
}
desenharRamos();
addEventListener('resize', () => { clearTimeout(desenharRamos.t); desenharRamos.t = setTimeout(desenharRamos, 150); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', desenharRamos);
document.fonts && document.fonts.ready.then(desenharRamos);

renderGrade();

// Autoverificação do catálogo: toda missão de escolha tem exatamente uma opção certa.
FERRAMENTAS.forEach(t => t.sim.forEach(([, m, o]) => {
  if (!o.startsWith('campo:')) console.assert(o.split('|').filter(x => x.startsWith('*')).length === 1, `Simulador de ${t.id}: "${m}" precisa de exatamente uma opção certa`);
}));
console.assert(FERRAMENTAS.every(t => t.prompt(aula()).includes(aula().tema)), 'Prompt sem o tema da aula');

// ---------- Página "Mais ferramentas" ----------
// Ferramentas que não estão no Mini Guia ficam numa página à parte (#mais), fora da página inicial.
const extras = FERRAMENTAS.filter(t => !t.guia);
document.getElementById('grade-mais').innerHTML = extras.map(cardHtml).join('');
$('contagem-mais').textContent = `${extras.length} ferramentas`;
function rota() {
  const mais = location.hash === '#mais';
  document.querySelectorAll('.hero, #equipe, #ferramentas, #prompts, #ia').forEach(el => { el.hidden = mais; });
  $('mais').hidden = !mais;
  if (mais) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', rota);
rota();

// Link direto para uma ficha: ...#f=kahoot
function abrirPorLink() {
  const m = location.hash.match(/^#f=([\w-]+)$/);
  const t = m && FERRAMENTAS.find(x => x.id === m[1]);
  if (t) { history.replaceState(null, '', location.pathname); abrirFicha(t); }
}
abrirPorLink();
