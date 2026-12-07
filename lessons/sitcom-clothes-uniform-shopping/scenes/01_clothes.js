/* Scene 1: Clothes, colours & patterns (clothes).
   Showpieces: Spanish Outfit Word-Order Blueprint (with garment icons),
   Illustrated Spain-Standard Wardrobe Rack (llevar / ponerse / la ropa singular / traps),
   3-Group Colour Agreement Matrix + Marrón → Marrones Accent-Drop Explanation,
   Patterns & Fabrics Swatch Board, and Worked Examples from guide.ts. */
scene('clothes', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: 3 Authentic Outfits + 4-Slot Blueprint ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -194, 'SPANISH OUTFIT WORD ORDER & 3 HIDDEN RULES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const slots = [
    ['1. ARTICLE', 'una / unos / un', ES9.sky, -252],
    ['2. GARMENT', 'camiseta / vestido', ES9.gold, -84],
    ['3. COLOUR', 'roja / azules (agrees!)', ES9.good, 84],
    ['4. de + STYLE', 'de rayas (fixed!)', ES9.violet, 252],
  ].map(([hd, bd, col, x]) => {
    const s = G(discG); tr(s, x, -124);
    E('rect', { x: -76, y: -36, width: 152, height: 74, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, s);
    T(s, 0, -6, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(s, 0, 20, bd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return s;
  });

  const outfits = [
    { y: -22, sp: '1. una camiseta **roja** **de rayas**', note: 'Colour goes AFTER noun · de rayas NEVER becomes de rayo!', col: ES9.accent2, draw: g => {
      // Striped red T-shirt icon
      E('path', { d: 'M-22,-18 L-10,-22 Q0,-14 10,-22 L22,-18 L28,-6 L18,-2 L16,22 L-16,22 L-18,-2 L-28,-6 Z', fill: '#E11D48', stroke: '#FECDD3', 'stroke-width': 2 }, g);
      [-8, 2, 12].forEach(yy => E('line', { x1: -15, y1: yy, x2: 15, y2: yy, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g));
    } },
    { y: 74, sp: '2. unos vaqueros **azules**', note: 'Masculine plural article unos → 2-form azul adds -es!', col: ES9.sky, draw: g => {
      // Blue jeans icon
      E('path', { d: 'M-16,-22 L16,-22 L19,22 L4,22 L0,-2 L-4,22 L-19,22 Z', fill: '#2563EB', stroke: '#BFDBFE', 'stroke-width': 2 }, g);
    } },
    { y: 170, sp: '3. **un** **vestido** **negro** **de algodón**', note: 'TRAP: el vestido is grammatically MASCULINE! de algodón stays fixed!', col: ES9.gold, draw: g => {
      // Black dress icon
      E('path', { d: 'M-11,-22 L11,-22 L8,-4 L22,22 L-22,22 L-8,-4 Z', fill: '#1E293B', stroke: '#F5B731', 'stroke-width': 2.5 }, g);
    } },
  ].map(o => {
    const r = G(discG); tr(r, 0, o.y);
    E('rect', { x: -328, y: -40, width: 656, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: o.col, 'stroke-width': 2.5 }, r);
    const ic = G(r); tr(ic, -286, 0); o.draw(ic);
    T(r, -242, -6, o.sp, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -242, 22, o.note, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 2. Showpiece: Spain-Standard Wardrobe Rack ('vocab') */
  const vocG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, vocG);
  T(vocG, 0, -194, 'SPAIN-STANDARD WARDROBE & KEY VERBS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Verbs & la ropa singular banner
  const vTop = G(vocG); tr(vTop, 0, -138);
  E('rect', { x: -330, y: -32, width: 660, height: 64, rx: 13, fill: 'rgba(20,184,166,0.16)', stroke: ES9.teal, 'stroke-width': 2.5 }, vTop);
  T(vTop, 0, -6, '**llevar** (to wear) · **ponerse** (to put on)  —  ✗ NEVER bare **vestir**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vTop, 0, 20, '**la ropa** = clothes — ALWAYS singular! (**La ropa es cara**, ✗ las ropas son)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // Chrome clothes rail bar
  E('line', { x1: -322, y1: -88, x2: 322, y2: -88, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, vocG);

  const racks = [
    { x: -222, title: 'TOPS & COATS', col: ES9.sky, items: ['la camiseta (T-shirt)', 'la camisa (shirt)', 'la sudadera (hoodie)', 'el jersey → **los jerséis**', 'la chaqueta · el abrigo'] },
    { x: 0,    title: 'BOTTOMS & SUITS', col: ES9.gold, items: ['los vaqueros (jeans)', 'los pantalones (cortos)', 'la falda (skirt)', '**el vestido** (m. trap!)', '**el chándal** (á!) · el traje'] },
    { x: 222,  title: 'SHOES & EXTRAS', col: ES9.accent2, items: ['los zapatos (shoes)', 'las zapatillas (trainers)', 'las botas · calcetines', 'la corbata · el cinturón', 'la bufanda · gorra / gorro'] },
  ].map(rc => {
    const colG = G(vocG); tr(colG, rc.x, 38);
    // Hanger hook connecting to rail
    E('path', { d: 'M0,-126 Q0,-112 0,-108 L-34,-94 L34,-94 L0,-108', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3 }, colG);
    E('rect', { x: -102, y: -94, width: 204, height: 228, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: rc.col, 'stroke-width': 2.5 }, colG);
    T(colG, 0, -64, rc.title, { size: 16, weight: 800, anchor: 'middle', fill: rc.col });
    rc.items.forEach((it, k) => T(colG, 0, -28 + k * 34, it, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return colG;
  });

  const spNote = G(vocG); tr(spNote, 0, 198);
  E('rect', { x: -330, y: -24, width: 660, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2 }, spNote);
  T(spNote, 0, 6, 'Spain: **vaqueros · zapatillas · sudadera · jersey** (LatAm: jeans, tenis, buzo, suéter)', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFFFFF', font: FB });

  /* 3. Showpiece: 3-Group Colour Agreement Matrix + Marrón Accent Drop ('colours') */
  const colG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, colG);
  T(colG, 0, -194, 'COLOUR AGREEMENT: 3 GROUPS (ALWAYS AFTER NOUN!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cGroups = [
    ['1. ENDS IN -O (4 FORMS)', '-o / -a / -os / -as', 'abrigo **rojo** · falda **roja** · zapatos **negros** · botas **blancas**', ES9.sky],
    ['2. -E / CONSONANT (2 FORMS)', 'Same m/f sg; +s/+es pl.', 'camisa **azul** · vaqueros **azules** · pantalón **gris** · calcetines **grises**', ES9.good],
    ['3. INVARIABLE & 2-WORD', 'FREEZE — NEVER CHANGE!', 'chaqueta **azul marino** · pantalones **verde oscuro** · camisa **naranja / rosa**', ES9.violet],
  ].map(([hd, rl, ex, col], i) => {
    const r = G(colG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -330, y: -38, width: 660, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, -10, hd, { size: 17.5, weight: 800, fill: col });
    T(r, 310, -10, rl, { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
    T(r, -310, 22, ex, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const marBox = G(colG); tr(marBox, 0, 174);
  E('rect', { x: -330, y: -44, width: 660, height: 88, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: ES9.bad, 'stroke-width': 3 }, marBox);
  T(marBox, 0, -12, 'ACCENT-DROP RULE:  **marrón** (sg.)  →  **marrones** (pl., NO ó!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(marBox, 0, 20, 'Adding **-es** shifts stress to ma-**RRO**-nes (default **-s** rule), so the accent drops!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FFFFFF', font: FB });

  /* 4. Patterns, Materials & Two Strategies ('patterns') */
  const patG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, patG);
  T(patG, 0, -194, 'PATTERNS & MATERIALS (DE + NOUN = FIXED!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 mini fabric swatches
  const swatches = [
    { x: -242, lbl: 'de rayas', sub: 'striped', draw: g => {
      E('rect', { x: -38, y: -26, width: 76, height: 52, rx: 8, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2 }, g);
      [-14, 0, 14].forEach(yy => E('line', { x1: -36, y1: yy, x2: 36, y2: yy, stroke: '#FFFFFF', 'stroke-width': 4 }, g));
    } },
    { x: -80, lbl: 'de cuadros', sub: 'checked / plaid', draw: g => {
      E('rect', { x: -38, y: -26, width: 76, height: 52, rx: 8, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, g);
      [-18, 0, 18].forEach(xx => E('line', { x1: xx, y1: -25, x2: xx, y2: 25, stroke: '#FDE047', 'stroke-width': 2.5 }, g));
      [-10, 10].forEach(yy => E('line', { x1: -37, y1: yy, x2: 37, y2: yy, stroke: '#FDE047', 'stroke-width': 2.5 }, g));
    } },
    { x: 82, lbl: 'de lunares', sub: 'polka-dot', draw: g => {
      E('rect', { x: -38, y: -26, width: 76, height: 52, rx: 8, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 2 }, g);
      [[-20, -10], [0, -10], [20, -10], [-10, 10], [10, 10]].forEach(([cx, cy]) => E('circle', { cx, cy, r: 5, fill: '#FFFFFF' }, g));
    } },
    { x: 244, lbl: 'de flores', sub: 'floral', draw: g => {
      E('rect', { x: -38, y: -26, width: 76, height: 52, rx: 8, fill: '#6D28D9', stroke: '#DDD6FE', 'stroke-width': 2 }, g);
      [[-16, -6], [14, 8]].forEach(([cx, cy]) => {
        E('circle', { cx, cy, r: 9, fill: '#F472B6' }, g);
        E('circle', { cx, cy, r: 3.5, fill: '#FDE047' }, g);
      });
    } },
  ].map(sw => {
    const s = G(patG); tr(s, sw.x, -110);
    sw.draw(s);
    T(s, 0, 48, sw.lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(s, 0, 70, sw.sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return s;
  });

  const fabBox = G(patG); tr(fabBox, 0, 26);
  E('rect', { x: -330, y: -44, width: 660, height: 88, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES9.sky, 'stroke-width': 2.5 }, fabBox);
  T(fabBox, 0, -14, 'FABRICS (FIXED): **de algodón** (cotton) · **de lana** (wool) · **de cuero** (leather) · **de seda** (silk)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(fabBox, 0, 18, 'SLEEVES: **de manga corta / larga**   |   EXCEPTION: **liso / lisa** (plain — AGREES!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const stratBox = G(patG); tr(stratBox, 0, 152);
  E('rect', { x: -330, y: -58, width: 660, height: 118, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 2.5 }, stratBox);
  T(stratBox, -310, -26, '★ **Article-First Audit:** Check **un/una/unos/unas** first to reveal gender & number!', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(stratBox, -310, 8, '★ **Two-Word Freeze:** Freeze 2-word colours (**azul marino**) & any **de + noun**!', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(stratBox, -310, 42, '★ **Think Deeper:** Spanish allows **un pantalón gris** OR **unos pantalones grises**!', { size: 15, weight: 700, fill: '#CBD5E1', boldFill: '#38BDF8', font: FB });

  /* 5 & 6. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — EXACT OUTFIT AGREEMENT**\n**1.** “I wear a striped blue T-shirt, black jeans and white trainers.”\n**Llevo una camiseta azul de rayas, unos vaqueros negros y unas zapatillas blancas.**\n\n**2.** “I wear a red dress and brown shoes.”\n**Llevo un vestido rojo y unos zapatos marrones.** (m. **vestido** · no **ó**!)',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — FIX 3 OVER-AGREEMENT TRAPS**\n**WRONG:** Las ropas son muy cara y llevo una falda azula marina de cuadras.\n\n• **la ropa** is ALWAYS singular → **La ropa es muy cara**\n• 2-word colour stays frozen → **azul marino**\n• Checked pattern never changes → **de cuadros**\n**FIXED:** **La ropa es muy cara y llevo una falda azul marino de cuadros.**',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLE 2', tabCol: '#DC2626', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('colours') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('patterns') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 385);
  d.pop(colG, at('colours') + 0.06, end('colours') + 0.2, 775, 385);
  d.pop(patG, at('patterns') + 0.06, end('patterns') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    slots.forEach((s, i) => op(s, P(t, mid('discovery', 0.03 + i * 0.06), 0.22, pop)));
    outfits.forEach((r, i) => op(r, P(t, mid('discovery', 0.22 + i * 0.16), 0.24, pop)));
    op(vTop, P(t, mid('vocab', 0.04), 0.22, pop));
    racks.forEach((r, i) => op(r, P(t, mid('vocab', 0.16 + i * 0.14), 0.24, pop)));
    op(spNote, P(t, mid('vocab', 0.60), 0.22, pop));
    cGroups.forEach((r, i) => op(r, P(t, mid('colours', 0.06 + i * 0.16), 0.24, pop)));
    op(marBox, P(t, mid('colours', 0.56), 0.24, pop));
    swatches.forEach((s, i) => op(s, P(t, mid('patterns', 0.04 + i * 0.08), 0.22, pop)));
    op(fabBox, P(t, mid('patterns', 0.36), 0.24, pop));
    op(stratBox, P(t, mid('patterns', 0.54), 0.24, pop));
  };
});
