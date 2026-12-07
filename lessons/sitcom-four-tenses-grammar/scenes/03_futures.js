/* Scene 3: Immediate future vs regular simple future (futures).
   Showpieces: Valencia 2-Future Discovery, Animated 3-Brick Immediate Future Chain (ir + a + inf),
   Simple Future Fusion Engine (FULL infinitive + -é/-ás/-á/-emos/-éis/-án + haber origin),
   5 Accents 1 Free Pass (-emos!) Accent Bar, Spoken vs Written Spain Culture Card, and Worked Contrast. */
scene('futures', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza');

  /* 1. Discovery: Two Valencia Futures ('discovery') */
  const discC = es9Compare(d.fg,
    { title: '1. IMMEDIATE FUTURE ("going to")', col: ES9.good,
      body: 'El sábado **voy a viajar** a Valencia.\n\nDefinite near-term plan:\n**ir** (present) + **a** + **infinitive**' },
    { title: '2. SIMPLE FUTURE ("will")', col: ES9.gold,
      body: 'El año que viene **viajaré** a Valencia.\n\nLong-term plan / resolution:\n**FULL infinitive** (**viajar**) + **-é**!' },
    { w: 724 });
  const intactChip = chip(d.fg, 'viajo / viajé chop -ar  ·  viajaré keeps the WHOLE infinitive!', { size: 19.5, fill: 'rgba(30,27,75,0.96)', stroke: ES9.gold, sw: 2.5, color: '#FFE45C' });

  /* 2. Showpiece: 3-Brick Immediate Future Chain ('immediate') */
  const immG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, immG);
  T(immG, 0, -198, 'IMMEDIATE FUTURE (EL FUTURO PRÓXIMO)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const b1 = G(immG); tr(b1, -214, -124);
  E('rect', { x: -108, y: -38, width: 216, height: 76, rx: 14, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3 }, b1);
  T(b1, 0, -4, '1. IR (PRESENT)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b1, 0, 22, 'voy / vas / va / vamos…', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const b2 = G(immG); tr(b2, -16, -124);
  E('rect', { x: -64, y: -38, width: 128, height: 76, rx: 14, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 3.5 }, b2);
  T(b2, 0, -2, 'a', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b2, 0, 24, 'NEVER DROP!', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const b3 = G(immG); tr(b3, 198, -124);
  E('rect', { x: -122, y: -38, width: 244, height: 76, rx: 14, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, b3);
  T(b3, 0, -4, '3. INFINITIVE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b3, 0, 22, 'Zero irregular infinitives!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const immRows = [
    ['yo:', '**voy a estudiar**'], ['nosotros:', '**vamos a viajar**'],
    ['tú:', '**vas a comer**'], ['vosotros:', '**vais a salir**'],
    ['él / ella:', '**va a vivir**'], ['ellos:', '**van a ver**'],
  ].map(([p, ex], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const r = G(immG); tr(r, col === 0 ? -168 : 168, -22 + row * 56);
    E('rect', { x: -156, y: -22, width: 312, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5 }, r);
    T(r, -142, 6, p, { size: 16, weight: 700, fill: '#94A3B8', font: FB });
    T(r, -42, 6, ex, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const immWarn = G(immG); tr(immWarn, 0, 182);
  E('rect', { x: -332, y: -28, width: 664, height: 56, rx: 12, fill: 'rgba(239,68,68,0.20)', stroke: ES9.bad, 'stroke-width': 2.5 }, immWarn);
  T(immWarn, 0, 7, 'NEVER **voy viajar** (missing **a**) · NEVER conjugate the second verb!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: Simple Future Fusion Engine ('simple') */
  const sfG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, sfG);
  T(sfG, 0, -198, 'SIMPLE FUTURE — FULL INFINITIVE + 1 ENDING SET', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -166, width: 664, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, sfG);
  T(sfG, 0, -132, 'FULL INFINITIVE  +  **-é · -ás · -á · -emos · -éis · -án**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sfG, 0, -104, 'Exact same 6 endings for ALL **-AR, -ER, and -IR** verbs!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const sfRows = [
    ['-AR  hablar', 'hablar**é** · hablar**ás** · hablar**á** · hablar**emos** · hablar**án**'],
    ['-ER  comer', 'comer**é** · comer**ás** · comer**á** · comer**emos** · comer**án**'],
    ['-IR  vivir', 'vivir**é** · vivir**ás** · vivir**á** · vivir**emos** · vivir**án**'],
  ].map(([lbl, forms], i) => {
    const r = G(sfG); tr(r, 0, -48 + i * 56);
    E('rect', { x: -332, y: -22, width: 664, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 1.5 }, r);
    T(r, -314, 6, lbl, { size: 16.5, weight: 800, fill: ES9.sky });
    T(r, -172, 6, forms, { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const sfOrig = G(sfG); tr(sfOrig, 0, 152);
  E('rect', { x: -332, y: -50, width: 664, height: 100, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 2.8 }, sfOrig);
  T(sfOrig, 0, -16, 'Why? Spanish fused **infinitive + haber**: **hablar + he → hablaré**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sfOrig, 0, 20, 'Bonus: **ir** (**iré, irás, irá, iremos**) & **ser** (**seré, será**) are 100% REGULAR!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* 4. Showpiece: 5 Accents, 1 Free Pass (-emos!) ('fiveaccents') */
  const accG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, accG);
  T(accG, 0, -190, 'SIMPLE FUTURE ACCENT RULE: 5 ACCENTS, 1 FREE PASS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const badges = [
    ['yo', '-é', true], ['tú', '-ás', true], ['él / ella', '-á', true],
    ['nosotros', '-emos', false], ['vosotros', '-éis', true], ['ellos', '-án', true],
  ].map(([p, endStr, acc], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const b = G(accG); tr(b, -216 + col * 216, -86 + row * 124);
    E('rect', { x: -96, y: -48, width: 192, height: 98, rx: 14,
      fill: acc ? '#3B1228' : '#113328', stroke: acc ? ES9.gold : ES9.good, 'stroke-width': 3.2 }, b);
    T(b, 0, -18, p, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(b, 0, 18, endStr, { size: 30, weight: 800, anchor: 'middle', fill: acc ? '#FFE45C' : '#56D69B' });
    T(b, 0, 40, acc ? 'ACCENT!' : 'FREE PASS (NO ACCENT)', { size: 12.5, weight: 800, anchor: 'middle', fill: acc ? '#FDA4AF' : '#86EFAC', font: FB });
    return b;
  });

  const accWhy = G(accG); tr(accWhy, 0, 162);
  E('rect', { x: -332, y: -38, width: 664, height: 76, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, accWhy);
  T(accWhy, 0, -6, 'Why NO accent on **hablaremos / tendremos**?', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(accWhy, 0, 22, 'Words ending in **-s** naturally stress the 2nd-to-last syllable (**ha-bla-RE-mos**)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 5. Real Spain Culture & Two-Future Upgrade ('culture') */
  const culC = es9Compare(d.fg,
    { title: 'SPOKEN NEAR PLANS', col: ES9.good,
      body: 'Teens in Madrid & Valencia:\n**Esta tarde voy a ver una peli.**\n\nDefinite plans for today or this weekend!' },
    { title: 'PREDICTIONS & PROMISES', col: ES9.gold,
      body: 'Newspapers, weather & vows:\n**Lloverá mañana.**\n**Te llamaré.**\nNext year’s resolutions!' },
    { w: 724 });
  const upgChip = chip(d.fg, 'Two-Future Upgrade: use BOTH in one exam essay!', { size: 20, fill: 'rgba(180,83,9,0.94)', stroke: ES9.gold, sw: 2.5, color: '#FEF3C7' });

  /* 6. Worked Contrast ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED CONTRAST — TENER (NOSOTROS)**\n\n**1. Immediate Future** (“we are going to have a picnic”):\n**Vamos a tener un pícnic.**\n(present **vamos** + **a** + untouched infinitive **tener**!)\n\n**2. Simple Future** (“we will have more free time”):\n**Tendremos más tiempo libre.**\n(irregular stem **tendr-** + accent-free **-emos**!)',
    { w: 710, size: 21, tab: 'WORKED CONTRAST', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('immediate') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('simple') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('fiveaccents') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('culture') - 0.05, { conf: 'plaza', cast: { plaza: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discC, at('discovery') + 0.06, end('discovery') + 0.2, 778, 330);
  d.pop(intactChip, mid('discovery', 0.56), end('discovery') + 0.2, 778, 536);
  d.pop(immG, at('immediate') + 0.06, end('immediate') + 0.2, 780, 385);
  d.pop(sfG, at('simple') + 0.06, end('simple') + 0.2, 780, 385);
  d.pop(accG, at('fiveaccents') + 0.06, end('fiveaccents') + 0.2, 780, 385);
  d.pop(culC, at('culture') + 0.06, end('culture') + 0.2, 778, 330);
  d.pop(upgChip, mid('culture', 0.62), end('culture') + 0.2, 778, 536);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    immRows.forEach((r, i) => op(r, P(t, mid('immediate', 0.12 + i * 0.08), 0.18, pop)));
    op(immWarn, P(t, mid('immediate', 0.66), 0.22, pop));
    sfRows.forEach((r, i) => op(r, P(t, mid('simple', 0.14 + i * 0.12), 0.20, pop)));
    op(sfOrig, P(t, mid('simple', 0.54), 0.24, pop));
    badges.forEach((b, i) => op(b, P(t, mid('fiveaccents', 0.08 + i * 0.09), 0.18, pop)));
    op(accWhy, P(t, mid('fiveaccents', 0.60), 0.22, pop));
  };
});
