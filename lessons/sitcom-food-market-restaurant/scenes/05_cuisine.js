/* Scene 5: Hispanic dishes & three tenses (cuisine).
   Showpieces: 4-Tense Annotated Exam Paragraph, Hispanic World 7-Dish Atlas (Spain & Latin America),
   4-Tense Food Verb Matrix (yo), Preterite Spelling Guard (-gar/-zar) & Pedir Sandal Diagram,
   Simple Future Strip + Past Opinions + T3 Sandwich, and Worked Examples from guide.ts. */
scene('cuisine', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: 4 Time Frames in One Paragraph ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, '4 TIME FRAMES IN ONE TOP-BAND PARAGRAPH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tfRows = [
    ['PRESENT', 'Normalmente **como** pasta en casa,', ES9.sky],
    ['PRETERITE', 'pero ayer **fui** a un restaurante donde **pedí** paella y **probé** gazpacho.', ES9.bad],
    ['IMM. FUTURE', 'Mañana **voy a cocinar** una tortilla española', ES9.teal],
    ['SIMPLE FUT.', 'y el próximo verano **probaré** churros en Madrid.', ES9.good],
  ].map(([tag, sp, col], i) => {
    const r = G(discG); tr(r, 0, -110 + i * 78);
    E('rect', { x: -324, y: -30, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -310, y: -18, width: 138, height: 38, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -241, 6, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(sp, 17, 468, FB, 700);
    lns.forEach((ln, k) => T(r, -158, lns.length === 1 ? 6 : -5 + k * 21, ln, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });
  const accBar = G(discG); tr(accBar, 0, 186);
  E('rect', { x: -324, y: -26, width: 648, height: 52, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, accBar);
  T(accBar, 0, 7, 'Guard final accents: **pedí**, **probé**, **probaré** carry tense accuracy!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece: Hispanic World 7-Dish Atlas ('dishes') */
  const dishG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, dishG);
  T(dishG, 0, -190, 'ICONIC DISHES OF SPAIN & LATIN AMERICA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(dishG, -326, -150, 'ESPAÑA', { size: 16, weight: 800, fill: ES9.gold });
  const spainDishes = [
    ['la paella (Valencia)', 'Saffron rice + chicken, rabbit or mariscos', ES9.gold],
    ['la tortilla española', 'Thick egg & potato omelette (con/sin cebolla)', ES9.sky],
    ['el gazpacho (Andalusia)', 'Chilled tomato, cucumber & olive oil soup', ES9.bad],
    ['los churros (Madrid)', 'Fried dough dipped in thick hot chocolate', ES9.accent2],
  ].map(([hd, bd, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = Math.floor(i / 2) === 0 ? -104 : -26;
    const tG = G(dishG); tr(tG, cx, cy);
    E('rect', { x: -158, y: -32, width: 316, height: 66, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tG);
    T(tG, -142, -5, hd, { size: 17.5, weight: 800, fill: col });
    T(tG, -142, 19, bd, { size: 14, weight: 700, fill: '#E2E8F0', font: FB });
    return tG;
  });

  T(dishG, -326, 44, 'LATINOAMÉRICA', { size: 16, weight: 800, fill: ES9.good });
  const latDishes = [
    ['los tacos', 'Mexico', ES9.good],
    ['las empanadas', 'Argentina / Chile / Spain', ES9.teal],
    ['el ceviche', 'Peru', ES9.violet],
  ].map(([hd, reg, col], i) => {
    const tG = G(dishG); tr(tG, -216 + i * 216, 118);
    E('rect', { x: -100, y: -56, width: 200, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tG);
    T(tG, 0, -14, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(tG, 0, 18, reg, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return tG;
  });

  /* 3. 4-Tense Food Verb Matrix ('tensegrid') */
  const grdG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, grdG);
  T(grdG, 0, -190, 'FOOD VERBS ACROSS ALL 4 TENSES (YO)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const colsX = [-278, -142, -8, 134, 268];
  ['VERB', 'PRESENT', 'PRETERITE', 'IMM. FUTURE', 'SIMPLE FUT.'].forEach((h, k) => {
    T(grdG, colsX[k], -146, h, { size: 14.5, weight: 800, anchor: 'middle', fill: ['#CBD5E1', ES9.sky, ES9.bad, ES9.teal, ES9.good][k] });
  });
  E('line', { x1: -334, y1: -132, x2: 334, y2: -132, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 2 }, grdG);

  const verbRows = [
    ['comer', 'como', 'comí', 'voy a comer', 'comeré'],
    ['beber', 'bebo', 'bebí', 'voy a beber', 'beberé'],
    ['pedir (e→i)', 'pido', 'pedí (pidió)', 'voy a pedir', 'pediré'],
    ['probar (o→ue)', 'pruebo', 'probé', 'voy a probar', 'probaré'],
    ['pagar (-gar)', 'pago', 'pagué', 'voy a pagar', 'pagaré'],
    ['ir (irreg.)', 'voy', 'fui', 'voy a ir', 'iré'],
  ].map((row, i) => {
    const r = G(grdG); tr(r, 0, -96 + i * 54);
    E('rect', { x: -334, y: -21, width: 668, height: 44, rx: 9, fill: i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)' }, r);
    row.forEach((cell, k) => {
      T(r, colsX[k], 6, cell, {
        size: k === 0 ? 15.5 : 16, weight: k === 2 || k === 4 ? 800 : 700, anchor: 'middle',
        fill: k === 0 ? '#FFE45C' : k === 2 ? '#FCA5A5' : k === 4 ? '#56D69B' : '#FFFFFF', font: FB,
      });
    });
    return r;
  });

  /* 4. Showpiece: Preterite Guards (-gar/-zar & Pedir Sandal!) ('traps') */
  const trpG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, trpG);
  T(trpG, 0, -190, 'TWO CLASSIC PRETERITE EXAM TRAPS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shBox = G(trpG); tr(shBox, -166, 20);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 16, fill: 'rgba(167,139,250,0.13)', stroke: ES9.violet, 'stroke-width': 3 }, shBox);
  T(shBox, 0, -130, '1. YO SPELLING SHIELD', { size: 19, weight: 800, anchor: 'middle', fill: ES9.violet });
  E('rect', { x: -136, y: -102, width: 272, height: 76, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: ES9.good, 'stroke-width': 2 }, shBox);
  T(shBox, 0, -72, '**-gar → -gué** (hard g!)', { size: 17, weight: 800, anchor: 'middle', fill: ES9.good, font: FB });
  T(shBox, 0, -44, 'pagar → **pagué** (✗ pagé)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -136, y: -10, width: 272, height: 76, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: ES9.sky, 'stroke-width': 2 }, shBox);
  T(shBox, 0, 20, '**-zar → -cé** (z → c!)', { size: 17, weight: 800, anchor: 'middle', fill: ES9.sky, font: FB });
  T(shBox, 0, 48, 'almorzar → **almorcé**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(shBox, 0, 110, 'Also **sacar → saqué**!\n(Changes ONLY in **yo**!)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB, lh: 23 });

  const sanBox = G(trpG); tr(sanBox, 166, 20);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 3 }, sanBox);
  T(sanBox, 0, -130, '2. PEDIR SANDAL (e→i)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sanBox, -134, -84, 'yo: pedí', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  T(sanBox, 12, -84, 'nos.: pedimos', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  T(sanBox, -134, -48, 'tú: pediste', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  T(sanBox, 12, -48, 'vos.: pedisteis', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  // Highlighted bottom "sole" of the sandal!
  E('rect', { x: -140, y: -22, width: 280, height: 54, rx: 12, fill: 'rgba(239,68,68,0.26)', stroke: ES9.bad, 'stroke-width': 3 }, sanBox);
  T(sanBox, -74, 11, 'él: **pidió**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sanBox, 60, 11, 'ellos: **pidieron**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sanBox, 0, 74, 'Only **-ir** verbs shift in preterite!\n**-ar** **probar** stays **probé**\n(shifts only in Present: **pruebo**).', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB, lh: 23 });

  /* 5. Simple Future, Past Opinions & T3 Sandwich ('futureop') */
  const futG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, futG);
  T(futG, 0, -190, 'SIMPLE FUTURE + PAST OPINIONS + T3 SANDWICH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sfBox = G(futG); tr(sfBox, 0, -112);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 2.5 }, sfBox);
  T(sfBox, 0, -10, 'SIMPLE FUTURE = FULL INFINITIVE + **-é, -ás, -á, -emos, -éis, -án**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sfBox, 0, 22, 'e.g. **probaré** (I will try)  ·  **comeremos** (we will eat)  ·  **pedirán** (they will order)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  const poBox = G(futG); tr(poBox, 0, -10);
  E('rect', { x: -324, y: -40, width: 648, height: 80, rx: 14, fill: 'rgba(251,113,133,0.13)', stroke: ES9.accent2, 'stroke-width': 2.5 }, poBox);
  T(poBox, 0, -8, 'PAST OPINIONS: **me encantó / encantaron** · **fue / fueron**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(poBox, 0, 22, '**La paella fue increíble.** (sg.)  ·  **Las croquetas fueron riquísimas.** (pl.)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // T3 Sandwich visual stack!
  const t3Box = G(futG); tr(t3Box, 0, 126);
  E('rect', { x: -324, y: -76, width: 648, height: 152, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, t3Box);
  T(t3Box, 0, -44, 'THE T3 SANDWICH (EXTENDED WRITING STRATEGY)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['1. PRESENT (Top)', 'Normalmente como…', ES9.sky, -12],
    ['2. PRETERITE (Filling ×2)', 'El fin de semana pasado fui / pedí / fue…', ES9.bad, 22],
    ['3. FUTURE (Base)', 'El próximo sábado voy a… / probaré…', ES9.good, 56],
  ].forEach(([l, r, col, y]) => {
    T(t3Box, -304, y, l, { size: 16, weight: 800, fill: col, font: FB });
    T(t3Box, -64, y, r, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — PRETERITE & SIMPLE FUTURE**\n**1.** “Yesterday I went to a restaurant, ordered paella and paid €20.”\n**Ayer fui a un restaurante, pedí paella y pagué veinte euros.**\n\n**2.** “Last Saturday I tried gazpacho and next week I will eat churros.”\n**El sábado pasado probé gazpacho y la semana que viene comeré churros.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — SPOT & FIX 2 ERRORS**\n**WRONG:** Ayer mi hermano **pedió** tacos y almorzó tarde, y yo **almorzé** ensalada.\n\n• Error 1 (**pedir** 3rd-person e→i): **pedió → pidió**\n• Error 2 (**almorzar** -zar → -cé in yo): **almorzé → almorcé**\n\n**FIXED:** **Ayer mi hermano pidió tacos y almorzó tarde, y yo almorcé ensalada.**',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLE 2', tabCol: '#DC2626', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dishes') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tensegrid') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('traps') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('futureop') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(dishG, at('dishes') + 0.06, end('dishes') + 0.2, 780, 385);
  d.pop(grdG, at('tensegrid') + 0.06, end('tensegrid') + 0.2, 780, 385);
  d.pop(trpG, at('traps') + 0.06, end('traps') + 0.2, 775, 385);
  d.pop(futG, at('futureop') + 0.06, end('futureop') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    tfRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    op(accBar, P(t, mid('discovery', 0.62), 0.22, pop));
    spainDishes.forEach((g, i) => op(g, P(t, mid('dishes', 0.05 + i * 0.09), 0.22, pop)));
    latDishes.forEach((g, i) => op(g, P(t, mid('dishes', 0.44 + i * 0.09), 0.22, pop)));
    verbRows.forEach((r, i) => op(r, P(t, mid('tensegrid', 0.05 + i * 0.10), 0.20, pop)));
    op(shBox, P(t, mid('traps', 0.10), 0.24, pop));
    op(sanBox, P(t, mid('traps', 0.46), 0.24, pop));
    op(sfBox, P(t, mid('futureop', 0.08), 0.24, pop));
    op(poBox, P(t, mid('futureop', 0.42), 0.24, pop));
    op(t3Box, P(t, mid('futureop', 0.68), 0.24, pop));
  };
});
