/* Scene 5: Weaving all four tenses in exams (mixing).
   Showpieces: 4-Sentence ir (yo) Signpost Discovery, Custom Animated Year 9 Four-Tense Timeline,
   High-Alert Accent Pairs & The R-Test Board (hablo/habló, compré/compraré, compramos),
   4-Sentence Multi-Tense Paragraph Frame, tener 4-Tense Transform, and Tense-Clash Debugging + 4-Color Audit. */
scene('mixing', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza'); d.who('lucas');

  /* 1. Discovery: 4 Versions of ir (yo) ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -198, 'SAME VERB (IR · YO), 4 TENSES — SPOT THE SIGNPOSTS!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const irRows = [
    ['1. PRESENT', '**Normalmente** **voy** a España en verano.', ES9.good],
    ['2. PRETERITE', '**El año pasado** **fui** a Valencia con mi familia.', ES9.rose],
    ['3. NEAR FUTURE', '**Este sábado** **voy a ir** al cine con mis amigos.', ES9.sky],
    ['4. SIMPLE FUTURE', '**El próximo año** **iré** a México para practicar español.', ES9.gold],
  ].map(([tag, sp, col], i) => {
    const r = G(discG); tr(r, 0, -124 + i * 86);
    E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -312, -5, tag, { size: 15.5, weight: 800, fill: col });
    T(r, -312, 23, sp, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const dTip = G(discG); tr(dTip, 0, 200);
  T(dTip, 0, 6, 'Time-frame signposts tell you the tense **BEFORE** you even read the verb!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: Animated Year 9 Four-Tense Timeline ('timeline') */
  const tlG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -198, 'THE YEAR 9 FOUR-TENSE TIMELINE (HACER · COMER)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal glowing timeline arrow
  const tlArrow = arrow(tlG, -326, -124, 330, -124, { color: ES9.gold, width: 5, head: 18 });

  const tlCols = [
    { x: -252, lbl: 'PRETERITE', clues: 'ayer · anoche\nel año pasado', v1: '**hice**', v2: 'comimos', sub: 'completed past', col: ES9.rose, bg: '#3B1228' },
    { x: -84,  lbl: 'PRESENT', clues: 'normalmente\nahora · desde hace', v1: '**hago**', v2: 'comemos', sub: 'habit / routine', col: ES9.good, bg: '#113328' },
    { x: 84,   lbl: 'NEAR FUTURE', clues: 'mañana · hoy\neste sábado', v1: '**voy a hacer**', v2: 'vamos a comer', sub: 'near plan', col: ES9.sky, bg: '#0F2942' },
    { x: 252,  lbl: 'SIMPLE FUT.', clues: 'el próximo año\nen el futuro', v1: '**haré**', v2: 'comeremos', sub: 'resolution', col: ES9.gold, bg: '#33240F' },
  ].map(c => {
    const g = G(tlG);
    // Node dot on the arrow
    const dot = E('circle', { cx: c.x, cy: -124, r: 12, fill: c.col, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
    T(g, c.x, -148, c.lbl, { size: 15, weight: 800, anchor: 'middle', fill: c.col });
    // Card below node
    const box = G(g); tr(box, c.x, 44);
    E('rect', { x: -78, y: -136, width: 156, height: 292, rx: 14, fill: c.bg, stroke: c.col, 'stroke-width': 2.6 }, box);
    T(box, 0, -98, c.clues, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
    E('line', { x1: -62, y1: -58, x2: 62, y2: -58, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, box);
    T(box, 0, -24, 'hacer (yo)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(box, 0, 8, c.v1, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(box, 0, 52, 'comer (nos.)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(box, 0, 82, c.v2, { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(box, 0, 128, c.sub, { size: 13.5, weight: 700, anchor: 'middle', fill: c.col, font: FB });
    return g;
  });

  /* 3. Showpiece: High-Alert Accent Pairs & The R-Test ('rtest') */
  const rtG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, rtG);
  T(rtG, 0, -198, 'HIGH-ALERT ACCENT PAIRS & THE R-TEST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rtRows = [
    ['**hablo** (I speak, Pres.)', '**habló** (he/she spoke, Pret.)', ES9.sky],
    ['**compro** (I buy, Pres.)', '**compró** (he/she bought, Pret.)', ES9.sky],
    ['**compré** (-ar- gone = Past)', '**compraré** (full inf. + -é = Future)', ES9.gold],
    ['**viví** (I lived, Pret.)', '**viviré** (full inf. + -é = Future)', ES9.gold],
    ['**fui / fue** (went / was)', '**iré / irá** (go) · **seré / será** (be)', ES9.violet],
  ].map(([l, rTxt, col], i) => {
    const r = G(rtG); tr(r, 0, -138 + i * 62);
    E('rect', { x: -332, y: -24, width: 664, height: 50, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -314, 7, l, { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -34, 7, 'vs', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    T(r, 314, 7, rTxt, { size: 15.8, weight: 800, anchor: 'end', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });

  const rtFoot = G(rtG); tr(rtFoot, 0, 192);
  E('rect', { x: -332, y: -32, width: 664, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, rtFoot);
  T(rtFoot, 0, -4, 'Context clue: **El sábado pasado compramos** (Past) vs **hoy compramos** (Pres.)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rtFoot, 0, 20, 'Whereas **-ER** splits cleanly: **comemos** (we eat) vs **comimos** (we ate)!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 4. Showpiece: 4-Sentence Multi-Tense Paragraph Frame ('frame') */
  const frG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, frG);
  T(frG, 0, -198, 'THE 4-SENTENCE MULTI-TENSE PARAGRAPH FRAME', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const frRows = [
    ['1. PRESENT', 'Normalmente los fines de semana **hago** deporte y **como** comida sana.', ES9.good],
    ['2. PRETERITE', '**Sin embargo**, el sábado pasado **fui** a un restaurante y **comí** una pizza enorme.', ES9.rose],
    ['3. NEAR FUTURE', '**Por eso**, mañana **voy a correr** en el parque y **voy a beber** mucha agua.', ES9.sky],
    ['4. SIMPLE FUTURE', '**En el futuro**, **llevaré** una vida más equilibrada y **tendré** más energía.', ES9.gold],
  ].map(([tag, sp, col], i) => {
    const r = G(frG); tr(r, 0, -124 + i * 86);
    E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -314, -8, tag, { size: 14.5, weight: 800, fill: col });
    T(r, -314, 20, sp, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const frLinks = G(frG); tr(frLinks, 0, 200);
  T(frLinks, 0, 6, 'Pivot links: **sin embargo · por eso · además · en cambio · el año que viene**', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 5. Worked Example 1: tener across 4 tenses ('worked1') */
  const w1Card = es9Card(d.fg,
    '**WORKED PRACTICE 1 — TENER (YO) IN ALL 4 TENSES**\n**1. Present (yo-go):** Normalmente **tengo** muchos deberes.\n**2. Preterite (zero accent):** Ayer **tuve** un examen.\n**3. Immediate Future:** Esta tarde **voy a tener** clase de tenis.\n**4. Simple Future (tendr-):** El año que viene **tendré** más vacaciones.\n\n**Your Turn (ir · yo — Preterite, Simple Future):** **fui, iré**!',
    { w: 712, size: 21, tab: 'WORKED PRACTICE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* 6. Worked Example 2: Fixing 3 Tense Clashes + 4-Color Audit ('worked2') */
  const w2Card = es9Card(d.fg,
    '**WORKED PRACTICE 2 — FIX 3 TENSE CLASHES**\n✗ Normalmente jugué al tenis, ayer juego al fútbol y mañana voy a jugué.\n✓ Normalmente **juego** al tenis, pero ayer **jugué** al fútbol y mañana **voy a jugar** con mi primo.\nYour Turn: **El año pasado compré una chaqueta azul.**\n\n**4-COLOR AUDIT + FINAL 3-ITEM PROOFREAD:**\nCheck **accents** (**hablo/habló, compré/compraré**), **boot stems** (**podemos**), and **a** (**voy a**)!',
    { w: 714, size: 19.5, tab: '4-COLOR AUDIT', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('rtest') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('frame') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.0, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 780, 385);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 780, 385);
  d.pop(rtG, at('rtest') + 0.06, end('rtest') + 0.2, 780, 385);
  d.pop(frG, at('frame') + 0.06, end('frame') + 0.2, 780, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    irRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.17), 0.20, pop)));
    op(dTip, P(t, mid('discovery', 0.76), 0.22, pop));
    tlArrow.set(P(t, at('timeline') + 0.15, 0.85, ease));
    tlCols.forEach((c, i) => op(c, P(t, mid('timeline', 0.10 + i * 0.18), 0.22, pop)));
    rtRows.forEach((r, i) => op(r, P(t, mid('rtest', 0.06 + i * 0.13), 0.18, pop)));
    op(rtFoot, P(t, mid('rtest', 0.74), 0.22, pop));
    frRows.forEach((r, i) => op(r, P(t, mid('frame', 0.14 + i * 0.18), 0.20, pop)));
    op(frLinks, P(t, mid('frame', 0.80), 0.22, pop));
  };
});
