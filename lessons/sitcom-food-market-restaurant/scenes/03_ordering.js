/* Scene 3: Ordering el menú del día (ordering).
   Showpieces: Rustic El Menú del Día Chalkboard (€11–€16, 13:30–16:00),
   Animated 3 De's and a Para (D-D-D-P) Course Board, Polite Formal Usted Toolkit,
   Pedir vs Preguntar Verb Split, Real-World Spain Dining Culture (La sobremesa & Tapas),
   and Worked 3-Course Order from guide.ts. */
scene('ordering', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('plaza'); d.who('tense9'); d.who('sra_ruiz'); d.who('acento9');

  /* 1. Showpiece: Rustic El Menú del Día Chalkboard ('menu') */
  const menuG = G(d.fg);
  // Warm wooden chalkboard frame
  E('rect', { x: -332, y: -236, width: 664, height: 472, rx: 22, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 4 }, menuG);
  E('rect', { x: -312, y: -216, width: 624, height: 432, rx: 14, fill: '#132A23', stroke: '#D97706', 'stroke-width': 2.5 }, menuG);
  T(menuG, 0, -166, 'EL MENÚ DEL DÍA', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  T(menuG, 0, -132, 'Weekday Set Lunch  ·  13:30 – 16:00  ·  €11 – €16', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: -260, y1: -112, x2: 260, y2: -112, stroke: 'rgba(255,228,92,0.4)', 'stroke-width': 2 }, menuG);

  const mItems = [
    ['1. Primer plato', 'Starter (la ensalada / la sopa de tomate)'],
    ['2. Segundo plato', 'Main course (pollo asado / pescado)'],
    ['3. Pan y bebida', 'Bread + drink (agua sin gas / refresco)'],
    ['4. Postre o café', 'Dessert (flan / helado / fruta) or coffee'],
  ].map(([hd, bd], i) => {
    const r = G(menuG); tr(r, 0, -64 + i * 68);
    E('rect', { x: -280, y: -24, width: 560, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,228,92,0.35)', 'stroke-width': 2 }, r);
    tr(tick(r, 11, '#56D69B'), -252, 2);
    T(r, -226, 7, hd, { size: 19, weight: 800, fill: '#FFE45C' });
    T(r, -42, 7, bd, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  /* 2. Showpiece: 3 De's and a Para (D-D-D-P) ('dddp') */
  const dddpG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, dddpG);
  T(dddpG, 0, -190, 'MEMORY HOOK: 3 DE’S AND A PARA (D-D-D-P)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const courses = [
    ['DE', 'De primer plato', 'Starter: **quisiera la sopa de tomate.**', ES9.sky],
    ['DE', 'De segundo plato', 'Main: **para mí el pollo asado con patatas.**', ES9.teal],
    ['DE', 'De postre', 'Dessert: **voy a tomar flan / helado de fresa.**', ES9.gold],
    ['PARA', 'Para beber', 'Drink: **una botella de agua sin gas, por favor.**', ES9.good],
  ].map(([prep, phrase, ex, col], i) => {
    const r = G(dddpG); tr(r, 0, -110 + i * 82);
    E('rect', { x: -324, y: -32, width: 648, height: 68, rx: 14, fill: i === 3 ? 'rgba(86,214,155,0.16)' : 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': i === 3 ? 3.5 : 2.5 }, r);
    E('rect', { x: -310, y: -20, width: 84, height: 42, rx: 10, fill: col }, r);
    T(r, -268, 7, prep, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -210, -4, phrase, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, -210, 21, ex, { size: 16, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });
    return r;
  });
  const swNote = G(dddpG); tr(swNote, 0, 192);
  T(swNote, 0, 0, '✗ NEVER **para primer plato** — courses take **DE**, drinks switch to **PARA**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Polite Formal Usted Restaurant Toolkit ('polite') */
  const polCard = es9Card(d.fg,
    '**POLITE FORMAL USTED ORDERING TOOLKIT**\n• **Quisiera…** (I would like…)  ·  **Para mí…** (For me…)\n• **Voy a tomar…** (I’m going to have…)\n• **¿Qué me recomienda de segundo plato?** (What do you recommend?)\n• **La cuenta, por favor.** (The bill, please.)\n• **Perdone, ¿nos trae la cuenta, por favor?** (Could you bring us the bill?)',
    { w: 710, size: 22, tab: 'FORMAL USTED', tabCol: '#0F766E', stroke: ES9.teal, boldFill: '#FFE45C' });

  /* 4. Pedir vs Preguntar Verb Split ('pedir') */
  const pedG = es9Compare(d.fg,
    { title: '✓ PEDIR (TO ORDER)', col: ES9.good, body: 'Use **pedir** to order or ask for food & drinks!\n\n• **Pido** la tortilla.\n• **Pedí** una paella.\n• ¿Qué vas a **pedir**?' },
    { title: '✗ PREGUNTAR (QUESTIONS)', col: ES9.bad, body: 'Use **preguntar** ONLY to ask a question!\n\n✗ **Pregunté** una paella.\n✓ **Pedí** una paella.\n(Never order with preguntar!)' },
    { w: 710 });

  /* 5. Real-World Spain Dining Culture ('culture') */
  const cultG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -190, 'REAL-WORLD SPANISH DINING CULTURE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sobreB = G(cultG); tr(sobreB, 0, -68);
  E('rect', { x: -324, y: -80, width: 648, height: 160, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 3 }, sobreB);
  // Coffee cup icon on left
  E('rect', { x: -292, y: -22, width: 52, height: 42, rx: 8, fill: '#FEF3C7', stroke: '#92400E', 'stroke-width': 3 }, sobreB);
  E('path', { d: 'M-240,-12 Q-224,-12 -224,0 Q-224,12 -240,12', fill: 'none', stroke: '#FEF3C7', 'stroke-width': 4 }, sobreB);
  E('ellipse', { cx: -266, cy: 24, rx: 38, ry: 7, fill: '#FDE68A' }, sobreB);
  const hw = heatWaves(sobreB, { n: 2, h: 28, spacing: 14, color: '#FDE68A', width: 3 }); tr(hw, -266, -28);
  T(sobreB, -206, -42, 'LA SOBREMESA (30–60 MINUTES)', { size: 21, weight: 800, fill: '#FFE45C' });
  const sLns = es9Wrap('Relaxed chatting over coffee after finishing your meal — Spanish waiters never rush you with the bill until you ask **La cuenta, por favor**!', 17.5, 504, FB, 700);
  sLns.forEach((ln, k) => T(sobreB, -206, -8 + k * 25, ln, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB }));

  const tapasB = G(cultG); tr(tapasB, 0, 118);
  E('rect', { x: -324, y: -76, width: 648, height: 156, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, tapasB);
  // Shared tapas plate icon
  E('circle', { cx: -266, cy: 2, r: 34, fill: '#F8FAFC', stroke: '#0284C7', 'stroke-width': 3 }, tapasB);
  E('circle', { cx: -278, cy: -8, r: 9, fill: '#F59E0B' }, tapasB);
  E('circle', { cx: -254, cy: -6, r: 9, fill: '#EA580C' }, tapasB);
  E('circle', { cx: -266, cy: 14, r: 9, fill: '#84CC16' }, tapasB);
  T(tapasB, -206, -38, 'TAPAS & RACIONES (SHARING CULTURE)', { size: 21, weight: 800, fill: ES9.sky });
  const tLns = es9Wrap('Instead of individual plates, friends share **raciones** across the table: **croquetas**, **patatas bravas**, **calamares**, and **tortilla**!', 17.5, 504, FB, 700);
  tLns.forEach((ln, k) => T(tapasB, -206, -4 + k * 25, ln, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));

  /* 6. Worked Order ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED EXAMPLE — ORDERING STARTER & DRINK**\n“For the starter I would like the salad, and to drink a still water, please.”\n\n• Starter uses **de**: **De primer plato quisiera la ensalada,**\n• Drink switches to **para**: **y para beber un agua sin gas, por favor.**\n\n(Also great: **una botella de agua sin gas, por favor.**)',
    { w: 710, size: 22, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dddp') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('polite') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pedir') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(menuG, at('menu') + 0.06, end('menu') + 0.2, 775, 385);
  d.pop(dddpG, at('dddp') + 0.06, end('dddp') + 0.2, 775, 385);
  d.pop(polCard, at('polite') + 0.06, end('polite') + 0.2, 775, 375);
  d.pop(pedG, at('pedir') + 0.06, end('pedir') + 0.2, 775, 375);
  d.pop(cultG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    mItems.forEach((r, i) => op(r, P(t, mid('menu', 0.14 + i * 0.16), 0.22, pop)));
    courses.forEach((r, i) => op(r, P(t, mid('dddp', 0.10 + i * 0.18), 0.24, pop)));
    op(swNote, P(t, mid('dddp', 0.80), 0.22, pop));
    op(sobreB, P(t, mid('culture', 0.08), 0.24, pop));
    op(tapasB, P(t, mid('culture', 0.54), 0.24, pop));
    hw.upd(t);
  };
});
