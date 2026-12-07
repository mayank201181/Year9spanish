/* Scene 1: Balanced diet & healthy habits (diet).
   Showpieces: Five-a-Day Discovery Board, Animated Balanced Plate SVG (Hábitos sanos vs malsanos),
   Quantifier Gender Radar (mucho/demasiado + adjective vs adverb), Adjective & Nutrient Upgrades,
   La Dieta Mediterránea (UNESCO) & Spain 83+ Life Expectancy Showcase, and Worked Examples from guide.ts. */
scene('diet', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: Five-a-Day & Feminine Agua ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'DISCOVERY: LA VIDA SANA CLUES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const s1Box = G(discG); tr(s1Box, 0, -118);
  E('rect', { x: -324, y: -34, width: 648, height: 68, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, s1Box);
  T(s1Box, -304, -8, '✓ HEALTHY HABIT', { size: 14, weight: 800, fill: ES9.good });
  T(s1Box, -304, 20, 'Como **cinco raciones de fruta y verdura** y bebo **mucha agua**.', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });

  const s2Box = G(discG); tr(s2Box, 0, -32);
  E('rect', { x: -324, y: -34, width: 648, height: 68, rx: 14, fill: 'rgba(255,107,107,0.14)', stroke: ES9.bad, 'stroke-width': 3 }, s2Box);
  T(s2Box, -304, -8, '✗ AVOID', { size: 14, weight: 800, fill: ES9.bad });
  T(s2Box, -304, 20, 'Evito **la comida basura**, **la grasa** y **los refrescos azucarados**.', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5' });

  const clueCards = [
    ['1. FEM. AGUA', '**mucha agua**\n(NOT mucho agua!)', ES9.sky, -218],
    ['2. NO ARTICLE', '**raciones de fruta**\n(drop la · singular!)', ES9.good, 0],
    ['3. ACCENT DROP', '**una ración** →\n**cinco raciones**', ES9.gold, 218],
  ].map(([hd, bd, col, x]) => {
    const b = G(discG); tr(b, x, 110);
    E('rect', { x: -98, y: -74, width: 196, height: 152, rx: 15, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -38, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 8, bd, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });
    return b;
  });

  /* 2. Showpiece: Balanced Diet Plate & Habits Split ('plate') */
  const plateG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, plateG);
  T(plateG, 0, -196, 'LA DIETA EQUILIBRADA — BALANCED PLATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated divided balanced plate emblem at top-centre
  const plateIcon = G(plateG); tr(plateIcon, 0, -120);
  E('circle', { r: 52, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 4 }, plateIcon);
  E('path', { d: 'M0,0 L0,-44 A44,44 0 0,1 44,0 Z', fill: '#22C55E' }, plateIcon);      // fruta y verdura
  E('path', { d: 'M0,0 L44,0 A44,44 0 0,1 0,44 Z', fill: '#38BDF8' }, plateIcon);       // mucha agua
  E('path', { d: 'M0,0 L0,44 A44,44 0 0,1 -44,0 Z', fill: '#F59E0B' }, plateIcon);      // pescado azul / fibra
  E('path', { d: 'M0,0 L-44,0 A44,44 0 0,1 0,-44 Z', fill: '#A78BFA' }, plateIcon);     // comida casera
  E('circle', { r: 12, fill: '#FFFDF5', stroke: '#0F172A', 'stroke-width': 2.5 }, plateIcon);
  T(plateIcon, -126, -6, '5 a day + agua', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(plateIcon, 126, -6, '8 h sleep + sport', { size: 15, weight: 800, anchor: 'start', fill: '#38BDF8', font: FB });

  const goodCol = G(plateG); tr(goodCol, -170, 82);
  E('rect', { x: -162, y: -124, width: 324, height: 256, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: ES9.good, 'stroke-width': 3 }, goodCol);
  T(goodCol, 0, -92, '✓ HÁBITOS SANOS', { size: 19, weight: 800, anchor: 'middle', fill: ES9.good });
  [
    '• **llevar una dieta equilibrada**',
    '• **cinco raciones de fruta y verdura**',
    '• **beber mucha agua** (fem.!)',
    '• **comida casera y pescado azul**',
    '• **desayunar bien todos los días**',
    '• **dormir 8 horas y hacer ejercicio**',
  ].forEach((ln, i) => T(goodCol, -146, -54 + i * 32, ln, { size: 15, weight: 700, fill: '#F1F5F9', boldFill: '#56D69B', font: FB }));

  const badCol = G(plateG); tr(badCol, 170, 82);
  E('rect', { x: -162, y: -124, width: 324, height: 256, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: ES9.bad, 'stroke-width': 3 }, badCol);
  T(badCol, 0, -92, '✗ HÁBITOS POCO SALUDABLES', { size: 18, weight: 800, anchor: 'middle', fill: ES9.bad });
  [
    '• **demasiada comida basura / rápida**',
    '• **refrescos azucarados / energéticas**',
    '• **demasiada grasa / sal / azúcar**',
    '• **picar entre horas / golosinas**',
    '• **saltarse el desayuno**',
    '• **llevar una vida sedentaria**',
  ].forEach((ln, i) => T(badCol, -146, -54 + i * 32, ln, { size: 15, weight: 700, fill: '#F1F5F9', boldFill: '#FCA5A5', font: FB }));

  /* 3. Quantifier Gender Radar & Adverb Split ('quantifiers') */
  const quantG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, quantG);
  T(quantG, 0, -190, 'QUANTIFIER GENDER AGREEMENT RADAR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(quantG, 0, -156, 'Before a NOUN, mucho/a/os/as & demasiado/a/os/as behave as ADJECTIVES:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const qPills = [
    ['FEM. SINGULAR (-a)', '**mucha agua** · **mucha fruta**', ES9.sky, -166, -86],
    ['FEM. SINGULAR (-a)', '**demasiada grasa** · **demasiada sal**', ES9.accent2, 166, -86],
    ['MASC. SINGULAR (-o)', '**demasiado azúcar** (el azúcar = m.!)', ES9.gold, -166, 2],
    ['MASC. PLURAL (-os)', '**demasiados dulces** · **muchos**', ES9.violet, 166, 2],
  ].map(([tag, ex, col, x, y]) => {
    const p = G(quantG); tr(p, x, y);
    E('rect', { x: -156, y: -34, width: 312, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, p);
    T(p, 0, -8, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(p, 0, 20, ex, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return p;
  });

  const advBox = G(quantG); tr(advBox, 0, 140);
  E('rect', { x: -324, y: -68, width: 648, height: 136, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, advBox);
  T(advBox, 0, -36, 'WHY IT WORKS: BEFORE A NOUN vs BEFORE AN ADJECTIVE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(advBox, -304, 0, 'Before a noun (agrees!):  Comí **demasiada** comida rápida.  (f. sg.)', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(advBox, -304, 38, 'Before an adjective (adverb!):  La comida es **demasiado** grasienta.', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  /* 4. Adjective Upgrades, en lugar de & Nutrients ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -190, 'UPGRADE VOCABULARY & NUTRIENTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const adjPos = G(adjG); tr(adjPos, -166, -80);
  E('rect', { x: -156, y: -74, width: 312, height: 148, rx: 15, fill: 'rgba(34,197,94,0.12)', stroke: ES9.good, 'stroke-width': 2.5 }, adjPos);
  T(adjPos, 0, -42, '✓ POSITIVE ADJECTIVES', { size: 17, weight: 800, anchor: 'middle', fill: ES9.good });
  T(adjPos, 0, -8, '**sano/a · saludable · nutritivo/a**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(adjPos, 0, 28, 'Las verduras son **sanas**\ny **nutritivas**. (f. pl.!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 22 });

  const adjNeg = G(adjG); tr(adjNeg, 166, -80);
  E('rect', { x: -156, y: -74, width: 312, height: 148, rx: 15, fill: 'rgba(239,68,68,0.12)', stroke: ES9.bad, 'stroke-width': 2.5 }, adjNeg);
  T(adjNeg, 0, -42, '✗ NEGATIVE ADJECTIVES', { size: 17, weight: 800, anchor: 'middle', fill: ES9.bad });
  T(adjNeg, 0, -8, '**poco saludable · malsano/a**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(adjNeg, 0, 28, 'Los refrescos son **perjudiciales**\n**para la salud**. (pl. -es!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 22 });

  const enLugar = G(adjG); tr(enLugar, 0, 56);
  E('rect', { x: -324, y: -36, width: 648, height: 72, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 2.5 }, enLugar);
  T(enLugar, 0, -6, 'CONTRAST WITH "EN LUGAR DE" (INSTEAD OF):', { size: 15.5, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(enLugar, 0, 22, 'Bebo agua **en lugar de** refrescos azucarados.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const nutBar = G(adjG); tr(nutBar, 0, 158);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: ES9.violet, 'stroke-width': 2.5 }, nutBar);
  T(nutBar, 0, -12, 'TOP-BAND NUTRIENTS & STAPLES', { size: 16, weight: 800, anchor: 'middle', fill: ES9.violet });
  T(nutBar, 0, 22, '**vitaminas** · **proteínas** · **fibra** · **calcio** · **legumbres** · **pan integral**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Real-World Culture: La Dieta Mediterránea & Spain 83+ Years ('mediterranean') */
  const medG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, medG);
  T(medG, 0, -190, 'REAL-WORLD SPAIN: LA DIETA MEDITERRÁNEA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const medLeft = G(medG); tr(medLeft, -166, 22);
  E('rect', { x: -156, y: -172, width: 312, height: 344, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: ES9.good, 'stroke-width': 3 }, medLeft);
  // Olive drop emblem
  E('ellipse', { cx: 0, cy: -116, rx: 24, ry: 32, fill: ball('#84CC16', '#3F6212'), stroke: '#ECFCCB', 'stroke-width': 2.5 }, medLeft);
  E('circle', { cx: 0, cy: -116, r: 7, fill: '#EF4444' }, medLeft);
  T(medLeft, 0, -58, 'UNESCO HERITAGE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(medLeft, 0, -28, 'Intangible Cultural Heritage', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  [
    '• Extra-virgin **olive oil**',
    '• **Fresh vegetables** daily',
    '• Legumes (**lentejas, garbanzos**)',
    '• **Oily fish** (pescado azul)',
    '• **Nuts** & fresh fruit',
  ].forEach((ln, i) => T(medLeft, -138, 12 + i * 32, ln, { size: 15.5, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB }));

  const medRight = G(medG); tr(medRight, 166, 22);
  E('rect', { x: -156, y: -172, width: 312, height: 344, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 3 }, medRight);
  E('circle', { cx: 0, cy: -108, r: 44, fill: 'rgba(239,68,68,0.22)', stroke: '#FB7185', 'stroke-width': 3 }, medRight);
  T(medRight, 0, -100, '83+ YRS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(medRight, 0, -40, 'SPAIN LIFE EXPECTANCY', { size: 18, weight: 800, anchor: 'middle', fill: '#FB7185' });
  [
    'Among the world’s highest!',
    'Widely linked to:',
    '• **comida casera** (home-cooked)',
    '• **walkable neighbourhoods**',
    '• **strong social ties**',
  ].forEach((ln, i) => T(medRight, -138, 8 + i * 32, ln, { size: 15.5, weight: 700, fill: '#F1F5F9', boldFill: '#56D69B', font: FB }));

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — BALANCED DIET & SUGAR**\n**1.** “I eat 5 portions of fruit & veg and drink lots of water, because I avoid junk food.”\n**Como cinco raciones de fruta y verdura y bebo mucha agua, porque evito la comida basura.**\n\n**2.** “Sugary fizzy drinks are unhealthy because they have too much sugar.”\n**Los refrescos azucarados son poco saludables porque tienen demasiado azúcar.**',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — FIX TWO QUANTIFIER TRAPS**\nSpot the errors: **Mi hermano bebe mucho agua y come demasiado patatas fritas.**\n**Error 1:** **agua** is feminine → **mucha agua**!\n**Error 2:** **patatas fritas** is fem. plural → **demasiadas patatas fritas**!\n\n**FIXED:** **Mi hermano bebe mucha agua y come demasiadas patatas fritas.**',
    { w: 710, size: 21.5, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('plate') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('quantifiers') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('adjectives') - 0.05, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mediterranean') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(plateG, at('plate') + 0.06, end('plate') + 0.2, 775, 385);
  d.pop(quantG, at('quantifiers') + 0.06, end('quantifiers') + 0.2, 775, 385);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 385);
  d.pop(medG, at('mediterranean') + 0.06, end('mediterranean') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(s1Box, P(t, mid('discovery', 0.04), 0.22, pop));
    op(s2Box, P(t, mid('discovery', 0.24), 0.22, pop));
    clueCards.forEach((b, i) => op(b, P(t, mid('discovery', 0.48 + i * 0.14), 0.22, pop)));

    const plOn = P(t, mid('plate', 0.05), 0.28, pop);
    op(plateIcon, plOn);
    if (plOn > 0 && !S.reduce) tr(plateIcon, 0, -120, 1, Math.sin(t * 1.4) * 5);
    op(goodCol, P(t, mid('plate', 0.16), 0.25, pop));
    op(badCol, P(t, mid('plate', 0.50), 0.25, pop));

    qPills.forEach((p, i) => op(p, P(t, mid('quantifiers', 0.08 + i * 0.12), 0.22, pop)));
    op(advBox, P(t, mid('quantifiers', 0.62), 0.25, pop));

    op(adjPos, P(t, mid('adjectives', 0.08), 0.24, pop));
    op(adjNeg, P(t, mid('adjectives', 0.28), 0.24, pop));
    op(enLugar, P(t, mid('adjectives', 0.54), 0.24, pop));
    op(nutBar, P(t, mid('adjectives', 0.74), 0.24, pop));

    op(medLeft, P(t, mid('mediterranean', 0.08), 0.25, pop));
    op(medRight, P(t, mid('mediterranean', 0.52), 0.25, pop));
  };
});
