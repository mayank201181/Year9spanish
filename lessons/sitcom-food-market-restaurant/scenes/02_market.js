/* Scene 2: Market weights, packs & prices (market).
   Showpieces: Weight + DE + Naked Noun Discovery Board, Covered Mercado Municipal Awning
   & 4 Specialist Stalls, Exact Weights Ladder + cien vs ciento bar, Masculine vs Feminine
   Container Shelf, Formal Usted Stall Dialogue, and Animated La Frutería Receipt Calculator (€3.00)! */
scene('market', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: Weight + DE + Naked Noun ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'MARKET QUANTITY GOLDEN FORMULA', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['1.', 'Quiero **un kilo de** manzanas.', '✗ NOT de las manzanas', ES9.good],
    ['2.', 'Póngame **medio kilo de** jamón.', '✗ NOT un medio kilo', ES9.sky],
    ['3.', 'Necesito **una docena de** huevos.', '✓ Keep mandatory DE!', ES9.violet],
  ].map(([num, sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -108 + i * 82);
    E('rect', { x: -324, y: -32, width: 648, height: 66, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, num, { size: 22, weight: 800, fill: col });
    T(r, -264, 7, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 306, 7, note, { size: 16, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const hookBar = G(discG); tr(hookBar, 0, 162);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(245,183,49,0.20)', stroke: ES9.gold, 'stroke-width': 3 }, hookBar);
  T(hookBar, 0, -10, 'MEMORY HOOK: WEIGHT + DE + NAKED NOUN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hookBar, 0, 22, 'Zero **el/la/los/las** after **de** · Zero **un** before **medio**!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Covered Mercados Municipales & 4 Specialist Stalls ('stalls') */
  const stallG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, stallG);
  // Decorative market awning stripes along top
  for (let i = 0; i < 10; i++) {
    E('rect', { x: -340 + i * 68, y: -222, width: 68, height: 34, rx: 6, fill: i % 2 === 0 ? '#DC2626' : '#FEF3C7' }, stallG);
  }
  T(stallG, 0, -148, 'MERCADOS MUNICIPALES — SPECIALIST STALLS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stalls = [
    ['la frutería', 'Fruit & veg stall\n(manzanas, fresas, tomates)', '#22C55E'],
    ['la carnicería', 'Butcher’s stall\n(jamón, pollo, carne)', '#FB7185'],
    ['la pescadería', 'Fishmonger’s stall\n(gambas, atún, pescado)', '#38BDF8'],
    ['la panadería', 'Bakery stall\n(una barra de pan, pasteles)', '#F5B731'],
  ].map(([sp, desc, col], i) => {
    const cx = i % 2 === 0 ? -164 : 164, cy = Math.floor(i / 2) === 0 ? -48 : 66;
    const s = G(stallG); tr(s, cx, cy);
    E('rect', { x: -152, y: -46, width: 304, height: 94, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, s);
    T(s, 0, -12, sp, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(s, 0, 14, desc, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return s;
  });
  const mktFoot = G(stallG); tr(mktFoot, 0, 174);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, mktFoot);
  T(mktFoot, 0, 8, 'Famous icons: Madrid’s **Mercado de San Miguel** · Barcelona’s **La Boqueria**!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: Market Weights Ladder & Cien vs Ciento ('weights') */
  const wtG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, wtG);
  T(wtG, 0, -190, 'WEIGHTS & MEASURES (PESO)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wts = [
    ['100 g',  'cien gramos de queso', 0.20, ES9.sky],
    ['200 g',  'doscientos gramos de jamón', 0.34, ES9.teal],
    ['250 g',  'un cuarto de kilo de aceitunas', 0.46, ES9.violet],
    ['500 g',  'medio kilo de tomates', 0.66, ES9.gold],
    ['1 kg',   'un kilo de patatas', 0.90, ES9.good],
    ['1 L',    'un litro de leche', 0.90, ES9.accent2],
  ].map(([amt, sp, frac, col], i) => {
    const r = G(wtG); tr(r, 0, -134 + i * 50);
    E('rect', { x: -324, y: -19, width: 88, height: 38, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -280, 6, amt, { size: 17, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -224, y: -19, width: 548, height: 38, rx: 9, fill: 'rgba(255,255,255,0.06)' }, r);
    E('rect', { x: -224, y: -19, width: Math.round(548 * frac), height: 38, rx: 9, fill: col, opacity: 0.22 }, r);
    T(r, -206, 6, sp, { size: 19, weight: 700, fill: '#FFFFFF' });
    return r;
  });
  const cienBar = G(wtG); tr(cienBar, 0, 182);
  E('rect', { x: -324, y: -30, width: 648, height: 60, rx: 13, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, cienBar);
  T(cienBar, 0, 6, '**cien** = 100 (**cien gramos**) · **ciento** = 101–199 (**ciento cincuenta gramos**)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Containers & Special Pairs ('containers') */
  const cntG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -190, 'THE CONTAINER CONTROLS THE GENDER!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mBox = G(cntG); tr(mBox, -166, -12);
  E('rect', { x: -156, y: -140, width: 312, height: 280, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, mBox);
  T(mBox, 0, -104, 'MASCULINE (UN / MEDIO)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.sky });
  ['**un paquete** de galletas', '**un litro** de agua / leche', '**un trozo** de queso', '**medio kilo** de peras'].forEach((ln, k) => {
    T(mBox, -138, -56 + k * 46, '• ' + ln, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  });

  const fBox = G(cntG); tr(fBox, 166, -12);
  E('rect', { x: -156, y: -140, width: 312, height: 280, rx: 16, fill: 'rgba(251,113,133,0.12)', stroke: ES9.accent2, 'stroke-width': 3 }, fBox);
  T(fBox, 0, -104, 'FEMININE (UNA / MEDIA)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.accent2 });
  ['**una botella** de aceite', '**una lata** de atún / refresco', '**una caja** de cereales', '**una barra** de pan (loaf)', '**una / media docena** de huevos'].forEach((ln, k) => {
    T(fBox, -138, -58 + k * 40, '• ' + ln, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  const eggFoot = G(cntG); tr(eggFoot, 0, 174);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2.5 }, eggFoot);
  T(eggFoot, 0, 6, '**barra** & **docena** are fem. → **una barra de pan**, **media docena de huevos**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 5. Formal Usted Market Role-Play ('roleplay') */
  const rpG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, rpG);
  T(rpG, 0, -190, 'POLITE FORMAL USTED MARKET DIALOGUE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shopB = G(rpG); tr(shopB, -166, -12);
  E('rect', { x: -156, y: -140, width: 312, height: 280, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES9.gold, 'stroke-width': 3 }, shopB);
  T(shopB, 0, -104, 'EL / LA DEPENDIENTE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['**Buenos días, ¿qué desea?**', '**¿Qué le pongo?** (What can I get?)', '**¿Algo más?** (Anything else?)', '**Son cuatro euros con cincuenta.**'].forEach((ln, k) => {
    const lns = es9Wrap(ln, 16, 280, FB, 700);
    lns.forEach((s, j) => T(shopB, -138, -60 + k * 52 + j * 20, s, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
  });

  const custB = G(rpG); tr(custB, 166, -12);
  E('rect', { x: -156, y: -140, width: 312, height: 280, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: ES9.good, 'stroke-width': 3 }, custB);
  T(custB, 0, -104, 'EL / LA CLIENTE (YOU!)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.good });
  ['**Póngame** medio kilo de fresas.', '**Quisiera** una barra de pan.', '**Nada más, gracias.**', '**¿Cuánto es en total?**'].forEach((ln, k) => {
    const lns = es9Wrap(ln, 16.5, 280, FB, 700);
    lns.forEach((s, j) => T(custB, -138, -58 + k * 50 + j * 20, s, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB }));
  });

  const euroBar = G(rpG); tr(euroBar, 0, 174);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: ES9.sky, 'stroke-width': 2.5 }, euroBar);
  T(euroBar, 0, 6, 'Prices use **con**: €3.20 = **tres euros con veinte** · €4.50 = **cuatro con cincuenta**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  /* 6. Worked Translation ('worked1') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — MARKET ORDERS**\n**1.** “Give me half a kilo of tomatoes and a dozen eggs, please.”\n**Póngame medio kilo de tomates y una docena de huevos, por favor.**\n\n**2.** “I would like 200 grams of cheese and a loaf of bread.”\n**Quisiera doscientos gramos de queso y una barra de pan.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* 7. Showpiece: Animated La Frutería Receipt Calculator ('receipt') */
  const recG = G(d.fg);
  // Crisp paper receipt card
  E('rect', { x: -338, y: -236, width: 676, height: 472, rx: 20, fill: '#FFFDF5', stroke: '#B45309', 'stroke-width': 5 }, recG);
  E('rect', { x: -316, y: -216, width: 632, height: 52, rx: 12, fill: '#14532D' }, recG);
  T(recG, 0, -182, 'LA FRUTERÍA — RECEIPT MATHS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rRow1 = G(recG); tr(rRow1, 0, -110);
  E('rect', { x: -306, y: -30, width: 612, height: 62, rx: 12, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 2.5 }, rRow1);
  T(rRow1, -286, -2, '1. Medio kilo de manzanas (½ of €2.40/kg)', { size: 18, weight: 800, fill: '#1E293B' });
  T(rRow1, -286, 22, '€2.40 ÷ 2', { size: 16, weight: 700, fill: '#92400E', font: FB });
  T(rRow1, 286, 8, '€1.20', { size: 26, weight: 800, anchor: 'end', fill: '#B45309' });

  const rRow2 = G(recG); tr(rRow2, 0, -32);
  E('rect', { x: -306, y: -30, width: 612, height: 62, rx: 12, fill: '#FFEDD5', stroke: '#EA580C', 'stroke-width': 2.5 }, rRow2);
  T(rRow2, -286, -2, '2. Un kilo de naranjas (1 × €1.80/kg)', { size: 18, weight: 800, fill: '#1E293B' });
  T(rRow2, -286, 22, '1 full kilo', { size: 16, weight: 700, fill: '#9A3412', font: FB });
  T(rRow2, 286, 8, '€1.80', { size: 26, weight: 800, anchor: 'end', fill: '#C2410C' });

  E('line', { x1: -304, y1: 24, x2: 304, y2: 24, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, recG);

  const rTot = G(recG); tr(rTot, 0, 80);
  E('rect', { x: -306, y: -38, width: 612, height: 76, rx: 14, fill: '#DCFCE7', stroke: '#15803D', 'stroke-width': 3.5 }, rTot);
  T(rTot, -286, -4, 'TOTAL (€1.20 + €1.80)', { size: 18, weight: 800, fill: '#166534' });
  T(rTot, -286, 24, 'Son tres euros.', { size: 18, weight: 800, fill: '#15803D', font: FB });
  T(rTot, 286, 12, '€3.00', { size: 36, weight: 800, anchor: 'end', fill: '#15803D' });

  const fracBar = G(recG); tr(fracBar, 0, 174);
  E('rect', { x: -306, y: -32, width: 612, height: 64, rx: 12, fill: '#1E293B' }, fracBar);
  T(fracBar, 0, 7, 'QUICK KEY:  **cuarto** = 0.25  ·  **medio** = 0.5  ·  **docena** = 12', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('stalls') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('weights') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('containers') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('roleplay') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('receipt') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(stallG, at('stalls') + 0.06, end('stalls') + 0.2, 775, 385);
  d.pop(wtG, at('weights') + 0.06, end('weights') + 0.2, 775, 385);
  d.pop(cntG, at('containers') + 0.06, end('containers') + 0.2, 775, 385);
  d.pop(rpG, at('roleplay') + 0.06, end('roleplay') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(recG, at('receipt') + 0.06, end('receipt') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    op(hookBar, P(t, mid('discovery', 0.62), 0.24, pop));
    stalls.forEach((s, i) => op(s, P(t, mid('stalls', 0.18 + i * 0.14), 0.22, pop)));
    op(mktFoot, P(t, mid('stalls', 0.04), 0.24, pop));
    wts.forEach((r, i) => op(r, P(t, mid('weights', 0.05 + i * 0.08), 0.20, pop)));
    op(cienBar, P(t, mid('weights', 0.58), 0.24, pop));
    op(mBox, P(t, mid('containers', 0.10), 0.24, pop));
    op(fBox, P(t, mid('containers', 0.36), 0.24, pop));
    op(eggFoot, P(t, mid('containers', 0.62), 0.24, pop));
    op(shopB, P(t, mid('roleplay', 0.08), 0.24, pop));
    op(custB, P(t, mid('roleplay', 0.36), 0.24, pop));
    op(euroBar, P(t, mid('roleplay', 0.62), 0.24, pop));
    op(rRow1, P(t, mid('receipt', 0.14), 0.24, pop));
    op(rRow2, P(t, mid('receipt', 0.36), 0.24, pop));
    op(rTot, P(t, mid('receipt', 0.52), 0.26, pop));
    op(fracBar, P(t, mid('receipt', 0.66), 0.24, pop));
  };
});
