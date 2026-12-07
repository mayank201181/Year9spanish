/* Scene 1: Places of interest & sightseeing (sightseeing).
   Seville brochure discovery, 14 Masculine/Feminine attractions grid, hay/había/va a haber
   (NEVER habían!), se puede + infinitive machine, preterite + al/del contraction fuses,
   Plaza Mayor culture + adjective placement, and Worked Examples 1 & 2. */
scene('sightseeing', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Seville Brochure Discovery ('discovery') */
  const sevG = hpPanel(d.fg, 718, 456, ES9.gold);
  T(sevG, 0, -184, 'SEVILLE BROCHURE: SPOT THE VERB TOOLS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cIco = hpIcon(sevG, 'cathedral', 0.85); tr(cIco, -268, -74, 0.85);
  E('rect', { x: -206, y: -136, width: 530, height: 158, rx: 16, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 3 }, sevG);
  T(sevG, -184, -98, '«En Sevilla **hay** una catedral enorme y', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sevG, -184, -66, '**se puede visitar** el alcázar. El verano pasado', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sevG, -184, -34, 'fui allí: **había** muchos turistas en la plaza', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(sevG, -184, -2, 'mayor, pero **visité** el museo y **subí** a la torre.»', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FB7185', font: FB });

  const sevChips = [
    [-216, 108, 'hay (NOW)', 'there is / are', ES9.gold],
    [0,    108, 'había (PAST)', 'there was / were', ES9.sky],
    [216,  108, 'se puede + INF', 'you can visit', ES9.good],
  ].map(([cx, cy, t1, t2, col]) => {
    const cg = G(sevG); tr(cg, cx, cy);
    E('rect', { x: -100, y: -44, width: 200, height: 88, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -8, t1, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 24, t2, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });

  /* 2. 14 Attractions Grid ('attractions') */
  const attG = hpPanel(d.fg, 720, 474, ES9.sky);
  T(attG, 0, -196, 'LUGARES DE INTERÉS · LEARN GENDER FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawCol = (cx, title, col, items) => {
    const cg = G(attG); tr(cg, cx, 16);
    E('rect', { x: -166, y: -186, width: 332, height: 372, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    E('rect', { x: -156, y: -176, width: 312, height: 38, rx: 9, fill: col, opacity: 0.22 }, cg);
    T(cg, 0, -150, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    items.forEach(([es, en], i) => {
      const y = -110 + i * 44;
      T(cg, -148, y, es, { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
      T(cg, 148, y, en, { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
      if (i < items.length - 1) E('line', { x1: -148, y1: y + 14, x2: 148, y2: y + 14, stroke: 'rgba(255,255,255,0.1)', 'stroke-width': 1.5 }, cg);
    });
    return cg;
  };
  const mCol = drawCol(-174, 'MASCULINE (el)', ES9.sky, [
    ['el castillo', 'castle'], ['el museo', 'museum'], ['el parque temático', 'theme park'],
    ['el mercado', 'market'], ['el estadio', 'stadium'], ['el acuario', 'aquarium'], ['el puerto deportivo', 'marina'],
  ]);
  const fCol = drawCol(174, 'FEMININE (la / las)', ES9.rose, [
    ['la catedral', 'cathedral'], ['la plaza mayor', 'main square'], ['la galería de arte', 'art gallery'],
    ['la torre', 'tower'], ['la iglesia', 'church'], ['las ruinas antiguas', 'ancient ruins'], ['las vistas panorámicas', 'views'],
  ]);

  /* 3. Showpiece: hay / había / va a haber + NO -n! ('hayhabia') */
  const hayG = hpPanel(d.fg, 718, 464, ES9.violet);
  T(hayG, 0, -186, 'WHAT EXISTS ACROSS 3 TENSES (HABER)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hPat = hpFormula(hayG, 'ONE FORM FOR SINGULAR & PLURAL', [
    { role: 'PRESENT', main: 'hay', sub: 'there is / are', col: ES9.gold, flex: 1 },
    { role: 'PAST BACKGROUND', main: 'había', sub: 'there was / were', col: ES9.sky, flex: 1.2 },
    { role: 'FUTURE', main: 'va a haber / habrá', sub: 'there will be', col: ES9.good, flex: 1.5, size: 18 },
  ], { w: 664, h: 136, stroke: ES9.violet });
  tr(hPat, 0, -82);

  E('rect', { x: -328, y: 8, width: 656, height: 82, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, hayG);
  T(hayG, -22, 42, '✗ En el centro habían muchas tiendas / museos.', { size: 20, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(hayG, 0, 72, 'NEVER add -n! Singular & plural stay identical: hay / había!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const hBadX = cross(hayG, 18, '#EF4444'); tr(hBadX, 294, 48);

  E('rect', { x: -328, y: 108, width: 656, height: 96, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: ES9.good, 'stroke-width': 3 }, hayG);
  T(hayG, -304, 144, '✓ En Barcelona **hay** muchos museos y una catedral famosa.', { size: 18.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hayG, -304, 180, '✓ En el centro **había** un mercado animado y muchas tiendas.', { size: 18.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. se puede + infinitive Machine ('sepuede') */
  const spG = hpPanel(d.fg, 718, 458, ES9.good);
  T(spG, 0, -184, 'RECOMMENDING: SE PUEDE + INFINITIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spPat = hpFormula(spG, 'NEVER CONJUGATE VERB 2!', [
    { role: 'IMPERSONAL', main: 'Se puede', sub: 'You / one can', col: ES9.gold, flex: 1 },
    { role: 'INFINITIVE (-ar/-er/-ir)', main: 'visitar / subir / comprar', sub: 'stays unchanged!', col: ES9.good, flex: 1.8, size: 18.5 },
  ], { w: 660, h: 130, stroke: ES9.good });
  tr(spPat, 0, -82);

  const spRows = [
    ['✓ Se puede **visitar** el castillo medieval.', ES9.sky],
    ['✓ Se puede **subir** a la torre para ver las vistas.', ES9.good],
    ['✓ Se puede **comprar** fruta fresca en el mercado.', ES9.gold],
    ['✗ NEGATIVE: **No se puede sacar** fotos dentro del museo.', ES9.rose],
  ].map(([txt, col], i) => {
    const r = G(spG); tr(r, 0, 26 + i * 48);
    E('rect', { x: -326, y: -19, width: 652, height: 39, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2 }, r);
    T(r, -304, 7, txt, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: col, font: FB });
    return r;
  });

  /* 5. Showpiece: Preterite Visits + al & del Contraction Fuses ('contractions') */
  const ctG = hpPanel(d.fg, 720, 464, ES9.gold);
  T(ctG, 0, -186, 'PRETERITE VISITS & MANDATORY CONTRACTIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkFuse = (cx, a, b, res, ex, col) => {
    const fg = G(ctG); tr(fg, cx, -82);
    E('rect', { x: -162, y: -62, width: 324, height: 124, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, fg);
    T(fg, 0, -20, `${a}  +  ${b}  →  **${res}**`, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(fg, 0, 24, ex, { size: 18, weight: 800, anchor: 'middle', fill: col, font: FB });
    return fg;
  };
  const fAl = mkFuse(-172, 'a', 'el', 'al', 'fui al parque temático', ES9.sky);
  const fDel = mkFuse(172, 'de', 'el', 'del', 'saqué fotos del castillo', ES9.good);

  E('rect', { x: -332, y: 2, width: 664, height: 198, rx: 16, fill: '#111B33', stroke: ES9.violet, 'stroke-width': 2.5 }, ctG);
  T(ctG, 0, 34, 'SHARP PRETERITE SIGHTSEEING VERBS', { size: 19, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  const pVerbs = [
    ['**visité** la catedral', 'I visited the cathedral'],
    ['**vi** las ruinas romanas', 'I saw the Roman ruins'],
    ['**subí** a la torre', 'I went up the tower'],
    ['**paseé** por la plaza mayor', 'I strolled (pasear) around the square'],
  ];
  pVerbs.forEach(([es, en], i) => {
    const y = 72 + i * 33;
    T(ctG, -304, y, '• ' + es, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(ctG, 304, y, en, { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  /* 6. Culture: La Plaza Mayor + Adjective Position ('culture') */
  const culG = hpPanel(d.fg, 718, 444, ES9.gold);
  T(culG, 0, -176, 'REAL SPAIN: LA PLAZA MAYOR & ADJECTIVES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const casIco = hpIcon(culG, 'castle', 0.95); tr(casIco, -246, -54, 0.95);
  E('rect', { x: -178, y: -124, width: 504, height: 144, rx: 16, fill: '#1C2A4A', stroke: ES9.gold, 'stroke-width': 3 }, culG);
  T(culG, -156, -86, '🏛️ **La Plaza Mayor** (Madrid, Salamanca…)', { size: 20, weight: 800, fill: '#FFE45C' });
  T(culG, -156, -50, 'Grand arcaded square lined with cafés where', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  T(culG, -156, -22, 'locals gather to stroll (**pasear**) in the evening!', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 42, width: 652, height: 150, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, culG);
  T(culG, 0, 78, 'ADJECTIVES GO **AFTER** THE NOUN + AGREE!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(culG, 0, 120, 'un castillo **antiguo** · un mercado **animado**', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  T(culG, 0, 158, 'las ruinas **antiguas** (fem. pl.!) · las vistas **panorámicas**', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FB7185', font: FB });

  /* 7. Worked Examples 1 & 2 ('worked') */
  const wkG = hpPanel(d.fg, 720, 456, ES9.good);
  T(wkG, 0, -182, 'WORKED PRACTICE: SIGHTSEEING & CONTRACTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['EX 1 · TRANSLATE', '“In the city there was an old castle and you can visit the museum.”', '**En la ciudad había un castillo antiguo y se puede visitar el museo.**', ES9.sky],
    ['YOUR TURN', '“In the square you can buy souvenirs.”', '**En la plaza se puede comprar recuerdos.**  (infinitive comprar!)', ES9.gold],
    ['EX 2 · AL & DEL', '“Ayer fuimos ___ parque temático y sacamos fotos ___ castillo.”', 'Ayer fuimos **al** parque temático y sacamos fotos **del** castillo.', ES9.good],
  ].map(([tag, pr, ans, col], i) => {
    const r = G(wkG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -332, y: -48, width: 664, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -20, tag, { size: 14.5, weight: 800, fill: col, font: FB });
    T(r, -162, -20, pr, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -310, 22, ans, { size: ans.length > 64 ? 16.5 : 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('attractions') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hayhabia') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('sepuede') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('contractions') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'room', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(sevG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(attG, at('attractions') + 0.06, end('attractions') + 0.2, 775, 390);
  d.pop(hayG, at('hayhabia') + 0.06, end('hayhabia') + 0.2, 775, 385);
  d.pop(spG, at('sepuede') + 0.06, end('sepuede') + 0.2, 775, 385);
  d.pop(ctG, at('contractions') + 0.06, end('contractions') + 0.2, 775, 385);
  d.pop(culG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    sevChips.forEach((c, i) => op(c, P(t, mid('discovery', 0.22 + i * 0.22), 0.26, pop)));
    op(mCol, P(t, mid('attractions', 0.08), 0.28, pop));
    op(fCol, P(t, mid('attractions', 0.45), 0.28, pop));
    op(hBadX, P(t, mid('hayhabia', 0.55), 0.24, pop));
    spRows.forEach((r, i) => op(r, P(t, mid('sepuede', 0.16 + i * 0.18), 0.24, pop)));
    op(fAl, P(t, mid('contractions', 0.30), 0.26, pop));
    op(fDel, P(t, mid('contractions', 0.58), 0.26, pop));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.06 + i * 0.28), 0.25, pop)));
  };
});
