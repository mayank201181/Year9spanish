/* Scene 1: Body parts & me duele / duelen (doler).
   Discovery (head vs feet), 4-Piece Doler Formula + 6 IOPs, Showpiece Animated Body Map
   (head/torso then arms/legs + la mano trap), Inner vs Outer Ear + Estómago Accent,
   Intensifiers (mucho NOT muy) + Compound Plural + Preterite, and Worked Examples 1 & 2. */
scene('doler', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('plaza'); d.who('lucas'); d.who('acento9');

  /* 1. Discovery ('discovery') */
  const disG = hlPanel(d.fg, 720, 456, ES9.gold);
  T(disG, 0, -184, 'DOLER (o → ue) WORKS BACKWARDS LIKE GUSTAR!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkPair = (cx, tag, es, en, note, col) => {
    const cg = G(disG); tr(cg, cx, -64);
    E('rect', { x: -162, y: -74, width: 324, height: 148, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -44, tag, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, -4, es, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(cg, 0, 28, en, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(cg, 0, 56, note, { size: 14.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    return cg;
  };
  const sgBox = mkPair(-172, '1 BODY PART (SINGULAR)', 'Me **duele** la cabeza.', 'My head hurts.', '“To me, the head hurts.”', ES9.sky);
  const plBox = mkPair(172,  '2+ BODY PARTS (PLURAL)', 'Me **duelen** los pies.', 'My feet hurt.', '“To me, the feet hurt.”', ES9.good);

  const surp = G(disG); tr(surp, 0, 114);
  E('rect', { x: -332, y: -64, width: 664, height: 140, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 2.5 }, surp);
  T(surp, 0, -32, '3 BIG DIFFERENCES FROM ENGLISH:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(surp, -308, 2, '1. Verb matches body part: **duele** (1) vs **duelen** (2+)', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(surp, -308, 32, '2. Use definite article **el / la / los / las** — NEVER **mi / mis**!', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(surp, -308, 62, '3. Watch gender traps: **la mano** (fem.!), **los pies / oídos** (masc.!)', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FB7185', font: FB });

  /* 2. Four-Piece Doler Formula ('formula') */
  const forG = hlPanel(d.fg, 720, 468, ES9.violet);
  T(forG, 0, -190, 'THE 4-PIECE DOLER FORMULA', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fStrip = hlFormula(forG, '1 = DUELE · 2+ = DUELEN · ZERO "MI"!', [
    { role: '1. WHO? (IOP)', main: 'me/te/le/nos/os/les', sub: 'to me / you / him…', col: ES9.sky, flex: 1.65, size: 13.8 },
    { role: '2. VERB', main: 'duele / duelen', sub: '1 part vs 2+ parts', col: ES9.gold, flex: 1.25, size: 16 },
    { role: '3. ARTICLE', main: 'el/la/los/las', sub: 'NEVER mi / tu / su!', col: ES9.rose, flex: 1.15, size: 16 },
    { role: '4. PART', main: 'cabeza / pies', sub: 'grammatical subject', col: ES9.good, flex: 1.15, size: 16 },
  ], { w: 676, h: 136, stroke: ES9.violet });
  tr(fStrip, 0, -88);

  const iopRows = [
    ['Me / Te / Le', 'to me / to you / to him, her, usted', ES9.sky],
    ['Nos / Os / Les', 'to us / to you all / to them', ES9.violet],
    ['**A Sofía le** duele **la garganta.**', 'Name + A + keep le!', ES9.gold],
    ['**A mis hermanos les** duelen **las rodillas.**', 'Plural + keep les!', ES9.good],
  ].map(([l, r, col], i) => {
    const g = G(forG); tr(g, 0, 20 + i * 48);
    E('rect', { x: -332, y: -19, width: 664, height: 40, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2 }, g);
    T(g, -310, 7, l, { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(g, 310, 7, r, { size: 15.5, weight: 700, anchor: 'end', fill: col, font: FB });
    return g;
  });

  /* 3 & 4. Showpiece: Animated Human Body Map ('bodymap1' & 'bodymap2') */
  const bmG = hlPanel(d.fg, 720, 480, ES9.sky);
  const bmTitle = T(bmG, 0, -200, 'EL CUERPO HUMANO: HEAD, FACE & TORSO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const body = hlBodyMap(bmG); tr(body, 0, 22, 1.05);

  const mkCallouts = items => {
    const g = G(bmG);
    items.forEach(([x, y, side, txt, col]) => {
      const boxW = 216, bx = side === 'L' ? x - boxW : x;
      E('rect', { x: bx, y: y - 19, width: boxW, height: 38, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.2 }, g);
      T(g, bx + boxW / 2, y + 6, txt, { size: txt.length > 23 ? 14.5 : 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: col, font: FB });
    });
    return g;
  };

  const labels1 = mkCallouts([
    [-112, -138, 'L', '**la cabeza** · **la cara**', ES9.rose],
    [-112, -92,  'L', '**los oídos** (inner ears!)', ES9.gold],
    [-112, -46,  'L', '**la garganta** · **el cuello**', ES9.sky],
    [-112, 0,    'L', '**el pecho** · **el hombro**', ES9.sky],
    [-112, 52,   'L', '**la espalda** (back)', ES9.rose],
    [112,  -138, 'R', '**los ojos** · **la nariz**', ES9.sky],
    [112,  -92,  'R', '**la boca** · **los dientes**', ES9.sky],
    [112,  -46,  'R', '**las muelas** (back teeth)', ES9.rose],
    [112,  0,    'R', '**el estómago** (accent ó!)', ES9.gold],
    [112,  52,   'R', '**la barriga** (tummy)', ES9.rose],
  ]);

  const labels2 = mkCallouts([
    [-112, -104, 'L', '**el brazo** · **el codo**', ES9.sky],
    [-112, -52,  'L', '**la muñeca** (wrist)', ES9.rose],
    [-112, 4,    'L', '⚠ **la mano** (FEMININE!)', '#EF4444'],
    [-112, 62,   'L', '**el dedo** (finger)', ES9.sky],
    [-112, 122,  'L', '**el dedo del pie** (toe)', ES9.sky],
    [112,  -66,  'R', '**la pierna / las piernas**', ES9.rose],
    [112,  -6,   'R', '**la rodilla** (knee)', ES9.rose],
    [112,  54,   'R', '**el tobillo** (ankle)', ES9.sky],
    [112,  114,  'R', '**el pie / los pies** (masc.!)', ES9.good],
  ]);

  const bmFooter = G(bmG); tr(bmFooter, 0, 206);
  E('rect', { x: -316, y: -18, width: 632, height: 36, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2 }, bmFooter);
  T(bmFooter, 0, 6, 'TOP TRAPS: **la mano** (fem.) · **el pie / el diente** (masc.) · **la nariz** (fem.)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Ear & Accent Traps ('eartrap') */
  const earG = hlPanel(d.fg, 718, 452, ES9.rose);
  T(earG, 0, -180, 'ACENTO’S EAR & ACCENT CHECKPOINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const earCmp = es9Compare(earG,
    { title: '✗ OUTER EAR (NO!)', body: '**la oreja / las orejas**\nOnly the outer flap of the ear.\nNever use for earache!', col: ES9.bad },
    { title: '✓ INNER EAR (EARACHE!)', body: '**el oído / los oídos**\nAlways use for earache!\n**Me duelen los oídos** (accent **í**!).', col: ES9.good },
    { w: 668 });
  tr(earCmp, 0, -24);

  E('rect', { x: -330, y: 118, width: 660, height: 78, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, earG);
  T(earG, 0, 152, 'ACCENT GUARD:  **el estómago** (ó!)   ·   **los oídos** (í!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(earG, 0, 180, 'Drop the accent and you lose accuracy marks in Year 9 writing!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 6. Intensifiers, Compound Plural & Preterite ('intensifiers') */
  const intG = hlPanel(d.fg, 720, 464, ES9.gold);
  T(intG, 0, -186, 'INTENSIFIERS, COMPOUND SUBJECTS & PAST ACHES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const iCards = [
    ['1. INTENSITY: MUCHO (NEVER MUY!)', '✓ Me duele **mucho / muchísimo / un poco** la espalda.', '✗ Me duele muy la espalda  (muy only goes before adjectives/adverbs!)', ES9.gold],
    ['2. TWO SINGULAR PARTS = PLURAL!', '✓ Me **duelen** la cabeza y la garganta.', 'Two body parts joined by y form a plural subject → duelen!', ES9.sky],
    ['3. PAST ACHES (PRETERITE)', '✓ Ayer me **dolió** el estómago (sg.)  ·  me **dolieron** los pies (pl.).', 'Switch duele → dolió (accent ó!) and duelen → dolieron for yesterday!', ES9.good],
  ].map(([hd, l1, l2, col], i) => {
    const r = G(intG); tr(r, 0, -92 + i * 116);
    E('rect', { x: -332, y: -48, width: 664, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -308, -20, hd, { size: 16, weight: 800, fill: col, font: FB });
    T(r, -308, 10, l1, { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -308, 36, l2, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 7. Worked Examples 1 & 2 ('worked') */
  const wkG = hlPanel(d.fg, 720, 466, ES9.good);
  T(wkG, 0, -188, 'WORKED PRACTICE: DOLER & GENDER TRAPS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['EX 1A', '“My teeth hurt a lot.”', '**Me duelen mucho los dientes.**  (plural + mucho, NOT muy)', ES9.sky],
    ['EX 1B', '“Marcos has a stomach ache.”', '**A Marcos le duele el estómago.**  (A + person + le + ó!)', ES9.gold],
    ['YOUR TURN', '“My ears hurt.” (inner ears)', '**Me duelen los oídos.**  (plural + inner ears + accent í!)', ES9.violet],
    ['EX 2 · FIX', 'Me duele mi mano y tengo dolor de el estomago.', '**Me duele la mano y tengo dolor del estómago.** (la + del + ó!)', ES9.good],
  ].map(([tag, pr, ans, col], i) => {
    const r = G(wkG); tr(r, 0, -112 + i * 92);
    E('rect', { x: -334, y: -38, width: 668, height: 78, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -314, -12, tag, { size: 14, weight: 800, fill: col, font: FB });
    T(r, -206, -12, pr, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -314, 20, ans, { size: 15.8, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('bodymap1') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('bodymap2') - 0.05, { set: 'stage', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('eartrap') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('intensifiers') - 0.05, { set: 'room', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(disG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(forG, at('formula') + 0.06, end('formula') + 0.2, 775, 385);
  d.pop(earG, at('eartrap') + 0.06, end('eartrap') + 0.2, 775, 385);
  d.pop(intG, at('intensifiers') + 0.06, end('intensifiers') + 0.2, 775, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(sgBox, P(t, mid('discovery', 0.05), 0.26, pop));
    op(plBox, P(t, mid('discovery', 0.28), 0.26, pop));
    op(surp, P(t, mid('discovery', 0.52), 0.28, pop));
    iopRows.forEach((r, i) => op(r, P(t, mid('formula', 0.14 + i * 0.19), 0.24, pop)));

    const bmVis = win(t, at('bodymap1') - 0.04, end('bodymap2') + 0.22, 0.22);
    op(bmG, bmVis);
    if (bmVis > 0) {
      tr(bmG, 775, 388);
      const phase2 = t >= at('bodymap2') - 0.05;
      setText(bmTitle, phase2 ? 'EL CUERPO HUMANO: ARMS, LEGS & GENDER TRAPS' : 'EL CUERPO HUMANO: HEAD, FACE & TORSO');
      op(labels1, phase2 ? 0 : 1);
      op(labels2, phase2 ? 1 : 0);
      body.pulse(t, phase2 ? ['arm', 'hand', 'knee', 'ankle', 'feet'] : ['head', 'ears', 'throat', 'chest', 'stomach', 'back']);
    }

    iCards.forEach((r, i) => op(r, P(t, mid('intensifiers', 0.06 + i * 0.25), 0.25, pop)));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.04 + i * 0.19), 0.24, pop)));
  };
});
