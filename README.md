# Raízes Digitais

Site para professores: catálogo de 29 ferramentas digitais do Mini Guia *Um HD externo para professores*, de Raquel da Silva Henrique e Renata Lopes Casara (Licenciatura em Ciências Biológicas, UFRGS). Cada ferramenta tem demonstração animada, tutorial, treino e prompt pronto. Há também a seção "Do simples ao elaborado", sobre como escrever prompts. Outras 13 ferramentas ficam numa página à parte (`#mais`), fora da página inicial.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | A página |
| `js/ferramentas.js` | **O catálogo**: ferramentas, tutoriais, treinos, prompts e temas. Para adicionar ou corrigir uma ferramenta, mexa aqui. `guia: true` = aparece na página inicial |
| `js/demos.js` e `js/demos2.js` | Demonstrações animadas e o player. `demos2.js` tem as cenas próprias de cada ferramenta |
| `js/app.js` | Catálogo, ficha com abas, treino, tema claro/escuro |
| `js/ia.js` | IA em desenvolvimento: PDF e perguntas rápidas com Gemini, ChatGPT ou Claude, usando a chave de API do próprio professor (fica só no navegador) |
| `js/arte.js` e `css/arte.css` | Ilustrações vetoriais das demonstrações (espécies, mapas, microscópio, avatar, medalhas) |
| `js/movimento.js`, `css/movimento.css` e `css/visual.css` | Identidade visual, acabamento e animações de rolagem e interação |
| `js/fundo.js` e `css/fundo.css` | Fundo animado: raízes, pulsos de luz, folhas e flores |
| `img/logos/` | Ícone de cada ferramenta (nome do arquivo = `id`). Os logos pertencem aos seus titulares |
| `js/guia.js` e `css/guia.css` | Janela de boas-vindas com o guia rápido de 4 passos (abre na primeira visita; botão "Como usar" reabre) |
| `js/anim.js`, `js/vida.js` e `css/anim.css` | Animações, tema claro/escuro. Respeitam "reduzir movimento" |
| `css/style.css`, `css/demos.css`, `css/demos2.css`, `css/bio.css` | Visual |
| `audio/` | Narrações com a voz de Renata (clonada a partir de uma gravação dela) para demonstração, tutorial e treino das ferramentas do Mini Guia. `manifest.json` liga cada texto ao áudio; se mudar um texto, gere o áudio de novo, senão toca a voz do navegador |
| `img/capa.png` | Imagem de prévia no WhatsApp |
| `GRAVACAO-VOZ.md`, `REVISAO.md` | Roteiro de gravação e lista de revisão do conteúdo |

Não precisa instalar nada nem compilar: é HTML, CSS e JavaScript puros.

## Ver no computador

Na pasta do projeto, rode `python -m http.server 8765` e abra http://localhost:8765

## Site no ar

- **Endereço:** https://imsbrito.github.io/raizes-digitais/
- **Código:** https://github.com/imsbrito/raizes-digitais

O site é servido pelo GitHub Pages, direto da branch `main`. Cada envio atualiza o site em 1 ou 2 minutos.

## Atualizar o site

1. **Aumente o número de versão** no `index.html`: todos os `?v=23` viram `?v=24` (inclusive em `audio/manifest.json?v=` no `js/demos.js`), e assim por diante. Isso faz o navegador de quem já visitou baixar os arquivos novos.
2. Na pasta do projeto, rode:

   ```
   git add -A
   git commit -m "O que mudou"
   git push
   ```
