/* Scene 3: Sport, sleep & mental wellbeing (wellbeing).
   Showpieces: Two-Quote Discovery, Animated Tilting Mind-Body Wellbeing Balance Scale,
   Double-Me & Ayudar A Magnet Board, Animated 6-Rung Frequency Gauge (nunca → todos los días),
   Boot Reflexives & Jugar al vs Hacer Sports Matrix, El Paseo & Polideportivos Cultural Board,
   and Worked Examples from guide.ts. */
scene('wellbeing', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('tense9'); d.who('lucas');

  /* 1. Discovery: Two Contrasting Student Quotes ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'DISCOVERY: SPORT, SLEEP & SCREENS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const q1Box = G(discG); tr(q1Box, 0, -108);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: ES9.good, 'stroke-width': 3 }, q1Box);
  T(q1Box, -304, -14, '✓ ACTIVE ROUTINE', { size: 14, weight: 800, fill: ES9.good });
  T(q1Box, -304, 14, 'Juego al tenis **tres veces a la semana** porque **me ayuda a relajarme**\ny **reduce el estrés**.', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 23 });

  const q2Box = G(discG); tr(q2Box, 0, 2);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: ES9.bad, 'stroke-width': 3 }, q2Box);
  T(q2Box, -304, -14, '✗ SCREEN-TIME TRAP', { size: 14, weight: 800, fill: ES9.bad });
  T(q2Box, -304, 14, 'Sin embargo, **a menudo me acuesto** tarde porque paso **demasiado**\n**tiempo delante de la pantalla**.', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 23 });

  const dPills = [
    ['a la semana', 'Use a la / al, NOT en!', ES9.sky, -218],
    ['me acuesto', 'Reflexive + o→ue boot!', ES9.gold, 0],
    ['ayuda a', 'Mandatory a + infinitive!', ES9.good, 218],
  ].map(([hd, bd, col, x]) => {
    const b = G(discG); tr(b, x, 134);
    E('rect', { x: -98, y: -50, width: 196, height: 100, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -12, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 20, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return b;
  });

  /* 2. Showpiece: Animated Mind-Body Wellbeing Balance Scale ('scale') */
  const scaleG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -196, 'DEPORTE, SUEÑO Y BIENESTAR MENTAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated balance scale fulcrum & beam at top
  const fulcrum = G(scaleG); tr(fulcrum, 0, -112);
  E('polygon', { points: '0,-18 -20,22 20,22', fill: ES9.gold, stroke: '#0F172A', 'stroke-width': 2.5 }, fulcrum);
  const beam = G(fulcrum);
  E('line', { x1: -130, y1: -14, x2: 130, y2: -14, stroke: '#F8FAFC', 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: -130, cy: -14, r: 14, fill: ES9.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, beam);
  E('circle', { cx: 130, cy: -14, r: 14, fill: ES9.bad, stroke: '#FFFFFF', 'stroke-width': 2.5 }, beam);
  T(fulcrum, -162, -8, 'ACTIVE', { size: 16, weight: 800, anchor: 'end', fill: ES9.good });
  T(fulcrum, 162, -8, 'SEDENTARY', { size: 16, weight: 800, anchor: 'start', fill: ES9.bad });

  const actCard = G(scaleG); tr(actCard, -170, 84);
  E('rect', { x: -162, y: -124, width: 324, height: 256, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: ES9.good, 'stroke-width': 3 }, actCard);
  T(actCard, 0, -90, '✓ ACTIVE BENEFITS', { size: 18, weight: 800, anchor: 'middle', fill: ES9.good });
  [
    '• **me ayuda a relajarme**',
    '• **reduce el estrés y la ansiedad**',
    '• **me da energía**',
    '• **mejora el sueño**',
    '• **despeja la mente** (clears mind)',
    '• **fortalece el corazón** (heart)',
  ].forEach((ln, i) => T(actCard, -146, -50 + i * 32, ln, { size: 15, weight: 700, fill: '#F1F5F9', boldFill: '#56D69B', font: FB }));

  const sedCard = G(scaleG); tr(sedCard, 170, 84);
  E('rect', { x: -162, y: -124, width: 324, height: 256, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: ES9.bad, 'stroke-width': 3 }, sedCard);
  T(sedCard, 0, -90, '✗ SEDENTARY DRAWBACKS', { size: 18, weight: 800, anchor: 'middle', fill: ES9.bad });
  [
    '• **demasiado tiempo** (masc.!)',
    '  **delante de la pantalla**',
    '• **acostarse tarde**',
    '• **no descansar lo suficiente**',
    '• **vida sedentaria** → provoca',
    '  **cansancio y falta de concentración**',
  ].forEach((ln, i) => T(sedCard, -146, -50 + i * 32, ln, { size: 14.5, weight: 700, fill: '#F1F5F9', boldFill: '#FCA5A5', font: FB }));

  /* 3. Ayudar + a & Double-Me Spotlight ('ayudar') */
  const ayuG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, ayuG);
  T(ayuG, 0, -190, 'WHY TWO "ME"s + MANDATORY "A"?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sentRow = G(ayuG); tr(sentRow, 0, -96);
  E('rect', { x: -324, y: -40, width: 648, height: 80, rx: 16, fill: 'rgba(255,255,255,0.08)', stroke: ES9.gold, 'stroke-width': 3 }, sentRow);
  T(sentRow, 0, 10, 'El deporte  **me**  ayuda  **a**  relajar**me**.', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  const ayuBoxes = [
    ['1st ME', 'Object of ayudar:\n“helps **me**”', ES9.sky, -218],
    ['PREPOSITION A', 'ALWAYS after ayudar!\n(ayuda **a** desconectarme)', ES9.good, 0],
    ['2nd -ME', 'Reflexive relajarse:\n“relax **myself**”', ES9.accent2, 218],
  ].map(([hd, bd, col, x]) => {
    const b = G(ayuG); tr(b, x, 36);
    E('rect', { x: -98, y: -62, width: 196, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -28, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 12, bd, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });
    return b;
  });

  const ayuWarn = G(ayuG); tr(ayuWarn, 0, 166);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: ES9.bad, 'stroke-width': 3 }, ayuWarn);
  T(ayuWarn, 0, 8, '✗ El deporte me ayuda relajarme   →   ✓ **El deporte me ayuda a relajarme.**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Showpiece: Animated Frequency Scale ('frequency') */
  const freqG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, freqG);
  T(freqG, 0, -190, 'FREQUENCY SCALE (LOW → HIGH)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fMeter = meter(freqG, { w: 600, h: 24, color: ES9.good, track: '#1E293B' });
  tr(fMeter, -300, -142);

  const fSteps = [
    ['0%', '**nunca**', 'never', ES9.bad],
    ['15%', '**casi nunca / rara vez**', 'almost never / rarely', '#FB923C'],
    ['35%', '**de vez en cuando**', 'from time to time', ES9.gold],
    ['65%', '**a menudo / regularmente**', 'often / regularly', ES9.sky],
    ['80%', '**tres veces a la semana**', 'three times a week', ES9.teal],
    ['100%', '**todos los días / a diario**', 'every day / daily', ES9.good],
  ].map(([pct, sp, en, col], i) => {
    const r = G(freqG); tr(r, 0, -82 + i * 44);
    E('rect', { x: -316, y: -18, width: 632, height: 38, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -296, 6, pct, { size: 15, weight: 800, fill: col });
    T(r, -220, 6, sp, { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 300, 6, en, { size: 15.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  const freqRule = G(freqG); tr(freqRule, 0, 192);
  E('rect', { x: -316, y: -24, width: 632, height: 48, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, freqRule);
  T(freqRule, 0, 7, 'RULE: **[number] veces a la semana / al día / al mes** — NEVER **en**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Boot Reflexives & Jugar al vs Hacer ('verbs') */
  const verbG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, verbG);
  T(verbG, 0, -190, 'ROUTINE REFLEXIVES & SPORTS VERBS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vLeft = G(verbG); tr(vLeft, -166, 20);
  E('rect', { x: -156, y: -170, width: 312, height: 344, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: ES9.violet, 'stroke-width': 3 }, vLeft);
  T(vLeft, 0, -134, 'REFLEXIVE ROUTINE (YO)', { size: 17.5, weight: 800, anchor: 'middle', fill: ES9.violet });
  [
    '• **me levanto** temprano',
    '• **me acuesto** tarde (o→ue!)',
    '• **me relajo** escuchando música',
    '• **me siento** con energía (e→ie!)',
    '• **me desconecto** del móvil',
  ].forEach((ln, i) => T(vLeft, -140, -86 + i * 48, ln, { size: 15.5, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB }));

  const vRight = G(verbG); tr(vRight, 166, 20);
  E('rect', { x: -156, y: -170, width: 312, height: 344, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, vRight);
  T(vRight, 0, -134, 'JUGAR AL vs HACER', { size: 18, weight: 800, anchor: 'middle', fill: ES9.sky });
  E('rect', { x: -138, y: -108, width: 276, height: 112, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: ES9.good, 'stroke-width': 2 }, vRight);
  T(vRight, 0, -80, '**JUGAR A** + article (ball / team)', { size: 15, weight: 800, anchor: 'middle', fill: ES9.good, font: FB });
  T(vRight, 0, -50, '**juego** (u→ue) **al fútbol / al tenis**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vRight, 0, -22, '**al baloncesto / a la petanca**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -138, y: 20, width: 276, height: 134, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: ES9.gold, 'stroke-width': 2 }, vRight);
  T(vRight, 0, 48, '**HACER** (individual, no article)', { size: 15, weight: 800, anchor: 'middle', fill: ES9.gold, font: FB });
  T(vRight, 0, 78, '**hago** (yo-go) **natación / ciclismo**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vRight, 0, 106, '**atletismo / yoga**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vRight, 0, 136, '+ yo-go **salir**: **salgo a correr**!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  /* 6. Real-World Culture: El Paseo & Polideportivos ('culture') */
  const cultG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -190, 'SPANISH ACTIVE CULTURE: EL PASEO & SPORT', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pasBox = G(cultG); tr(pasBox, -166, 20);
  E('rect', { x: -156, y: -168, width: 312, height: 340, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 3 }, pasBox);
  E('circle', { cx: 0, cy: -108, r: 34, fill: ball('#FDE047', '#EA580C') }, pasBox);
  E('rect', { x: -64, y: -88, width: 128, height: 22, rx: 6, fill: '#92400E' }, pasBox);
  T(pasBox, 0, -34, 'EL PASEO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pasBox, 0, 2, 'Spain’s relaxed evening stroll\nalong pedestrian plazas!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  T(pasBox, 0, 74, '• Light daily exercise\n• Social connection with family\n• Natural stress relief!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 26 });

  const poliBox = G(cultG); tr(poliBox, 166, 20);
  E('rect', { x: -156, y: -168, width: 312, height: 340, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, poliBox);
  // Padel / tennis racket icon
  E('ellipse', { cx: 0, cy: -116, rx: 24, ry: 30, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, poliBox);
  E('rect', { x: -5, y: -86, width: 10, height: 28, rx: 4, fill: '#F59E0B' }, poliBox);
  T(poliBox, 0, -34, 'POLIDEPORTIVOS', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(poliBox, 0, 2, 'Public municipal sports centres\nfound across Spanish towns!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  T(poliBox, 0, 74, '• Affordable **natación** & athletics\n• Basketball courts\n• **Padel** (fastest-growing racket sport!)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 26 });

  /* 7 & 8. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — MENTAL WELLBEING & SCREENS**\n**1.** “I go out for a run 3 times a week because it helps me relax and reduces stress.”\n**Salgo a correr tres veces a la semana porque me ayuda a relajarme y reduce el estrés.**\n\n**2.** “I often go to bed late because I spend too much time in front of the screen.”\n**A menudo me acuesto tarde porque paso demasiado tiempo delante de la pantalla.**',
    { w: 710, size: 20, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — JUGAR AL vs HACER**\nGap-fill: **Los martes ______ ______ tenis y los jueves ______ natación.**\n• Tennis = ball / racket sport → **juego** (u→ue) + **al** (**juego al tenis**)\n• Swimming = individual activity → **hago** (yo-go) + no article (**hago natación**)\n\n**ANSWER:** **Los martes juego al tenis y los jueves hago natación.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ayudar') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('frequency') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(scaleG, at('scale') + 0.06, end('scale') + 0.2, 775, 385);
  d.pop(ayuG, at('ayudar') + 0.06, end('ayudar') + 0.2, 775, 385);
  d.pop(freqG, at('frequency') + 0.06, end('frequency') + 0.2, 775, 385);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 775, 385);
  d.pop(cultG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(q1Box, P(t, mid('discovery', 0.05), 0.22, pop));
    op(q2Box, P(t, mid('discovery', 0.34), 0.22, pop));
    dPills.forEach((b, i) => op(b, P(t, mid('discovery', 0.62 + i * 0.11), 0.22, pop)));

    // Tilt balance scale gently towards healthy active side, then sway slightly
    const scP = P(t, at('scale'), 1.2, ease);
    const tilt = lerp(10, -8, scP) + (S.reduce ? 0 : Math.sin(t * 1.8) * 2.5);
    tr(beam, 0, 0, 1, tilt);
    op(actCard, P(t, mid('scale', 0.12), 0.25, pop));
    op(sedCard, P(t, mid('scale', 0.52), 0.25, pop));

    op(sentRow, P(t, mid('ayudar', 0.05), 0.22, pop));
    ayuBoxes.forEach((b, i) => op(b, P(t, mid('ayudar', 0.22 + i * 0.18), 0.22, pop)));
    op(ayuWarn, P(t, mid('ayudar', 0.78), 0.24, pop));

    const fp = P(t, mid('frequency', 0.05), Math.max(1.5, (end('frequency') - at('frequency')) * 0.72), linear);
    fMeter.set(fp);
    fSteps.forEach((r, i) => op(r, P(t, mid('frequency', 0.06 + i * 0.11), 0.20, pop)));
    op(freqRule, P(t, mid('frequency', 0.78), 0.24, pop));

    op(vLeft, P(t, mid('verbs', 0.06), 0.24, pop));
    op(vRight, P(t, mid('verbs', 0.44), 0.24, pop));

    op(pasBox, P(t, mid('culture', 0.08), 0.25, pop));
    op(poliBox, P(t, mid('culture', 0.52), 0.25, pop));
  };
});
