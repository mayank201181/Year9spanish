/* Scene 1: Food, opinions & meal times (mealtimes).
   Showpieces: 4-Change Gustar Diff Board, Animated Spanish 4-Meal Daily Timeline
   (desayunar, almorzar/comer, merendar, cenar), Gustar Subject-Lock & Category vs Quantity,
   3-Check Agreement Scan (-o vs -e adjectives), El agua fría & El pescado vs El pez visual,
   and Worked Examples from guide.ts. */
scene('mealtimes', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9');

  /* 1. Discovery: 4 Changes Between Singular & Plural Opinions ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT ALL 4 AGREEMENT CHANGES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const s1Box = G(discG); tr(s1Box, 0, -118);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, s1Box);
  T(s1Box, -304, -5, 'SINGULAR (m. sg.)', { size: 14, weight: 800, fill: ES9.good });
  T(s1Box, -304, 21, 'Me **gusta** **el** queso porque **es** **delicioso**.', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });

  const s2Box = G(discG); tr(s2Box, 0, -34);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, s2Box);
  T(s2Box, -304, -5, 'PLURAL (f. pl.)', { size: 14, weight: 800, fill: ES9.gold });
  T(s2Box, -304, 21, 'Me **gustan** **las** fresas porque **son** **deliciosas**.', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });

  const chBadges = [
    ['1. Verb', 'gusta → gustan', ES9.sky],
    ['2. Article', 'el → las (mandatory!)', ES9.teal],
    ['3. Ser', 'es → son', ES9.violet],
    ['4. Adj.', 'delicioso → deliciosas', ES9.accent2],
  ].map(([hd, bd, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const b = G(discG); tr(b, colIdx === 0 ? -164 : 164, 66 + rowIdx * 82);
    E('rect', { x: -154, y: -32, width: 308, height: 66, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, -138, -4, hd, { size: 16, weight: 800, fill: col });
    T(b, -138, 22, bd, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    return b;
  });

  /* 2. Showpiece: Un día típico en España — 4 Meal Verbs Timeline ('meals') */
  const mealG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, mealG);
  T(mealG, 0, -192, 'UN DÍA TÍPICO EN ESPAÑA — 4 MEAL VERBS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tlLine = E('line', { x1: -290, y1: -118, x2: 290, y2: -118, stroke: ES9.gold, 'stroke-width': 5, 'stroke-linecap': 'round' }, mealG);

  const mealNodes = [
    { x: -248, time: '7:30–8:30', verb: 'desayunar', noun: 'el desayuno', ex: 'Desayuno tostadas\ny zumo de naranja.', col: ES9.sky },
    { x: -82,  time: '14:00–15:00', verb: 'almorzar\n/ comer', noun: 'o→ue · main meal', ex: 'Como pollo con\nensalada a las 2:30.', col: ES9.good },
    { x: 84,   time: '17:30–18:30', verb: 'merendar', noun: 'e→ie · snack', ex: 'Meriendo bocadillo\nde queso o fruta.', col: ES9.gold },
    { x: 250,  time: '21:00–22:00', verb: 'cenar', noun: 'la cena', ex: 'Ceno pescado con\nverduras a las 9.', col: ES9.violet },
  ].map(m => {
    const n = G(mealG); tr(n, m.x, -118);
    E('circle', { cx: 0, cy: 0, r: 12, fill: m.col, stroke: '#0F172A', 'stroke-width': 3 }, n);
    T(n, 0, -24, m.time, { size: 15, weight: 800, anchor: 'middle', fill: m.col });
    E('rect', { x: -78, y: 26, width: 156, height: 204, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: m.col, 'stroke-width': 2.5 }, n);
    T(n, 0, 56, m.verb, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 20 });
    T(n, 0, 108, m.noun, { size: 13.5, weight: 700, anchor: 'middle', fill: m.col, font: FB });
    E('line', { x1: -62, y1: 122, x2: 62, y2: 122, stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5 }, n);
    T(n, 0, 152, m.ex, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return n;
  });

  const noTener = G(mealG); tr(noTener, 0, 174);
  E('rect', { x: -328, y: -32, width: 656, height: 64, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: ES9.bad, 'stroke-width': 3 }, noTener);
  T(noTener, 0, 8, '✗ NEVER say **tener desayuno** — use the single verb **desayuno / ceno**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  /* 3. Gustar & Definite Article Rule ('gustar') */
  const gusG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, gusG);
  T(gusG, 0, -190, 'GUSTAR = "TO BE PLEASING" + MANDATORY ARTICLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gusRows = [
    ['Singular', '**Me gusta / Me encanta / No me gusta nada** + **el / la** (**el arroz, la tortilla**)', ES9.good],
    ['Plural', '**Me gustan / Me encantan / No me gustan** + **los / las** (**los mariscos, las cebollas**)', ES9.sky],
    ['Direct', '**Odio / Prefiero** STILL keep the article (**Odio los guisantes · Prefiero el pescado a la carne**)', ES9.violet],
  ].map(([tag, txt, col], i) => {
    const r = G(gusG); tr(r, 0, -110 + i * 84);
    E('rect', { x: -324, y: -34, width: 648, height: 70, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -310, y: -20, width: 112, height: 40, rx: 9, fill: 'rgba(0,0,0,0.4)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -254, 6, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(txt, 16, 468, FB, 700);
    lns.forEach((ln, k) => T(r, -184, (lns.length === 1 ? 6 : -6 + k * 22), ln, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });
  const chocBox = G(gusG); tr(chocBox, 0, 166);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, chocBox);
  T(chocBox, 0, -8, 'THINK DEEPER: WHOLE CATEGORY vs SOME', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chocBox, 0, 22, '**Me gusta el chocolate** (in general)  ≠  **Como chocolate** (eating some)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. 3-Check Agreement Scan & Adjectives ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -190, 'THE 3-CHECK AGREEMENT SCAN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scans = [
    ['1. ARTICLE', 'el / la / los / las', ES9.sky, -218],
    ['2. VERB', 'gusta(n) · es / son', ES9.good, 0],
    ['3. ADJECTIVE', '-o / -a / -os / -as', ES9.accent2, 218],
  ].map(([hd, bd, col, x]) => {
    const s = G(adjG); tr(s, x, -104);
    E('rect', { x: -94, y: -42, width: 188, height: 84, rx: 14, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 3 }, s);
    T(s, 0, -8, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(s, 0, 22, bd, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return s;
  });
  arrow(adjG, -120, -104, -98, -104, { color: ES9.gold, width: 4 });
  arrow(adjG, 98, -104, 120, -104, { color: ES9.gold, width: 4 });

  const adjLeft = G(adjG); tr(adjLeft, -166, 78);
  E('rect', { x: -154, y: -110, width: 308, height: 220, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, adjLeft);
  T(adjLeft, 0, -72, '-O ADJECTIVES (4 FORMS)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(adjLeft, 0, -32, '**salado** (m. sg.) · **salada** (f. sg.)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(adjLeft, 0, 4, '**salados** (m. pl.) · **saladas** (f. pl.)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(adjLeft, 0, 48, 'Same for **sano, sabroso, rico,**\n**delicioso, asqueroso**!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB, lh: 23 });

  const adjRight = G(adjG); tr(adjRight, 166, 78);
  E('rect', { x: -154, y: -110, width: 308, height: 220, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: ES9.violet, 'stroke-width': 3 }, adjRight);
  T(adjRight, 0, -72, '-E ADJECTIVES (2 FORMS)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.violet });
  T(adjRight, 0, -32, '**dulce** (sg.) → **dulces** (pl.)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(adjRight, 0, 4, '**picante** (sg.) → **picantes** (pl.)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(adjRight, 0, 48, 'Only add **-s** for plural!\n(No change for masc. vs fem.)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB, lh: 23 });

  /* 5. Two Famous Noun Traps: el agua fría & el pescado vs el pez ('traps') */
  const trapG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, trapG);
  T(trapG, 0, -190, 'TWO CLASSIC FOOD NOUN TRAPS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const aguaB = G(trapG); tr(aguaB, -166, 20);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, aguaB);
  // Water droplet icon
  E('path', { d: 'M0,-142 C24,-108 32,-88 0,-74 C-32,-88 -24,-108 0,-142 Z', fill: ball('#38BDF8', '#0284C7'), stroke: '#E0F2FE', 'stroke-width': 2.5 }, aguaB);
  T(aguaB, 0, -40, 'EL AGUA FRÍA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aguaB, 0, -8, 'Feminine noun! Singular takes **el**\nso two stressed **a** sounds never clash.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#38BDF8', font: FB, lh: 22 });
  T(aguaB, 0, 56, '✓ **el agua fría**  (✗ la agua)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(aguaB, 0, 92, '✓ **el agua está fría**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFFFFF', font: FB });
  T(aguaB, 0, 128, '✓ Plural: **las aguas**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', boldFill: '#FFE45C', font: FB });

  const fishB = G(trapG); tr(fishB, 166, 20);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 3 }, fishB);
  // Fish icon
  E('ellipse', { cx: -8, cy: -108, rx: 32, ry: 18, fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 2.5 }, fishB);
  E('polygon', { points: '20,-108 42,-124 42,-92', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, fishB);
  E('circle', { cx: -22, cy: -112, r: 3.5, fill: '#0F172A' }, fishB);
  T(fishB, 0, -40, 'EL PESCADO vs EL PEZ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -136, y: -14, width: 272, height: 74, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2 }, fishB);
  T(fishB, 0, 14, '**el pescado**', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fishB, 0, 42, 'Fish on a plate (food you eat!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -136, y: 78, width: 272, height: 74, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: ES9.sky, 'stroke-width': 2 }, fishB);
  T(fishB, 0, 106, '**el pez** (pl. los peces)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fishB, 0, 134, 'Living fish swimming in water!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — PLURAL FOOD OPINIONS**\n**1.** “I love strawberries because they are sweet and healthy.”\nCheck **las fresas** (fem. pl.) → **encantan · son · dulces · sanas**:\n**Me encantan las fresas porque son dulces y sanas.**\n\n**2.** “I like prawns because they are delicious.”\n**Me gustan las gambas porque son deliciosas.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — MEAL TIMES & UPGRADES**\n“I have breakfast at eight and dinner at nine thirty.”\nDrop **tener** → use **desayunar** & **cenar** + **a las**:\n**Desayuno a las ocho y ceno a las nueve y media.**\n\n**TOP-BAND UPGRADE:** Contrast two adjectives with **pero**:\n**Me gusta el pastel porque es dulce pero poco sano.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('meals') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gustar') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('adjectives') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('traps') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(mealG, at('meals') + 0.06, end('meals') + 0.2, 775, 385);
  d.pop(gusG, at('gustar') + 0.06, end('gustar') + 0.2, 775, 385);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 385);
  d.pop(trapG, at('traps') + 0.06, end('traps') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(s1Box, P(t, mid('discovery', 0.05), 0.22, pop));
    op(s2Box, P(t, mid('discovery', 0.20), 0.22, pop));
    chBadges.forEach((b, i) => op(b, P(t, mid('discovery', 0.36 + i * 0.09), 0.22, pop)));
    op(tlLine, P(t, mid('meals', 0.04), 0.30, linear));
    mealNodes.forEach((n, i) => op(n, P(t, mid('meals', 0.08 + i * 0.14), 0.24, pop)));
    op(noTener, P(t, mid('meals', 0.64), 0.24, pop));
    gusRows.forEach((r, i) => op(r, P(t, mid('gustar', 0.06 + i * 0.18), 0.22, pop)));
    op(chocBox, P(t, mid('gustar', 0.60), 0.24, pop));
    scans.forEach((s, i) => op(s, P(t, mid('adjectives', 0.06 + i * 0.14), 0.22, pop)));
    op(adjLeft, P(t, mid('adjectives', 0.44), 0.24, pop));
    op(adjRight, P(t, mid('adjectives', 0.68), 0.24, pop));
    op(aguaB, P(t, mid('traps', 0.08), 0.25, pop));
    op(fishB, P(t, mid('traps', 0.56), 0.25, pop));
  };
});
