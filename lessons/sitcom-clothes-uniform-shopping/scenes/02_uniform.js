/* Scene 2: Debating school uniform (uniform).
   Showpieces: Basic vs Top-Band Uniform Opinion Comparison,
   Compulsory Uniform Obligation & Bans Builder,
   Animated El Debate del Uniforme Escolar Balance Scale (5 Pros vs 5 Cons + Spain culture),
   P-P-C-W Formula Blueprint, Y → E Radar + Personal 'a' Spotlight,
   and Worked Examples from guide.ts. */
scene('uniform', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('plaza'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: Basic vs Higher-Band Balanced Opinion ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -194, 'BASIC OPINION vs HIGHER-BAND YEAR 9 DEBATE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lowB = G(discG); tr(lowB, 0, -116);
  E('rect', { x: -328, y: -42, width: 656, height: 84, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: ES9.bad, 'stroke-width': 2.5 }, lowB);
  T(lowB, -308, -12, '✗ BASIC ONE-WORD ANSWER (LOWER BAND)', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  T(lowB, -308, 20, '“Odio el uniforme porque es feo.”  (One side, generic adjective)', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });

  const hiB = G(discG); tr(hiB, 0, 56);
  E('rect', { x: -328, y: -102, width: 656, height: 212, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, hiB);
  T(hiB, -308, -68, '✓ BALANCED YEAR 9 TOP-BAND ANSWER', { size: 16.5, weight: 800, fill: ES9.good });
  T(hiB, -308, -30, '• **Por un lado**, el uniforme **ahorra tiempo** por la mañana', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hiB, -290, 0, '**e iguala a los alumnos**.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(hiB, -308, 42, '• **Por otro lado**, es **incómodo**, **caro** y **no permite**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hiB, -290, 72, '**expresar tu personalidad**.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  const whyB = G(discG); tr(whyB, 0, 198);
  E('rect', { x: -328, y: -24, width: 656, height: 48, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2 }, whyB);
  T(whyB, 0, 6, 'Contrast connectives + specific reasons = instant Year 9 higher-band mastery!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Describing Compulsory Uniform & Bans ('rules') */
  const rulG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, rulG);
  T(rulG, 0, -194, 'EL UNIFORME ESCOLAR: OBLIGATIONS & BANS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rRows = [
    ['OBLIGATION', '**En mi colegio tengo que / tenemos que / hay que llevar…**', ES9.sky],
    ['DAILY WEAR', 'una camisa blanca / azul claro, pantalones grises o falda gris, calcetines oscuros y zapatos negros.', ES9.good],
    ['WINTER & PE', 'En invierno: **chaqueta azul marino y corbata de rayas** · Educación física: **chándal y zapatillas**.', ES9.gold],
    ['FORBIDDEN', '**Está prohibido llevar** vaqueros, maquillaje, joyas o gorras.', ES9.bad],
  ].map(([tag, txt, col], i) => {
    const r = G(rulG); tr(r, 0, -118 + i * 84);
    E('rect', { x: -330, y: -34, width: 660, height: 70, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -316, y: -20, width: 136, height: 40, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -248, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(txt, 16, 476, FB, 700);
    lns.forEach((ln, k) => T(r, -166, lns.length === 1 ? 6 : -6 + k * 21, ln, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  const mascBar = G(rulG); tr(mascBar, 0, 198);
  E('rect', { x: -330, y: -24, width: 660, height: 48, rx: 12, fill: 'rgba(167,139,250,0.18)', stroke: ES9.violet, 'stroke-width': 2.5 }, mascBar);
  T(mascBar, 0, 6, 'GENDER TRAP: **el uniforme** is MASCULINE → **práctico e incómodo** (✗ práctica)!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: Animated Balance Scale — A favor vs En contra ('debate') */
  const debG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, debG);
  T(debG, 0, -196, 'EL DEBATE DEL UNIFORME ESCOLAR', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated balance beam icon at top center
  const beamG = G(debG); tr(beamG, 0, -152);
  E('polygon', { points: '-12,18 12,18 0,0', fill: ES9.gold }, beamG);
  const beamBar = G(beamG);
  E('line', { x1: -76, y1: 0, x2: 76, y2: 0, stroke: ES9.gold, 'stroke-width': 4, 'stroke-linecap': 'round' }, beamBar);
  E('circle', { cx: -76, cy: 0, r: 6, fill: ES9.good }, beamBar);
  E('circle', { cx: 76, cy: 0, r: 6, fill: ES9.bad }, beamBar);

  const proCol = G(debG); tr(proCol, -168, 12);
  E('rect', { x: -160, y: -136, width: 320, height: 274, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: ES9.good, 'stroke-width': 3 }, proCol);
  T(proCol, 0, -104, '✓ A FAVOR (Las ventajas)', { size: 17.5, weight: 800, anchor: 'middle', fill: ES9.good });
  [
    '• **Iguala a los alumnos**',
    '• **Evita acoso y presión de marcas**',
    '• **Ahorra tiempo** por la mañana',
    '• **Da una buena imagen** del colegio',
    '• **Fomenta disciplina** y orgullo',
  ].forEach((ln, k) => T(proCol, -144, -64 + k * 44, ln, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB }));

  const conCol = G(debG); tr(conCol, 168, 12);
  E('rect', { x: -160, y: -136, width: 320, height: 274, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: ES9.bad, 'stroke-width': 3 }, conCol);
  T(conCol, 0, -104, '✗ EN CONTRA (Las desventajas)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [
    '• **Incómodo** / poco práctico',
    '• **No permite expresar personalidad**',
    '• **Demasiado caro** para familias',
    '• **Aburrido / feo / pasado de moda**',
    '• **Hace calor** con chaqueta y corbata',
  ].forEach((ln, k) => T(conCol, -144, -64 + k * 44, ln, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB }));

  const spCul = G(debG); tr(spCul, 0, 192);
  E('rect', { x: -330, y: -28, width: 660, height: 56, rx: 12, fill: 'rgba(56,189,248,0.15)', stroke: ES9.sky, 'stroke-width': 2 }, spCul);
  T(spCul, 0, -2, 'SPAIN vs SINGAPORE: State **institutos públicos** wear **ropa de calle** (no uniform);', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', boldFill: '#FFE45C', font: FB });
  T(spCul, 0, 19, 'many **colegios privados y concertados** DO require uniforms!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', boldFill: '#56D69B', font: FB });

  /* 4. P-P-C-W Debate Formula ('connectives') */
  const conG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, conG);
  T(conG, 0, -194, 'P-P-C-W FORMULA: PRO → PIVOT → CON → WISH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ppcw = [
    ['1. PRO', '**En mi opinión / Desde mi punto de vista / Estoy a favor…** + **ahorra tiempo**', ES9.good],
    ['2. PIVOT', '**Por un lado… por otro lado…** · **Sin embargo / No obstante** · **Aunque** · **Además**', ES9.gold],
    ['3. CON', '**Estoy en contra porque…** + **es incómodo y demasiado caro**', ES9.bad],
    ['4. WISH', '**Me gustaría llevar…** (Extension: **Si pudiera cambiar mi uniforme, llevaría…**)', ES9.violet],
  ].map(([step, body, col], i) => {
    const r = G(conG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -330, y: -38, width: 660, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -314, y: -20, width: 118, height: 40, rx: 10, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -255, 6, step, { size: 17, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(body, 16.5, 488, FB, 700);
    lns.forEach((ln, k) => T(r, -180, lns.length === 1 ? 6 : -6 + k * 23, ln, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 5. Two High-Band Grammar Upgraders: Y → E Radar & Personal 'a' ('upgraders') */
  const upG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, upG);
  T(upG, 0, -194, 'TWO HIGHER-BAND MARK-EARNERS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const yeBox = G(upG); tr(yeBox, -168, 22);
  E('rect', { x: -158, y: -168, width: 316, height: 348, rx: 16, fill: 'rgba(251,113,133,0.12)', stroke: ES9.accent2, 'stroke-width': 3 }, yeBox);
  T(yeBox, 0, -128, '1. Y → E RADAR', { size: 21, weight: 800, anchor: 'middle', fill: ES9.accent2 });
  T(yeBox, 0, -90, 'Before **i-** or **hi-**, switch **y** to **e**\nso two “ee” sounds never blur!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 22 });
  T(yeBox, 0, -18, '✗ elegante y incómodo', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(yeBox, 0, 18, '✓ elegante **e** incómodo', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(yeBox, 0, 72, '✓ ahorra tiempo **e** iguala', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(yeBox, 0, 120, 'Watch: **iguala, incómodo,**\n**interesante**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#38BDF8', font: FB, lh: 22 });

  const paBox = G(upG); tr(paBox, 168, 22);
  E('rect', { x: -158, y: -168, width: 316, height: 348, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, paBox);
  T(paBox, 0, -128, '2. PERSONAL “A”', { size: 21, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(paBox, 0, -90, 'When the direct object is a\nspecific person or group of people,\nSpanish inserts **a**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 22 });
  T(paBox, 0, 6, '✗ iguala los alumnos', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(paBox, 0, 42, '✓ iguala **a** los alumnos', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(paBox, 0, 96, 'Same rule: ver **a** mi amigo', { size: 16.5, weight: 700, anchor: 'middle', fill: '#38BDF8', boldFill: '#FFE45C', font: FB });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — BALANCED DEBATE & RULES**\n**1.** “On the one hand, uniform saves time in the morning, however it is uncomfortable.”\n**Por un lado, el uniforme ahorra tiempo por la mañana; sin embargo, es incómodo.** (m. **-o**, accent **ó**!)\n\n**2.** “At my school I have to wear grey trousers and black shoes.”\n**En mi colegio tengo que llevar pantalones grises y zapatos negros.**',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — UPGRADE 2 DETAILS**\n**BEFORE:** El uniforme es práctico **y** iguala los alumnos.\n\n• Before **iguala** (starts with **i-**): switch **y → e**\n• Before **los alumnos** (people): insert **personal a**\n\n**UPGRADED:** **El uniforme es práctico e iguala a los alumnos.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rules') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('debate') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('connectives') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('upgraders') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(rulG, at('rules') + 0.06, end('rules') + 0.2, 775, 385);
  d.pop(debG, at('debate') + 0.06, end('debate') + 0.2, 775, 385);
  d.pop(conG, at('connectives') + 0.06, end('connectives') + 0.2, 775, 385);
  d.pop(upG, at('upgraders') + 0.06, end('upgraders') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(lowB, P(t, mid('discovery', 0.05), 0.22, pop));
    op(hiB, P(t, mid('discovery', 0.20), 0.24, pop));
    op(whyB, P(t, mid('discovery', 0.56), 0.22, pop));
    rRows.forEach((r, i) => op(r, P(t, mid('rules', 0.05 + i * 0.14), 0.22, pop)));
    op(mascBar, P(t, mid('rules', 0.62), 0.22, pop));
    tr(beamBar, 0, 0, 1, S.reduce ? 0 : Math.sin(t * 2.2) * 8);
    op(proCol, P(t, mid('debate', 0.06), 0.24, pop));
    op(conCol, P(t, mid('debate', 0.34), 0.24, pop));
    op(spCul, P(t, mid('debate', 0.58), 0.24, pop));
    ppcw.forEach((r, i) => op(r, P(t, mid('connectives', 0.05 + i * 0.16), 0.22, pop)));
    op(yeBox, P(t, mid('upgraders', 0.08), 0.24, pop));
    op(paBox, P(t, mid('upgraders', 0.46), 0.24, pop));
  };
});
