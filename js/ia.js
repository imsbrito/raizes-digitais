// IA para o professor: envie um PDF (opcional) e faça perguntas rápidas.
// EM DESENVOLVIMENTO. Funciona com a chave de API do próprio professor, que fica só neste navegador (localStorage)
// e vai direto para o serviço escolhido, sem passar por nenhum servidor nosso:
//   - Gemini (Google): tem plano grátis com limite. Lê o PDF direto, inclusive escaneado.
//   - ChatGPT (OpenAI): API paga por uso. O PDF vira texto aqui no navegador (PDF escaneado não funciona).
//   - Claude (Anthropic): API paga por uso. Lê o PDF direto, inclusive escaneado.

const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const MAX_PDF = 20 * 1024 * 1024;
const MAX_TEXTO_PDF = 30000;
const SISTEMA = 'Você é um assistente para professores brasileiros. Responda em português do Brasil, de forma clara, prática e organizada. Escreva em texto simples, sem markdown (nada de **, # ou tabelas com |): use numeração, letras e linhas em branco. Se houver um PDF, use SOMENTE o conteúdo dele e avise quando a informação não estiver lá.';

const PROV = {
  gemini: {
    nome: 'Gemini', custo: 'Grátis, com limite de uso', placeholder: 'Cole aqui a sua chave (começa com AIza...)',
    link: ['Google AI Studio', 'https://aistudio.google.com/apikey'],
    passos: ['Abra o Google AI Studio e entre com sua conta Google.', 'Aceite os termos, se for o primeiro acesso.', 'Clique em "Create API key" (Criar chave de API).', 'Copie a chave e cole no campo abaixo.'],
    aviso: 'No plano grátis, o Google pode usar o conteúdo enviado para melhorar os produtos dele: não envie dados pessoais de alunos.',
  },
  openai: {
    nome: 'ChatGPT', custo: 'API paga por uso (separada da assinatura)', placeholder: 'Cole aqui a sua chave (começa com sk-...)',
    link: ['Chaves da OpenAI', 'https://platform.openai.com/api-keys'],
    passos: ['Abra platform.openai.com e entre. A conta da API é separada da assinatura do ChatGPT.', 'Em "Billing", adicione crédito pré-pago: sem saldo a chave não funciona.', 'Em "API keys", clique em "Create new secret key".', 'Copie a chave (ela só aparece uma vez) e cole no campo abaixo.'],
    aviso: 'Cada pergunta consome um pouco do seu crédito. O PDF é lido como texto: PDF escaneado (imagem) não funciona.',
  },
  claude: {
    nome: 'Claude', custo: 'API paga por uso (separada da assinatura)', placeholder: 'Cole aqui a sua chave (começa com sk-ant-...)',
    link: ['Console da Anthropic', 'https://console.anthropic.com/settings/keys'],
    passos: ['Abra console.anthropic.com e crie a conta.', 'Em "Plans & Billing", compre créditos: a API é cobrada à parte da assinatura do Claude.', 'Em "API Keys", clique em "Create Key".', 'Copie a chave e cole no campo abaixo.'],
    aviso: 'Cada pergunta consome um pouco do seu crédito. Lê PDF direto, inclusive escaneado.',
  },
};

let prov = ler('ia-prov') in PROV ? ler('ia-prov') : 'gemini';
let arquivo = null;
const chaveDe = p => ler('ia-chave-' + p);
const msgErro = e => (e.message === 'Failed to fetch' ? 'Sem conexão com a IA. Confira a internet e tente de novo.' : e.message);

// ---------- Escolha da IA e tutorial da chave ----------
$('modos').innerHTML = Object.entries(PROV).map(([k, p]) => `<button type="button" role="radio" class="tipo" data-m="${k}" aria-checked="false"><b>${p.nome}</b><span>${p.custo}</span></button>`).join('');
const statusChave = (txt, cls = '') => { $('chave-status').textContent = txt; $('chave-status').className = 'status ' + cls; };
function mostrarProv() {
  const p = PROV[prov];
  $('modos').querySelectorAll('.tipo').forEach(x => x.setAttribute('aria-checked', String(x.dataset.m === prov)));
  $('tutorial-chave').innerHTML = `<summary>Como conseguir a chave do ${p.nome}</summary><ol>${p.passos.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p><a href="${p.link[1]}" target="_blank" rel="noopener">Abrir ${p.link[0]} ↗</a></p>`;
  $('aviso-prov').textContent = p.aviso;
  $('chave').placeholder = p.placeholder;
  $('chave').value = chaveDe(prov) || '';
  statusChave(chaveDe(prov) ? 'Chave salva neste navegador.' : '', chaveDe(prov) ? 'ok' : '');
  $('pdf-dica').textContent = prov === 'openai' ? 'O ChatGPT lê só o texto do PDF (PDF escaneado não funciona).' : 'Lê o PDF direto, inclusive escaneado.';
}
$('modos').addEventListener('click', e => { const b = e.target.closest('.tipo'); if (!b) return; prov = b.dataset.m; guardar('ia-prov', prov); mostrarProv(); });

// ---------- Chamadas às APIs ----------
async function pedir(url, opcoes, trad) {
  const r = await fetch(url, opcoes);
  const dados = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(trad(r.status, dados.error?.message || dados.error?.type || `erro ${r.status}`));
  return dados;
}
const erroPadrao = nome => (s, m) => {
  if (s === 401 || s === 403) return `A chave do ${nome} não foi aceita. Confira se copiou a chave inteira.`;
  if (s === 429) return `Limite de uso do ${nome} atingido por agora. Espere um pouco e tente de novo.`;
  if (s === 402 || /credit|billing|quota|insufficient/i.test(m)) return `Sua conta do ${nome} está sem saldo ou sem cobrança ativa. Veja o passo "Billing" no tutorial da chave.`;
  return m;
};

const API_GEMINI = 'https://generativelanguage.googleapis.com/v1beta';
const gemini = (caminho, chave, corpo) => pedir(`${API_GEMINI}/${caminho}`, { method: corpo ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': chave }, body: corpo ? JSON.stringify(corpo) : undefined }, (s, m) => (s === 400 && /API key/i.test(m) ? 'A chave não foi aceita. Confira se copiou a chave inteira do Google AI Studio.' : erroPadrao('Gemini')(s, m)));
// O nome do modelo grátis muda com o tempo: escolhe o melhor "Flash" que a chave enxerga.
async function modeloGemini(chave) {
  const { models = [] } = await gemini('models?pageSize=200', chave);
  const nomes = models.filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
  const versao = n => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || 0);
  const melhor = nomes.includes('gemini-flash-latest') ? 'gemini-flash-latest' : nomes.filter(n => /^gemini-[\d.]+-flash/.test(n) && !/lite|image|tts|live|audio|thinking|exp/.test(n)).sort((a, b) => (/preview/.test(a) - /preview/.test(b)) || versao(b) - versao(a))[0];
  if (!melhor) throw new Error('Nenhum modelo Gemini Flash disponível para esta chave.');
  return melhor;
}
const HEAD_CLAUDE = chave => ({ 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true', 'content-type': 'application/json' });

async function testarChave(chave) {
  if (prov === 'gemini') { const m = await modeloGemini(chave); guardar('ia-modelo-gemini', m); return `Chave funcionando. Modelo: ${m}.`; }
  if (prov === 'openai') { await pedir('https://api.openai.com/v1/models', { headers: { Authorization: 'Bearer ' + chave } }, erroPadrao('ChatGPT')); return 'Chave aceita.'; }
  await pedir('https://api.anthropic.com/v1/models', { headers: HEAD_CLAUDE(chave) }, erroPadrao('Claude')); return 'Chave aceita.';
}

const paraBase64 = f => new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = () => erro(new Error('Não foi possível ler o PDF.')); r.readAsDataURL(f); });
const carregarScript = src => new Promise((ok, erro) => { document.head.append(Object.assign(document.createElement('script'), { src, onload: ok, onerror: () => erro(new Error('Não foi possível carregar o leitor de PDF. Confira a internet.')) })); });
async function textoDoPdf(f) {
  if (!window.pdfjsLib) await carregarScript(PDFJS + 'pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
  const doc = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
  let txt = '';
  for (let p = 1; p <= doc.numPages && txt.length < MAX_TEXTO_PDF; p++) { const c = await (await doc.getPage(p)).getTextContent(); txt += c.items.map(i => i.str).join(' ').replace(/\s+/g, ' ') + '\n'; }
  if (txt.trim().length < 80) throw new Error('Não achei texto neste PDF (parece escaneado, feito de imagens). Use o Gemini ou o Claude, que leem PDF escaneado.');
  return txt.slice(0, MAX_TEXTO_PDF);
}

async function perguntarIA(pergunta, pdf) {
  const chave = chaveDe(prov);
  if (!chave) throw new Error(`Salve a sua chave do ${PROV[prov].nome} no passo 1.`);
  let texto = '';
  if (prov === 'gemini') {
    const modelo = ler('ia-modelo-gemini') || await modeloGemini(chave);
    const parts = []; if (pdf) parts.push({ inlineData: { mimeType: 'application/pdf', data: await paraBase64(pdf) } });
    parts.push({ text: pergunta });
    const d = await gemini(`models/${modelo}:generateContent`, chave, { systemInstruction: { parts: [{ text: SISTEMA }] }, contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.7 } });
    texto = (d.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
    if (!texto && d.promptFeedback?.blockReason) throw new Error('O Google bloqueou a resposta para este conteúdo. Tente outra pergunta.');
  } else if (prov === 'openai') {
    const doc = pdf ? `CONTEÚDO DO PDF:\n${await textoDoPdf(pdf)}\n\n` : '';
    const d = await pedir('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + chave }, body: JSON.stringify({ model: 'gpt-4o-mini', temperature: 0.7, messages: [{ role: 'system', content: SISTEMA }, { role: 'user', content: doc + pergunta }] }) }, erroPadrao('ChatGPT'));
    texto = (d.choices?.[0]?.message?.content || '').trim();
  } else {
    const conteudo = []; if (pdf) conteudo.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: await paraBase64(pdf) } });
    conteudo.push({ type: 'text', text: pergunta });
    const d = await pedir('https://api.anthropic.com/v1/messages', { method: 'POST', headers: HEAD_CLAUDE(chave), body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 2000, system: SISTEMA, messages: [{ role: 'user', content: conteudo }] }) }, erroPadrao('Claude'));
    texto = (d.content || []).map(b => b.text || '').join('').trim();
  }
  if (!texto) throw new Error('A IA não devolveu conteúdo. Tente de novo.');
  return texto.replace(/\*\*/g, '').replace(/^#+\s*/gm, '');
}

// ---------- Chave ----------
$('salvar-chave').addEventListener('click', async () => {
  const chave = $('chave').value.trim();
  if (!chave) return statusChave('Cole a chave no campo antes de salvar.', 'erro');
  statusChave('Testando a chave...');
  try { const msg = await testarChave(chave); guardar('ia-chave-' + prov, chave); statusChave(msg, 'ok'); }
  catch (e) { statusChave(msgErro(e), 'erro'); }
});
$('apagar-chave').addEventListener('click', () => { try { localStorage.removeItem('ia-chave-' + prov); localStorage.removeItem('ia-modelo-gemini'); } catch {} $('chave').value = ''; statusChave('Chave apagada deste navegador.'); });

// ---------- PDF ----------
const rotuloPdf = () => { $('pdf-nome').textContent = arquivo ? `${arquivo.name} · ${(arquivo.size / 1048576).toFixed(1)} MB` : 'Arraste o PDF aqui ou clique para escolher (até 20 MB)'; };
function escolherPdf(f) {
  if (!f) return;
  if (f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name)) { arquivo = null; $('pdf-nome').textContent = 'Esse arquivo não é PDF. Escolha um arquivo .pdf.'; return; }
  if (f.size > MAX_PDF) { arquivo = null; $('pdf-nome').textContent = `O PDF tem ${(f.size / 1048576).toFixed(1)} MB. O limite é 20 MB: divida o arquivo ou envie só os capítulos da aula.`; return; }
  arquivo = f; $('soltar').classList.add('tem'); $('tirar-pdf').hidden = false; rotuloPdf();
}
$('pdf').addEventListener('change', e => escolherPdf(e.target.files[0]));
['dragover', 'dragenter'].forEach(ev => $('soltar').addEventListener(ev, e => { e.preventDefault(); $('soltar').classList.add('sobre'); }));
['dragleave', 'drop'].forEach(ev => $('soltar').addEventListener(ev, e => { e.preventDefault(); $('soltar').classList.remove('sobre'); }));
$('soltar').addEventListener('drop', e => escolherPdf(e.dataTransfer.files[0]));
$('tirar-pdf').addEventListener('click', () => { arquivo = null; $('pdf').value = ''; $('soltar').classList.remove('tem'); $('tirar-pdf').hidden = true; rotuloPdf(); });

// ---------- Perguntas ----------
const SUGESTOES = ['Resuma em 10 linhas', 'Crie 5 perguntas de revisão com gabarito', 'Liste os conceitos-chave com definição curta', 'Explique para alunos do 7º ano'];
$('sugestoes').innerHTML = SUGESTOES.map(s => `<button type="button" class="chip">${esc(s)}</button>`).join('');
$('sugestoes').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $('ia-pergunta').value = b.textContent; $('ia-pergunta').focus(); });

const statusIA = (txt, cls = '') => { $('ia-status').textContent = txt; $('ia-status').className = 'status ' + cls; };
$('ia-form').addEventListener('submit', async e => {
  e.preventDefault();
  const pergunta = $('ia-pergunta').value.trim();
  if (!pergunta) return statusIA('Escreva uma pergunta ou escolha uma sugestão.', 'erro');
  $('perguntar').disabled = true; $('ia-resp-caixa').hidden = true;
  statusIA(arquivo ? 'Lendo o PDF e pensando. Pode levar até 1 minuto...' : 'Pensando...');
  try {
    const resp = await perguntarIA(pergunta, arquivo);
    $('ia-resp').textContent = resp; $('ia-resp-caixa').hidden = false; statusIA('Pronto! Revise antes de usar: a IA pode errar.', 'ok');
  } catch (err) { statusIA(msgErro(err), 'erro'); }
  finally { $('perguntar').disabled = false; }
});
$('copiar-resp').addEventListener('click', () => copiar($('ia-resp').textContent, $('ia-resp'), $('copiado-resp')));

mostrarProv();
