/* Scene 4: Future health resolutions (resolutions).
   Showpieces: 3-Tense Health Pledge Discovery, Immediate Future + Reflexive Bridge,
   "Five Hats, One Bare Head (-emos)" Animated Simple Future Strip + Historic Haber Note,
   H-T-P-S-P 5-Spoke Irregular Health Pledge Board, Golden Preposition Rule (dejar de + inf.),
   Before → Now → Future 3-Panel Essay Arc, and Worked Examples from guide.ts. */
scene('resolutions', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza'); d.who('lucas');

  /* 1. Discovery: 3-Tense New Year's Health Pledge ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'THREE TENSES IN ONE HEALTH PLEDGE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dTiers = [
    ['1. PRETERITE (Past)', 'El mes pasado **comí** demasiados dulces y no **hice** ejercicio.', ES9.bad, -104],
    ['2. IMMEDIATE FUTURE (Plan)', 'Mañana **voy a comer** más verdura y **voy a acostarme** temprano.', ES9.sky, 16],
    ['3. SIMPLE FUTURE (Will)', 'El año que viene **comeré** menos azúcar, **haré** deporte y **tendré** energía.', ES9.good, 136],
  ].map(([hd, sp, col, y]) => {
    const r = G(discG); tr(r, 0, y);
    E('rect', { x: -324, y: -46, width: 648, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -14, hd, { size: 16, weight: 800, fill: col });
    const lns = es9Wrap(sp, 18.5, 608, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 16 + k * 24, ln, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 2. Immediate Future: ir + a + INFINITIVE ('immediate') */
  const immG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, immG);
  T(immG, 0, -190, 'IMMEDIATE FUTURE: IR + A + INFINITIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula strip
  const immF = G(immG); tr(immF, 0, -124);
  E('rect', { x: -324, y: -32, width: 334, height: 64, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: ES9.sky, 'stroke-width': 2.5 }, immF);
  T(immF, -157, 6, 'voy / vas / va / vamos / vais / van', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(immF, 26, 9, '+', { size: 24, weight: 800, anchor: 'middle', fill: ES9.gold });
  E('rect', { x: 42, y: -32, width: 62, height: 64, rx: 12, fill: 'rgba(245,183,49,0.24)', stroke: ES9.gold, 'stroke-width': 3 }, immF);
  T(immF, 73, 9, 'a', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(immF, 120, 9, '+', { size: 24, weight: 800, anchor: 'middle', fill: ES9.gold });
  E('rect', { x: 136, y: -32, width: 188, height: 64, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: ES9.good, 'stroke-width': 2.5 }, immF);
  T(immF, 230, 7, 'INFINITIVE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const immEx = G(immG); tr(immEx, 0, -2);
  E('rect', { x: -324, y: -56, width: 648, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 2 }, immEx);
  T(immEx, -304, -22, 'NEAR-TERM HEALTH PLANS (NEVER DROP “A”!)', { size: 15, weight: 800, fill: ES9.sky });
  T(immEx, -304, 8, '• A partir de mañana **voy a beber** dos litros de agua al día.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(immEx, -304, 38, '• Este fin de semana **vamos a salir** a correr en el parque.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const immRef = G(immG); tr(immRef, 0, 140);
  E('rect', { x: -324, y: -56, width: 648, height: 112, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: ES9.violet, 'stroke-width': 3 }, immRef);
  T(immRef, 0, -24, 'REFLEXIVES: TWO VALID POSITIONS!', { size: 17, weight: 800, anchor: 'middle', fill: ES9.violet });
  T(immRef, 0, 14, '**Voy a acostarme** temprano   =   **Me voy a acostar** temprano', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(immRef, 0, 42, '(Attach pronoun to infinitive OR place before voy!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. Showpiece: Simple Future "Five Hats, One Bare Head (-emos)" ('simple') */
  const simpG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, simpG);
  T(simpG, 0, -194, 'SIMPLE FUTURE: FIVE HATS, ONE BARE HEAD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simpG, 0, -160, 'FULL INFINITIVE (keep -ar / -er / -ir!)  +  6 endings from haber:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const endings = [
    ['yo', '-é', 'comeré', true],
    ['tú', '-ás', 'beberás', true],
    ['él/ella', '-á', 'dormirá', true],
    ['nosotros', '-emos', 'comeremos', false],
    ['vosotros', '-éis', 'dormiréis', true],
    ['ellos', '-án', 'beberán', true],
  ].map(([pro, endS, ex, hat], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const b = G(simpG); tr(b, -216 + col * 216, -84 + row * 116);
    const bd = hat ? ES9.gold : ES9.teal;
    const bg = hat ? 'rgba(245,183,49,0.14)' : 'rgba(20,184,166,0.22)';
    E('rect', { x: -98, y: -48, width: 196, height: 98, rx: 14, fill: bg, stroke: bd, 'stroke-width': hat ? 2.5 : 3.5 }, b);
    T(b, 0, -24, pro + (hat ? ' · ACCENT HAT' : ' · BARE HEAD!'), { size: 13, weight: 800, anchor: 'middle', fill: bd, font: FB });
    T(b, 0, 8, endS, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 36, ex, { size: 16, weight: 700, anchor: 'middle', fill: hat ? '#FFE45C' : '#56D69B', font: FB });
    return b;
  });

  const habBar = G(simpG); tr(habBar, 0, 166);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES9.good, 'stroke-width': 2.5 }, habBar);
  T(habBar, 0, -14, 'WHY? Born from haber: he · has · ha · hemos (no accent!) · habéis · han', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(habBar, 0, 20, '✓ **comeré · beberemos · dormiré**   |   ✗ NEVER chop infinitive (comé ✗)!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Showpiece: H-T-P-S-P Irregular Simple Future Stems ('irregulars') */
  const irrG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, irrG);
  T(irrG, 0, -194, 'IRREGULAR HEALTH STEMS: H-T-P-S-P', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const irrRows = [
    ['H', 'hacer', 'har-', '**haré**', 'Haré ejercicio cuatro veces a la semana.', ES9.good],
    ['T', 'tener', 'tendr-', '**tendré**', 'Tendré más energía en clase.', ES9.sky],
    ['P', 'poder', 'podr-', '**podré**', 'Podré concentrarme mucho mejor.', ES9.violet],
    ['S', 'salir', 'saldr-', '**saldré**', 'Saldré a correr todas las mañanas.', ES9.gold],
    ['P', 'poner', 'pondr-', '**pondré**', 'Me pondré en forma este año.', ES9.accent2],
  ].map(([let_, inf, stem, yo, ex, col], i) => {
    const r = G(irrG); tr(r, 0, -128 + i * 60);
    E('rect', { x: -328, y: -24, width: 656, height: 50, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -300, cy: 1, r: 17, fill: col }, r);
    T(r, -300, 7, let_, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -274, 6, `${inf} → ${stem}`, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -138, 6, yo, { size: 18, weight: 800, fill: '#FFE45C' });
    T(r, -50, 6, ex, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  const chantBar = G(irrG); tr(chantBar, 0, 186);
  E('rect', { x: -328, y: -28, width: 656, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, chantBar);
  T(chantBar, 0, 7, '**H**aré deporte · **T**endré energía · **P**odré dormir mejor · **S**aldré · me **P**ondré en forma!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Golden Preposition Rule: dejar de + INFINITIVE ('dejarde') */
  const dejG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, dejG);
  T(dejG, 0, -190, 'GIVING UP BAD HABITS: DEJAR DE + INF.', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dGood = G(dejG); tr(dGood, 0, -74);
  E('rect', { x: -324, y: -64, width: 648, height: 128, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES9.good, 'stroke-width': 3 }, dGood);
  T(dGood, -300, -30, '✓ GOLDEN PREPOSITION RULE: AFTER DE / PARA → INFINITIVE!', { size: 16.5, weight: 800, fill: ES9.good });
  T(dGood, -300, 6, '• **Dejaré de comer** comida rápida.  (I will give up eating fast food.)', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dGood, -300, 40, '• **Voy a dejar de beber** refrescos.  (I’m going to stop drinking fizzy drinks.)', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const dBad = G(dejG); tr(dBad, 0, 96);
  E('rect', { x: -324, y: -62, width: 648, height: 124, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: ES9.bad, 'stroke-width': 3 }, dBad);
  tr(cross(dBad, 22, ES9.bad), -274, 0);
  T(dBad, -228, -16, '✗ Dejaré de comiendo dulces.', { size: 24, weight: 800, fill: '#FCA5A5' });
  T(dBad, -228, 22, 'Even when English uses “-ing” (give up eat**ing**),\nSpanish ALWAYS uses the **infinitive** after **de** → **dejaré de comer**!', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });

  /* 6. Before → Now → Future 3-Panel Essay Arc ('arc') */
  const arcG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, arcG);
  T(arcG, 0, -194, 'TOP-BAND PARAGRAPH: BEFORE → NOW → FUTURE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const arcPanels = [
    ['1. BEFORE (Preterite)', 'El trimestre pasado **me acosté** tarde, **comí** demasiada comida rápida y **no hice** suficiente deporte.', ES9.bad, -104],
    ['2. PIVOT (Immediate Future)', 'Sin embargo, a partir de ahora **voy a cambiar** mis hábitos…', ES9.sky, 22],
    ['3. PLEDGE (Simple Future)', '…y **llevaré** una vida mucho más sana!', ES9.good, 144],
  ].map(([hd, sp, col, y]) => {
    const r = G(arcG); tr(r, 0, y);
    E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -16, hd, { size: 16.5, weight: 800, fill: col });
    const lns = es9Wrap(sp, 18.5, 612, FB, 700);
    lns.forEach((ln, k) => T(r, -306, 14 + k * 24, ln, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 7 & 8. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — PAST vs FUTURE RESOLUTIONS**\n**1.** “Last month I didn’t do exercise, but next month I will do more sport and have more energy.”\n**El mes pasado no hice ejercicio, pero el mes que viene haré más deporte y tendré más energía.**\n\n**2.** “From now on I will give up eating fast food and sleep 8 hours.”\n**A partir de ahora dejaré de comer comida rápida y dormiré ocho horas.**',
    { w: 710, size: 19.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — NOSOTROS ACCENT & PODER STEM**\nFix two errors: **El año que viene nosotros comerémos menos dulces y poderemos correr cinco kilómetros.**\n• Error 1: **nosotros (-emos)** NEVER has an accent → **comeremos**\n• Error 2: **poder** uses irregular stem **podr-** → **podremos**\n\n**FIXED:** **El año que viene nosotros comeremos menos dulces y podremos correr cinco kilómetros.**',
    { w: 710, size: 20, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('immediate') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('simple') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('irregulars') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dejarde') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('arc') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(immG, at('immediate') + 0.06, end('immediate') + 0.2, 775, 385);
  d.pop(simpG, at('simple') + 0.06, end('simple') + 0.2, 775, 385);
  d.pop(irrG, at('irregulars') + 0.06, end('irregulars') + 0.2, 775, 385);
  d.pop(dejG, at('dejarde') + 0.06, end('dejarde') + 0.2, 775, 385);
  d.pop(arcG, at('arc') + 0.06, end('arc') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    dTiers.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.28), 0.24, pop)));
    op(immF, P(t, mid('immediate', 0.05), 0.22, pop));
    op(immEx, P(t, mid('immediate', 0.28), 0.24, pop));
    op(immRef, P(t, mid('immediate', 0.64), 0.24, pop));
    endings.forEach((b, i) => op(b, P(t, mid('simple', 0.06 + i * 0.11), 0.22, pop)));
    op(habBar, P(t, mid('simple', 0.72), 0.24, pop));
    irrRows.forEach((r, i) => op(r, P(t, mid('irregulars', 0.06 + i * 0.13), 0.22, pop)));
    op(chantBar, P(t, mid('irregulars', 0.74), 0.24, pop));
    op(dGood, P(t, mid('dejarde', 0.08), 0.24, pop));
    op(dBad, P(t, mid('dejarde', 0.56), 0.24, pop));
    arcPanels.forEach((r, i) => op(r, P(t, mid('arc', 0.08 + i * 0.28), 0.24, pop)));
  };
});
