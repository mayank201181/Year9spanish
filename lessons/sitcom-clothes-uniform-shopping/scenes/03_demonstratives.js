/* Scene 3: Demonstratives: este vs ese (demonstratives).
   Showpieces: Zara Boutique Near vs Far Rack Diagram (Golden T-Rhyme),
   CRITICAL TRAP Alarm (este/ese vs neuter esto/eso),
   Shop-Floor Sizes Board (la talla vs el número & los probadores),
   Probármela Stress-Accent Syllable Breakdown, and Worked Examples from guide.ts. */
scene('demonstratives', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza');

  /* 1. Discovery: Zara Shopper Holding vs Pointing ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -194, 'IN ZARA: HOLDING vs POINTING ACROSS THE RACK', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const holdB = G(discG); tr(holdB, 0, -104);
  E('rect', { x: -328, y: -46, width: 656, height: 92, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, holdB);
  T(holdB, -306, -14, 'HOLDING ONE JACKET (NEAR ME):', { size: 15.5, weight: 800, fill: ES9.sky });
  T(holdB, -306, 20, '¿Cuánto cuesta **esta** chaqueta?  (How much is **this** jacket?)', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const pointB = G(discG); tr(pointB, 0, 12);
  E('rect', { x: -328, y: -46, width: 656, height: 92, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, pointB);
  T(pointB, -306, -14, 'POINTING ACROSS THE RACK (FURTHER AWAY):', { size: 15.5, weight: 800, fill: ES9.good });
  T(pointB, -306, 20, 'Prefiero **esa** chaqueta verde, y **esos** zapatos negros.', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const rhymeB = G(discG); tr(rhymeB, 0, 148);
  E('rect', { x: -328, y: -58, width: 656, height: 116, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 3 }, rhymeB);
  T(rhymeB, 0, -22, 'GOLDEN MEMORY RHYME', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rhymeB, 0, 14, '“This & These have **T**’s (**este, esta, estos, estas**);', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(rhymeB, 0, 42, 'That & Those, NO **T** goes (**ese, esa, esos, esas**)!”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: Boutique Near vs Far Rack Grid ('grid') */
  const grdG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, grdG);
  T(grdG, 0, -194, 'DEMONSTRATIVES SIT BEFORE THE NOUN & AGREE!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nearB = G(grdG); tr(nearB, -168, -6);
  E('rect', { x: -158, y: -154, width: 316, height: 308, rx: 16, fill: 'rgba(56,189,248,0.13)', stroke: ES9.sky, 'stroke-width': 3 }, nearB);
  T(nearB, 0, -118, 'THIS / THESE → KEEP THE T!', { size: 17.5, weight: 800, anchor: 'middle', fill: ES9.sky });
  [
    ['m. sg.', '**este** jersey', -64],
    ['f. sg.', '**esta** falda', -8],
    ['m. pl.', '**estos** vaqueros', 48],
    ['f. pl.', '**estas** botas', 104],
  ].forEach(([lbl, ex, y]) => {
    E('rect', { x: -138, y: y - 22, width: 276, height: 44, rx: 10, fill: 'rgba(255,255,255,0.06)' }, nearB);
    T(nearB, -122, y + 6, lbl, { size: 15.5, weight: 800, fill: '#94A3B8', font: FB });
    T(nearB, -42, y + 6, ex, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  const farB = G(grdG); tr(farB, 168, -6);
  E('rect', { x: -158, y: -154, width: 316, height: 308, rx: 16, fill: 'rgba(86,214,155,0.13)', stroke: ES9.good, 'stroke-width': 3 }, farB);
  T(farB, 0, -118, 'THAT / THOSE → DROP THE T!', { size: 17.5, weight: 800, anchor: 'middle', fill: ES9.good });
  [
    ['m. sg.', '**ese** abrigo', -64],
    ['f. sg.', '**esa** camiseta', -8],
    ['m. pl.', '**esos** zapatos', 48],
    ['f. pl.', '**esas** zapatillas', 104],
  ].forEach(([lbl, ex, y]) => {
    E('rect', { x: -138, y: y - 22, width: 276, height: 44, rx: 10, fill: 'rgba(255,255,255,0.06)' }, farB);
    T(farB, -122, y + 6, lbl, { size: 15.5, weight: 800, fill: '#94A3B8', font: FB });
    T(farB, -42, y + 6, ex, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  });

  const aqBar = G(grdG); tr(aqBar, 0, 192);
  E('rect', { x: -330, y: -26, width: 660, height: 52, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: ES9.violet, 'stroke-width': 2 }, aqBar);
  T(aqBar, 0, 7, 'Bonus look-ahead (way over there): **aquel / aquella / aquellos / aquellas**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#EDE9FE', boldFill: '#FFE45C', font: FB });

  /* 3. CRITICAL TRAP: este/ese vs esto/eso ('trap') */
  const trpG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.bad, 'stroke-width': 4 }, trpG);
  T(trpG, 0, -194, 'CRITICAL TRAP: NEVER ESTO / ESO BEFORE A NOUN!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const badCol = G(trpG); tr(badCol, -168, 12);
  E('rect', { x: -158, y: -154, width: 316, height: 316, rx: 16, fill: 'rgba(239,68,68,0.15)', stroke: ES9.bad, 'stroke-width': 3 }, badCol);
  T(badCol, 0, -114, '✗ NEVER BEFORE A NOUN', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(badCol, 0, -56, '✗ esto vestido', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(badCol, 0, -8, '✗ eso cinturón', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(badCol, 0, 40, '✗ esto abrigo', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(badCol, 0, 102, '**esto / eso** = neuter pronouns\n(“this / that idea or thing”)', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB, lh: 23 });

  const okCol = G(trpG); tr(okCol, 168, 12);
  E('rect', { x: -158, y: -154, width: 316, height: 316, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, okCol);
  T(okCol, 0, -114, '✓ MASC. SINGULAR = -E!', { size: 18, weight: 800, anchor: 'middle', fill: ES9.good });
  T(okCol, 0, -56, '✓ **este** vestido', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(okCol, 0, -8, '✓ **ese** cinturón', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(okCol, 0, 40, '✓ **este** abrigo', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(okCol, 0, 102, 'Masculine singular ends in **-e**,\nNEVER **-o** before a noun!', { size: 16, weight: 700, anchor: 'middle', fill: '#D1FAE5', boldFill: '#FFE45C', font: FB, lh: 23 });

  /* 4. Shop-Floor Sizes: la talla vs el número & los probadores ('sizes') */
  const sizG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, sizG);
  T(sizG, 0, -194, 'SHOP FLOOR: LA TALLA vs EL NÚMERO (USTED)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const greet = G(sizG); tr(greet, 0, -134);
  E('rect', { x: -330, y: -26, width: 660, height: 52, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: ES9.gold, 'stroke-width': 2 }, greet);
  T(greet, 0, 6, 'Assistant: **Buenos días, ¿en qué puedo ayudarle?**  |  Customer: **Busco una chaqueta…**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const talBox = G(sizG); tr(talBox, -168, 12);
  E('rect', { x: -158, y: -102, width: 316, height: 214, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: ES9.teal, 'stroke-width': 3 }, talBox);
  T(talBox, 0, -66, 'CLOTHES = LA TALLA (f.)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.teal });
  T(talBox, 0, -24, '**¿Qué talla usa?**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(talBox, 0, 14, 'pequeña · mediana · grande', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(talBox, 0, 44, 'or European **36, 38, 40**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(talBox, 0, 84, '**¿Tiene una talla más grande / pequeña?**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const numBox = G(sizG); tr(numBox, 168, 12);
  E('rect', { x: -158, y: -102, width: 316, height: 214, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, numBox);
  T(numBox, 0, -66, 'SHOES = EL NÚMERO (m.)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(numBox, 0, -24, '**¿Qué número calza?**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(numBox, 0, 20, 'Used ONLY for footwear:\n**zapatos · zapatillas · botas**', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 23 });
  T(numBox, 0, 84, 'Never mix **talla** and **número**!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  const probBar = G(sizG); tr(probBar, 0, 178);
  E('rect', { x: -330, y: -32, width: 660, height: 64, rx: 13, fill: 'rgba(167,139,250,0.16)', stroke: ES9.violet, 'stroke-width': 2.5 }, probBar);
  T(probBar, 0, -4, 'CHANGING ROOMS: **Los probadores están al fondo.**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(probBar, 0, 20, '(The changing rooms are at the back — **el probador** / **los probadores**!)', { size: 15, weight: 700, anchor: 'middle', fill: '#DDD6FE', boldFill: '#FFFFFF', font: FB });

  /* 5. Showpiece: Probármela Accent-Shift Diagram ('probar') */
  const prbG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, prbG);
  T(prbG, 0, -194, 'TRYING ON: ¿PUEDO PROBÁRMELO / LA / LOS / LAS?', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eqRow = G(prbG); tr(eqRow, 0, -104);
  const mkChip = (x, w, txt, col) => {
    E('rect', { x: x - w / 2, y: -28, width: w, height: 56, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, eqRow);
    T(eqRow, x, 9, txt, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  mkChip(-240, 130, 'pro-BAR', ES9.sky);
  T(eqRow, -154, 9, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  mkChip(-100, 74, 'me', ES9.violet);
  T(eqRow, -44, 9, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  mkChip(10, 74, 'la', ES9.good);
  T(eqRow, 74, 9, '→', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  mkChip(210, 210, 'probármela', ES9.accent2);

  const whyAcc = G(prbG); tr(whyAcc, 0, -24);
  T(whyAcc, 0, 0, 'Two attached pronouns add 2 syllables → written accent **á** locks stress on **pro-BAR**!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });

  const prGrid = [
    ['el abrigo (m. sg.)', '¿Puedo probárme**lo**?', ES9.sky],
    ['la chaqueta (f. sg.)', '¿Puedo probárme**la**?', ES9.accent2],
    ['los vaqueros (m. pl.)', '¿Puedo probárme**los**?', ES9.good],
    ['las botas (f. pl.)', '¿Puedo probárme**las**?', ES9.gold],
  ].map(([item, q, col], i) => {
    const cx = i % 2 === 0 ? -166 : 166, cy = Math.floor(i / 2) === 0 ? 64 : 152;
    const c = G(prbG); tr(c, cx, cy);
    E('rect', { x: -156, y: -34, width: 312, height: 68, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, c);
    T(c, 0, -6, item, { size: 15.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(c, 0, 22, q, { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return c;
  });

  /* 6. Worked Examples ('worked') */
  const workC = es9Card(d.fg,
    '**WORKED PRACTICE — DEMONSTRATIVES & SIZES**\n**1.** Fix 2 errors: ¿Tiene **esto** vestido en **un número** más grande?\n• Before masc. noun → **este** (never **esto**)\n• Clothes size = feminine **una talla** (not **número**)\n**FIXED:** **¿Tiene este vestido en una talla más grande?**\n\n**2.** “How much does this red jacket cost?”\n**¿Cuánto cuesta esta chaqueta roja?**',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('grid') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('trap') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock', sweat: 1 } } })
    .shot(at('sizes') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('probar') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.shake(at('trap') + 0.08, 7);

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(grdG, at('grid') + 0.06, end('grid') + 0.2, 775, 385);
  d.pop(trpG, at('trap') + 0.06, end('trap') + 0.2, 775, 385);
  d.pop(sizG, at('sizes') + 0.06, end('sizes') + 0.2, 775, 385);
  d.pop(prbG, at('probar') + 0.06, end('probar') + 0.2, 775, 385);
  d.pop(workC, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(holdB, P(t, mid('discovery', 0.06), 0.24, pop));
    op(pointB, P(t, mid('discovery', 0.28), 0.24, pop));
    op(rhymeB, P(t, mid('discovery', 0.54), 0.24, pop));
    op(nearB, P(t, mid('grid', 0.08), 0.24, pop));
    op(farB, P(t, mid('grid', 0.36), 0.24, pop));
    op(aqBar, P(t, mid('grid', 0.60), 0.22, pop));
    op(badCol, P(t, mid('trap', 0.08), 0.24, pop));
    op(okCol, P(t, mid('trap', 0.42), 0.24, pop));
    op(greet, P(t, mid('sizes', 0.04), 0.22, pop));
    op(talBox, P(t, mid('sizes', 0.18), 0.24, pop));
    op(numBox, P(t, mid('sizes', 0.40), 0.24, pop));
    op(probBar, P(t, mid('sizes', 0.60), 0.22, pop));
    op(eqRow, P(t, mid('probar', 0.06), 0.24, pop));
    op(whyAcc, P(t, mid('probar', 0.28), 0.22, pop));
    prGrid.forEach((c, i) => op(c, P(t, mid('probar', 0.34 + i * 0.08), 0.22, pop)));
  };
});
