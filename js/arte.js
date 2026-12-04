// Ilustrações vetoriais das demonstrações ("Veja funcionando"). Carregado antes de demos.js.
const ARTE = (() => {
  const svg = (vb, corpo, cls = 'ar', extra = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true"${extra}>${corpo}</svg>`;
  const el = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${extra}/>`;
  const ci = (cx, cy, r, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${extra}/>`;
  const pa = (d, f, extra = '') => `<path d="${d}" fill="${f}"${extra}/>`;
  const li = (d, cor, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const re = (x, y, w, h, f, r = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${extra}/>`;
  const olho = (x, y, r = 2.4) => ci(x, y, r, '#14211a') + ci(x + r * .35, y - r * .35, r * .34, '#fff');

  // gradientes compartilhados por todos os desenhos
  const grad = (id, a, b, radial) => radial
    ? `<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`
    : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${
    grad('g-petala', '#FFE667', '#EFA90B', 1) + grad('g-folha', '#79CF8B', '#1F7A45') + grad('g-joa', '#FF6B52', '#A91E1B', 1)
    + grad('g-preto', '#4a5a52', '#0c130f', 1) + grad('g-barriga', '#FFE45C', '#E9A400') + grad('g-dorso', '#9A7442', '#5A3F1E')
    + grad('g-sapo', '#A8E063', '#3C8C34', 1) + grad('g-ceu', '#9FD4F5', '#E8F6EE') + grad('g-agua', '#8FD3F0', '#2C79A8')
    + grad('g-pele', '#E3AD80', '#BE7E52', 1) + grad('g-nucleo', '#9C8CF0', '#4B3A9E', 1) + grad('g-citop', '#FDF0F6', '#EFB8D0', 1)
    + grad('g-mito', '#FFA26B', '#C2472A') + grad('g-ouro', '#FFE58A', '#D99A06', 1) + grad('g-rocha', '#8d8f99', '#3c3d47', 1)
  }</defs></svg>`;
  document.body.append(defs.firstChild);

  // ---------- Fotos de espécies ----------
  const folhaG = (x, y, ang, s = 1) => `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">${pa('M0 0C10-16 34-18 50-4 36 12 12 14 0 0z', 'url(#g-folha)')}${li('M2 0C16-3 32-4 46-4M16-2l8-7M18-2l8 6M28-3l7-6M30-3l8 5', '#D6F2D2', .9)}</g>`;
  const ipe = (x, y, s, ang = 0) => `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${pa('M0 0C-8-8-19-20-14-29-9-36-3-30 0-33 3-30 10-36 15-28 19-19 8-8 0 0z', 'url(#g-petala)', ' stroke="#C98A05" stroke-width=".8"')}${li('M0-4-2-24M0-6l7-17M0-6-8-18', '#C97A05', .8)}</g>`).join('')}${ci(0, 0, 5.5, '#B8620E')}${[0, 60, 120, 180, 240, 300].map(a => ci(Math.cos(a * Math.PI / 180) * 3.4, Math.sin(a * Math.PI / 180) * 3.4, 1.3, '#FFF3B0')).join('')}</g>`;
  const fundoFoto = (a, b) => re(0, 0, 160, 160, a) + ci(30, 34, 26, b, ' opacity=".5"') + ci(130, 48, 34, b, ' opacity=".35"') + ci(122, 130, 24, '#fff', ' opacity=".12"') + ci(24, 120, 18, b, ' opacity=".4"') + ci(86, 18, 10, '#fff', ' opacity=".18"');

  const flor = svg('0 0 160 160', fundoFoto('#8FC3E0', '#D9F0E0')
    + li('M6 156C40 120 62 112 92 84S132 52 156 40', '#6B4A2B', 6) + li('M66 106C58 90 56 80 58 68M104 74c12 6 18 16 22 28', '#6B4A2B', 3.5)
    + folhaG(66, 108, 160, .85) + folhaG(104, 74, 20, .9) + folhaG(46, 126, 52, .75)
    + ipe(58, 60, .95, 8) + ipe(106, 56, 1.12, -14) + ipe(126, 106, .74, 22) + ipe(82, 98, .82, -6)
    + el(34, 96, 6, 9, 'url(#g-petala)', ' transform="rotate(-30 34 96)"') + el(140, 70, 5, 8, 'url(#g-petala)', ' transform="rotate(35 140 70)"'), 'd-planta');

  const joaninha = svg('0 0 160 160', fundoFoto('#5E9E6C', '#BDE3A8')
    + pa('M4 120C34 60 100 52 158 84 128 138 56 156 4 120z', 'url(#g-folha)') + li('M6 120C54 108 104 98 154 86M46 110l22-28M54 109l30 22M88 102l22-24M92 101l28 18', '#CDEFC4', 1.4)
    + el(84, 118, 38, 9, '#000', ' opacity=".22"')
    + li('M52 78 38 70M50 94 34 96M58 108 46 120M112 78l14-8M114 94l16 2M106 108l12 12', '#101813', 3.5)
    + ci(82, 58, 18, 'url(#g-preto)') + ci(72, 54, 4.5, '#fff') + ci(92, 54, 4.5, '#fff') + li('M74 42C68 32 62 30 56 32M90 42c6-10 12-12 18-10', '#101813', 2.4) + ci(56, 32, 2.6, '#101813') + ci(108, 32, 2.6, '#101813')
    + el(82, 91, 36, 33, 'url(#g-joa)') + li('M82 62v62', '#3a0d0b', 2.2)
    + ci(82, 68, 7, '#15201a') + ci(64, 82, 6.5, '#15201a') + ci(100, 82, 6.5, '#15201a') + ci(60, 103, 5.5, '#15201a') + ci(104, 103, 5.5, '#15201a') + ci(73, 114, 4, '#15201a') + ci(91, 114, 4, '#15201a')
    + el(64, 72, 10, 5, '#fff', ' opacity=".45" transform="rotate(-35 64 72)"'), 'd-planta');

  const ave = svg('0 0 160 160', fundoFoto('#A9D6EF', '#CDE8C4')
    + li('M2 134C50 128 104 132 158 120', '#6B4A2B', 8) + li('M30 131 14 112M126 126l18-20', '#6B4A2B', 4) + folhaG(14, 112, 205, .6) + folhaG(144, 106, -35, .6)
    + pa('M52 100 12 132 24 138 62 112z', 'url(#g-dorso)') + li('M70 116l-4 15M90 116l2 14M60 132h14M84 131h16', '#33291d', 3)
    + pa('M46 100C48 64 82 46 110 58 128 68 126 96 106 110 88 122 58 120 46 100z', 'url(#g-barriga)')
    + pa('M46 100C46 74 64 58 88 60 100 74 96 96 78 106 66 112 52 110 46 100z', 'url(#g-dorso)') + li('M54 94c12 4 24 0 32-10M58 103c10 2 18-2 24-8M56 84c10 2 18-2 24-10', '#3F2B12', 1.4)
    + ci(106, 56, 23, '#1d1a17') + pa('M85 47C93 34 119 34 128 50 114 44 98 44 85 47z', '#fff') + pa('M92 66C102 60 118 60 128 62 122 78 102 82 92 66z', '#fff') + pa('M99 35c5-3 11-3 15 0-5 2-10 2-15 0z', '#F4C21B')
    + pa('M126 51l30 8-30 8c-3-5-3-11 0-16z', '#262019') + li('M128 59h24', '#6d6255', .9) + olho(113, 53, 3.6), 'd-planta');

  const perereca = svg('0 0 160 160', fundoFoto('#2F6B52', '#8FCB8A')
    + pa('M0 128C40 92 112 92 160 120v22C110 118 52 118 0 150z', 'url(#g-folha)') + li('M2 138c44-26 112-30 156-8', '#CDEFC4', 1.4)
    + li('M48 100C24 92 22 118 42 124M112 100c24-8 26 18 6 24', '#4F9E3C', 13)
    + el(80, 94, 40, 30, 'url(#g-sapo)') + el(80, 106, 24, 15, '#EAF6B8') + el(80, 68, 36, 24, 'url(#g-sapo)')
    + ci(56, 52, 14, 'url(#g-sapo)') + ci(104, 52, 14, 'url(#g-sapo)') + ci(56, 51, 10, '#F2B42C') + ci(104, 51, 10, '#F2B42C') + el(56, 51, 8, 4, '#14211a') + el(104, 51, 8, 4, '#14211a') + ci(59, 47, 2, '#fff') + ci(107, 47, 2, '#fff')
    + li('M60 76c12 10 28 10 40 0', '#2b6126', 2.2) + ci(74, 64, 1.6, '#2b6126') + ci(86, 64, 1.6, '#2b6126')
    + li('M60 108v18M100 108v18', '#4F9E3C', 8) + [48, 58, 68].map(x => li(`M60 125 ${x} 132`, '#4F9E3C', 3) + ci(x, 133, 3.4, '#C9E86A')).join('') + [92, 102, 112].map(x => li(`M100 125 ${x} 132`, '#4F9E3C', 3) + ci(x, 133, 3.4, '#C9E86A')).join('')
    + [[64, 84], [96, 88], [84, 78], [70, 96]].map(([x, y]) => ci(x, y, 2.4, '#2f7a2a', ' opacity=".6"')).join(''), 'd-planta');

  // ---------- Ícones ilustrados (64 x 64) ----------
  const IC = {
    folha: folhaG(10, 52, -45, 1.15),
    ipe: li('M32 62V34', '#5C8A3A', 3) + folhaG(32, 52, -20, .4) + ipe(32, 27, .66),
    ave: pa('M10 44C12 24 30 16 44 24c8 6 6 20-6 25-12 5-24 3-28-5z', 'url(#g-barriga)') + pa('M10 44c0-12 9-19 20-18 5 8 2 18-8 21-5 1-10 0-12-3z', 'url(#g-dorso)') + pa('M12 42 2 56l8 1 10-11z', '#5A3F1E') + ci(43, 22, 11, '#1d1a17') + li('M34 18c6-5 13-5 18 1', '#fff', 3) + el(43, 28, 8, 4, '#fff') + pa('M52 20l11 4-11 4z', '#262019') + olho(46, 21, 2) + li('M26 50l-2 9M36 49l2 9', '#33291d', 2),
    sapo: el(32, 40, 22, 16, 'url(#g-sapo)') + el(32, 47, 13, 8, '#EAF6B8') + ci(19, 24, 9, 'url(#g-sapo)') + ci(45, 24, 9, 'url(#g-sapo)') + olho(19, 23, 4) + olho(45, 23, 4) + li('M22 38c6 5 14 5 20 0', '#2b6126', 1.8) + li('M14 48 5 55M50 48l9 7', '#4F9E3C', 5),
    teiu: li('M8 52C2 38 14 30 24 36s14 4 20-8', '#3f4a3a', 8) + el(42, 28, 14, 8, '#3f4a3a', ' transform="rotate(-38 42 28)"') + el(52, 17, 8, 6, '#3f4a3a', ' transform="rotate(-38 52 17)"') + li('M34 28l-10-4M44 38l2 10M40 22l-4-10M52 30l9 3', '#3f4a3a', 3) + olho(54, 15, 1.6) + [[16, 40], [26, 38], [38, 32], [46, 24]].map(([x, y]) => ci(x, y, 2, '#E8E4C0')).join(''),
    cobra: li('M10 54c20 6 44 0 40-12S12 36 14 24 40 10 46 18', '#4E9A3E', 9) + li('M10 54c20 6 44 0 40-12S12 36 14 24 40 10 46 18', '#E8D04A', 9, ' stroke-dasharray="3 9"') + el(47, 19, 9, 7, '#4E9A3E', ' transform="rotate(30 47 19)"') + olho(49, 17, 1.8) + li('M55 23l6 4m-3-2v5', '#C2272D', 1.4),
    tartaruga: el(30, 36, 22, 16, '#3F7A45') + li('M30 20v32M12 32l36 2M18 24l8 10-8 12M42 24l-8 10 8 14', '#B7D98A', 1.6) + ci(55, 32, 8, '#8BB45A') + olho(57, 30, 1.8) + li('M16 49l-4 8M42 51l4 7M10 36l-7 2', '#8BB45A', 6),
    onca: ci(17, 16, 8, '#D98F1E') + ci(47, 16, 8, '#D98F1E') + ci(17, 16, 4, '#6d4310') + ci(47, 16, 4, '#6d4310') + ci(32, 34, 23, '#EFA92C') + el(32, 45, 13, 10, '#FCEBC4') + olho(23, 29, 3.4) + olho(41, 29, 3.4) + pa('M27 39h10l-5 6z', '#33190c') + li('M32 45v4c-3 3-7 2-8 0m8 0c3 3 7 2 8 0', '#33190c', 1.4) + [[32, 15], [26, 20], [38, 20], [14, 34], [50, 34], [16, 44], [48, 44]].map(([x, y]) => ci(x, y, 2.4, '#3d2410')).join(''),
    macaco: ci(10, 32, 9, '#8A5A34') + ci(54, 32, 9, '#8A5A34') + ci(10, 32, 4.5, '#E9BD93') + ci(54, 32, 4.5, '#E9BD93') + ci(32, 32, 22, '#8A5A34') + pa('M32 24c6-8 18-4 16 6 2 14-6 22-16 22s-18-8-16-22c-2-10 10-14 16-6z', '#EFC9A0') + olho(25, 31, 3) + olho(39, 31, 3) + li('M29 40h.1M35 40h.1', '#5a3418', 2.6) + li('M25 45c4 3 10 3 14 0', '#5a3418', 1.8),
    coruja: pa('M12 20 14 6l12 8h12l12-8 2 14c6 20-2 40-20 40S6 40 12 20z', '#8A6236') + el(32, 44, 13, 14, '#E8D3A8') + ci(23, 27, 11, '#FFF5DC') + ci(41, 27, 11, '#FFF5DC') + ci(23, 27, 6, '#F2B42C') + ci(41, 27, 6, '#F2B42C') + olho(23, 27, 3.4) + olho(41, 27, 3.4) + pa('M28 34h8l-4 8z', '#C97A05') + li('M27 46l3 3 3-3M31 53l3 3 3-3', '#8A6236', 1.4),
    borboleta: pa('M31 32C22 6 0 8 6 28c3 8 12 8 25 4-16 2-23 12-16 21 8 8 15-4 16-21z', '#2F86D1') + pa('M33 32c9-26 31-24 25-4-3 8-12 8-25 4 16 2 23 12 16 21-8 8-15-4-16-21z', '#2F86D1') + ci(14, 20, 4, '#fff') + ci(50, 20, 4, '#fff') + ci(19, 47, 3, '#F2C230') + ci(45, 47, 3, '#F2C230') + li('M32 22v28M32 22l-6-10M32 22l6-10', '#14211a', 3),
    peixe: pa('M6 32C16 12 40 14 50 32 40 50 16 52 6 32z', '#F08A2C') + pa('M48 32l14-14v28z', '#E26A1B') + li('M24 20c6 8 6 16 0 24M34 20c5 8 5 16 0 24', '#fff', 3) + olho(15, 29, 3) + pa('M26 18l12-8 2 12z', '#E26A1B'),
    caranguejo: li('M18 40 6 50M20 46l-8 12M46 40l12 10M44 46l8 12M18 34 10 24M46 34l8-10', '#C2432B', 4) + pa('M10 24C0 20 2 6 12 8l-2 8 8-4c4 8-2 14-8 12zM54 24c10-4 8-18-2-16l2 8-8-4c-4 8 2 14 8 12z', '#E25A3A') + el(32, 40, 18, 13, '#E25A3A') + li('M26 28v-6M38 28v-6', '#C2432B', 3) + olho(26, 20, 3) + olho(38, 20, 3) + li('M26 43c4 3 8 3 12 0', '#7a2416', 1.6),
    abelha: el(24, 18, 11, 14, '#CFEAF8', ' stroke="#5b8fb0" stroke-width="1.4" transform="rotate(-25 24 18)"') + el(42, 18, 11, 14, '#CFEAF8', ' stroke="#5b8fb0" stroke-width="1.4" transform="rotate(25 42 18)"') + el(32, 40, 22, 16, '#F5C21B') + li('M26 26v28M39 26v28', '#241a08', 7) + olho(16, 37, 3) + pa('M54 40l9 2-9 4z', '#241a08'),
    fossil: ci(32, 32, 27, '#D8C29A') + li('M32 32c0-5 8-5 8 1s-8 13-15 6-5-22 9-23 22 12 18 26-22 20-33 10S5 22 18 12', '#7d6038', 3) + li('M40 33l16 8M31 41l3 17M24 38 9 48M24 28 8 20M34 16l2-11M46 23l9-9', '#7d6038', 1.6),
    meteorito: li('M4 8l22 20M2 22l18 10M18 2l14 18', '#F29A2C', 4) + pa('M26 26c10-8 28-6 33 8 4 14-8 26-22 26S14 48 16 40s4-9 10-14z', 'url(#g-rocha)') + ci(34, 40, 5, '#33343d') + ci(48, 35, 3.5, '#33343d') + ci(44, 51, 4, '#33343d'),
    urna: pa('M22 6h20l-3 9c12 5 17 14 15 24-2 12-10 19-22 19S12 51 10 39c-2-10 3-19 15-24z', '#C9733D') + re(20, 4, 24, 6, '#8F4A22', 2) + li('M12 31h40M13 44h38', '#5e2c12', 2.4) + li('M14 40l5-5 5 5 5-5 5 5 5-5 5 5 5-5', '#F6D9A8', 2),
    vaso: pa('M20 8h24c-6 8-2 12 6 20s6 22-6 30H20c-12-8-14-22-6-30s12-12 6-20z', '#A9562B') + li('M15 34h34M18 46h28', '#F2C98A', 3) + ci(32, 40, 3, '#F2C98A'),
    arvore: li('M32 60V34M32 46 20 34M32 42l12-12', '#7A5230', 6) + ci(20, 28, 14, '#2E8B4E') + ci(44, 26, 15, '#2E8B4E') + ci(32, 17, 16, '#47AD66') + ci(28, 12, 5, '#8FD69B') + ci(46, 20, 3, '#F2C230') + ci(16, 26, 3, '#F2C230'),
    microscopio: re(10, 52, 44, 8, '#37505f', 3) + li('M42 52c10-10 10-26-4-32', '#5D7F93', 7) + li('M22 10l14 24', '#37505f', 11) + li('M19 5l4 7', '#8FB3C8', 9) + li('M37 36l3 6', '#E5AE10', 6) + re(16, 40, 26, 5, '#8FB3C8', 2) + ci(41, 24, 4, '#E5AE10'),
    museu: pa('M32 4 60 20H4z', '#D9C7A0') + re(6, 20, 52, 6, '#B9A276') + [10, 22, 36, 48].map(x => re(x, 26, 6, 24, '#F2E7CC')).join('') + re(4, 50, 56, 5, '#B9A276') + re(1, 55, 62, 5, '#8f7a52') + ci(32, 15, 3.5, '#8f7a52'),
    paleta: pa('M32 5C14 5 4 18 4 32s12 27 28 27c9 0 5-8 9-11s19 3 19-16C60 17 48 5 32 5z', '#E8C48E') + ci(19, 22, 6, '#E5483B') + ci(34, 16, 6, '#F2C230') + ci(48, 24, 6, '#2F86D1') + ci(16, 38, 6, '#3FAE66') + ci(29, 47, 6, '#8A4FB0'),
    celula: ci(32, 32, 28, 'url(#g-citop)', ' stroke="#C05C8A" stroke-width="3"') + ci(36, 28, 11, 'url(#g-nucleo)') + ci(40, 25, 3.5, '#2c2160') + el(19, 40, 9, 5, 'url(#g-mito)', ' transform="rotate(30 19 40)"') + el(38, 48, 8, 4.5, 'url(#g-mito)') + ci(18, 22, 3.5, '#4FA06E') + li('M44 40c6 2 8-2 8-6', '#D28A2C', 2.4),
    broto: folhaG(32, 34, -150, .52) + folhaG(32, 34, -30, .52) + li('M32 34v20', '#2E8B4E', 3.5) + pa('M16 52h32l-4 10H20z', '#B8683A'),
    controle: pa('M16 18h32c10 0 16 14 13 28-2 9-9 10-14 3l-5-7H22l-5 7c-5 7-12 6-14-3-3-14 3-28 13-28z', '#4B5FA8') + li('M18 26v12M12 32h12', '#fff', 4) + ci(44, 28, 3.6, '#F2C230') + ci(51, 34, 3.6, '#E5483B'),
    coracao: pa('M30 18c8-10 26-4 26 12 0 14-14 24-24 30C20 52 8 40 8 28 8 14 22 10 30 18z', 'url(#g-joa)') + li('M30 18V6h10M22 16 18 6', '#8E1F2A', 5) + li('M32 20c-2 12 4 20 12 24M34 32l-10 8', '#FFB3A8', 1.8),
    livros: re(8, 44, 48, 12, '#2F74B0', 3) + re(12, 31, 44, 12, '#E5AE10', 3) + re(8, 18, 42, 12, '#A8437E', 3) + li('M14 50h30M18 37h28M14 24h26', '#fff', 2),
    doc: pa('M14 4h26l12 12v44H14z', '#fff', ' stroke="#6b8577" stroke-width="2"') + pa('M40 4v12h12z', '#CFE0CD') + li('M22 26h22M22 34h22M22 42h22M22 50h14', '#6b8577', 2.6) + re(20, 12, 14, 6, '#E5AE10', 2),
    serpente: '', nuvem: ci(22, 34, 13, '#fff') + ci(36, 26, 16, '#fff') + ci(48, 38, 11, '#fff') + re(14, 34, 40, 15, '#fff', 7) + li('M16 48h36', '#B9D3E6', 3),
    chuva: ci(22, 24, 11, '#C3D3E2') + ci(35, 18, 14, '#D5E1EC') + ci(46, 28, 9, '#C3D3E2') + re(14, 24, 38, 13, '#CBD9E6', 6) + li('M20 44l-4 10M34 44l-4 12M48 44l-4 10', '#2F86D1', 4),
    mar: ci(46, 16, 9, '#F2C230') + pa('M2 34c8-8 14-8 22 0s14 8 22 0 12-6 16-2v28H2z', 'url(#g-agua)') + li('M6 46c8-5 12-5 18 0s12 5 18 0 12-5 16 0', '#fff', 2),
    capim: li('M32 58C30 40 24 30 12 22M32 58c0-24 2-36 6-50M32 58c4-18 10-28 22-32M30 58C24 46 16 42 8 42M34 58c6-10 14-14 22-12', '#5E9A3A', 3.4) + [[12, 22], [38, 8], [54, 26]].map(([x, y]) => el(x, y, 3.5, 7, '#D9B25A')).join(''),
    cogumelo: re(26, 34, 12, 24, '#F3E6CC', 5) + pa('M6 36C8 4 56 4 58 36c-14 6-38 6-52 0z', '#C8803E') + ci(22, 22, 4, '#F6E0B8') + ci(40, 18, 5, '#F6E0B8') + ci(48, 30, 3, '#F6E0B8'),
    butia: li('M32 60c-2-14 0-24 2-32', '#8A6236', 7) + li('M34 28C24 12 12 14 4 26M34 28C32 10 22 4 14 6M34 28c6-18 18-22 28-18M34 28c14-8 24-2 28 10', '#3E8F5A', 5) + ci(31, 33, 4, '#F29A2C') + ci(38, 34, 4, '#F2B42C') + ci(34, 39, 4, '#F29A2C'),
    graxaim: pa('M10 8l14 12h16L54 8l-1 22c2 8-8 22-21 28C19 52 9 38 11 30z', '#A9825A') + pa('M16 34c10 0 12 6 16 12 4-6 6-12 16-12-2 10-8 18-16 24-8-6-14-14-16-24z', '#F2E4CE') + olho(23, 30, 3) + olho(41, 30, 3) + ci(32, 51, 4, '#241a10'),
    minhoca: li('M8 48c10-18 20 8 30-8s6-26 18-24', '#D9807A', 9) + li('M8 48c10-18 20 8 30-8s6-26 18-24', '#B85A58', 9, ' stroke-dasharray="1.5 6" stroke-linecap="butt"') + olho(56, 15, 1.8),
    crocodilo: pa('M4 40c10-12 22-14 34-10l24 2v8l-24 4c-12 4-24 2-34-4z', '#4F8A3C') + li('M18 45l-3 9M36 45l3 9', '#4F8A3C', 5) + li('M40 38h20', '#EAF6B8', 3, ' stroke-dasharray="2 3"') + ci(39, 27, 5, '#4F8A3C') + olho(40, 26, 2.4) + [14, 21, 28].map(x => pa(`M${x} 31l4-7 3 7z`, '#2f5f26')).join(''),
    mamifero: el(30, 36, 20, 14, '#A9754A') + ci(48, 24, 11, '#A9754A') + pa('M42 16l1-10 8 8zM52 15l7-7 1 11z', '#8A5A34') + olho(51, 22, 2.2) + ci(59, 28, 2.6, '#241a10') + li('M18 46v12M26 48v10M38 48v10M45 44v13', '#8A5A34', 5) + li('M11 32C2 26 2 18 8 14', '#A9754A', 6),
  };
  const ic = (n, cls = 'ar') => svg('0 0 64 64', IC[n] || IC.folha, cls);
  // emoji dos dados das cenas -> desenho
  const DE = { '📄': 'doc', '🍃': 'folha', '🦜': 'ave', '🐆': 'onca', '🐢': 'tartaruga', '🦋': 'borboleta', '🐟': 'peixe', '🦎': 'teiu', '🐍': 'cobra', '🐸': 'sapo', '🦉': 'coruja', '🐒': 'macaco', '🦀': 'caranguejo', '🐝': 'abelha', '🦴': 'fossil', '☄️': 'meteorito', '⚱️': 'urna', '🏺': 'vaso', '🌳': 'arvore', '🔬': 'microscopio', '🏛️': 'museu', '🎨': 'paleta', '🧫': 'celula', '🌼': 'ipe', '🌿': 'broto', '🎮': 'controle', '🫀': 'coracao', '📚': 'livros', '🐦': 'ave', '🐞': 'joaninha', '☁️': 'nuvem', '🌧️': 'chuva', '🌊': 'mar' };
  const emoji = e => DE[e] === 'joaninha' ? joaninha.replace('d-planta', 'ar') : DE[e] ? ic(DE[e]) : e;

  // medalha das telas de conclusão
  const medalha = e => `<div class="ar-medalha">${svg('0 0 140 140', [...Array(24)].map((_, i) => `<path d="M70 70 66 4h8z" fill="#F2C94C" opacity=".35" transform="rotate(${i * 15} 70 70)"/>`).join('') + pa('M44 92 30 136l17-8 10 12 12-40zM96 92l14 44-17-8-10 12-12-40z', '#2E7D4F') + ci(70, 66, 52, 'url(#g-ouro)') + ci(70, 66, 43, '#FFFBEF', ' stroke="#C98F06" stroke-width="2.5"'), 'ar-fita')}<span>${emoji(e)}</span></div>`;

  // ---------- Pessoa que sinaliza ----------
  const braco = (cls, x, lado) => `<g class="${cls}" style="transform-origin:${x}px 92px">${li(`M${x} 92 ${x + lado * 12} 122 ${x + lado * 2} 134`, '#245C41', 12)}<g transform="translate(${x + lado * 2} 134) scale(${-lado} 1)">${el(0, 4, 7, 8, 'url(#g-pele)')}${li('M-4 7-6 17M-1 9v11M2 9l1 10M5 6l4 8M-6 2-11-2', '#CE9066', 3)}</g></g>`;
  const avatar = svg('0 0 120 170', ci(60, 78, 58, '#fff', ' opacity=".14"')
    + pa('M24 170c0-58 8-92 36-92s36 34 36 92z', '#2E7D4F') + pa('M48 78l12 16 12-16z', '#E7F3E6') + re(52, 60, 16, 22, 'url(#g-pele)', 6)
    + pa('M35 36C32 4 88 4 85 36c2 14-3 22-7 24 2-14-2-26-4-30-8 6-22 8-30 5-3 6-4 14-3 24-4-3-7-11-6-23z', '#3A2416') + el(60, 40, 20, 24, 'url(#g-pele)')
    + pa('M39 34C40 12 80 10 81 34c-8-2-14-8-16-12-5 8-15 12-26 12z', '#3A2416') + olho(52, 41, 2.6) + olho(68, 41, 2.6) + li('M47 35c3-2 7-2 10 0M63 35c3-2 7-2 10 0', '#3A2416', 1.6) + li('M60 44v6h-3', '#A66A42', 1.4) + li('M52 55c5 4 11 4 16 0', '#8E3B2C', 2.2) + ci(47, 50, 3.4, '#E8856B', ' opacity=".45"') + ci(73, 50, 3.4, '#E8856B', ' opacity=".45"')
    + braco('braco b1', 38, -1) + braco('braco b2', 82, 1), 'd-avatar');

  // ---------- Microscópio: epiderme de cebola ----------
  const lamina = (() => {
    let s = re(0, 0, 240, 240, '#F8E6F0');
    for (let l = 0; l < 9; l++) for (let k = -1; k < 5; k++) {
      const x = k * 66 + (l % 2) * 33 + ((l * 7 + k * 13) % 9), y = l * 28 - 6, v = (l * 5 + k * 3 + 20) % 7;
      s += pa(`M${x + 8} ${y}h${48 + v}l9 ${13 + v / 2}-9 ${14}h-${50 + v}l-7-14z`, v % 3 ? '#F3D3E5' : '#EFC6DD', ' stroke="#9B3F74" stroke-width="2.4" stroke-linejoin="round"')
        + el(x + 18 + v * 4, y + 12 + (v % 3) * 2, 8, 6.5, '#8E2F6C', ' opacity=".9"') + ci(x + 20 + v * 4, y + 11 + (v % 3) * 2, 2, '#4d1238')
        + [0, 1, 2, 3].map(i => ci(x + 14 + (i * 13 + v * 5) % 42, y + 7 + (i * 9 + v * 3) % 17, 1.1, '#B0568C', ' opacity=".7"')).join('');
    }
    return svg('0 0 240 240', s, 'ar-lamina');
  })();

  // ---------- Corpo humano ----------
  const corpo = (rotulos = []) => svg('0 0 260 240',
    pa('M130 6c14 0 22 10 22 25s-9 27-22 27-22-12-22-27 8-25 22-25zM119 54h22v12c14 4 34 6 40 20 8 18 8 52 16 92l-13 3-18-70-2 44c2 22 6 40 4 85h-24l-12-68-12 68H96c-2-45 2-63 4-85l-2-44-18 70-13-3c8-40 8-74 16-92 6-14 26-16 40-20z', '#F6D9C4', ' stroke="#C98F6E" stroke-width="2"')
    + li('M130 62v34', '#8FB7C9', 6) + li('M130 94l-12 10M130 94l12 10', '#8FB7C9', 4)
    + pa('M124 82c-14-4-24 12-24 34 0 8 8 8 14 4s12-2 12-12z', '#EE9AA2', ' stroke="#B85761" stroke-width="1.6"') + pa('M136 82c14-4 24 12 24 34 0 8-8 8-14 4s-12-2-12-12z', '#EE9AA2', ' stroke="#B85761" stroke-width="1.6"')
    + pa('M130 98c8-7 18 0 14 10-3 8-10 12-15 15-8-5-12-12-10-19s7-9 11-6z', 'url(#g-joa)') + li('M130 99v-11', '#8E1F2A', 3)
    + pa('M103 126c14-6 36-4 40 2-6 14-22 20-36 18-6-3-8-14-4-20z', '#8F4A36', ' stroke="#5e2c1e" stroke-width="1.4"')
    + pa('M142 130c14-6 20 10 12 20-6 8-18 8-22 4 6-4 12-6 10-14z', '#E7A35C', ' stroke="#A86526" stroke-width="1.4"')
    + li('M112 156c10-4 26-4 36 0s2 10-10 10-26 2-24 10 28-2 32 6-20 8-30 6 4-10 12-8', '#D97E86', 7)
    + rotulos.map(([n, px, py, lx, ly]) => { const larg = n.length * 6.4 + 14, x = lx < 130 ? lx - larg : lx; return `<g class="surge">${li(`M${px} ${py} ${lx} ${ly}`, '#15301F', 1.2)}${ci(px, py, 3.6, '#F2C94C', ' stroke="#15301F" stroke-width="1.4"')}${re(x, ly - 10, larg, 20, '#fff', 10, ' stroke="#2E7D4F" stroke-width="1.4"')}<text x="${x + larg / 2}" y="${ly + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#15301F">${n}</text></g>`; }).join(''), 'ar-corpo');
  const ORGAOS = { 'Pulmão': [110, 104, 74, 84], 'Coração': [136, 108, 188, 90], 'Fígado': [116, 134, 72, 136], 'Estômago': [150, 142, 190, 148] };

  const torax = svg('0 0 320 140', re(0, 0, 320, 140, '#14231C')
    + li('M160 8v124', '#E9DFC8', 9, ' stroke-dasharray="10 3"')
    + pa('M148 20c-34-8-58 30-60 74-1 20 14 24 30 16s30-6 30-26z', '#E88C98') + pa('M172 20c34-8 58 30 60 74 1 20-14 24-30 16s-30-6-30-26z', '#E88C98')
    + li('M160 6v38l-26 22M160 44l26 22M134 66l-18 6M134 66l-2 22M186 66l18 6M186 66l2 22', '#BFE0EC', 5)
    + pa('M160 58c16-14 38 0 30 22-6 17-20 25-32 33-16-11-24-26-20-39 3-13 13-20 22-16z', 'url(#g-joa)', ' class="ar-bate"') + li('M160 60V38c10-8 22-2 22 8M150 62l-6-22', '#9E2A33', 7)
    + [30, 52, 74, 96].map(y => li(`M154 ${y}C122 ${y - 14} 90 ${y - 2} 78 ${y + 24}M166 ${y}c32-14 64-2 76 24`, '#F4EBD3', 4, ' opacity=".55"')).join(''), 'ar-video');

  // ---------- Mapas ----------
  const arvorinha = (x, y, s = 1) => ci(x, y, 6 * s, '#2E7D4F') + ci(x - 2 * s, y - 2 * s, 3 * s, '#58A86C');
  const mapa = () => svg('0 0 320 190', re(0, 0, 320, 190, '#DDEBC8')
    + pa('M0 0h96c8 24-14 40-40 40S14 62 0 58z', '#A9D18E') + pa('M236 118c26-14 62-6 84-18v90H214c-6-30 4-60 22-72z', '#A9D18E') + pa('M20 130h74l12 60H12z', '#EBDDA0') + li('M26 140h66M28 152h68M30 164h72M30 176h76', '#C9B25E', 2)
    + li('M-6 96c46-18 64 30 112 14s40-56 92-48 54 40 128 14', '#7FC1E6', 13) + li('M150 90c-4 30 22 44 14 104', '#7FC1E6', 6)
    + li('M0 118c80 10 120-30 190-16s90 40 130 38M214 0c-12 40 0 70-8 100s-40 50-36 90', '#fff', 6) + li('M0 118c80 10 120-30 190-16s90 40 130 38', '#E9C46A', 1.6, ' stroke-dasharray="7 6"')
    + [[236, 20], [256, 30], [276, 18], [250, 12]].map(([x, y]) => re(x, y, 14, 12, '#E8B08A', 2) + pa(`M${x - 2} ${y}l9-7 9 7z`, '#B65A3C')).join('')
    + [[16, 14], [34, 24], [58, 12], [76, 26], [26, 42], [250, 150], [272, 138], [294, 160], [240, 172], [300, 124], [270, 176], [122, 30], [140, 164]].map(([x, y]) => arvorinha(x, y)).join('')
    + `<g transform="translate(298 166)">${ci(0, 0, 14, '#fff', ' opacity=".9"')}${pa('M0-11 4 0h-8z', '#C2362B')}${pa('M0 11-4 0h8z', '#54675c')}</g>`, 'ar-mapa');

  // cobertura da terra: "nativas" é quantas das 40 parcelas continuam com vegetação
  const cobertura = nativas => {
    let s = re(0, 0, 160, 110, '#3E9A62');
    const pt = (i, j) => [i * 20 + (i % 8 ? ((i * 7 + j * 5) % 9) - 4 : 0), j * 22 + (j % 5 ? ((i * 5 + j * 11) % 9) - 4 : 0)];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) {
      const q4 = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], nat = (i + j * 8) * 17 % 40 < nativas, [cx, cy] = [i * 20 + 10, j * 22 + 11];
      s += pa('M' + q4.map(p => p.join(' ')).join('L') + 'z', nat ? ((i + j) % 2 ? '#3E9A62' : '#348A57') : ((i + j) % 2 ? '#E5AE10' : '#EDC24A'), ' stroke="#FDF8E6" stroke-width=".6"')
        + (nat ? arvorinha(cx - 4, cy - 2, .6) + arvorinha(cx + 5, cy + 4, .5) : li(`M${cx - 6} ${cy - 4}l12 2M${cx - 6} ${cy + 1}l12 2M${cx - 6} ${cy + 6}l12 2`, '#B98708', .9));
    }
    return svg('0 0 160 110', s + li('M-4 70c28-14 44 12 72-2s32-46 62-40 24 6 36-6', '#6FB9E4', 5), 'ar-cob');
  };

  // ---------- Miniaturas das galerias (120 x 74) ----------
  const papel = (x, y, w, h) => re(x + 1.5, y + 2, w, h, '#000', 3, ' opacity=".12"') + re(x, y, w, h, '#fff', 3);
  const linhas = (x, y, w, n, g = 6) => [...Array(n)].map((_, i) => li(`M${x} ${y + i * g}h${i % 3 === 2 ? w * .65 : w}`, '#B5C9BC', 2)).join('');
  const mini = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${IC[n]}</g>`;
  const paisagem = (ceu, morro, chao, extra) => re(0, 0, 120, 74, ceu) + ci(96, 15, 8, '#FFE08A') + pa('M0 46C24 28 44 34 62 42s36-14 58-4v36H0z', morro) + pa('M0 54c30-10 70 6 120-4v24H0z', chao) + extra;
  const TH = {
    'Apresentação': re(0, 0, 120, 74, '#DCEFE2') + papel(14, 10, 92, 54) + re(22, 18, 44, 7, '#245C41', 2) + linhas(22, 33, 40, 4) + ci(86, 38, 14, '#8FC1E3') + pa('M72 52l10-14 8 9 6-5 6 10z', '#3E9A62'),
    'Infográfico': re(0, 0, 120, 74, '#FFF7DE') + papel(24, 4, 72, 66) + re(32, 10, 40, 5, '#245C41', 2) + [[34, 18, '#3E9A62'], [46, 28, '#E5AE10'], [58, 22, '#A8437E'], [70, 36, '#2F74B0']].map(([x, h, c]) => re(x, 56 - h, 9, h, c, 2)).join('') + li('M32 57h56', '#54675c', 1.4) + linhas(34, 63, 50, 1),
    'Cartaz': re(0, 0, 120, 74, '#F5E4EE') + papel(34, 4, 52, 66) + re(34, 4, 52, 18, '#A8437E', 3) + li('M42 13h36', '#fff', 4) + mini('arvore', 44, 23, .5) + linhas(42, 59, 36, 2),
    'Folha de atividade': re(0, 0, 120, 74, '#E2EFF7') + papel(30, 3, 60, 68) + re(37, 9, 30, 5, '#2F74B0', 2) + [24, 40, 56].map(y => ci(40, y, 3.5, '#E5AE10') + linhas(47, y - 2, 34, 2, 6)).join(''),
    'Ciclo celular': re(0, 0, 120, 74, '#F7EEF8') + `<g fill="none" stroke-width="9"><path d="M60 12a25 25 0 0 1 25 25" stroke="#3E9A62"/><path d="M85 37a25 25 0 0 1-25 25" stroke="#E5AE10"/><path d="M60 62a25 25 0 0 1-25-25" stroke="#A8437E"/><path d="M35 37a25 25 0 0 1 25-25" stroke="#2F74B0"/></g>` + mini('celula', 46, 23, .44),
    'Mitose': re(0, 0, 120, 74, '#FCEEF4') + mini('celula', 6, 18, .6) + li('M48 37h14m-5-5 5 5-5 5', '#54675c', 2) + mini('celula', 70, 3, .52) + mini('celula', 70, 38, .52),
    'Via metabólica': re(0, 0, 120, 74, '#EEF6EA') + li('M22 20h32l16 18h24M54 20v36h24', '#54675c', 2) + [[20, 20, '#3E9A62'], [56, 20, '#E5AE10'], [70, 38, '#A8437E'], [98, 38, '#2F74B0'], [54, 56, '#C2472A'], [84, 56, '#3E9A62']].map(([x, y, c]) => ci(x, y, 7, c, ' stroke="#fff" stroke-width="2"')).join(''),
    'Tela em branco': re(0, 0, 120, 74, '#EDF1EE') + papel(22, 8, 76, 58) + re(22, 8, 76, 58, 'none', 3, ' stroke="#8aa294" stroke-dasharray="5 4"') + li('M60 27v20M50 37h20', '#2E7D4F', 4),
    'Folha': re(0, 0, 120, 74, '#DCEFD8') + folhaG(22, 58, -28, 1.5),
    'Flor': re(0, 0, 120, 74, '#CBE6F4') + folhaG(60, 60, 12, .8) + ipe(58, 36, .9),
    'Fruto': re(0, 0, 120, 74, '#FCEBD6') + li('M60 4v16M60 14 44 28M60 14l18 16', '#6B4A2B', 3) + ci(42, 44, 17, 'url(#g-joa)') + ci(77, 46, 19, 'url(#g-joa)') + el(36, 37, 5, 3, '#fff', ' opacity=".6"') + el(70, 38, 6, 3.5, '#fff', ' opacity=".6"') + folhaG(60, 14, -20, .6),
    'Casca': re(0, 0, 120, 74, '#8A6844') + [8, 24, 38, 55, 70, 88, 104].map((x, i) => li(`M${x} -2c${i % 2 ? 8 : -6} 18-4 30 4 44s-4 20 0 36`, i % 2 ? '#5B4029' : '#B18F66', 4)).join('') + el(46, 34, 8, 4, '#C9D8B0') + el(86, 56, 7, 4, '#C9D8B0'),
    'Vídeos de pesquisa': re(0, 0, 120, 74, '#173326') + mini('microscopio', 8, 8, .9) + ci(86, 37, 17, '#fff') + pa('M80 28l16 9-16 9z', '#245C41'),
    'Simulações': re(0, 0, 120, 74, '#E4EEFB') + `<g fill="none" stroke="#2F74B0" stroke-width="1.8"><ellipse cx="60" cy="37" rx="38" ry="13"/><ellipse cx="60" cy="37" rx="38" ry="13" transform="rotate(60 60 37)"/><ellipse cx="60" cy="37" rx="38" ry="13" transform="rotate(120 60 37)"/></g>` + ci(60, 37, 8, 'url(#g-joa)') + ci(98, 37, 4, '#E5AE10') + ci(41, 70, 4, '#3E9A62') + ci(41, 4, 4, '#A8437E'),
    'Atividades com dados': re(0, 0, 120, 74, '#F3F8F0') + li('M18 10v52h90', '#54675c', 2) + li('M24 52 44 44 62 46 80 26 100 16', '#2E7D4F', 3) + [[24, 52], [44, 44], [62, 46], [80, 26], [100, 16]].map(([x, y]) => ci(x, y, 4, '#E5AE10', ' stroke="#fff" stroke-width="1.6"')).join(''),
    'Animações': re(0, 0, 120, 74, '#FFF1E0') + [[28, .3], [48, .55], [70, .8], [94, 1]].map(([x, o], i) => ci(x, 46 - [0, 18, 20, 4][i], 10, '#E26A1B', ` opacity="${o}"`)).join('') + li('M16 62h92', '#54675c', 2),
    'Genética': re(0, 0, 120, 74, '#ECEBFA') + [...Array(10)].map((_, i) => { const x = 14 + i * 10, y = Math.sin(i * .85) * 22; return li(`M${x} ${37 + y}V${37 - y}`, ['#E5AE10', '#3E9A62'][i % 2], 3) + ci(x, 37 + y, 4, '#4B3A9E') + ci(x, 37 - y, 4, '#A8437E'); }).join(''),
    'Síntese de proteínas': re(0, 0, 120, 74, '#E8F4EE') + el(56, 28, 26, 18, '#8E7BC4') + el(56, 50, 32, 12, '#6D58A8') + li('M4 46h112', '#C2472A', 4) + li('M12 46v8M22 46v8M32 46v8M88 46v8M98 46v8M108 46v8', '#C2472A', 3) + [[74, 20], [86, 14], [96, 20], [104, 12]].map(([x, y]) => ci(x, y, 6, '#E5AE10', ' stroke="#fff" stroke-width="1.4"')).join(''),
    'Células': re(0, 0, 120, 74, '#FCEEF4') + mini('celula', 8, 6, .75) + mini('celula', 60, 22, .78) + mini('celula', 66, -4, .36),
    'Sistema imunológico': re(0, 0, 120, 74, '#FDE9E6') + ci(46, 38, 24, '#fff', ' stroke="#8aa7c4" stroke-width="2.5"') + pa('M36 30c8-10 22-2 18 8s-22 16-22 4z', '#6D58A8') + ci(92, 40, 11, '#6EA84F') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a} 92 40)">${li('M92 29v-7', '#4c7d35', 2.4)}${ci(92, 21, 2.4, '#4c7d35')}</g>`).join('') + li('M70 12v8l-6 7M70 20l6 7', '#E5AE10', 3.5),
    'Vídeos': re(0, 0, 120, 74, '#14231C') + paisagem('#2B5E74', '#2F7a4f', '#1f5638', '') + ci(60, 37, 17, '#fff', ' opacity=".95"') + pa('M54 28l16 9-16 9z', '#245C41'),
    'Fotos': re(0, 0, 120, 74, '#E2EFF7') + `<g transform="rotate(-8 44 38)">${papel(18, 12, 50, 52)}${re(22, 16, 42, 36, '#CBE6F4')}${mini('borboleta', 27, 18, .5)}</g><g transform="rotate(7 80 38)">${papel(56, 10, 50, 52)}${re(60, 14, 42, 36, '#DCEFD8')}${mini('sapo', 65, 16, .5)}</g>`,
    'Textos': re(0, 0, 120, 74, '#EEF2EC') + papel(26, 4, 68, 66) + re(33, 11, 36, 5, '#245C41', 2) + linhas(33, 24, 54, 3) + mini('caranguejo', 33, 42, .34) + linhas(60, 47, 26, 3),
    'Amazônia': paisagem('#BFE3F0', '#1F6B3E', '#14512D', [8, 22, 37, 52, 90, 106].map((x, i) => arvorinha(x, 48 + (i % 2) * 5, 1.6)).join('') + li('M44 76c6-14 26-8 34-22', '#6FB9E4', 6)),
    'Cerrado': paisagem('#FBE3B0', '#C99A4B', '#A9793A', li('M34 64c-2-10 6-12 2-24M36 46l-10-8M36 44l12-6M86 62c4-10-4-12 0-20M86 46l10-6', '#5e3d1f', 3.5) + ci(25, 36, 8, '#5E8A3A') + ci(50, 36, 9, '#6E9A40') + ci(36, 34, 7, '#5E8A3A') + ci(96, 38, 7, '#6E9A40') + ci(84, 40, 6, '#5E8A3A')),
    'Pampa': paisagem('#CBE6F4', '#9CC66A', '#7FAE4A', li('M12 66l2-8 2 8M28 70l2-9 2 9M60 64l2-8 2 8M98 68l2-9 2 9M110 62l2-7 2 7', '#4E7F2C', 1.6) + mini('ave', 66, 40, .38)),
    'Mata Atlântica': paisagem('#CFEBF2', '#3E8F6A', '#1F6B4A', pa('M18 46 36 14l20 34z', '#5C7F6E') + [10, 30, 66, 82, 100, 114].map((x, i) => arvorinha(x, 52 + (i % 3) * 4, 1.5)).join('') + ipe(48, 52, .3)),
  };
  const miniatura = (nome, tipo) => TH[nome] ? `<div class="u-art">${svg('0 0 120 74', TH[nome], 'ar-th', ' preserveAspectRatio="xMidYMid slice"')}</div>` : `<div class="u-art u-${tipo}"></div>`;

  // célula em corte, usada nos editores e na apresentação interativa
  const celulaGrande = svg('0 0 200 160', el(100, 80, 96, 76, 'url(#g-citop)', ' stroke="#C05C8A" stroke-width="4"')
    + li('M62 58c10-14 30-20 48-14M58 76c4-6 6-12 12-18M128 48c16 8 24 22 22 36', '#C77DB4', 5)
    + ci(96, 78, 30, 'url(#g-nucleo)') + li('M80 74c8-8 12 8 20 0s10 6 14 2M86 90c8-4 14 4 22-2', '#D9D1FF', 2) + ci(106, 70, 8, '#2c2160')
    + [[150, 108, -25], [48, 104, 35], [140, 44, 20]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">${el(x, y, 20, 10, 'url(#g-mito)')}${li(`M${x - 14} ${y}l5-6 5 12 5-12 5 12 5-12 4 6`, '#FFE0CC', 1.6)}</g>`).join('')
    + li('M82 130c14 8 32 8 46 0M86 138c12 6 26 6 38 0M92 146c8 3 18 3 26 0', '#E5AE10', 4)
    + [[40, 62], [62, 126], [166, 76], [70, 40]].map(([x, y]) => ci(x, y, 7, '#58B07A', ' stroke="#2f7a4d" stroke-width="1.5"')).join('')
    + [...Array(36)].map((_, i) => ci(24 + (i * 47) % 152, 26 + (i * 29) % 108, 1.4, '#9B4A80', ' opacity=".55"')).join(''), 'ar-cel', ' preserveAspectRatio="xMidYMid meet"');
  const organela = tipo => tipo === 'nucleo'
    ? svg('0 0 64 64', ci(32, 32, 28, 'url(#g-nucleo)') + ci(42, 24, 8, '#2c2160') + li('M14 32c8-8 12 8 22 0M20 44c8-4 14 4 24-2', '#D9D1FF', 2.4))
    : svg('0 0 80 48', el(40, 24, 38, 21, 'url(#g-mito)') + li('M10 24l8-11 8 22 8-22 8 22 8-22 8 22 10-11', '#FFE0CC', 3));

  const espectro = svg('0 0 150 56', re(0, 0, 150, 56, '#0F1F18', 8) + [...Array(46)].map((_, i) => { const canto = i % 15 > 3 && i % 15 < 13, y = canto ? 20 + Math.sin(i * 1.4) * 9 : 44; return li(`M${5 + i * 3.1} ${y}v${canto ? 8 : 3}`, canto ? '#F2C94C' : '#2F7A4F', 2.2) + (canto ? li(`M${5 + i * 3.1} ${y + 15}v4`, '#E26A1B', 2.2, ' opacity=".7"') : ''); }).join(''), 'ar-espectro');

  return { flor, joaninha, ave, perereca, ic, emoji, medalha, avatar, lamina, corpo, ORGAOS, torax, mapa, cobertura, miniatura, celulaGrande, organela, espectro };
})();

// ---------- Acabamento automático das telas: fotos nas listas, rostos dos alunos, pódio e QR ----------
(() => {
  if (!('MutationObserver' in window)) return;
  const ic = ARTE.ic;
  const passaro = (dorso, peito) => `<svg class="ar" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 42 2 56l9 1 9-11z" fill="${dorso}"/><path d="M10 42c2-20 20-28 34-20 8 6 6 20-6 25-12 5-24 3-28-5z" fill="${peito}"/><path d="M10 42c0-12 9-19 20-18 5 8 2 18-8 21-5 1-10 0-12-3z" fill="${dorso}"/><circle cx="43" cy="22" r="11" fill="${dorso}"/><path d="M52 19l11 4-11 4z" fill="#33291d"/><circle cx="46" cy="21" r="2.4" fill="#14211a"/><circle cx="47" cy="20" r=".8" fill="#fff"/><path d="M26 50l-2 9M36 49l2 9" stroke="#33291d" stroke-width="2" fill="none"/></svg>`;
  // nome citado na tela -> desenho (a primeira regra que casar vale)
  const FIGURAS = [
    [/bem-te-vi/i, () => ic('ave')], [/sabi[áa]/i, () => passaro('#7A5A40', '#E07A2E')], [/jo[ãa]o-de-barro/i, () => passaro('#9C5A2C', '#D9A066')], [/quero-quero/i, () => passaro('#7d8791', '#E9EDF0')],
    [/perereca|r[ãa]-manteiga|sapo|anuro/i, () => ic('sapo')], [/lagarto|tei[úu]|r[ée]ptil/i, () => ic('teiu')],
    [/joaninha|besouro|coccinel/i, () => ARTE.joaninha.replace('d-planta', 'ar')],
    [/ip[êe]|handroanthus|tabebuia|jacaranda|caroba|bignoni/i, () => ic('ipe')], [/plantas|folha de planta/i, () => ic('folha')],
    [/mitoc/i, () => ARTE.organela('mito')], [/^n[úu]cleo/i, () => ARTE.organela('nucleo')], [/c[ée]lula/i, () => ic('celula')], [/fotoss/i, () => ic('broto')],
    [/\.pdf|plano|teste|documento|leitura de textos/i, () => ic('doc')], [/material|infogr/i, () => ic('paleta')],
    [/identifica[çc][ãa]o de objetos/i, () => ic('microscopio')], [/descri[çc][ãa]o de ambientes/i, () => ic('museu')], [/bioma|ci[êe]ncias|aula/i, () => ic('livros')],
  ];
  const figura = txt => { const f = FIGURAS.find(([r]) => r.test(txt)); return f ? f[1]() : ''; };

  const PELES = ['#F2C9A0', '#C98B5E', '#8D5A3B', '#E3AD80'], CABELOS = ['#2d1c10', '#6b3f1d', '#14100c', '#b5761f', '#4a2a16'], FUNDOS = ['#8FC1E3', '#F2C94C', '#B6DBAA', '#E9A9BD', '#B9A8EC', '#F5A773'];
  const rosto = nome => {
    const n = [...nome].reduce((s, c) => s * 7 + c.charCodeAt(0), 3) >>> 0, longo = n % 2;
    return `<svg class="ar-rosto" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="${FUNDOS[n % 6]}"/>${longo ? `<path d="M7 27V14c0-13 18-13 18 0v13z" fill="${CABELOS[n % 5]}"/>` : ''}<path d="M6 31c2-9 18-9 20 0-6 2-14 2-20 0z" fill="#245C41"/><circle cx="16" cy="16" r="7.5" fill="${PELES[(n >> 2) % 4]}"/><path d="M8.5 15c-1-11 16-11 15 0-4 0-7-2-8-4-1 2.5-4 4-7 4z" fill="${CABELOS[n % 5]}"/><circle cx="13.2" cy="16.5" r="1.1" fill="#14211a"/><circle cx="18.8" cy="16.5" r="1.1" fill="#14211a"/><path d="M13 20c2 1.8 4 1.8 6 0" fill="none" stroke="#8E3B2C" stroke-width="1.1" stroke-linecap="round"/></svg>`;
  };
  const qr = () => {
    const alvo = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
    let m = '';
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (!((x < 8 || x > 12) && y < 8) && !(x < 8 && y > 12) && (x * 7 + y * 13 + x * y * 3) % 5 < 2) m += `M${x} ${y}h1v1h-1z`;
    return `<svg viewBox="-1 -1 23 23" fill="#15301F" shape-rendering="crispEdges" aria-hidden="true"><path d="${m}"/>${alvo(0, 0)}${alvo(14, 0)}${alvo(0, 14)}</svg>`;
  };
  const confete = () => `<div class="ar-confete" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--c:${FUNDOS[i % 6]};--d:${(i % 9) * .12}s;--g:${(i * 83) % 360}deg"></i>`).join('')}</div>`;

  const vez = (el, fn) => { if (el.dataset.arte) return; el.dataset.arte = '1'; fn(el); };
  const decorar = raiz => {
    raiz.querySelectorAll('.d-item, .d-sug, .d-opcoes button, .d-q-linha, .d-fontes span').forEach(el => vez(el, () => {
      const alvo = el.matches('.d-fontes span') ? el : el.querySelector('b');
      if (!alvo || el.matches('.d-q-linha')) return;
      const f = figura(el.matches('.d-opcoes button') ? alvo.textContent : el.textContent);
      if (!f) return;
      if (el.matches('.d-fontes span')) el.textContent = el.textContent.replace('📄', '').trim();
      el.classList.add('com-fig'); el.insertAdjacentHTML('afterbegin', `<span class="ar-fig">${f}</span>`);
    }));
    raiz.querySelectorAll('.d-nomes > span, .d-prog-lista > div > span, .d-aluno > span').forEach(el => vez(el, () => el.insertAdjacentHTML('afterbegin', rosto(el.textContent))));
    raiz.querySelectorAll('.d-podio .lugar').forEach(el => vez(el, () => el.insertAdjacentHTML('afterbegin', rosto(el.querySelector('span').textContent))));
    raiz.querySelectorAll('.d-podio').forEach(el => vez(el, () => el.insertAdjacentHTML('beforeend', confete())));
    raiz.querySelectorAll('.d-qr').forEach(el => vez(el, () => { el.innerHTML = qr(); }));
  };
  new MutationObserver(ms => {
    const palcos = new Set();
    ms.forEach(m => { const p = m.target.closest?.('.demo-palco'); if (p) palcos.add(p); });
    palcos.forEach(decorar);
  }).observe(document.body, { childList: true, subtree: true });
})();
