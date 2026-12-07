/* Scene 4: Fit, prices & Spanish sales (shopping).
   Showpieces: Illustrated Fitting-Room Mirror & Quedar Agreement Engine,
   4-Part Singular/Plural Echo Strip (demonstrative + costar + quedar + llevarse),
   Price Tag & Payment Till Board (ganga, rebajas, 20% off, tarjeta/efectivo),
   Spain Fashion & Sales Showcase (Inditex, Gran Vía, Calle de Serrano, Las Rebajas),
   and Worked Examples from guide.ts. */
scene('shopping', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('tense9'); d.who('acento9'); d.who('plaza'); d.who('sra_ruiz'); d.who('lucas');

  /* 1. Showpiece: Fitting-Room Mirror & Quedar Agreement Engine ('quedar') */
  const qedG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, qedG);
  T(qedG, 0, -194, 'DESCRIBING FIT: QUEDAR WORKS LIKE GUSTAR!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stylized fitting-room mirror on left inside panel
  const mir = G(qedG); tr(mir, -238, -16);
  E('rect', { x: -84, y: -138, width: 168, height: 258, rx: 24, fill: linGrad('#1E3A5F', '#0F172A', true), stroke: ES9.gold, 'stroke-width': 5 }, mir);
  E('line', { x1: -56, y1: -98, x2: -22, y2: -124, stroke: 'rgba(255,255,255,0.35)', 'stroke-width': 5, 'stroke-linecap': 'round' }, mir);
  E('line', { x1: -62, y1: -66, x2: -2, y2: -112, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 4, 'stroke-linecap': 'round' }, mir);
  // Shirt icon inside mirror
  E('path', { d: 'M-30,-48 L-14,-54 Q0,-42 14,-54 L30,-48 L40,-30 L26,-22 L24,22 L-24,22 L-26,-22 L-40,-30 Z', fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2.5 }, mir);
  T(mir, 0, 56, 'EL PROBADOR', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mir, 0, 80, 'Match verb + adj.\nto the GARMENT!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });

  const qSg = G(qedG); tr(qSg, 94, -84);
  E('rect', { x: -230, y: -64, width: 460, height: 128, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 2.5 }, qSg);
  T(qSg, -212, -34, 'SINGULAR GARMENT → ME QUEDA', { size: 16.5, weight: 800, fill: ES9.good });
  T(qSg, -212, -2, '• **Me queda bien / fenomenal / genial.**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(qSg, -212, 26, '• Esta camisa me **queda pequeña** (f. sg.!)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(qSg, -212, 52, 'demasiado grande / pequeño / estrecho / ancho / largo / corto', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  const qPl = G(qedG); tr(qPl, 94, 58);
  E('rect', { x: -230, y: -56, width: 460, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 2.5 }, qPl);
  T(qPl, -212, -26, 'PLURAL GARMENTS → ME QUEDAN', { size: 16.5, weight: 800, fill: ES9.sky });
  T(qPl, -212, 6, '• **Me quedan bien.** (vaqueros / zapatillas)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(qPl, -212, 36, '• Estos zapatos me **quedan grandes** (pl.!)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  const qNote = G(qedG); tr(qNote, 0, 178);
  E('rect', { x: -330, y: -32, width: 660, height: 64, rx: 13, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, qNote);
  T(qNote, 0, -4, 'THINK DEEPER: The garment is the grammatical SUBJECT of **quedar**!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(qNote, 0, 20, 'Even a boy says **Esta camisa me queda pequeña** (agrees with **camisa**, NOT the wearer!).', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: 4-Part Singular/Plural Echo ('echo') */
  const echG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, echG);
  T(echG, 0, -194, 'THE 4-PART SINGULAR / PLURAL ECHO', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sgRow = G(echG); tr(sgRow, 0, -102);
  E('rect', { x: -330, y: -54, width: 660, height: 108, rx: 16, fill: 'rgba(86,214,155,0.13)', stroke: ES9.good, 'stroke-width': 3 }, sgRow);
  T(sgRow, -310, -24, 'SINGULAR GARMENT (e.g. el vestido / la falda) — 4 SINGULAR LOCKS:', { size: 15, weight: 800, fill: ES9.good });
  T(sgRow, 0, 10, '**este** vestido → ¿Cuánto **cuesta**? (€35) → me **queda** bien → me **lo** llevo', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgRow, 0, 38, 'Fem. sg. **la falda**: **esta** falda · **cuesta** · **me queda bien** · me **la** llevo', { size: 14.5, weight: 700, anchor: 'middle', fill: '#D1FAE5', boldFill: '#56D69B', font: FB });

  const plRow = G(echG); tr(plRow, 0, 26);
  E('rect', { x: -330, y: -54, width: 660, height: 108, rx: 16, fill: 'rgba(56,189,248,0.13)', stroke: ES9.sky, 'stroke-width': 3 }, plRow);
  T(plRow, -310, -24, 'PLURAL GARMENTS (e.g. los vaqueros / las botas) — 4 PLURAL LOCKS:', { size: 15, weight: 800, fill: ES9.sky });
  T(plRow, 0, 10, '**esos** vaqueros → ¿Cuánto **cuestan**? (€60) → me **quedan** bien → me **los** llevo', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(plRow, 0, 38, 'Fem. pl. **las botas**: **esas** botas · **cuestan** · **me quedan bien** · me **las** llevo', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', boldFill: '#38BDF8', font: FB });

  const proBar = G(echG); tr(proBar, 0, 158);
  E('rect', { x: -330, y: -52, width: 660, height: 104, rx: 14, fill: 'rgba(167,139,250,0.15)', stroke: ES9.violet, 'stroke-width': 2.5 }, proBar);
  T(proBar, 0, -22, '“I’LL TAKE IT / THEM” — MATCH THE DIRECT OBJECT PRONOUN:', { size: 15.5, weight: 800, anchor: 'middle', fill: ES9.violet });
  T(proBar, 0, 8, 'el abrigo → **me lo llevo**   ·   la falda → **me la llevo**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(proBar, 0, 36, 'los vaqueros → **me los llevo**   ·   las botas → **me las llevo**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. Bargains, Discounts & Paying ('bargains') */
  const barG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.accent2, 'stroke-width': 4 }, barG);
  T(barG, 0, -194, 'AT THE TILL: BARGAINS, SALES & PAYING', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bTiles = [
    ['Es una ganga.', 'It’s a bargain!', ES9.good],
    ['Está de rebajas.', 'It’s in the sales!', ES9.gold],
    ['Tiene un descuento del 20%.', 'veinte por ciento discount', ES9.sky],
    ['Es demasiado caro / cara.', 'It’s too expensive (agrees!)', ES9.bad],
  ].map(([sp, en, col], i) => {
    const cx = i % 2 === 0 ? -166 : 166, cy = Math.floor(i / 2) === 0 ? -94 : 18;
    const tG = G(barG); tr(tG, cx, cy);
    E('rect', { x: -158, y: -46, width: 316, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tG);
    // Price-tag eyelet circle
    E('circle', { cx: -136, cy: -26, r: 5.5, fill: col }, tG);
    T(tG, 0, -8, sp, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tG, 0, 22, en, { size: 15.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    return tG;
  });

  const payBox = G(barG); tr(payBox, 0, 152);
  E('rect', { x: -330, y: -56, width: 660, height: 112, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: ES9.teal, 'stroke-width': 3 }, payBox);
  T(payBox, 0, -20, 'PAYING AT THE CHECKOUT:', { size: 16.5, weight: 800, anchor: 'middle', fill: ES9.teal });
  T(payBox, 0, 14, '**¿Puedo pagar con tarjeta o en efectivo?**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(payBox, 0, 42, '(Can I pay **by card** or **in cash**?)', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  /* 4. Showpiece: Spain's Fashion & Sales Culture ('culture') */
  const culG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, culG);
  T(culG, 0, -194, 'SPAIN’S FASHION HUBS & LAS REBAJAS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hubs = [
    ['A CORUÑA (Galicia)', '**Inditex**: Zara, Pull&Bear, Bershka, Stradivarius & Massimo Dutti!', ES9.sky],
    ['BARCELONA', 'Home to iconic Spanish fashion brands **Mango** & **Desigual**!', ES9.violet],
    ['MADRID', 'Famous European shopping streets: **Gran Vía** & **Calle de Serrano**!', ES9.gold],
  ].map(([city, desc, col], i) => {
    const r = G(culG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -330, y: -30, width: 660, height: 62, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -316, y: -18, width: 174, height: 36, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -229, 6, city, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(desc, 14.5, 444, FB, 700);
    lns.forEach((ln, k) => T(r, -128, lns.length === 1 ? 5 : -5 + k * 20, ln, { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  const rebBox = G(culG); tr(rebBox, 0, 140);
  E('rect', { x: -330, y: -68, width: 660, height: 138, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: ES9.accent2, 'stroke-width': 3 }, rebBox);
  T(rebBox, 0, -34, '🏷️ LAS REBAJAS — SPAIN’S TWO LEGENDARY SALES SEASONS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rebBox, 0, 4, '• **Las rebajas de invierno:** start **7 January** (right after Día de Reyes)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(rebBox, 0, 32, '• **Las rebajas de verano:** **July–August** — prices slashed **30% to 70%**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(rebBox, 0, 56, 'Real **gangas** across Spain’s high streets!', { size: 15, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });

  /* 5 & 6. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — PLURAL PRICE, FIT & BUYING**\n“How much do those jeans cost? They fit me well, I’ll take them.”\n• “those jeans” (m. pl., far) → **esos vaqueros**\n• plural **costar** → **¿Cuánto cuestan esos vaqueros?**\n• plural **quedar** → **Me quedan bien**\n• m. pl. pronoun **los** → **me los llevo**\n**ANSWER:** **¿Cuánto cuestan esos vaqueros? Me quedan bien, me los llevo.**',
    { w: 710, size: 20, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**CHECKOUT CONTRAST — SINGULAR vs PLURAL**\n**1. Este vestido (€35 — singular):**\n**Cuesta treinta y cinco euros. Me queda bien, me lo llevo.**\n\n**2. Estos zapatos (€60 — plural):**\n**Cuestan sesenta euros. Me quedan bien, me los llevo.**\n\n**Paying:** **¿Puedo pagar con tarjeta o en efectivo?**',
    { w: 710, size: 21, tab: 'CHECKOUT CHECK', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('echo') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('bargains') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.02, mood: 'happy' } } });

  d.pop(qedG, at('quedar') + 0.06, end('quedar') + 0.2, 775, 385);
  d.pop(echG, at('echo') + 0.06, end('echo') + 0.2, 775, 385);
  d.pop(barG, at('bargains') + 0.06, end('bargains') + 0.2, 775, 385);
  d.pop(culG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(mir, P(t, mid('quedar', 0.05), 0.22, pop));
    op(qSg, P(t, mid('quedar', 0.20), 0.24, pop));
    op(qPl, P(t, mid('quedar', 0.42), 0.24, pop));
    op(qNote, P(t, mid('quedar', 0.58), 0.22, pop));
    op(sgRow, P(t, mid('echo', 0.08), 0.24, pop));
    op(plRow, P(t, mid('echo', 0.36), 0.24, pop));
    op(proBar, P(t, mid('echo', 0.58), 0.22, pop));
    bTiles.forEach((g, i) => op(g, P(t, mid('bargains', 0.05 + i * 0.12), 0.22, pop)));
    op(payBox, P(t, mid('bargains', 0.56), 0.24, pop));
    hubs.forEach((r, i) => op(r, P(t, mid('culture', 0.05 + i * 0.14), 0.22, pop)));
    op(rebBox, P(t, mid('culture', 0.50), 0.24, pop));
  };
});
