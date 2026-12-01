# Raízes Digitais

Site para professores: catálogo de 23 ferramentas digitais do Mini Guia *Um HD externo para professores*, de Raquel da Silva Henrique e Renata Lopes Casara (Licenciatura em Ciências Biológicas, UFRGS). Cada ferramenta tem demonstração animada, tutorial, treino e prompt pronto. Outras 14 ferramentas ficam numa página à parte (`#mais`), fora da página inicial.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | A página |
| `js/config.js` | **Configuração**: código do contador de visitas |
| `js/ferramentas.js` | **O catálogo**: ferramentas, tutoriais, treinos, prompts e temas. Para adicionar ou corrigir uma ferramenta, mexa aqui. `guia: true` = aparece na página inicial |
| `js/demos.js` e `js/demos2.js` | Demonstrações animadas e o player. `demos2.js` tem as cenas próprias de cada ferramenta |
| `js/app.js` | Catálogo, ficha com abas, treino, tema claro/escuro |
| `js/anim.js`, `js/vida.js` e `css/anim.css` | Animações, tema claro/escuro, contador de visitas. Respeitam "reduzir movimento" |
| `css/style.css`, `css/demos.css`, `css/demos2.css`, `css/bio.css` | Visual |
| `audio/` | Narrações gravadas (voz de Raquel e Renata). `manifest.json` lista os áudios; sem áudio, usa a voz do navegador |
| `img/capa.png` | Imagem de prévia no WhatsApp |
| `GRAVACAO-VOZ.md`, `REVISAO.md` | Roteiro de gravação e lista de revisão do conteúdo |

Não precisa instalar nada nem compilar: é HTML, CSS e JavaScript puros.

## Contador de visitas

Mostra quantas pessoas entram e quais ferramentas mais abrem. Usa o GoatCounter: grátis, sem cookies, não identifica ninguém.

1. Crie uma conta em https://www.goatcounter.com/signup e escolha um código (ex.: `raizes-digitais`).
2. Cole o código em `js/config.js`, na linha `const CONTADOR = '';`.
3. Para mostrar o total no rodapé, no painel do GoatCounter vá em Settings e ative "Allow adding visitor counts on your website".
4. Os números ficam em `https://SEU-CODIGO.goatcounter.com`.

## Ver no computador

Na pasta do projeto, rode `python -m http.server 8765` e abra http://localhost:8765

## Site no ar

- **Endereço:** https://imsbrito.github.io/raizes-digitais/
- **Código:** https://github.com/imsbrito/raizes-digitais

O site é servido pelo GitHub Pages, direto da branch `main`. Cada envio atualiza o site em 1 ou 2 minutos.

## Atualizar o site

1. **Aumente o número de versão** no `index.html`: todos os `?v=18` viram `?v=19`, e assim por diante. Isso faz o navegador de quem já visitou baixar os arquivos novos.
2. Na pasta do projeto, rode:

   ```
   git add -A
   git commit -m "O que mudou"
   git push
   ```
