/* Scene 2: Tener, estar & recent injuries (symptoms).
   3-Bucket Patient Triage Discovery, TENER + Symptom Nouns, ESTAR + Agreeing Adjectives,
   Showpiece Constipado False-Friend Comedy Alert, Reflexive Perfect Recent Injuries (ROTO & HECHO),
   and Worked Examples 1 & 2. */
scene('symptoms', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza'); d.who('lucas');

  /* 1. 3-Bucket Patient Triage Discovery ('discovery') */
  const triG = hlPanel(d.fg, 724, 464, ES9.gold);
  T(triG, 0, -186, 'CHOOSE THE RIGHT HEALTH VERB: 3 BUCKETS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [
    [-224, '1. TENER + Noun', 'Fixed noun (no gender!)', ['• tengo fiebre', '• tengo tos', '• tengo gripe', '• tengo náuseas'], '✓ no un / una!', ES9.sky],
    [0,    '2. ESTAR + Adj.', 'Agrees: -o / -a / -os / -as', ['• estoy resfriado/a', '• estoy mareado/a', '• estoy cansado/a', '• estoy enfermo/a'], '✓ match patient!', ES9.good],
    [224,  '3. ME HE + Part.', 'Recent injury + el / la', ['• me he roto el brazo', '• me he torcido el tobillo', '• me he cortado el dedo', '• me he hecho daño'], '★ roto & hecho!', ES9.rose],
  ].map(([cx, hd, sub, lines, foot, col]) => {
    const cg = G(triG); tr(cg, cx, 18);
    E('rect', { x: -106, y: -168, width: 212, height: 344, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -138, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -112, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    lines.forEach((ln, k) => T(cg, -94, -68 + k * 46, ln, { size: ln.length > 20 ? 14 : 15.5, weight: 800, fill: '#FFFFFF', font: FB }));
    E('rect', { x: -94, y: 122, width: 188, height: 36, rx: 9, fill: col, opacity: 0.22 }, cg);
    T(cg, 0, 146, foot, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    return cg;
  });

  /* 2. TENER + Symptom Nouns ('tener') */
  const tenG = hlPanel(d.fg, 720, 468, ES9.sky);
  T(tenG, 0, -190, 'TENER TAKES THINGS (NOUNS) · ZERO GENDER CHANGE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tenRows = [
    ['Core illnesses (NO un/una!)', '**tengo fiebre** (fever) · **tengo tos** (cough) · **tengo catarro / gripe**', ES9.sky],
    ['More symptom nouns', '**tengo náuseas** (sick) · **tengo escalofríos** (chills)', ES9.sky],
    ['Aches & allergies', '**tengo dolor de cabeza / garganta / muelas** · **alergia al polen / frutos secos**', ES9.gold],
    ['Countable injuries (KEEP un/una)', '**una quemadura** (burn) · **una herida** (cut) · **una insolación** · **un moratón**', ES9.good],
  ].map(([hd, body, col], i) => {
    const r = G(tenG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -334, y: -39, width: 668, height: 80, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -312, -12, hd, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -312, 20, body, { size: body.length > 74 ? 14.5 : 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 3. ESTAR + Condition Adjectives ('estar') */
  const estG = hlPanel(d.fg, 720, 466, ES9.good);
  T(estG, 0, -188, 'ESTAR TAKES STATES (ADJECTIVES) · MUST AGREE!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -332, y: -158, width: 664, height: 54, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2.5 }, estG);
  T(estG, 0, -124, 'Temporary physical condition = **ESTAR** (PLACE, never ser!) · **-o → -a** (fem.) · **-s** (pl.)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const adjPairs = [
    ['**estoy resfriado / a**', 'I have a cold'],
    ['**estoy cansado / a**', 'I am tired'],
    ['**estoy mareado / a**', 'I feel dizzy'],
    ['**estoy enfermo / a**', 'I am ill'],
    ['**estoy pálido / a**', 'I look pale'],
    ['**estoy agotado / a**', 'I am exhausted'],
  ];
  const adjCells = adjPairs.map(([es, en], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const cg = G(estG); tr(cg, col === 0 ? -168 : 168, -56 + row * 68);
    E('rect', { x: -158, y: -26, width: 316, height: 54, rx: 11, fill: '#1C2A4A', stroke: ES9.teal, 'stroke-width': 2.2 }, cg);
    T(cg, -142, 6, es, { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(cg, 142, 6, en, { size: 14.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return cg;
  });

  E('rect', { x: -332, y: 142, width: 664, height: 60, rx: 12, fill: '#111B33', stroke: ES9.gold, 'stroke-width': 2.5 }, estG);
  T(estG, 0, 178, 'Fixed adverbs NEVER change:  **Estoy mal** · **Estoy fatal** · **Estoy mejor**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Showpiece: Constipado False-Friend Comedy Card ('constipado') */
  const conG = hlPanel(d.fg, 712, 434, '#EF4444');
  T(conG, 0, -168, 'THE FAMOUS MADRID COMEDY FALSE FRIEND!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const conCmp = es9Compare(conG,
    { title: '✓ TRUE MEANING', body: '**Estoy constipado / constipada**\n= “I have a sniffly, blocked-up **head cold**!”\nEveryday polite Spanish!', col: ES9.good },
    { title: '✗ NOT CONSTIPATED', body: 'NEVER means “constipated”!\n(The Spanish word for constipated is **estreñido**.)', col: ES9.bad },
    { w: 660 });
  tr(conCmp, 0, 18);
  const ffStamp = es9Stamp(d.fg, 'FALSE FRIEND!', '#EF4444');

  /* 5. Reflexive Perfect Injuries ('injuries') */
  const injG = hlPanel(d.fg, 720, 474, ES9.rose);
  T(injG, 0, -196, 'RECENT INJURIES: REFLEXIVE PERFECT (ME HE…)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const injF = hlFormula(injG, 'ACTION JUST HAPPENED & STILL AFFECTS YOU NOW', [
    { role: 'REFLEXIVE', main: 'me / te / se', sub: 'myself…', col: ES9.sky, flex: 1, size: 17 },
    { role: 'HABER', main: 'he / has / ha', sub: 'have / has', col: ES9.gold, flex: 1, size: 17 },
    { role: 'PARTICIPLE', main: 'roto / torcido', sub: 'broken / twisted', col: ES9.rose, flex: 1.3, size: 16.5 },
    { role: 'ARTICLE + PART', main: 'el / la + part', sub: 'NEVER mi!', col: ES9.good, flex: 1.2, size: 16.5 },
  ], { w: 672, h: 126, stroke: ES9.rose });
  tr(injF, 0, -104);

  const injList = [
    ['**Me he roto** la pierna / el brazo / el dedo.', 'I have broken… (irreg. ROTO!)', ES9.rose],
    ['**Me he torcido** el tobillo / la muñeca.', 'I have twisted / sprained…', ES9.sky],
    ['**Me he cortado** el dedo. · **Me he quemado** la mano.', 'cut finger · burnt hand', ES9.gold],
    ['**Me he hecho daño** en la rodilla.', 'I have hurt… (irreg. HECHO!)', ES9.good],
  ].map(([es, en, col], i) => {
    const r = G(injG); tr(r, 0, -4 + i * 48);
    E('rect', { x: -332, y: -19, width: 664, height: 40, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2 }, r);
    T(r, -310, 7, es, { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, 310, 7, en, { size: 14, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });

  E('rect', { x: -332, y: 184, width: 664, height: 40, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, injG);
  T(injG, 0, 210, '★ IRREGULARS:  **ROTO** (never rompido!)  ·  **HECHO** (never hacido!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Examples 1 & 2 ('worked') */
  const wkG = hlPanel(d.fg, 720, 458, ES9.good);
  T(wkG, 0, -184, 'WORKED PRACTICE: TENER, ESTAR & INJURIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['EX 1 · LUCÍA', '“I have a fever, I feel dizzy, and I have sprained my ankle.”', '**Tengo fiebre, estoy mareada y me he torcido el tobillo.** (fem. -a!)', ES9.sky],
    ['YOUR TURN', '“I have broken my leg.”', '**Me he roto la pierna.**  (irregular ROTO + definite article la!)', ES9.rose],
    ['EX 2 · FIX', 'Fix “Soy enfermo y estoy fiebre” (for a boy):', '**Estoy enfermo y tengo fiebre.**  (state → estar; noun → tener!)', ES9.good],
  ].map(([tag, pr, ans, col], i) => {
    const r = G(wkG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -334, y: -48, width: 668, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -312, -20, tag, { size: 14.5, weight: 800, fill: col, font: FB });
    T(r, -172, -20, pr, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -312, 22, ans, { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tener') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('estar') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('constipado') - 0.05, { conf: 'plaza', cast: { plaza: { x: 245, y: 460, s: 1.00, mood: 'shock' } } })
    .shot(at('injuries') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(triG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(tenG, at('tener') + 0.06, end('tener') + 0.2, 775, 385);
  d.pop(estG, at('estar') + 0.06, end('estar') + 0.2, 775, 385);
  d.pop(conG, at('constipado') + 0.06, end('constipado') + 0.2, 775, 412);
  d.pop(injG, at('injuries') + 0.06, end('injuries') + 0.2, 775, 388);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    cols.forEach((c, i) => op(c, P(t, mid('discovery', 0.08 + i * 0.26), 0.26, pop)));
    tenRows.forEach((r, i) => op(r, P(t, mid('tener', 0.08 + i * 0.20), 0.24, pop)));
    adjCells.forEach((c, i) => op(c, P(t, mid('estar', 0.12 + i * 0.11), 0.22, pop)));
    const stOn = t >= mid('constipado', 0.35) && t <= end('constipado') + 0.2;
    op(ffStamp, stOn ? 1 : 0);
    if (stOn) { tr(ffStamp, 775, 160, 0.68); ffStamp.set(P(t, mid('constipado', 0.35), 0.38, linear)); }
    injList.forEach((r, i) => op(r, P(t, mid('injuries', 0.12 + i * 0.18), 0.24, pop)));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.06 + i * 0.28), 0.25, pop)));
  };
});
