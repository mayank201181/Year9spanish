/* Scene 2: Accommodation, rooms & alojarse (accommodation).
   Reflexive alojarse discovery (me alojé vs voy a alojarme + en not a), 7 Accommodation Types
   spectrum, Paradores & Turismo Rural culture card, Rooms/Views/Board + habitación→habitaciones
   accent-drop animation, 10 Facilities dashboard, Alojarse 4-tense strip, and Worked Examples 1 & 2. */
scene('accommodation', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('lucas'); d.who('tense9');

  /* 1. Showpiece: Reflexive alojarse Pronoun Placement ('discovery') */
  const aljG = hpPanel(d.fg, 718, 456, ES9.teal);
  T(aljG, 0, -184, 'REFLEXIVE VERB: ALOJARSE (TO STAY)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const a1 = G(aljG); tr(a1, 0, -90);
  E('rect', { x: -326, y: -44, width: 652, height: 88, rx: 14, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 3 }, a1);
  T(a1, -302, -10, '1. BEFORE CONJUGATED VERB (Preterite / Present):', { size: 15, weight: 800, fill: '#38BDF8', font: FB });
  T(a1, -302, 24, '**Me** alojé **en** un hotel de cinco estrellas con piscina climatizada.', { size: 18.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const a2 = G(aljG); tr(a2, 0, 22);
  E('rect', { x: -326, y: -44, width: 652, height: 88, rx: 14, fill: '#1C2A4A', stroke: ES9.good, 'stroke-width': 3 }, a2);
  T(a2, -302, -10, '2. ATTACHED TO INFINITIVE (after voy a / me gustaría):', { size: 15, weight: 800, fill: '#56D69B', font: FB });
  T(a2, -302, 24, 'El año que viene voy a alojar**me** **en** una casa rural. (or **me** voy a alojar)', { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 98, width: 652, height: 98, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.8 }, aljG);
  T(aljG, 0, 134, 'PREPOSITION RULE: **alojarse EN** (location) vs **ir A** (movement)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(aljG, 0, 170, '✓ Me alojé **en** un hotel   ·   ✓ Fui **al** hotel   ·   ✗ Alojé en un hotel', { size: 18.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB });

  /* 2. 7 Accommodation Types Spectrum ('types') */
  const typG = hpPanel(d.fg, 722, 470, ES9.gold);
  T(typG, 0, -192, 'EL ALOJAMIENTO · 7 ACCOMMODATION TYPES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const top4 = [
    [-246, -68, 'un camping', 'barato · al aire libre', 'tienda de campaña', ES9.good, 'tent'],
    [-82,  -68, 'albergue juvenil', 'youth hostel', 'económico', ES9.violet, 'hostel'],
    [82,   -68, 'una casa rural', 'rural cottage', 'tranquila', ES9.gold, 'cottage'],
    [246,  -68, 'hotel 5★ / 3★', 'luxury / mid-range', 'lujoso · caro', ES9.sky, 'hotel5'],
  ].map(([cx, cy, t1, t2, t3, col, ic]) => {
    const cg = G(typG); tr(cg, cx, cy);
    E('rect', { x: -76, y: -88, width: 152, height: 176, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, cg);
    const ico = hpIcon(cg, ic, 0.72); tr(ico, 0, -40, 0.72);
    T(cg, 0, 18, t1, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cg, 0, 44, t2, { size: 13.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 68, t3, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return cg;
  });
  const bot2 = [
    [-168, 126, 'un apartamento turístico', 'holiday flat · cómodo, práctico', ES9.teal],
    [168,  126, 'un parador', 'historic Spanish state-run castle hotel!', ES9.rose],
  ].map(([cx, cy, t1, t2, col]) => {
    const cg = G(typG); tr(cg, cx, cy);
    E('rect', { x: -158, y: -50, width: 316, height: 100, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -8, t1, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, 0, 24, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });

  /* 3. Real Spain: Paradores & Turismo Rural ('culture') */
  const culCmp = es9Compare(d.fg,
    { title: '🏰 LOS PARADORES', col: ES9.gold, body: 'Nearly **100** state-owned luxury hotels across Spain.\n\nHoused inside medieval **castles**, Renaissance **palaces**, and former **monasteries** — sleep inside a real **castillo**!' },
    { title: '🏡 TURISMO RURAL', col: ES9.good, body: '**Asturias, Galicia & Cantabria** in northern Spain.\n\nTraditional stone farmhouses converted into cosy **casas rurales** surrounded by green mountains and trails!' },
    { w: 720 });

  /* 4. Rooms, Views, Accent Drop & Board Options ('roomsboard') */
  const rbG = hpPanel(d.fg, 722, 474, ES9.rose);
  T(rbG, 0, -196, 'ROOMS, VIEWS, ACCENT DROP & BOARD OPTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Rooms + Views
  E('rect', { x: -336, y: -164, width: 328, height: 248, rx: 14, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 2.8 }, rbG);
  T(rbG, -172, -132, 'HABITACIONES (FEMININE!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [
    ['**individual**', 'single room'],
    ['**doble**', 'dos camas / matrimonio'],
    ['**familiar**', 'para cuatro personas'],
    ['vistas **al mar**', 'a + el = al!'],
    ['vistas **a la montaña**', 'mountain views'],
    ['**balcón / baño propio**', 'ducha / bañera'],
  ].forEach(([l, r], i) => {
    const y = -94 + i * 32;
    T(rbG, -318, y, l, { size: 15.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(rbG, -22, y, r, { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // Right: Board Types
  E('rect', { x: 8, y: -164, width: 328, height: 248, rx: 14, fill: '#1C2A4A', stroke: ES9.good, 'stroke-width': 2.8 }, rbG);
  T(rbG, 172, -132, 'BOARD OPTIONS (RÉGIMEN)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    ['alojamiento y desayuno', 'B&B (breakfast only)', ES9.sky],
    ['media pensión', 'Half board (2 meals)', ES9.gold],
    ['pensión completa', 'Full board (all 3 meals)', ES9.good],
  ].forEach(([es, en, col], i) => {
    const b = G(rbG); tr(b, 172, -76 + i * 68);
    E('rect', { x: -148, y: -26, width: 296, height: 54, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, b);
    T(b, 0, -2, es, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 19, en, { size: 14, weight: 700, anchor: 'middle', fill: col, font: FB });
  });

  // Bottom: Accent Drop Rule
  const accDrop = G(rbG); tr(accDrop, 0, 152);
  E('rect', { x: -336, y: -48, width: 672, height: 96, rx: 14, fill: 'rgba(244,63,94,0.18)', stroke: ES9.rose, 'stroke-width': 3 }, accDrop);
  T(accDrop, 0, -10, 'ACCENT-DROP RULE:  la habitaci**ó**n  →  las habitaci**o**nes ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(accDrop, 0, 26, 'Nouns in -ción (habitación, recepción) drop their accent in the plural — NEVER habitaciónes!', { size: 14, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 5. 10 Hotel Facilities Grid ('facilities') */
  const facG = hpPanel(d.fg, 720, 456, ES9.sky);
  T(facG, 0, -182, 'LAS INSTALACIONES · 10 HOTEL FACILITIES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const facs = [
    ['la piscina climatizada', 'heated swimming pool'], ['el wifi gratis', 'free Wi-Fi'],
    ['el aire acondicionado', 'air conditioning'], ['la calefacción', 'heating'],
    ['el gimnasio', 'gym'], ['el aparcamiento', 'car park'],
    ['el ascensor', 'lift / elevator'], ['la recepción', 'reception'],
    ['el restaurante', 'restaurant'], ['la terraza', 'terrace'],
  ];
  const facBoxes = facs.map(([es, en], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const b = G(facG); tr(b, col === 0 ? -168 : 168, -118 + row * 72);
    const strokeCol = [ES9.sky, ES9.good, ES9.gold, ES9.violet, ES9.rose][row];
    E('rect', { x: -156, y: -28, width: 312, height: 58, rx: 12, fill: '#1C2A4A', stroke: strokeCol, 'stroke-width': 2.4 }, b);
    T(b, -138, -2, es, { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
    T(b, -138, 20, en, { size: 14, weight: 700, fill: strokeCol, font: FB });
    return b;
  });

  /* 6. Alojarse 4-Tense Strip ('tenses') */
  const tnG = hpPanel(d.fg, 720, 456, ES9.violet);
  T(tnG, 0, -182, 'ALOJARSE ACROSS YEAR 9 TENSES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tnRows = [
    ['PRESENT', '**me alojo**, te alojas, se aloja, **nos alojamos**, os alojáis, se alojan', ES9.sky],
    ['PRETERITE', '**me alojé**, te alojaste, se alojó, **nos alojamos**, os alojasteis, se alojaron', ES9.gold],
    ['IMM. FUTURE', '**voy a alojarme** / **vamos a alojarnos**  (or **me voy a alojar**)', ES9.good],
    ['SIMPLE FUTURE', '**me alojaré** / **nos alojaremos**', ES9.rose],
  ].map(([tag, forms, col], i) => {
    const r = G(tnG); tr(r, 0, -104 + i * 88);
    E('rect', { x: -330, y: -34, width: 660, height: 70, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    E('rect', { x: -316, y: -20, width: 144, height: 42, rx: 9, fill: col, opacity: 0.22 }, r);
    T(r, -244, 7, tag, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(r, -154, 7, forms, { size: forms.length > 66 ? 15.5 : 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 7. Worked Examples ('worked') */
  const wkG = hpPanel(d.fg, 720, 456, ES9.good);
  T(wkG, 0, -182, 'WORKED PRACTICE: ACCOMMODATION & ALOJARSE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['EX 1 · PAST', '“Last summer we stayed in a rural cottage with a heated pool & free Wi-Fi.”', '**El verano pasado nos alojamos en una casa rural con piscina climatizada y wifi gratis.**', ES9.sky],
    ['YOUR TURN', '“I stayed in a youth hostel.” (alojarse preterite)', '**Me alojé en un albergue juvenil.**  (yo preterite accent -é!)', ES9.gold],
    ['EX 2 · FUTURE', '“Next year I am going to stay in a double room with sea views & half board.”', '**El año que viene voy a alojarme en una habitación doble con vistas al mar y media pensión.**', ES9.good],
  ].map(([tag, pr, ans, col], i) => {
    const r = G(wkG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -332, y: -48, width: 664, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -20, tag, { size: 14.5, weight: 800, fill: col, font: FB });
    T(r, -186, -20, pr, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -310, 20, ans, { size: ans.length > 78 ? 14.5 : 17, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('types') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'room', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('roomsboard') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('facilities') - 0.05, { set: 'stage', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tenses') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(aljG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(typG, at('types') + 0.06, end('types') + 0.2, 775, 390);
  d.pop(culCmp, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(rbG, at('roomsboard') + 0.06, end('roomsboard') + 0.2, 775, 390);
  d.pop(facG, at('facilities') + 0.06, end('facilities') + 0.2, 775, 385);
  d.pop(tnG, at('tenses') + 0.06, end('tenses') + 0.2, 775, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(a1, P(t, mid('discovery', 0.08), 0.26, pop));
    op(a2, P(t, mid('discovery', 0.35), 0.26, pop));
    top4.forEach((c, i) => op(c, P(t, mid('types', 0.05 + i * 0.11), 0.24, pop)));
    bot2.forEach((c, i) => op(c, P(t, mid('types', 0.48 + i * 0.12), 0.24, pop)));
    op(accDrop, P(t, mid('roomsboard', 0.45), 0.28, pop));
    facBoxes.forEach((b, i) => op(b, P(t, mid('facilities', 0.03 + i * 0.06), 0.22, pop)));
    tnRows.forEach((r, i) => op(r, P(t, mid('tenses', 0.08 + i * 0.20), 0.24, pop)));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.06 + i * 0.28), 0.25, pop)));
  };
});
