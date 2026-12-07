/* Scene 4: Complaints, estar, faltar & diets (complaints).
   Showpieces: Ser vs Estar Soup-Thermometer Split (ESTAR = Emergency at the Table!),
   Formal Cleanliness Agreement Board, Illustrated Missing Tableware Place-Setting Diagram
   (falta vs faltan), Dietary Needs (zero un/una!) & Allergies Pills, and Worked Examples. */
scene('complaints', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza');

  /* 1. Discovery: Annotated Restaurant Complaint ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.bad, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT TWO RESTAURANT COMPLAINT RULES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const d1 = G(discG); tr(d1, 0, -96);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES9.gold, 'stroke-width': 2.5 }, d1);
  T(d1, -304, -8, '“**Perdone**, camarero, la sopa **está fría**', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(d1, -304, 24, 'y **falta** una cuchara.”', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });

  const d2 = G(discG); tr(d2, 0, 12);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES9.sky, 'stroke-width': 2.5 }, d2);
  T(d2, -304, -8, '“Además, el vaso **está sucio**', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8' });
  T(d2, -304, 24, 'y los platos **están fríos**.”', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5' });

  const dQ = G(discG); tr(dQ, 0, 144);
  E('rect', { x: -324, y: -46, width: 648, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: ES9.bad, 'stroke-width': 3 }, dQ);
  T(dQ, 0, -10, '1. Why **está / están** (ESTAR) instead of **es / son** (SER)?', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dQ, 0, 22, '2. Why does **falta** stay singular in **falta una cuchara**?', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: Ser vs Estar Soup-Thermometer Compare ('serestar') */
  const seG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, seG);
  T(seG, 0, -190, 'ESTAR = EMERGENCY AT THE TABLE!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: SER (inherent nature)
  const serB = G(seG); tr(serB, -166, 22);
  E('rect', { x: -156, y: -170, width: 312, height: 344, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, serB);
  T(serB, 0, -134, 'SER = PERMANENT NATURE', { size: 18, weight: 800, anchor: 'middle', fill: ES9.sky });
  // Gazpacho bowl icon
  E('path', { d: 'M-56,-70 Q-56,-22 0,-22 Q56,-22 56,-70 Z', fill: '#F8FAFC', stroke: '#0284C7', 'stroke-width': 3 }, serB);
  E('ellipse', { cx: 0, cy: -70, rx: 56, ry: 12, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, serB);
  T(serB, 0, 12, '**El gazpacho es una sopa fría.**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(serB, 0, 46, '**El helado es frío.**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(serB, 0, 96, 'Supposed to be cold!\n(No complaint at all.)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 23 });

  // Right panel: ESTAR (emergency complaint!) + animated thermometer
  const estB = G(seG); tr(estB, 166, 22);
  E('rect', { x: -156, y: -170, width: 312, height: 344, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: ES9.bad, 'stroke-width': 3 }, estB);
  T(estB, 0, -134, 'ESTAR = PROBLEM NOW!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Lukewarm soup bowl + animated thermometer dropping!
  E('path', { d: 'M-78,-62 Q-78,-18 -26,-18 Q26,-18 26,-62 Z', fill: '#FEF3C7', stroke: '#DC2626', 'stroke-width': 3 }, estB);
  E('ellipse', { cx: -26, cy: -62, rx: 52, ry: 11, fill: '#F97316', stroke: '#FED7AA', 'stroke-width': 2 }, estB);
  const th = thermometer(estB, 92, '#38BDF8'); tr(th, 78, -24, 0.85);
  T(estB, 0, 16, '**La sopa está fría.**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(estB, 0, 50, '**El pollo está crudo / salado.**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(estB, 0, 84, '**Las patatas están frías.**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(estB, 0, 128, 'Temporary state → **ESTAR**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Cleanliness & Formal Opener ('clean') */
  const clnG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, clnG);
  T(clnG, 0, -190, 'POLITE OPENER + CLEANLINESS (ESTAR)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const openBox = G(clnG); tr(openBox, 0, -118);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 3 }, openBox);
  T(openBox, 0, 8, 'ALWAYS OPEN POLITELY:  **Perdone, camarero / camarera…** (usted)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const clnRows = [
    ['Masc. sg.', '**El vaso está sucio.**', 'The glass is dirty.', ES9.sky],
    ['Masc. sg.', '**El plato está sucio.**', 'The plate is dirty.', ES9.teal],
    ['Fem. sg.',  '**La mesa está sucia.**', 'The table is dirty (-a!).', ES9.accent2],
  ].map(([tag, sp, en, col], i) => {
    const r = G(clnG); tr(r, 0, -24 + i * 76);
    E('rect', { x: -324, y: -28, width: 648, height: 60, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -310, y: -18, width: 112, height: 36, rx: 8, fill: 'rgba(0,0,0,0.4)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -254, 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(r, -180, 7, sp, { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, en, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 4. Showpiece: Illustrated Missing Tableware Place-Setting Diagram ('faltar') */
  const faltG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, faltG);
  T(faltG, 0, -190, 'MISSING TABLEWARE: FALTA vs FALTAN', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Place-setting illustration on left
  const tbl = G(faltG); tr(tbl, -185, 8);
  E('rect', { x: -145, y: -145, width: 290, height: 290, rx: 18, fill: '#1E293B', stroke: '#475569', 'stroke-width': 3 }, tbl);
  // Plate in centre
  E('circle', { cx: 0, cy: 14, r: 62, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 4 }, tbl);
  E('circle', { cx: 0, cy: 14, r: 44, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2 }, tbl);
  // Dashed missing fork (left)
  E('rect', { x: -112, y: -42, width: 24, height: 112, rx: 8, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, tbl);
  T(tbl, -100, 92, 'tenedor', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Dashed missing knife & spoon (right)
  E('rect', { x: 86, y: -42, width: 24, height: 112, rx: 8, fill: 'none', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, tbl);
  T(tbl, 98, 92, 'cuchara', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Dashed missing two glasses (top right)
  E('circle', { cx: 64, cy: -98, r: 18, fill: 'none', stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, tbl);
  E('circle', { cx: 108, cy: -98, r: 18, fill: 'none', stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, tbl);
  T(tbl, 86, -124, '2 vasos?', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FB7185', font: FB });
  // Dashed napkin (top left)
  E('rect', { x: -120, y: -124, width: 58, height: 42, rx: 6, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, tbl);
  T(tbl, -91, -98, 'serv.', { size: 13, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Singular vs Plural cards on right
  const fSg = G(faltG); tr(fSg, 152, -62);
  E('rect', { x: -174, y: -82, width: 348, height: 164, rx: 15, fill: 'rgba(86,214,155,0.13)', stroke: ES9.good, 'stroke-width': 3 }, fSg);
  T(fSg, 0, -48, 'SINGULAR → FALTA', { size: 20, weight: 800, anchor: 'middle', fill: ES9.good });
  T(fSg, -156, -14, '• **Falta un tenedor** (fork)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fSg, -156, 14, '• **Falta un cuchillo** (knife)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fSg, -156, 42, '• **Falta una cuchara** (spoon)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fSg, -156, 70, '• **Falta una servilleta** (napkin)', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const fPl = G(faltG); tr(fPl, 152, 92);
  E('rect', { x: -174, y: -56, width: 348, height: 112, rx: 15, fill: 'rgba(251,113,133,0.14)', stroke: ES9.accent2, 'stroke-width': 3 }, fPl);
  T(fPl, 0, -24, 'PLURAL → FALTAN', { size: 20, weight: 800, anchor: 'middle', fill: ES9.accent2 });
  T(fPl, -156, 10, '• **Faltan dos vasos.**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fPl, -156, 38, '• **Faltan dos cucharas.**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  T(faltG, 0, 192, '**Faltar** works just like **gustar** — match it to the missing item(s)!', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 5. Dietary Needs & Allergies ('diets') */
  const dietG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, dietG);
  T(dietG, 0, -190, 'DIETARY NEEDS & ALLERGIES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vegB = G(dietG); tr(vegB, 0, -90);
  E('rect', { x: -324, y: -58, width: 648, height: 116, rx: 15, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, vegB);
  T(vegB, 0, -24, 'DROP UN / UNA AFTER SER!', { size: 20, weight: 800, anchor: 'middle', fill: ES9.good });
  T(vegB, 0, 10, '✓ **Soy vegetariano / vegetariana**  ·  **Soy vegano / vegana**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vegB, 0, 40, '✗ NEVER say **Soy un vegetariano** or **Soy una vegana**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });

  const algHead = T(dietG, 0, 16, 'ALLERGIES: TENGO ALERGIA A + DEFINITE ARTICLE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const algTiles = [
    ['a los frutos secos', 'to nuts'],
    ['al gluten', 'to gluten (a + el)'],
    ['a los mariscos', 'to seafood'],
    ['a los lácteos', 'to dairy'],
  ].map(([sp, en], i) => {
    const cx = i % 2 === 0 ? -164 : 164, cy = Math.floor(i / 2) === 0 ? 74 : 156;
    const a = G(dietG); tr(a, cx, cy);
    E('rect', { x: -152, y: -30, width: 304, height: 62, rx: 13, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 2.5 }, a);
    T(a, 0, -2, 'Tengo alergia **' + sp + '**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(a, 0, 22, en, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return a;
  });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — POLITE COMPLAINT**\n“Excuse me, the soup is cold and a spoon is missing.”\n\n• Formal opener: **Perdone,**\n• State (ESTAR + fem. sg.): **la sopa está fría**\n• Missing item (sg.): **y falta una cuchara.**\n\n→ **Perdone, la sopa está fría y falta una cuchara.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#DC2626', stroke: ES9.gold, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — DIET & ALLERGY (FEMALE)**\n“I am vegetarian and I am allergic to seafood.”\n\n• Drop **una** + feminine ending: **Soy vegetariana**\n• Keep definite article **los**: **y tengo alergia a los mariscos.**\n\n→ **Soy vegetariana y tengo alergia a los mariscos.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('serestar') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('clean') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('faltar') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('diets') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(seG, at('serestar') + 0.06, end('serestar') + 0.2, 775, 385);
  d.pop(clnG, at('clean') + 0.06, end('clean') + 0.2, 775, 385);
  d.pop(faltG, at('faltar') + 0.06, end('faltar') + 0.2, 775, 385);
  d.pop(dietG, at('diets') + 0.06, end('diets') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(d1, P(t, mid('discovery', 0.08), 0.22, pop));
    op(d2, P(t, mid('discovery', 0.36), 0.22, pop));
    op(dQ, P(t, mid('discovery', 0.68), 0.24, pop));
    op(serB, P(t, mid('serestar', 0.14), 0.24, pop));
    op(estB, P(t, mid('serestar', 0.44), 0.24, pop));
    // Thermometer smoothly drops to cold during estB!
    th.set(lerp(0.85, 0.14, P(t, mid('serestar', 0.50), 1.4, easeOut)));
    op(openBox, P(t, mid('clean', 0.10), 0.22, pop));
    clnRows.forEach((r, i) => op(r, P(t, mid('clean', 0.28 + i * 0.15), 0.22, pop)));
    op(tbl, P(t, mid('faltar', 0.05), 0.24, pop));
    op(fSg, P(t, mid('faltar', 0.14), 0.24, pop));
    op(fPl, P(t, mid('faltar', 0.56), 0.24, pop));
    op(vegB, P(t, mid('diets', 0.06), 0.24, pop));
    op(algHead, P(t, mid('diets', 0.36), 0.20, linear));
    algTiles.forEach((a, i) => op(a, P(t, mid('diets', 0.40 + i * 0.08), 0.22, pop)));
  };
});
