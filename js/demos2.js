// Demonstrações guiadas por dados: cada ferramenta tem as suas cenas, com telas próprias.
// Formato de uma cena: [legenda, rótulo da tela, tipo de tela, dados, sua-vez?]
// sua-vez: { ops: [...], certa: índice, fb: 'o que aparece ao acertar' }
// Telas disponíveis: busca, lista, galeria, form, chat, barras, editor, micro, anat, doc, video, jogo, tempo, pins, cartao, visor, avatar, selo, questao.

const OBJ = { flor, joaninha, ave };
const celulasGrade = (n, verdes) => Array.from({ length: n }, (_, i) => `<i class="${i % n < verdes ? 'v' : 'a'}"></i>`).join('');

const U = {
  busca: d => `<div class="d-caixa"><span id="d-dig"></span><b>🔍</b></div>${d.lbl ? `<p class="d-lbl">${d.lbl}</p>` : ''}${(d.itens || []).map(([n, s]) => `<div class="d-item surge"><b>${n}</b><small>${s || ''}</small></div>`).join('')}`,
  lista: d => `<div class="u-lista">${d.itens.map(([n, s, tag], i) => `<div class="d-item surge${d.dest === i ? ' sel' : ''}"><b>${n}</b><small>${s || ''}</small>${tag ? `<em class="u-tag">${tag}</em>` : ''}</div>`).join('')}</div>`,
  galeria: d => `<div class="u-gal">${d.itens.map(([n, f], i) => `<div class="u-th surge${d.dest === i ? ' sel' : ''}"><div class="u-art u-${f}"></div><small>${n}</small></div>`).join('')}</div>${d.nota ? `<p class="u-nota">${d.nota}</p>` : ''}`,
  form: d => `<div class="u-form">${d.campos.map(([l, v]) => `<div class="u-campo surge"><small>${l}</small><b>${v}</b></div>`).join('')}</div>`,
  chat: d => `<div class="u-chat">${d.msgs.map(([q, m]) => `<div class="u-msg ${q} surge">${m}</div>`).join('')}</div>`,
  barras: d => `<div class="u-barras">${d.itens.map(([r, v, al]) => `<div class="u-b surge"><small>${r}</small><span><i style="--v:${v}%" class="${al ? 'al' : ''}"></i></span><em>${v}%</em></div>`).join('')}</div>${d.nota ? `<p class="u-nota">${d.nota}</p>` : ''}`,
  editor: d => `<div class="u-ed"><div class="u-lado">${d.lado.map((x, i) => `<span class="${i === d.ativo ? 'on' : ''}">${x}</span>`).join('')}</div><div class="u-tela">${d.itens.map(it => `<div class="u-it u-${it.k} surge" style="left:${it.x}%;top:${it.y}%;width:${it.w}%;height:${it.h}%">${it.txt || ''}</div>`).join('')}</div></div>`,
  micro: d => `<div class="u-micro"><div class="u-ocular"><div class="u-celulas ${d.foco || ''}"></div></div><div class="u-ctl"><div class="u-obj">${['4x', '10x', '40x'].map(x => `<span class="${x === d.obj ? 'on' : ''}">${x}</span>`).join('')}</div><div class="u-foco"><small>Foco</small><span><i style="left:${d.pos}%"></i></span></div></div></div>`,
  anat: d => `<div class="u-anat"><svg viewBox="0 0 120 200" aria-hidden="true"><path d="M60 8c10 0 16 8 16 18s-6 18-16 18-16-8-16-18 6-18 16-18zM36 54c-14 4-18 14-20 40l10 2 8-28v34l-6 66 14 2 8-60 8 60 14-2-6-66V68l8 28 10-2c-2-26-6-36-20-40-8-3-12-3-24 0z" fill="#E4EFE1" stroke="#3E9A62" stroke-width="2"/></svg>${d.partes.map(([n, x, y], i) => `<span class="u-ponto surge" style="left:${x}%;top:${y}%"><i></i><b>${n}</b></span>`).join('')}</div>`,
  doc: d => `<div class="u-doc"><h4>${d.titulo}</h4>${d.secoes.map(([a, b]) => `<div class="surge"><b>${a}</b><p>${b}</p></div>`).join('')}</div>`,
  video: d => `<div class="u-video"><div class="u-tel"><div class="u-play">▶</div></div><div class="u-leg surge">${d.legenda}</div><div class="u-prog"><i></i></div></div><p class="d-lbl">${d.titulo}</p>`,
  jogo: d => `<div class="u-jogo">${d.pares.map(([a, b]) => `<div class="u-par surge"><span>${a}</span><i>→</i><span>${b}</span></div>`).join('')}</div>`,
  tempo: d => `<div class="u-tempo"><div class="u-mapa"><small>${d.a}</small><div class="u-grade">${celulasGrade(24, 20)}</div></div><div class="u-mapa"><small>${d.b}</small><div class="u-grade">${celulasGrade(24, 11)}</div></div></div><div class="u-slider"><span>${d.a}</span><div><i></i></div><span>${d.b}</span></div><p class="u-nota"><i class="v"></i> ${d.verde} <i class="a"></i> ${d.amarelo}</p>`,
  pins: d => `<div class="u-pins">${d.pins.map(([x, y, t]) => `<span class="u-pin surge" style="left:${x}%;top:${y}%">📍<small>${t}</small></span>`).join('')}</div>${d.nota ? `<p class="u-nota">${d.nota}</p>` : ''}`,
  cartao: d => `<div class="u-esp"><div class="u-foto">${OBJ[d.obj] || ''}</div><div class="u-esp-txt"><b>${d.nome}</b><i>${d.cient}</i><p>${d.info}</p>${d.audio ? `<div class="u-audio"><span>▶</span><div class="d-ondas mini">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><small>${d.audio}</small></div>` : ''}</div></div>`,
  visor: d => `<div class="u-visor-box"><div class="d-visor ${d.lendo ? 'lendo' : ''}">${OBJ[d.obj] || flor}<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>${d.lendo ? '<div class="d-scan"></div>' : ''}</div><p class="u-nota">${d.nota || ''}</p></div>`,
  avatar: d => `<div class="u-avatar"><div class="u-av">🧑‍🏫</div><div class="u-fala surge">${d.frase}</div><div class="u-vel"><small>Velocidade</small><span><i></i></span></div></div>`,
  selo: d => `<div class="d-centro"><div class="d-selo">${d.ic}<b>${d.titulo}</b><small>${d.sub}</small></div></div>`,
  questao: d => `<div class="u-q"><b>${d.p}</b>${d.ops.map((o, i) => `<div class="u-op surge${i === d.certa ? ' ok' : ''}">${o}${i === d.certa ? ' ✔' : ''}</div>`).join('')}<small>${d.pts}</small></div>`,
};

Object.assign(U, {
  arvore: d => `<div class="u-arv"><svg viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true"><path d="M150 160V125M150 125 80 80M150 125l70-35M80 80 39 28M80 80l41-52M220 90l-40-62M220 90l41-62"/></svg>${d.folhas.map((n, i) => `<span class="${d.dest.includes(i) ? 'sel' : ''}" style="left:${[13, 40, 60, 87][i]}%">${n}</span>`).join('')}</div><p class="u-nota">${d.nota}</p>`,
  pano: d => `<div class="u-pano"><div class="u-sala">${d.itens.map(x => `<span>${x}</span>`).join('')}</div><b>360°</b></div><p class="u-nota">${d.nota}</p>`,
  ouvir: d => `<div class="u-ouvir"><div class="u-folha"><b>${d.ic}</b><small>${d.alvo}</small></div><div class="u-fala surge">🔊 ${d.fala}</div></div>`,
  acervo: d => `<div class="u-acervo">${d.itens.map(([ic, n, s]) => `<div class="surge"><i>${ic}</i><b>${n}</b><small>${s}</small></div>`).join('')}</div>`,
});

const passeio = cenas => t => cenas.map(([leg, rot, tipo, d, sua]) => ({
  leg, dur: sua ? undefined : (d.dur || 7000), sua: !!sua,
  cena: (p, c) => {
    const ops = sua ? `<div class="d-opcoes">${sua.ops.map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="d-fb" id="d-fb"></p>` : '';
    p.innerHTML = tela(U[tipo](d) + ops, rot);
    const mostrar = () => surgir(p, '.surge', c, 550);
    if (q(p, '#d-dig')) digitar(q(p, '#d-dig'), d.q || '', c, 80, mostrar); else mostrar();
    if (sua) q(p, '.d-opcoes').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (+b.dataset.i === sua.certa) { b.classList.add('ok'); q(p, '#d-fb').textContent = sua.fb; q(p, '.d-opcoes').onclick = null; c.feito(); }
      else { b.classList.add('nao'); q(p, '#d-fb').textContent = 'Releia a pergunta e tente outra opção.'; }
    };
  },
}));

const DADOS = {
  envision: [
    ['Instale o Envision AI, crie uma conta gratuita e permita o acesso à câmera.', 'Primeiro uso', 'form', { campos: [['Aplicativo', 'Envision AI'], ['Conta', 'gratuita'], ['Câmera', 'acesso permitido']] }],
    ['Aponte a câmera para um texto: o aplicativo transforma o que está escrito em áudio.', 'Leitura de texto', 'ouvir', { ic: '📄', alvo: 'Folha da atividade', fala: '“Questão 1: qual organela produz energia?”' }],
    ['Sua vez: o aluno quer saber como é a sala ao redor. Qual função usar?', 'Funções', 'lista', { itens: [['Leitura de textos', 'ouve o que está escrito'], ['Identificação de objetos', 'diz o que é cada coisa'], ['Descrição de ambientes', 'descreve o lugar']] }, { ops: ['Descrição de ambientes', 'Leitura de textos', 'Desligar a câmera'], certa: 0, fb: 'Isso! As informações visuais viram áudio.' }],
    ['Ele também identifica objetos e cores, apoiando alunos cegos ou com baixa visão.', 'Objetos e cores', 'ouvir', { ic: '🍃', alvo: 'Objeto na mesa', fala: '“Uma folha de planta, de cor verde.”' }],
  ],
  onezoom: [
    ['Na árvore da vida, cada folha é uma espécie e os galhos mostram como elas evoluíram de ancestrais comuns.', 'Árvore da vida', 'arvore', { folhas: ['Aves', 'Crocodilos', 'Mamíferos', 'Anfíbios'], dest: [], nota: 'Desenho simplificado, com quatro grupos' }],
    ['Aproxime com o zoom e siga os galhos para ver quem tem um ancestral comum mais recente.', 'Zoom nos galhos', 'arvore', { folhas: ['Aves', 'Crocodilos', 'Mamíferos', 'Anfíbios'], dest: [0, 1], nota: 'Aves e crocodilos se juntam no mesmo galho' }],
    ['Sua vez: pela árvore, quem é o parente mais próximo das aves entre estes?', 'Parentesco', 'arvore', { folhas: ['Aves', 'Crocodilos', 'Mamíferos', 'Anfíbios'], dest: [0], nota: 'Procure o galho que se junta primeiro' }, { ops: ['Crocodilos', 'Mamíferos', 'Anfíbios'], certa: 0, fb: 'Isso! Os galhos de aves e crocodilos se juntam antes dos outros.' }],
    ['Também dá para fazer visitas guiadas pela árvore e se surpreender com a diversidade da vida.', 'Visita guiada', 'selo', { ic: '🌳', titulo: 'Árvore explorada', sub: '2.228.001 espécies e 105.511 imagens' }],
  ],
  museuzoousp: [
    ['Abra a exposição virtual e arraste a tela para olhar ao redor, em 360°.', 'Visita virtual', 'pano', { itens: ['🦜', '🐆', '🐢', '🦋', '🐟', '🦎'], nota: 'Salas do museu (ilustração)', dur: 8000 }],
    ['Sua vez: como aproveitar a visita em aula?', 'Visita virtual', 'pano', { itens: ['🐍', '🐸', '🦉', '🐒', '🦀', '🐝'], nota: 'A turma explora a exposição' }, { ops: ['Dar um roteiro de espécies para observar e registrar', 'Deixar rodando sem ninguém olhar', 'Imprimir a tela'], certa: 0, fb: 'Isso! Um roteiro transforma o passeio em investigação.' }],
    ['Depois, discuta fauna, evolução e diversidade dos seres vivos.', 'Roda de conversa', 'doc', { titulo: 'Depois da visita', secoes: [['Fauna', 'Que grupos de animais apareceram?'], ['Evolução', 'Que semelhanças sugerem parentesco?'], ['Diversidade', 'O que mais surpreendeu?']] }],
  ],
  museuunicamp: [
    ['O Museu Virtual da Unicamp reúne conteúdo aberto sobre a biodiversidade animal em vídeos, fotos e textos.', 'Conteúdos', 'galeria', { itens: [['Vídeos', 'slides'], ['Fotos', 'circulos'], ['Textos', 'linhas']] }],
    ['Sua vez: o que fazer antes de levar para a turma?', 'Seu planejamento', 'form', { campos: [['Tema da aula', 'Invertebrados'], ['Para a abertura', 'um vídeo'], ['Para os grupos', 'fotos']] }, { ops: ['Escolher o material ligado ao tema', 'Mandar o endereço sem olhar', 'Usar só o título'], certa: 0, fb: 'Isso! A curadoria do professor foca a atividade.' }],
    ['Cada grupo explora um animal e apresenta o que descobriu.', 'Em sala', 'selo', { ic: '🔬', titulo: 'Pesquisa concluída', sub: 'Grupos apresentam com fotos' }],
  ],
  museunacional: [
    ['No Google Arts & Culture, percorra os destaques do acervo do Museu Nacional.', 'Destaques do acervo', 'acervo', { itens: [['🦴', 'Fósseis', 'história da vida'], ['☄️', 'Meteoritos', 'vindos do espaço'], ['⚱️', 'Arqueologia', 'peças e múmias'], ['🦋', 'Zoologia', 'coleções']] }],
    ['Sua vez: a aula é sobre a história da vida na Terra. O que observar?', 'Destaques do acervo', 'acervo', { itens: [['🦴', 'Fósseis', 'seres antigos'], ['☄️', 'Meteoritos', 'rochas do espaço'], ['🏺', 'Objetos históricos', 'memória e cultura']] }, { ops: ['Os fósseis', 'Só o menu do site', 'A data de hoje'], certa: 0, fb: 'Isso! Fósseis são evidências da história da vida.' }],
    ['A visita conecta história, ciência, cultura e biodiversidade, e desperta a curiosidade.', 'Fim da visita', 'selo', { ic: '🏛️', titulo: 'Museu visitado', sub: 'Ciência, história e cultura' }],
  ],
  canva: [
    ['Na página inicial, busque o formato do material: apresentação, infográfico, cartaz ou folha de atividade. O Canva tem modelos prontos para cada um.', 'Modelos', 'galeria', { itens: [['Apresentação', 'slides'], ['Infográfico', 'barras'], ['Cartaz', 'texto'], ['Folha de atividade', 'linhas']], dest: 1 }],
    ['No editor, troque textos, imagens e cores do modelo. A barra lateral traz elementos, texto, imagens e a IA do Canva.', 'Editor de design', 'editor', { lado: ['Modelos', 'Elementos', 'Texto', 'Imagens', 'IA'], ativo: 1, itens: [{ k: 'titulo', x: 6, y: 6, w: 88, h: 16, txt: 'Ciclo da água' }, { k: 'img', x: 6, y: 28, w: 26, h: 42, txt: '☁️' }, { k: 'img', x: 37, y: 28, w: 26, h: 42, txt: '🌧️' }, { k: 'img', x: 68, y: 28, w: 26, h: 42, txt: '🌊' }, { k: 'texto', x: 6, y: 76, w: 88, h: 16 }] }],
    ['Sua vez: os alunos vão completar o infográfico em grupo. O que fazer?', 'Compartilhar', 'lista', { itens: [['Material: Ciclo da água', 'Infográfico · editado agora']], dest: 0 }, { ops: ['Criar uma turma e convidar os alunos para editar juntos', 'Baixar só em PDF', 'Apagar o modelo'], certa: 0, fb: 'Isso! No Canva para Educação o professor cria a turma e os alunos criam junto.' }],
    ['Apresente, compartilhe o link ou baixe. Também dá para gravar a sua apresentação, com imagem e voz aparecendo junto aos slides.', 'Compartilhar', 'selo', { ic: '🎨', titulo: 'Infográfico pronto', sub: 'Link · PDF · gravação com a sua voz' }],
  ],
  biorender: [
    ['Crie uma conta grátis e comece por um modelo pronto ou por uma tela em branco. Atenção: o plano grátis permite 3 ilustrações no total por conta, não por dia.', 'Início', 'galeria', { itens: [['Ciclo celular', 'circulos'], ['Mitose', 'circulos'], ['Via metabólica', 'linhas'], ['Tela em branco', 'texto']], dest: 3, nota: 'Ilustrações grátis na conta: 3' }],
    ['Na biblioteca, procure células, organelas, tecidos e moléculas e arraste para a tela. O site está em inglês, mas o tradutor do navegador ajuda.', 'Biblioteca científica', 'editor', { lado: ['Cells', 'Organelles', 'Tissues', 'Molecules'], ativo: 1, itens: [{ k: 'celula', x: 22, y: 14, w: 56, h: 74 }, { k: 'org', x: 36, y: 30, w: 14, h: 18, txt: 'núcleo' }, { k: 'org o2', x: 56, y: 52, w: 16, h: 12, txt: 'mito.' }, { k: 'seta', x: 8, y: 48, w: 14, h: 6, txt: '→' }] }],
    ['Sua vez: você precisa do esquema de uma célula animal. Como montar?', 'Biblioteca científica', 'lista', { itens: [['Célula animal', 'elemento da biblioteca'], ['Mitocôndria', 'organela'], ['Núcleo', 'organela']], dest: 0 }, { ops: ['Arrastar a célula e as organelas da biblioteca', 'Desenhar tudo à mão livre', 'Digitar um texto longo'], certa: 0, fb: 'Isso! É só combinar os elementos da biblioteca e personalizar.' }],
    ['Edite cores e legendas, insira imagens suas se quiser e baixe a ilustração para usar em slides, provas e cartazes.', 'Exportar', 'selo', { ic: '🧫', titulo: 'Ilustração pronta', sub: 'Baixe e use nos slides ou na prova' }],
  ],
  seek: [
    ['Abra o Seek e permita o acesso à câmera. Ele não pede cadastro, por isso serve para alunos mais novos.', 'Câmera', 'visor', { obj: 'flor', nota: 'Aponte para a planta, o bicho ou o fungo, bem enquadrado.' }],
    ['O Seek mostra até onde conseguiu identificar: pode ser família, gênero ou espécie.', 'Reconhecimento', 'lista', { itens: [['Reino', 'Plantas'], ['Família', 'Bignoniaceae'], ['Espécie', 'ainda não identificada']], dest: 1 }],
    ['Sua vez: o app mostrou só a família. O que isso quer dizer?', 'Reconhecimento', 'lista', { itens: [['Família', 'Bignoniaceae', 'identificado']], dest: 0 }, { ops: ['Reconheceu até o nível de família e ainda não chegou à espécie', 'O app errou', 'O app travou'], certa: 0, fb: 'Isso! Chegue mais perto ou fotografe de outro ângulo para tentar a espécie.' }],
    ['Cada descoberta vai para as suas observações e rende distintivos. Seek e iNaturalist podem errar: complemente com outras fontes.', 'Distintivos', 'selo', { ic: '🌼', titulo: 'Botânico iniciante', sub: '5 plantas encontradas no pátio' }],
  ],
  plantnet: [
    ['Abra o Pl@ntNet (app ou site identify.plantnet.org) e fotografe uma parte da planta: folha, flor, fruto ou casca, bem nítida e centralizada.', 'Câmera', 'visor', { obj: 'flor', nota: 'Uma parte por foto, com o fundo desfocado.' }],
    ['Diga qual parte você fotografou: o app compara com fotos daquele órgão da planta.', 'Escolha o órgão', 'galeria', { itens: [['Folha', 'linhas'], ['Flor', 'circulos'], ['Fruto', 'pizza'], ['Casca', 'texto']], dest: 1 }],
    ['Sua vez: duas sugestões, 82% e 9%. O que fazer?', 'Sugestões', 'barras', { itens: [['Handroanthus albus', 82, true], ['Jacaranda micrantha', 9]], nota: 'Porcentagem de semelhança' }, { ops: ['Comparar com as fotos de referência antes de confirmar', 'Aceitar a de 9%', 'Desistir'], certa: 0, fb: 'Isso! A flor costuma dar mais certeza; combine fotos de várias partes da planta.' }],
    ['Combine fotos de mais de uma parte da mesma planta para melhorar o resultado. A casca é a mais difícil de identificar.', 'Observação', 'selo', { ic: '🌿', titulo: 'Observação enviada', sub: 'Flor + folha: melhor identificação' }],
  ],
  pictureinsect: [
    ['Abra o Picture Insect e escolha a identificação por fotografia. Não precisa criar conta para começar.', 'Tela inicial', 'visor', { obj: 'joaninha', nota: 'Tire a foto ou escolha uma imagem da galeria.' }],
    ['Confirme o envio: o app analisa a imagem e sugere espécies, com características, aparência e hábitat.', 'Resultado', 'barras', { itens: [['Joaninha-de-sete-pontos', 78, true], ['Joaninha-asiática', 14], ['Besouro-de-folha', 5]], nota: 'Sugestões do aplicativo' }],
    ['Sua vez: o app sugeriu uma espécie que não vive no Brasil. O que fazer?', 'Resultado', 'cartao', { obj: 'joaninha', nome: 'Joaninha-de-sete-pontos', cient: 'Coccinella septempunctata', info: 'Ocorre na Europa e em outras regiões. Será que vive onde a foto foi tirada?' }, { ops: ['Conferir a distribuição geográfica e outras fontes', 'Aceitar a sugestão', 'Ignorar a foto'], certa: 0, fb: 'Isso! O app nem sempre considera onde a foto foi tirada. Use-o como apoio.' }],
    ['Também dá para pesquisar uma espécie pelo nome, sem foto, e ler suas características e hábitat. A versão grátis tem restrições de uso.', 'Pesquisa', 'busca', { q: 'joaninha', lbl: 'Espécies', itens: [['Joaninha-de-sete-pontos', 'Coccinellidae'], ['Joaninha-laranja', 'Coccinellidae']] }],
  ],
  virtualscope: [
    ['Abra o VirtualScope: os controles são os mesmos de um microscópio real. Há um vídeo tutorial de cerca de 7 minutos sobre o microscópio composto.', 'Microscópio virtual', 'micro', { obj: '4x', pos: 20, foco: 'borrada', dur: 8000 }],
    ['Comece sempre pela menor ampliação e aumente aos poucos, ajustando o foco a cada troca de objetiva.', 'Microscópio virtual', 'micro', { obj: '10x', pos: 45, foco: 'media', dur: 8000 }],
    ['Sua vez: a imagem está borrada. O que ajustar?', 'Microscópio virtual', 'micro', { obj: '10x', pos: 45, foco: 'borrada' }, { ops: ['O foco', 'A cor da tela', 'O nome do arquivo'], certa: 0, fb: 'Isso! Gire o foco até a imagem ficar nítida.' }],
    ['Agora a turma observa, descreve e desenha o que vê. É um treino antes da aula prática no laboratório.', 'Microscópio virtual', 'micro', { obj: '40x', pos: 78, foco: 'nitida', dur: 8000 }],
  ],
  hhmi: [
    ['O site está em inglês: ative a tradução do navegador e busque pelo tema. Há vídeos, simulações, animações e atividades baseadas em dados.', 'Recursos', 'galeria', { itens: [['Vídeos de pesquisa', 'slides'], ['Simulações', 'circulos'], ['Atividades com dados', 'barras'], ['Animações', 'mapa']], dest: 2 }],
    ['Nas atividades com dados reais, os alunos interpretam gráficos como cientistas e tiram conclusões.', 'Atividade com dados', 'barras', { itens: [['Ano 1', 30], ['Ano 2', 52], ['Ano 3', 81, true]], nota: 'Dados de pesquisa: o que mudou ao longo do tempo?' }],
    ['Sua vez: a atividade baixada ficou em inglês. E agora?', 'Download', 'lista', { itens: [['atividade-aluno.pdf', 'English · 4 páginas', 'baixado']], dest: 0 }, { ops: ['Traduzir o arquivo separadamente', 'Nada, o site traduz sozinho', 'Apagar o arquivo'], certa: 0, fb: 'Isso! Os arquivos baixados continuam em inglês e precisam ser traduzidos.' }],
    ['Use os vídeos e as simulações para os alunos investigarem fenômenos reais e pensarem como cientistas.', 'Em aula', 'selo', { ic: '🔬', titulo: 'Investigação científica', sub: 'Dados reais na sua aula' }],
  ],
  eic: [
    ['Abra o site do EIC, da USP, e escolha o jogo pelo tema: genética, síntese de proteínas, células, microscopia, sistema imunológico, biodiversidade ou doenças tropicais.', 'Jogos educativos', 'galeria', { itens: [['Genética', 'circulos'], ['Síntese de proteínas', 'linhas'], ['Células', 'pizza'], ['Sistema imunológico', 'mapa']], dest: 1 }],
    ['Jogue antes para conhecer as regras. Aqui, a missão é ligar cada estrutura à sua função na síntese de proteínas.', 'Jogo', 'jogo', { pares: [['DNA', 'guarda a informação'], ['RNA mensageiro', 'leva a cópia ao ribossomo'], ['Ribossomo', 'monta a proteína']] }],
    ['Sua vez: na síntese de proteínas, quem monta a proteína?', 'Jogo', 'jogo', { pares: [['DNA', 'guarda a informação'], ['RNA mensageiro', 'leva a cópia'], ['?', 'monta a proteína']] }, { ops: ['Ribossomo', 'Lisossomo', 'Cloroplasto'], certa: 0, fb: 'Isso! O ribossomo lê o RNA mensageiro e monta a proteína.' }],
    ['Use na revisão ou como complemento da aula. Jogue em duplas e discuta os erros com a turma.', 'Em aula', 'selo', { ic: '🎮', titulo: 'Jogo concluído', sub: 'Revisão em duplas' }],
  ],
  anatomyzone: [
    ['O site está em inglês, mas as videoaulas permitem ativar legendas em português. Escolha a região do corpo.', 'Videoaula', 'video', { titulo: 'Anatomia do tórax', legenda: 'O coração fica no mediastino, entre os pulmões.' }],
    ['As ilustrações mostram cada estrutura da região: cabeça, pescoço, membros, costas, tórax, abdômen e pelve.', 'Ilustração', 'anat', { partes: [['Pulmão', 14, 34], ['Coração', 56, 38], ['Fígado', 70, 52], ['Estômago', 30, 54]] }],
    ['Sua vez: para a turma nomear a estrutura, o que fazer no vídeo?', 'Videoaula', 'video', { titulo: 'Anatomia do tórax', legenda: 'Qual estrutura é esta?' }, { ops: ['Pausar na imagem e perguntar', 'Acelerar o vídeo', 'Fechar o site'], certa: 0, fb: 'Isso! Pause e peça que nomeiem a estrutura antes de seguir.' }],
    ['Use como complemento das aulas de Ciências e Biologia: peça que assistam e tragam três estruturas e suas funções.', 'Em aula', 'selo', { ic: '🫀', titulo: 'Tarefa de casa', sub: '3 estruturas e suas funções' }],
  ],
  handtalk: [
    ['No app, digite a palavra ou a frase que quer traduzir.', 'Tradutor', 'busca', { q: 'A célula é a unidade da vida', lbl: 'Texto para traduzir', itens: [] }],
    ['O avatar sinaliza em Libras. Você pode repetir, ajustar a velocidade e girar o avatar para ver os sinais por todos os lados.', 'Tradutor', 'avatar', { frase: 'A célula é a unidade da vida' }],
    ['Sua vez: você quer trocar entre os avatares Hugo e Maya e traduzir por áudio. O que é preciso?', 'Tradutor', 'avatar', { frase: 'Hugo · Maya' }, { ops: ['Fazer login no app', 'Nada, já está liberado', 'Instalar outro aplicativo'], certa: 0, fb: 'Isso! Essas funções pedem login, e alguns recursos são pagos.' }],
    ['No Dicionário, no menu de baixo, busque sinais de termos da matéria. Ele funciona também offline.', 'Dicionário', 'lista', { itens: [['Célula', 'sinal e explicação'], ['Núcleo', 'sinal e explicação'], ['Fotossíntese', 'sinal e explicação']] }],
  ],
  herpetohelp: [
    ['Escolha o local da consulta: município, estado, bioma ou uma área desenhada no mapa.', 'Consulta por local', 'busca', { q: 'Porto Alegre (RS)', lbl: 'Espécies registradas', itens: [['Sapo-cururu', 'anfíbio'], ['Perereca-de-banheiro', 'anfíbio'], ['Lagarto-teiú', 'réptil']] }],
    ['O mapa mostra onde cada espécie já foi registrada, com informações sobre as que estão ameaçadas.', 'Mapa de distribuição', 'pins', { pins: [[22, 30, 'Sapo-cururu'], [58, 52, 'Teiú'], [40, 70, 'Perereca']], nota: 'Cada pino é um registro da espécie' }],
    ['Sua vez: você quer levar a lista para trabalhar em aula. Qual botão usar?', 'Resultados', 'lista', { itens: [['Sapo-cururu', 'Rhinella icterica'], ['Lagarto-teiú', 'Salvator merianae']] }, { ops: ['Exportar para planilha', 'Imprimir a tela', 'Fechar a consulta'], certa: 0, fb: 'Isso! Na planilha os alunos contam, agrupam e comparam as espécies.' }],
    ['Use a lista para uma atividade sobre a fauna do município da escola e discuta as espécies ameaçadas.', 'Em aula', 'selo', { ic: '🐍', titulo: 'Fauna local', sub: 'Lista exportada para a planilha' }],
  ],
  herpetodex: [
    ['Navegue pelas espécies de anuros, que são os sapos, as rãs e as pererecas, ou busque pelo nome.', 'Guia de anuros', 'busca', { q: 'perereca', lbl: 'Espécies', itens: [['Perereca-de-banheiro', 'Scinax fuscovarius'], ['Rã-manteiga', 'Leptodactylus latrans']] }],
    ['Cada espécie tem fotografias e informações. Compare as características de sapos, rãs e pererecas.', 'Ficha da espécie', 'cartao', { obj: 'joaninha', nome: 'Perereca-de-banheiro', cient: 'Scinax fuscovarius', info: 'Anuro de hábitos noturnos, comum perto de casas.' }],
    ['Sua vez: o que a turma registra para comparar duas espécies?', 'Comparação', 'lista', { itens: [['Perereca-de-banheiro', 'Scinax fuscovarius'], ['Sapo-cururu', 'Rhinella icterica']] }, { ops: ['Tamanho, pele, hábitat e características', 'Só o nome', 'Nada'], certa: 0, fb: 'Isso! Um quadro comparativo ajuda a ver as adaptações de cada grupo.' }],
    ['Monte o quadro comparativo com a turma e use nas aulas de Zoologia para observar e comparar os anuros.', 'Em aula', 'selo', { ic: '🐸', titulo: 'Quadro comparativo', sub: 'Sapos, rãs e pererecas' }],
  ],
  wikiaves: [
    ['Pesquise pelo município da escola para ver as aves que já foram registradas ali.', 'Aves por município', 'busca', { q: 'Porto Alegre', lbl: 'Aves registradas', itens: [['Bem-te-vi', 'Pitangus sulphuratus'], ['Quero-quero', 'Vanellus chilensis'], ['João-de-barro', 'Furnarius rufus']] }],
    ['Cada espécie tem fotografias, mapa de distribuição, informações e gravações do canto.', 'Ficha da ave', 'cartao', { obj: 'ave', nome: 'Bem-te-vi', cient: 'Pitangus sulphuratus', info: 'Fotografias, mapa de distribuição e informações.', audio: 'Canto gravado' }],
    ['Sua vez: um app sugeriu uma ave. Como conferir a identificação?', 'Ficha da ave', 'cartao', { obj: 'ave', nome: 'Bem-te-vi', cient: 'Pitangus sulphuratus', info: 'Compare com a sua observação.', audio: 'Canto gravado' }, { ops: ['Comparar fotos, mapa e canto da espécie', 'Confiar só no nome', 'Não conferir'], certa: 0, fb: 'Isso! Foto, região e canto juntos confirmam a identificação.' }],
    ['Os alunos também podem conhecer como compartilhar registros fotográficos e sonoros, que formam uma base de dados da avifauna brasileira.', 'Colaboração', 'selo', { ic: '🐦', titulo: 'Registro compartilhado', sub: 'Foto e canto na base de dados' }],
  ],
  mapbiomas: [
    ['Entre nos infográficos dos biomas brasileiros: apresentam as informações de forma visual e acessível.', 'Biomas', 'galeria', { itens: [['Amazônia', 'mapa'], ['Cerrado', 'mapa'], ['Pampa', 'mapa'], ['Mata Atlântica', 'mapa']], dest: 2 }],
    ['Compare o mesmo lugar em anos diferentes: a mudança na cobertura e no uso da terra fica visível no mapa.', 'Cobertura da terra', 'tempo', { a: '1985', b: '2023', verde: 'vegetação nativa', amarelo: 'agropecuária' }],
    ['Sua vez: como mostrar o que mudou na paisagem ao longo do tempo?', 'Cobertura da terra', 'tempo', { a: '1985', b: '2023', verde: 'vegetação nativa', amarelo: 'agropecuária' }, { ops: ['Comparar o mapa de dois anos diferentes', 'Olhar um único ano', 'Imprimir só a legenda'], certa: 0, fb: 'Isso! Comparar anos mostra desmatamento e avanço da agropecuária.' }],
    ['Você também pode baixar os mapas com as legendas. Peça que os alunos interpretem mapas e gráficos e expliquem as causas e os impactos.', 'Em aula', 'barras', { itens: [['Vegetação nativa', 46], ['Agropecuária', 41, true], ['Outros usos', 13]], nota: 'Exemplo de leitura de gráfico' }],
  ],
  novaescola: [
    ['Faça o cadastro gratuito e abra os planos de aula de Ciências. Todos são alinhados à BNCC.', 'Cadastro', 'form', { campos: [['Nome', 'Seu nome'], ['E-mail', 'voce@escola.br'], ['Cadastro', 'gratuito']] }],
    ['Filtre pelo ano escolar, do 1º ao 9º ano do Ensino Fundamental, e escolha um plano.', 'Planos de Ciências', 'lista', { itens: [['Os biomas brasileiros', '7º ano · 2 aulas'], ['Cadeias alimentares', '7º ano · 1 aula'], ['Ecossistemas e equilíbrio', '7º ano · 2 aulas']], dest: 0 }],
    ['Sua vez: achou um plano pronto. O que fazer antes de aplicar?', 'Plano de aula', 'doc', { titulo: 'Os biomas brasileiros · 7º ano', secoes: [['Objetivos', 'Reconhecer os biomas e suas características.'], ['Atividade', 'Pesquisa em grupo e painel.'], ['Avaliação', 'Apresentação oral.']] }, { ops: ['Adaptar à sua turma e ao seu tempo de aula', 'Aplicar sem ler', 'Trocar o título'], certa: 0, fb: 'Isso! O plano é um ponto de partida: ajuste atividades, tempos e avaliação.' }],
    ['Use as sugestões de atividades e estratégias. A Nova Escola também tem reportagens, cursos e formações para professores.', 'Em aula', 'selo', { ic: '📚', titulo: 'Plano adaptado', sub: 'Pronto para a sua turma' }],
  ],
  wayground: [
    ['Crie a avaliação com IA a partir de um tema ou arquivo, ou escreva as questões. Depois, revise cada uma.', 'Criar avaliação', 'form', { campos: [['Tema', 'Fotossíntese, 7º ano'], ['Questões', '8'], ['Tipo', 'Quiz']] }],
    ['Os alunos entram em wayground.com/join só com o código e um nome. Cada um avança no próprio ritmo, e você acompanha em tempo real.', 'Ao vivo', 'barras', { itens: [['Ana · questão 7', 88, true], ['Bruno · questão 5', 62], ['Caio · questão 3', 38]], nota: 'Cada aluno em um ponto diferente' }],
    ['Sua vez: a turma vai fazer em casa até sexta. O que escolher ao publicar?', 'Publicar', 'lista', { itens: [['Avaliação: Fotossíntese', '8 questões']] }, { ops: ['Atribuir como tarefa com prazo', 'Começar ao vivo agora', 'Imprimir'], certa: 0, fb: 'Isso! Como tarefa, cada aluno faz no seu tempo até o prazo.' }],
    ['Veja o relatório por questão e por aluno para saber o que retomar na aula.', 'Relatório', 'barras', { itens: [['Questão 1', 92], ['Questão 2', 64], ['Questão 3', 38, true]], nota: 'Percentual de acertos' }],
  ],
  notebooklm: [
    ['Crie um caderno novo e envie as fontes: PDFs da aula, links, textos ou vídeos do YouTube.', 'Fontes', 'lista', { itens: [['aula-celulas.pdf', 'PDF · 14 páginas'], ['Artigo sobre mitocôndrias', 'Link'], ['Anotações da aula', 'Texto']] }],
    ['Converse com as suas fontes: cada resposta traz citações que mostram de qual trecho ela saiu.', 'Conversa', 'chat', { msgs: [['eu', 'Qual a diferença entre célula animal e vegetal?'], ['ia', 'A vegetal tem parede celular e cloroplastos [1]; a animal não [2].']] }],
    ['Sua vez: a resposta tem uma citação [1]. O que fazer para conferir?', 'Conversa', 'chat', { msgs: [['ia', 'A vegetal tem parede celular e cloroplastos [1].']] }, { ops: ['Clicar na citação e ler o trecho da fonte', 'Confiar sem ler', 'Apagar a fonte'], certa: 0, fb: 'Isso! Como a IA só responde com base nas fontes, conferir a citação é rápido.' }],
    ['No painel Estúdio, gere guia de estudos, resumo em áudio (uma conversa de dois apresentadores de IA), mapa mental, flashcards ou quiz.', 'Estúdio', 'lista', { itens: [['Guia de estudos', 'documento de revisão'], ['Resumo em áudio', 'conversa de dois apresentadores'], ['Mapa mental', 'conceitos conectados'], ['Flashcards e quiz', 'para revisar']] }],
  ],
  planos: [
    ['Escolha uma ferramenta e entre com e-mail e senha ou com a conta Google: o cadastro é parecido em todas. Veja o limite grátis de cada uma.', 'Escolha a ferramenta', 'lista', { itens: [['Teachy', 'planos, provas, apresentações e simulações', 'créditos limitados'], ['ensinei', 'planos, slides, provas e listas', '500 créditos/semana'], ['Chalkie', 'aulas e slides com IA', '5 criações/semana'], ['Slidesgo', 'apresentações com IA', '3 por mês']] }],
    ['Informe disciplina, série, assunto e metodologia, e peça o plano.', 'Novo plano', 'form', { campos: [['Disciplina', 'Ciências'], ['Série', '7º ano'], ['Assunto', 'Biomas brasileiros'], ['Duração', '50 minutos']] }],
    ['Sua vez: o plano ficou pronto. O que fazer antes de usar em sala?', 'Plano gerado', 'doc', { titulo: 'Biomas brasileiros · 7º ano', secoes: [['Objetivos', 'Reconhecer os biomas e suas características.'], ['Desenvolvimento', 'Exposição, pesquisa e painel.'], ['Avaliação', 'Apresentação oral.']] }, { ops: ['Revisar e adaptar à sua turma', 'Aplicar direto', 'Gerar dez versões'], certa: 0, fb: 'Isso! Os materiais gerados por IA precisam ser revisados pelo professor.' }],
    ['Exporte para Word, PDF ou PowerPoint, conforme a ferramenta. O ChatGPT e o Gemini são alternativas, com versão grátis de uso mais folgado.', 'Exportar', 'selo', { ic: '📄', titulo: 'Plano exportado', sub: 'Word · PDF · PowerPoint' }],
  ],
  forms: [
    ['Crie um formulário em branco. Em Configurações, ative a opção que transforma o formulário em teste.', 'Configurações', 'form', { campos: [['Título', 'Teste: células'], ['Transformar em teste', 'ativado'], ['Coletar e-mails', 'desativado']] }],
    ['Escreva a pergunta, marque a resposta certa na chave de resposta e defina os pontos.', 'Pergunta', 'questao', { p: 'Qual organela produz energia?', ops: ['Ribossomo', 'Mitocôndria', 'Lisossomo'], certa: 1, pts: 'Chave de resposta · 2 pontos' }],
    ['Sua vez: para a turma responder, o que você faz?', 'Enviar', 'lista', { itens: [['Teste: células', '10 perguntas · nota automática']] }, { ops: ['Clicar em Enviar e copiar o link', 'Imprimir', 'Desativar as respostas'], certa: 0, fb: 'Isso! O link pode ir para a turma ou para o Google Sala de Aula.' }],
    ['As respostas aparecem em gráficos e numa planilha, e a nota é calculada sozinha.', 'Respostas', 'barras', { itens: [['Questão 1', 90], ['Questão 2', 55, true], ['Questão 3', 78]], nota: 'Percentual de acertos' }],
  ],
};

Object.entries(DADOS).forEach(([id, cenas]) => { DEMOS[id] = passeio(cenas); });
console.assert(FERRAMENTAS.every(t => DEMOS[t.id]), 'Ferramenta sem demonstração: ' + FERRAMENTAS.filter(t => !DEMOS[t.id]).map(t => t.id));
