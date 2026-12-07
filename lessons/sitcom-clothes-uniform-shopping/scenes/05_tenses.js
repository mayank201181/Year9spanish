/* Scene 5: Outfits across four tenses (tenses).
   Showpieces: Maya's 4-Tense Fashion Diary, Full 8-Verb 4-Tense Fashion Matrix,
   Ponerse 4-Step Drill Track + Compro / Compró / Compré Accent Guard,
   Preterite -car/-gar Sound Shield + Plural Costaron,
   Time-Marker Anchor & High-Impact Opinions, and Worked Examples from guide.ts. */
scene('tenses', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza'); d.who('lucas');

  /* 1. Discovery: Maya's 4-Tense Fashion Diary ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -194, 'MAYA’S FASHION DIARY — ALL 4 YEAR 9 TENSES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dRows = [
    ['PRESENT', 'Normalmente **llevo** vaqueros y una sudadera,', ES9.sky],
    ['PRETERITE', 'pero el sábado pasado **fui** de compras, **compré** una chaqueta roja y **pagué** treinta euros.', ES9.bad],
    ['NEAR FUTURE', 'Para la fiesta del sábado **voy a ponerme** un vestido negro', ES9.teal],
    ['SIMPLE FUT.', 'y **llevaré** zapatos elegantes.', ES9.good],
  ].map(([tag, sp, col], i) => {
    const r = G(discG); tr(r, 0, -112 + i * 78);
    E('rect', { x: -330, y: -30, width: 660, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -316, y: -18, width: 138, height: 38, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -247, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(sp, 16.5, 480, FB, 700);
    lns.forEach((ln, k) => T(r, -164, lns.length === 1 ? 6 : -5 + k * 21, ln, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  const dFoot = G(discG); tr(dFoot, 0, 188);
  E('rect', { x: -330, y: -26, width: 660, height: 52, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 6, 'Sharp details: **fui** (no accent), **pagué** (-gar → -gué), **voy a ponerme**, **llevaré**!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece: Full 8-Verb 4-Tense Matrix ('matrix') */
  const matG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, matG);
  T(matG, 0, -198, '8 FASHION VERBS ACROSS ALL 4 YEAR 9 TENSES', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const colsX = [-274, -148, -14, 132, 266];
  ['VERB', 'PRESENT', 'PRETERITE', 'NEAR FUT.', 'SIMPLE FUT.'].forEach((h, k) => {
    T(matG, colsX[k], -160, h, { size: 14, weight: 800, anchor: 'middle', fill: ['#CBD5E1', ES9.sky, ES9.bad, ES9.teal, ES9.good][k] });
  });
  E('line', { x1: -336, y1: -148, x2: 336, y2: -148, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 2 }, matG);

  const mRows = [
    ['llevar', 'llevo', 'llevé', 'voy a llevar', 'llevaré'],
    ['comprar', 'compro', 'compré', 'voy a comprar', 'compraré'],
    ['ponerse', 'me pongo', 'me puse', 'voy a ponerme', 'me pondré'],
    ['ir de compras', 'voy', 'fui', 'voy a ir', 'iré'],
    ['pagar (-gar)', 'pago', 'pagué', 'voy a pagar', 'pagaré'],
    ['buscar (-car)', 'busco', 'busqué', 'voy a buscar', 'buscaré'],
    ['probarse', 'me pruebo', 'me probé', 'voy a probarme', 'me probaré'],
    ['costar (3rd)', 'cuesta(n)', 'costó/aron', 'va a costar', 'costará(n)'],
  ].map((row, i) => {
    const r = G(matG); tr(r, 0, -120 + i * 44);
    E('rect', { x: -336, y: -18, width: 672, height: 36, rx: 8, fill: i === 2 ? 'rgba(245,183,49,0.16)' : (i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)') }, r);
    row.forEach((cell, k) => {
      T(r, colsX[k], 5, cell, {
        size: k === 0 ? 14.5 : 14.5, weight: k === 2 || k === 4 || i === 2 ? 800 : 700, anchor: 'middle',
        fill: k === 0 ? '#FFE45C' : k === 2 ? '#FCA5A5' : k === 4 ? '#56D69B' : '#FFFFFF', font: FB,
      });
    });
    return r;
  });

  /* 3. Ponerse 4-Step Drill & Accent Triple ('ponerse') */
  const ponG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, ponG);
  T(ponG, 0, -194, 'THE PONERSE 4-STEP DRILL + ACCENT CHECK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pSteps = [
    ['PRESENT', 'me pongo', 'yo-go!', ES9.sky, -252],
    ['PRETERITE', 'me puse', '✗ me poní', ES9.bad, -84],
    ['NEAR FUT.', 'voy a ponerme', 'ir a + inf.', ES9.teal, 84],
    ['SIMPLE FUT.', 'me pondré', '✗ me poneré', ES9.good, 252],
  ].map(([hd, form, note, col, x]) => {
    const b = G(ponG); tr(b, x, -86);
    E('rect', { x: -72, y: -62, width: 144, height: 126, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -32, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 8, form, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 42, note, { size: 13.5, weight: 700, anchor: 'middle', fill: note.startsWith('✗') ? '#FCA5A5' : '#FFE45C', font: FB });
    return b;
  });
  [-168, 0, 168].forEach(ax => arrow(ponG, ax - 9, -86, ax + 9, -86, { color: ES9.gold, width: 4 }));

  const accBox = G(ponG); tr(accBox, 0, 84);
  E('rect', { x: -330, y: -74, width: 660, height: 150, rx: 16, fill: 'rgba(251,113,133,0.13)', stroke: ES9.accent2, 'stroke-width': 3 }, accBox);
  T(accBox, 0, -40, 'ACCENTS CHANGE PERSON & TENSE — GUARD ALL THREE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['compro', 'I buy (Present)', ES9.sky, -214],
    ['compró', 'he / she bought (Pret.)', ES9.bad, 0],
    ['compré', 'I bought (Preterite)', ES9.good, 214],
  ].forEach(([w, mean, col, x]) => {
    E('rect', { x: x - 96, y: -18, width: 192, height: 74, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: col, 'stroke-width': 2 }, accBox);
    T(accBox, x, 12, w, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(accBox, x, 40, mean, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const fuiBar = G(ponG); tr(fuiBar, 0, 196);
  E('rect', { x: -330, y: -24, width: 660, height: 48, rx: 12, fill: 'rgba(56,189,248,0.15)', stroke: ES9.sky, 'stroke-width': 2 }, fuiBar);
  T(fuiBar, 0, 6, 'Remember: **ir de compras** → **fui de compras** (NO accent on **fui**!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Preterite -car/-gar Sound Shield + Plural Costaron ('guards') */
  const grdG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, grdG);
  T(grdG, 0, -194, 'PRETERITE -CAR / -GAR SHIELDS & PLURAL COSTARON', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shL = G(grdG); tr(shL, -168, 16);
  E('rect', { x: -158, y: -162, width: 316, height: 336, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: ES9.violet, 'stroke-width': 3 }, shL);
  T(shL, 0, -124, '1. YO SPELLING SHIELDS', { size: 18.5, weight: 800, anchor: 'middle', fill: ES9.violet });
  E('rect', { x: -138, y: -96, width: 276, height: 74, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: ES9.sky, 'stroke-width': 2 }, shL);
  T(shL, 0, -68, '**-car → -qué** (keeps hard k!)', { size: 15.5, weight: 800, anchor: 'middle', fill: ES9.sky, font: FB });
  T(shL, 0, -38, 'buscar → **busqué** (✗ buscé)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -138, y: -6, width: 276, height: 74, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: ES9.good, 'stroke-width': 2 }, shL);
  T(shL, 0, 22, '**-gar → -gué** (keeps hard g!)', { size: 15.5, weight: 800, anchor: 'middle', fill: ES9.good, font: FB });
  T(shL, 0, 52, 'pagar → **pagué** (✗ pagé)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(shL, 0, 108, 'Before **-e**, c sounds soft (th/s)\nand g turns harsh (h) — **qu / gu**\nprotects the original sound!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 21 });

  const shR = G(grdG); tr(shR, 168, 16);
  E('rect', { x: -158, y: -162, width: 316, height: 336, rx: 16, fill: 'rgba(245,183,49,0.13)', stroke: ES9.gold, 'stroke-width': 3 }, shR);
  T(shR, 0, -124, '2. COSTÓ vs COSTARON', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -138, y: -92, width: 276, height: 84, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 2 }, shR);
  T(shR, 0, -60, 'SINGULAR → **costó**', { size: 17.5, weight: 800, anchor: 'middle', fill: ES9.good });
  T(shR, 0, -28, 'La chaqueta solo **costó** 25 €.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -138, y: 12, width: 276, height: 92, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 2 }, shR);
  T(shR, 0, 42, 'PLURAL → **costaron**', { size: 17.5, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(shR, 0, 74, 'Unos zapatos que **costaron** 40 €.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(shR, 0, 140, 'Subject is plural (**unos zapatos**)\n→ ellos Preterite **-aron**!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#38BDF8', font: FB, lh: 21 });

  /* 5. Time-Marker Anchor & High-Impact Fashion Opinions ('opinions') */
  const opnG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, opnG);
  T(opnG, 0, -194, 'TIME-MARKER ANCHOR & TOP-BAND OPINIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tmRow = G(opnG); tr(tmRow, 0, -126);
  [
    ['PRESENT', 'normalmente · en verano', ES9.sky, -220],
    ['PRETERITE', 'ayer · el sábado pasado', ES9.bad, 0],
    ['FUTURE', 'para la fiesta · en el futuro', ES9.good, 220],
  ].forEach(([hd, bd, col, x]) => {
    E('rect', { x: x - 104, y: -32, width: 208, height: 64, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2 }, tmRow);
    T(tmRow, x, -6, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(tmRow, x, 18, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const opRows = [
    ['Style', '**Prefiero llevar ropa cómoda y de estilo deportivo porque…**', ES9.sky],
    ['Brands', '**No me importan las marcas porque cuestan demasiado dinero.**', ES9.gold],
    ['Bargain', '**En las rebajas encontré una ganga: chaqueta de cuero, solo costó 25 €.**', ES9.good],
    ['Party', '**Para la fiesta me pondré un vestido elegante y unas botas negras.**', ES9.violet],
  ].map(([tag, sp, col], i) => {
    const r = G(opnG); tr(r, 0, -34 + i * 68);
    E('rect', { x: -330, y: -28, width: 660, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    E('rect', { x: -318, y: -17, width: 92, height: 34, rx: 8, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 1.8 }, r);
    T(r, -272, 5, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(sp, 14.5, 515, FB, 700);
    lns.forEach((ln, k) => T(r, -212, lns.length === 1 ? 5 : -5 + k * 20, ln, { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — PRETERITE & SIMPLE FUTURE**\n**1.** “Last Saturday I went shopping, bought a red jacket and paid €40.”\n**El sábado pasado fui de compras, compré una chaqueta roja y pagué cuarenta euros.** (-gar → -gué!)\n\n**2.** “For the party I will put on a black dress.”\n**Para la fiesta me pondré un vestido negro.** (pondr- + -é!)',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — -CAR SHIELD & PLURAL COSTARON**\n“Yesterday I looked for black trainers and they cost fifty euros.”\n\n• “Yesterday I looked for” → **buscar** (-car → -qué) = **Ayer busqué**\n• “black trainers” (f. pl.) → **unas zapatillas negras**\n• “and they cost €50” (plural subject!) → **y costaron cincuenta euros**\n**ANSWER:** **Ayer busqué unas zapatillas negras y costaron cincuenta euros.**',
    { w: 710, size: 20, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('matrix') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('ponerse') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('guards') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('opinions') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(matG, at('matrix') + 0.06, end('matrix') + 0.2, 775, 385);
  d.pop(ponG, at('ponerse') + 0.06, end('ponerse') + 0.2, 775, 385);
  d.pop(grdG, at('guards') + 0.06, end('guards') + 0.2, 775, 385);
  d.pop(opnG, at('opinions') + 0.06, end('opinions') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.60), 0.22, pop));
    mRows.forEach((r, i) => op(r, P(t, mid('matrix', 0.04 + i * 0.075), 0.20, pop)));
    pSteps.forEach((b, i) => op(b, P(t, mid('ponerse', 0.05 + i * 0.10), 0.22, pop)));
    op(accBox, P(t, mid('ponerse', 0.44), 0.24, pop));
    op(fuiBar, P(t, mid('ponerse', 0.60), 0.22, pop));
    op(shL, P(t, mid('guards', 0.06), 0.24, pop));
    op(shR, P(t, mid('guards', 0.44), 0.24, pop));
    op(tmRow, P(t, mid('opinions', 0.05), 0.22, pop));
    opRows.forEach((r, i) => op(r, P(t, mid('opinions', 0.18 + i * 0.12), 0.22, pop)));
  };
});
