/* Scene 5: Opinions & 3-tense narratives (narratives).
   Showpieces: Student 1 vs Student 2 comparison, Custom Animated 3-Tense Narrative Bridge
   (N → P → F with glowing arrows), Connectives & lo mejor/peor Rack,
   Feminine Plural Agreement Trap (las vacaciones fueron divertidas),
   bueno vs bien split, and Worked Examples + T-C-O Audit. */
scene('narratives', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('plaza'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: Student 1 vs Student 2 ('discovery') */
  const stC = es9Compare(d.fg,
    { title: 'STUDENT 1 (BASIC)', col: ES9.bad,
      body: 'Fui a España. Nadé. **Fue bien.**\n\n• Only **1 tense** (preterite)\n• **Zero** connectives\n• Error: **fue bien** (needs **bueno / genial**!)' },
    { title: 'STUDENT 2 (TOP BAND!)', col: ES9.good,
      body: '**Normalmente voy** a la playa, **sin embargo** el verano pasado **fui** a los Pirineos. **Lo mejor fue que** hice senderismo y fue emocionante. El próximo año **voy a volver** porque me encanta la montaña.' },
    { w: 730 });

  /* 2. Showpiece: 3-Tense Holiday Narrative Bridge ('bridge') */
  const brG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, brG);
  T(brG, 0, -196, 'THE 3-TENSE HOLIDAY NARRATIVE BRIDGE (N → P → F)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bCols = [
    { x: -246, hd: 'N · PRESENT', sub: 'Normalmente (Habit)', col: ES9.sky, bg: '#0F2942',
      lines: ['Normalmente voy', 'a la costa con', 'mi familia porque', '**me encanta nadar.**'] },
    { x: 0,    hd: 'P · PRETERITE', sub: 'Pasado (Past Trip)', col: ES9.gold, bg: '#3B1D12',
      lines: ['El año pasado fui', 'a Italia y saqué fotos.', 'Lo mejor fue que', '**comí mucha pizza.**'] },
    { x: 246,  hd: 'F · FUTURE', sub: 'Futuro (Next Plan)', col: ES9.good, bg: '#113328',
      lines: ['Voy a viajar a', 'Japón (**viajaré**) y', 'me gustaría ver', '**Tokio y Kioto.**'] },
  ].map(c => {
    const p = G(brG); tr(p, c.x, -10);
    E('rect', { x: -94, y: -146, width: 188, height: 280, rx: 14, fill: c.bg, stroke: c.col, 'stroke-width': 3 }, p);
    T(p, 0, -112, c.hd, { size: 17, weight: 800, anchor: 'middle', fill: c.col });
    T(p, 0, -86, c.sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -78, y1: -72, x2: 78, y2: -72, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, p);
    c.lines.forEach((ln, k) => T(p, 0, -32 + k * 42, ln, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return p;
  });

  const arr1 = arrow(brG, -148, -10, -98, -10, { color: ES9.gold, width: 4, head: 14 });
  const arr2 = arrow(brG, 98, -10, 148, -10, { color: ES9.good, width: 4, head: 14 });
  const link1 = T(brG, -123, -28, 'sin\nembargo', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 14 });
  const link2 = T(brG, 123, -28, 'próximo\naño', { size: 11.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 14 });

  const brFoot = G(brG); tr(brFoot, 0, 178);
  E('rect', { x: -334, y: -28, width: 668, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, brFoot);
  T(brFoot, 0, 7, 'Tick all three letters in 60–90 words: **N**ormalmente · **P**asado · **F**uturo!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. High-Value Connectives & Balanced Highlights ('connectives') */
  const connG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, connG);
  T(connG, 0, -190, 'HIGH-VALUE CONNECTIVES & BALANCED OPINIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRows = [
    ['Contrast', '**sin embargo** (however) · **pero** (but) · **aunque** (although)', ES9.accent2],
    ['Addition', '**además** (furthermore) · **también** (also)', ES9.sky],
    ['Consequence', '**por eso** (therefore) · **así que** (so)', ES9.teal],
    ['Personal views', '**en mi opinión · creo que · diría que** + **porque / ya que**', ES9.gold],
    ['Best / Worst', '**lo mejor fue que…** / **lo peor fue que…** (+ preterite!)', ES9.good],
  ].map(([fn, sp, col], i) => {
    const r = G(connG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -324, y: -28, width: 648, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -310, y: -18, width: 150, height: 36, rx: 8, fill: 'rgba(0,0,0,0.4)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -235, 6, fn, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(r, -144, 6, sp, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 4. Adjective Agreement Trap ('agreement') */
  const agrG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, agrG);
  T(agrG, 0, -190, 'AGREEMENT TRAP: LAS VACACIONES = FEM. PLURAL!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aRows = [
    ['FEMININE PLURAL', '**Las vacaciones fueron fantásticas / divertidas / relajantes / inolvidables**', 'NEVER fue fantástico!', ES9.rose],
    ['MASCULINE SG.', '**El viaje fue largo / cómodo / aburrido / caro**', 'masc. sg. verb + adj.', ES9.sky],
    ['FEMININE SG.', '**La playa fue preciosa / tranquila / ruidosa**', 'fem. sg. verb + adj.', ES9.good],
  ].map(([tag, sp, note, col], i) => {
    const r = G(agrG); tr(r, 0, -98 + i * 116);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -14, tag, { size: 18, weight: 800, fill: col });
    T(r, 304, -14, note, { size: 16, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
    const lns = es9Wrap(sp, 19, 608, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 16 + k * 24, ln, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  /* 5. bueno vs bien ('buenobien') */
  const bbC = es9Compare(d.fg,
    { title: 'SER + ADJECTIVE (NOUN)', col: ES9.good,
      body: '**El viaje fue bueno / genial / increíble.**\n\n**ser** describes a **noun**, so pair it with an adjective!\nNEVER write **fue bien**!' },
    { title: 'LO PASÉ + ADVERB (VERB)', col: ES9.gold,
      body: '**¡Lo pasé bien / mal / fatal!**\n\n**bien** is an **adverb** (how you spent time), so pair it with **lo pasé**!' },
    { w: 720 });

  /* 6. Worked Example 1 — 3-Error Repair ('worked1') */
  const w1Card = es9Card(d.fg,
    '**WORKED EXAMPLE 1 — FIX ALL 3 CLASSIC ERRORS**\nWrong: El verano pasado **fui en** Grecia, **las vacaciones fue fantástico** y el año que viene **voy viajar** a Portugal.\n\n**1.** ir + place uses **a** → **fui a Grecia**\n**2.** fem. pl. agreement → **las vacaciones fueron fantásticas**\n**3.** keep **a** in future → **voy a viajar a Portugal**\nYour Turn: **Las vacaciones fueron divertidas.**',
    { w: 710, size: 20, tab: 'ERROR REPAIR', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 + T-C-O Audit ('worked2') */
  const w2Card = es9Card(d.fg,
    '**WORKED EXAMPLE 2 — BALANCED CONTRAST**\nUpgrade “Hizo sol. Perdí mi maleta.”:\n**Lo mejor fue que hizo mucho sol; sin embargo, lo peor fue que perdí mi maleta.**\n\n**FINAL CHECKLIST BEFORE SUBMITTING:**\n• **T-C-O Audit:** **T**enses (3!) · **C**onnectives · **O**pinions (+ **porque**)\n• **Agree-Back Check:** match every adjective back to its noun!',
    { w: 710, size: 20, tab: 'T-C-O AUDIT', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bridge') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('connectives') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('agreement') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('buenobien') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'lucas', cast: { lucas: { x: 250, y: 465, s: 1.0, mood: 'happy' } } });

  d.pop(stC, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 780, 385);
  d.pop(connG, at('connectives') + 0.06, end('connectives') + 0.2, 775, 385);
  d.pop(agrG, at('agreement') + 0.06, end('agreement') + 0.2, 775, 385);
  d.pop(bbC, at('buenobien') + 0.06, end('buenobien') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    bCols.forEach((c, i) => op(c, P(t, mid('bridge', 0.06 + i * 0.18), 0.22, pop)));
    arr1.set(P(t, mid('bridge', 0.24), 0.22, easeOut));
    arr2.set(P(t, mid('bridge', 0.44), 0.22, easeOut));
    op(link1, P(t, mid('bridge', 0.26), 0.2, linear));
    op(link2, P(t, mid('bridge', 0.46), 0.2, linear));
    op(brFoot, P(t, mid('bridge', 0.62), 0.22, pop));
    cRows.forEach((r, i) => op(r, P(t, mid('connectives', 0.04 + i * 0.12), 0.20, pop)));
    aRows.forEach((r, i) => op(r, P(t, mid('agreement', 0.06 + i * 0.26), 0.24, pop)));
  };
});
