/* Scene 1: Destinations, transport & companions (destinations).
   Showpieces: Custom 4-Slot Holiday Sentence Blueprint (¿Cuándo? · ¿Adónde? · ¿Cómo? · ¿Con quién?)
   with live a + el → al fusion bar, Transport (en vs a pie/a caballo) badge grid,
   Spain Real-World Culture Board (AVE high-speed train, un puente, Camino de Santiago),
   and Worked Examples from guide.ts. */
scene('destinations', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9');

  /* 1. Discovery: Four Sentences Comparison ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT TWO HIDDEN GRAMMAR RULES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const discRows = [
    ['1.', 'Voy **a** España **en** avión.', 'country = bare a', ES9.sky],
    ['2.', 'Voy **a la** playa **en** coche.', 'fem. place = a la', ES9.teal],
    ['3.', 'Voy **al** campo **en** tren.', 'a + el → al !', ES9.good],
    ['4.', 'Voy **a la** montaña **a** pie.', 'a pie (NOT en!)', ES9.accent2],
  ].map(([num, sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -112 + i * 74);
    E('rect', { x: -324, y: -28, width: 648, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, num, { size: 22, weight: 800, fill: col });
    T(r, -262, 7, sp, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, note, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const discQ = G(discG); tr(discQ, 0, 184);
  E('rect', { x: -324, y: -26, width: 648, height: 52, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, discQ);
  T(discQ, 0, 7, 'Why **a → al** in #3, and why **a pie** (no **en**) in #4?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece: 4-Slot Holiday Sentence Blueprint ('blueprint') */
  const bpG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -196, 'THE 4-SLOT HOLIDAY SENTENCE BLUEPRINT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const slots = [
    { x: -258, hd: '1. ¿CUÁNDO?', sub: 'When?', col: ES9.sky, items: ['Normalmente', 'En verano', 'En Semana Santa', 'Todos los años'], foot: 'lowercase!' },
    { x: -86,  hd: '2. ¿ADÓNDE?', sub: 'Where to?', col: ES9.good, items: ['a España', 'a la costa', 'al campo', 'al extranjero'], foot: 'a + el = al' },
    { x: 86,   hd: '3. ¿CÓMO?',   sub: 'How?', col: ES9.accent2, items: ['en avión', 'en tren', 'en barco', 'a pie (NOT en!)'], foot: 'no el/la!' },
    { x: 258,  hd: '4. ¿CON QUIÉN?', sub: 'With whom?', col: ES9.violet, items: ['con mi familia', 'con mis padres', 'con mis amigos', 'con el colegio'], foot: 'mi / mis' },
  ].map(s => {
    const c = G(bpG); tr(c, s.x, -20);
    E('rect', { x: -80, y: -146, width: 160, height: 292, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: s.col, 'stroke-width': 3 }, c);
    T(c, 0, -112, s.hd, { size: 17, weight: 800, anchor: 'middle', fill: s.col });
    T(c, 0, -88, s.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -66, y1: -76, x2: 66, y2: -76, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, c);
    s.items.forEach((it, k) => T(c, 0, -40 + k * 38, it, { size: 16, weight: 700, anchor: 'middle', fill: k === 3 && s.x === 86 ? '#FCA5A5' : '#FFFFFF', font: FB }));
    E('rect', { x: -68, y: 102, width: 136, height: 32, rx: 8, fill: 'rgba(0,0,0,0.35)' }, c);
    T(c, 0, 123, s.foot, { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return c;
  });

  const sampleBar = G(bpG); tr(sampleBar, 0, 182);
  E('rect', { x: -338, y: -32, width: 676, height: 64, rx: 14, fill: 'rgba(245,183,49,0.20)', stroke: ES9.gold, 'stroke-width': 3 }, sampleBar);
  T(sampleBar, 0, 8, '**En verano**, voy de vacaciones **al extranjero** **en avión** **con mi familia**.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Destinations Contraction Matrix ('places') */
  const plG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, plG);
  T(plG, 0, -190, 'DESTINATIONS: IR DE VACACIONES A…', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const plRows = [
    ['Bare a', 'Countries & cities: **a España, a Grecia, a Italia, a Japón**', ES9.sky],
    ['a la', 'Feminine: **a la costa, a la playa, a la montaña, a la isla**', ES9.teal],
    ['a + el → al', 'Masculine sg.: **al campo, al extranjero, al norte**', ES9.good],
    ['a los / a las', 'Plurals: **a las Islas Baleares, a los Pirineos, a los EE. UU.**', ES9.violet],
  ].map(([tag, desc, col], i) => {
    const r = G(plG); tr(r, 0, -110 + i * 78);
    E('rect', { x: -324, y: -30, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -312, y: -19, width: 126, height: 38, rx: 9, fill: 'rgba(0,0,0,0.4)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -249, 6, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(r, -174, 6, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });
  const fuseBar = G(plG); tr(fuseBar, 0, 186);
  E('rect', { x: -324, y: -26, width: 648, height: 52, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: ES9.good, 'stroke-width': 2.5 }, fuseBar);
  T(fuseBar, 0, 7, 'Vowel clash smoothly fuses: **a + el → al** (NEVER write **a el**!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Transport Grid: en vs a pie ('transport') */
  const trG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, trG);
  T(trG, 0, -190, 'TRANSPORT: EN (VEHICLES) vs A (ON FOOT)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vehicles = [
    ['en avión', 'by plane'], ['en tren', 'by train'],
    ['en barco / ferri', 'by boat / ferry'], ['en coche', 'by car'],
    ['en autocar', 'by coach (vs autobús)'], ['en metro / bici', 'by underground / bike'],
  ];
  const vTiles = vehicles.map(([sp, en], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const tG = G(trG); tr(tG, col === 0 ? -166 : 166, -112 + row * 74);
    E('rect', { x: -154, y: -28, width: 308, height: 58, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 2.5 }, tG);
    T(tG, -138, 2, sp, { size: 21, weight: 800, fill: '#FFE45C' });
    T(tG, -138, 22, en, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    return tG;
  });
  T(trG, 0, 96, 'Drop **el / la** after **en** (**en avión**, NOT **en el avión** = inside that plane)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  const pieBox = G(trG); tr(pieBox, 0, 168);
  E('rect', { x: -322, y: -40, width: 644, height: 80, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: ES9.bad, 'stroke-width': 3 }, pieBox);
  T(pieBox, 0, -6, 'FAMOUS EXCEPTIONS — USE **A**:', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pieBox, 0, 24, '**a pie** (on foot)  ·  **a caballo** (on horseback)  —  NEVER **en pie**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Companions & Lowercase Seasons ('companions') */
  const compCard = es9Card(d.fg,
    '**COMPANIONS (CON) & TIME MARKERS**\nSingular **mi**: **con mi familia · con mi mejor amigo/a**\nPlural **mis**: **con mis padres · con mis amigos**\nOther: **con el colegio · solo / sola**\n\n**LOWERCASE SEASONS & MONTHS!**\n**normalmente · todos los años · cada verano**\n**en verano · en invierno · en agosto · en Semana Santa**',
    { w: 705, size: 23, tab: 'SLOTS 1 & 4', tabCol: '#9F1239', stroke: ES9.rose, boldFill: '#FFE45C' });

  /* 6. Real-World Spain Culture Board ('culture') */
  const cultG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -184, 'REAL-WORLD SPAIN — HOLIDAY TRAVEL', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRows = [
    ['AVE HIGH-SPEED TRAINS', 'Europe’s longest high-speed rail network — Madrid to Barcelona or Seville in ~2.5 hrs (**rápido y ecológico**)!', ES9.sky],
    ['UN PUENTE & SEMANA SANTA', 'Public holiday on Tue/Thu? Families bridge it for **un puente** (long weekend) **a la costa** or **al pueblo**!', ES9.gold],
    ['EL CAMINO DE SANTIAGO', 'Hundreds of thousands walk **a pie** (or **en bicicleta**) across northern Spain to Santiago de Compostela!', ES9.good],
  ].map(([hd, bd, col], i) => {
    const r = G(cultG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -324, y: -46, width: 648, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -14, hd, { size: 20, weight: 800, fill: col });
    const lns = es9Wrap(bd, 18, 608, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 14 + k * 24, ln, { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 7. Worked Examples ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED EXAMPLES — 4-SLOT BLUEPRINT**\n**1.** Countryside by train with friends:\n**Normalmente en verano voy de vacaciones al campo en tren con mis amigos.**\n\n**2.** Coast by coach with family:\n**En verano voy a la costa en autocar con mi familia.**\n\n**3.** Gap-fill: **vamos al extranjero en barco, pero nos movemos a pie.**',
    { w: 710, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('blueprint') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('places') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('transport') - 0.05, { conf: 'plaza', cast: { plaza: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('companions') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(bpG, at('blueprint') + 0.06, end('blueprint') + 0.2, 780, 385);
  d.pop(plG, at('places') + 0.06, end('places') + 0.2, 775, 385);
  d.pop(trG, at('transport') + 0.06, end('transport') + 0.2, 775, 385);
  d.pop(compCard, at('companions') + 0.06, end('companions') + 0.2, 775, 375);
  d.pop(cultG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    discRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    op(discQ, P(t, mid('discovery', 0.68), 0.22, pop));
    slots.forEach((s, i) => op(s, P(t, mid('blueprint', 0.06 + i * 0.14), 0.24, pop)));
    op(sampleBar, P(t, mid('blueprint', 0.65), 0.24, pop));
    plRows.forEach((r, i) => op(r, P(t, mid('places', 0.05 + i * 0.14), 0.20, pop)));
    op(fuseBar, P(t, mid('places', 0.62), 0.22, pop));
    vTiles.forEach((v, i) => op(v, P(t, mid('transport', 0.06 + i * 0.09), 0.20, pop)));
    op(pieBox, P(t, mid('transport', 0.62), 0.25, pop));
    cRows.forEach((r, i) => op(r, P(t, mid('culture', 0.06 + i * 0.26), 0.25, pop)));
  };
});
