/* Scene 3: Film genres, actors & cinema opinions (genres).
   Showpieces: Opinion & Agreement Bridge (singular vs plural encantar + articles),
   Illuminated Cinema Marquee 3-Column Genre Board, Film Clapperboard of 8 Cinema Features,
   4-Track Adjective Agreement Scanner (-o / -e / consonant / -or exception) + Vivid Bank,
   False-Friend Alarm (✗ excitante → ✓ emocionante) + Ser vs Estar + Preferir Comparisons,
   and Worked Examples 1 & 2 from guide.ts. */
scene('genres', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: Opinion & Agreement Bridge ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'OPINION & AGREEMENT BRIDGE FOR CINEMA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sgBox = G(discG); tr(sgBox, 0, -118);
  E('rect', { x: -326, y: -35, width: 652, height: 70, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, sgBox);
  T(sgBox, -306, -8, 'SINGULAR SUBJECT (m. sg.) → encanta / es', { size: 15, weight: 800, fill: ES9.sky });
  T(sgBox, -306, 20, 'Me **encanta** **el** cine español porque **es** **divertido** y **original**.', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8' });

  const plBox = G(discG); tr(plBox, 0, -30);
  E('rect', { x: -326, y: -35, width: 652, height: 70, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, plBox);
  T(plBox, -306, -8, 'PLURAL SUBJECT (f. pl.) → encantan / son', { size: 15, weight: 800, fill: ES9.good });
  T(plBox, -306, 20, 'Me **encantan** **las** películas de terror porque **son** **emocionantes** pero **espantosas**.', { size: 15.8, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });

  const brCards = [
    ['1. SUBJECT RULE', 'gustar = “to please”\nMatch **gusta / gustan**!', ES9.gold, -216],
    ['2. MANDATORY ARTICLE', 'Keep **el / la / los / las**\nafter gusta, odio, prefiero!', ES9.teal, 0],
    ['3. ADJ. MATCHING', '**espantosas** (-as)\n**emocionantes** (-e + s)!', ES9.rose, 216],
  ].map(([hd, bd, col, x]) => {
    const c = G(discG); tr(c, x, 114);
    E('rect', { x: -102, y: -74, width: 204, height: 152, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, c);
    T(c, 0, -40, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(c, 0, 2, bd, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });
    return c;
  });

  /* 2. Showpiece: Illuminated Cinema Marquee 3-Column Genre Board ('genres') */
  const marqG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: '#18142C', stroke: ES9.gold, 'stroke-width': 5 }, marqG);
  // Marquee header & glowing golden bulb dots
  E('rect', { x: -340, y: -222, width: 680, height: 52, rx: 12, fill: '#991B1B', stroke: ES9.gold, 'stroke-width': 2.5 }, marqG);
  for (let i = 0; i < 11; i++) {
    E('circle', { cx: -320 + i * 64, cy: -222, r: 4.5, fill: '#FFE45C' }, marqG);
    E('circle', { cx: -320 + i * 64, cy: -170, r: 4.5, fill: '#FFE45C' }, marqG);
  }
  T(marqG, 0, -188, 'NOW SHOWING · LOS GÉNEROS DE CINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const genCols = [
    {
      x: -226, col: ES9.sky, head: 'de + noun', sub: '(invariable!)',
      items: ['de **acción**', 'de **terror**', 'de **ciencia ficción**', 'de **animación**', 'de **aventuras**'],
    },
    {
      x: 0, col: ES9.rose, head: 'Adjective genre', sub: '(agrees w/ película)',
      items: ['**romántica**', '**histórica**', '**cómica**', '**policiaca**', '**musical**'],
    },
    {
      x: 226, col: ES9.good, head: 'Standalone noun', sub: '(check gender!)',
      items: ['una **comedia**', 'un **documental** (m.)', 'unos **dibujos animados**', 'una **serie**', 'un **cortometraje**'],
    },
  ].map(col => {
    const g = G(marqG); tr(g, col.x, 38);
    E('rect', { x: -106, y: -184, width: 212, height: 374, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col.col, 'stroke-width': 2.5 }, g);
    T(g, 0, -150, col.head, { size: 17.5, weight: 800, anchor: 'middle', fill: col.col });
    T(g, 0, -126, col.sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -88, y1: -110, x2: 88, y2: -110, stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5 }, g);
    col.items.forEach((it, k) => {
      T(g, 0, -68 + k * 56, it, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    });
    return g;
  });

  /* 3. Showpiece: Film Clapperboard of 8 Cinema Features ('features') */
  const featG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, featG);
  // Clapperboard top stripe bar
  E('rect', { x: -335, y: -220, width: 670, height: 50, rx: 10, fill: '#0F172A', stroke: ES9.gold, 'stroke-width': 2.5 }, featG);
  for (let i = 0; i < 6; i++) {
    const bx = -325 + i * 112;
    E('polygon', { points: `${bx},-220 ${bx + 28},-220 ${bx + 12},-170 ${bx - 16},-170`, fill: 'rgba(245,183,49,0.22)' }, featG);
  }
  T(featG, 0, -187, 'TAKE 1 · UPGRADE BEYOND “ES BUENA”', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const feats = [
    ['el argumento', 'the plot (m.)', ES9.sky],
    ['el guion', 'the script (m.)', ES9.teal],
    ['el final', 'the ending (m.)', ES9.gold],
    ['los efectos especiales', 'the special effects (m. pl.)', ES9.violet],
    ['la banda sonora', 'the soundtrack (f.)', ES9.rose],
    ['el / la protagonista', 'the main character', ES9.good],
    ['los actores', 'the actors (m. pl.)', ES9.sky],
    ['el director / la directora', 'the director', ES9.gold],
  ].map(([sp, en, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const b = G(featG); tr(b, colIdx === 0 ? -166 : 166, -108 + rowIdx * 84);
    E('rect', { x: -156, y: -33, width: 312, height: 68, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, -138, -5, sp, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(b, -138, 20, en, { size: 14.5, weight: 700, fill: col, font: FB });
    return b;
  });

  /* 4. 4-Track Adjective Agreement Scanner + Vivid Bank ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -194, 'ADJECTIVE AGREEMENT QUICK-CHECK', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tracks = [
    ['-o (4 forms)', 'entretenido\n/ a / os / as', ES9.sky, -252],
    ['-e (2 forms)', 'emocionante\n/ emocionantes', ES9.good, -84],
    ['consonant (2)', 'original\n/ originales', ES9.gold, 84],
    ['-or exception!', 'conmovedor\n→ conmovedora', ES9.rose, 252],
  ].map(([hd, bd, col, x]) => {
    const c = G(adjG); tr(c, x, -92);
    E('rect', { x: -78, y: -62, width: 156, height: 126, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, c);
    T(c, 0, -32, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(c, 0, 8, bd, { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return c;
  });

  const posBank = G(adjG); tr(posBank, -168, 98);
  E('rect', { x: -158, y: -102, width: 316, height: 210, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, posBank);
  T(posBank, 0, -68, 'VIVID POSITIVES (+)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(posBank, 0, -30, '**emocionante** (exciting)\n**entretenido/a** (entertaining)\n**divertido/a** (fun / funny)\n**conmovedor/a** (moving)\n**impresionante · inolvidable · original**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });

  const negBank = G(adjG); tr(negBank, 168, 98);
  E('rect', { x: -158, y: -102, width: 316, height: 210, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: ES9.bad, 'stroke-width': 3 }, negBank);
  T(negBank, 0, -68, 'VIVID NEGATIVES (−)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(negBank, 0, -30, '**aburrido/a** (boring)\n**predecible** (predictable)\n**lento/a** (slow) · **tonto/a** (silly)\n**espantoso/a** (terrifying / awful)\n**decepcionante** (disappointing)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 26 });

  /* 5. False-Friend Alarm + Ser vs Estar + Comparisons ('traps') */
  const trapG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.bad, 'stroke-width': 4 }, trapG);
  T(trapG, 0, -190, 'CINEMA TRAPS & GENRE COMPARISONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ffBox = G(trapG); tr(ffBox, 0, -118);
  E('rect', { x: -328, y: -38, width: 656, height: 76, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: ES9.bad, 'stroke-width': 3 }, ffBox);
  T(ffBox, 0, -8, 'FALSE-FRIEND ALARM: NEVER WRITE “EXCITANTE”!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ffBox, 0, 22, '✗ excitante    →    ✓ ALWAYS use **emocionante** for “exciting”!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const serEstG = G(trapG); tr(serEstG, 0, 8);
  E('rect', { x: -328, y: -56, width: 318, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 2.5 }, serEstG);
  T(serEstG, -169, -24, 'SER = FILM QUALITY', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(serEstG, -169, 8, 'La película **es** aburrida.\nLa banda sonora **es** impresionante.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });

  E('rect', { x: 10, y: -56, width: 318, height: 112, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: ES9.violet, 'stroke-width': 2.5 }, serEstG);
  T(serEstG, 169, -24, 'ESTAR = YOUR FEELING', { size: 17, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(serEstG, 169, 8, '**Estoy** aburrido / aburrida.\n(“I am bored” — NOT the film!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });

  const compBox = G(trapG); tr(compBox, 0, 148);
  E('rect', { x: -328, y: -58, width: 656, height: 116, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, compBox);
  T(compBox, 0, -28, 'COMPARING GENRES: PREFERIR (e→ie) + A', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(compBox, 0, 2, '**Prefiero** las comedias **a** las películas de terror porque son **más divertidas**.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(compBox, 0, 32, 'Los efectos son **mejores que** el argumento · No soporto… porque **me dan miedo**.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — JUSTIFIED PLURAL OPINIONS**\n**1.** “I love sci-fi films because the special effects are impressive and the plot is exciting.”\n**Me encantan las películas de ciencia ficción porque los efectos especiales son impresionantes y el argumento es emocionante.**\n\n**2.** “I hate horror films because they are boring and predictable.”\n**Odio las películas de terror porque son aburridas y predecibles.**',
    { w: 714, size: 20.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — COMPARING GENRES & AGREEMENT**\n“I prefer animated films to documentaries because they are funnier.”\nStem-changing **preferir** → **prefiero** + **a** + fem. pl. **más divertidas**:\n**Prefiero las películas de animación a los documentales porque son más divertidas.**\n\n**YOUR TURN (feminine singular agreement):**\n**La banda sonora es entretenida.**',
    { w: 714, size: 20.5, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('genres') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('features') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('adjectives') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('traps') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(marqG, at('genres') + 0.06, end('genres') + 0.2, 775, 385);
  d.pop(featG, at('features') + 0.06, end('features') + 0.2, 775, 385);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 385);
  d.pop(trapG, at('traps') + 0.06, end('traps') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(sgBox, P(t, mid('discovery', 0.05), 0.22, pop));
    op(plBox, P(t, mid('discovery', 0.24), 0.22, pop));
    brCards.forEach((c, i) => op(c, P(t, mid('discovery', 0.36 + i * 0.12), 0.22, pop)));

    genCols.forEach((g, i) => op(g, P(t, mid('genres', 0.08 + i * 0.22), 0.24, pop)));
    feats.forEach((b, i) => op(b, P(t, mid('features', 0.04 + i * 0.08), 0.20, pop)));

    tracks.forEach((c, i) => op(c, P(t, mid('adjectives', 0.04 + i * 0.10), 0.22, pop)));
    op(posBank, P(t, mid('adjectives', 0.46), 0.24, pop));
    op(negBank, P(t, mid('adjectives', 0.60), 0.24, pop));

    op(ffBox, P(t, mid('traps', 0.06), 0.22, pop));
    op(serEstG, P(t, mid('traps', 0.34), 0.24, pop));
    op(compBox, P(t, mid('traps', 0.64), 0.24, pop));
  };
});
