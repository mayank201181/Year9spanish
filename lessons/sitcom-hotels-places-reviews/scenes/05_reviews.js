/* Scene 5: Balanced reviews & opinion verbs (reviews).
   Hotel Miramar Review A vs B discovery, Showpiece R→P→C→V 4-Star TripAdvisor Blueprint,
   Imperfect Background vs Preterite Events split, Flip-Subject Past Opinion Grid (-ó vs -aron),
   Positive/Negative Review Adjectives, lo vs la recomiendo + no volveré nunca, and Worked Examples. */
scene('reviews', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Review A vs Review B Discovery ('discovery') */
  const revCmp = es9Compare(d.fg,
    { title: '✗ REVIEW A (BARE)', col: ES9.bad, body: 'El hotel fue bueno.\nLa piscina fue buena.\nVolveré.\n\nOnly one tense, zero balance, and repetitive adjectives!' },
    { title: '✓ REVIEW B (HOTEL MIRAMAR)', col: ES9.good, body: 'Le doy **cuatro de cinco estrellas**. **Por un lado**, **me encantó** la piscina climatizada y el personal fue muy amable. **Por otro lado**, **me decepcionó** el wifi porque **era** lento. **Aunque** hubo un pequeño problema, **lo recomiendo** y **volveré sin duda**.' },
    { w: 726 });

  /* 2. Showpiece: R → P → C → V 4-Part TripAdvisor Blueprint ('rpcv') */
  const bpG = hpPanel(d.fg, 722, 474, ES9.gold);
  T(bpG, -108, -196, '4-PART REVIEW BLUEPRINT: R → P → C → V', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bpStars = hpStars(bpG, 4, 5, 0.78); tr(bpStars, 232, -203, 0.78);

  const quads = [
    [-170, -82, 'R · STAY & RATING', 'Me alojé cuatro noches.', '**Le doy cuatro de cinco estrellas.**', ES9.gold],
    [170,  -82, 'P · PROS (Por un lado…)', '**Por un lado, me encantó** la ubicación…', 'Además, **me encantaron** las vistas.', ES9.good],
    [-170, 96,  'C · CONS (Por otro lado…)', '**Por otro lado, me decepcionó** el desayuno…', '**Sin embargo / Aunque…** era ruidosa.', ES9.rose],
    [170,  96,  'V · VERDICT & FUTURE', 'En resumen, **lo recomiendo** y **volveré**.', 'Neg: **no lo recomiendo · no volveré nunca**!', ES9.sky],
  ].map(([cx, cy, hd, l1, l2, col]) => {
    const q = G(bpG); tr(q, cx, cy);
    E('rect', { x: -162, y: -74, width: 324, height: 150, rx: 15, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, q);
    E('rect', { x: -152, y: -64, width: 304, height: 32, rx: 8, fill: col, opacity: 0.22 }, q);
    T(q, 0, -42, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(q, 0, 4, l1, { size: l1.length > 36 ? 13.3 : 14.2, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(q, 0, 40, l2, { size: l2.length > 36 ? 13 : 13.8, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: col, font: FB });
    return q;
  });

  /* 3. Showpiece: Imperfect Background vs Preterite Events ('imppret') */
  const ipG = hpPanel(d.fg, 722, 464, ES9.violet);
  T(ipG, 0, -186, 'IMPERFECT vs PRETERITE IN HOTEL REVIEWS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const impCol = G(ipG); tr(impCol, -172, 16);
  E('rect', { x: -162, y: -168, width: 324, height: 336, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, impCol);
  T(impCol, 0, -132, 'IMPERFECT (BACKGROUND)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(impCol, 0, -104, 'Sets the scene / ongoing state', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  [
    '**había** muchos turistas',
    '**estaba** cerca de la playa',
    'el wifi **era** lento',
    'el desayuno **estaba** frío',
    'la habitación **era** ruidosa',
  ].forEach((ln, i) => T(impCol, 0, -54 + i * 48, ln, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));

  const prtCol = G(ipG); tr(prtCol, 172, 16);
  E('rect', { x: -162, y: -168, width: 324, height: 336, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: ES9.good, 'stroke-width': 3 }, prtCol);
  T(prtCol, 0, -132, 'PRETERITE (EVENTS & VERDICT)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prtCol, 0, -104, 'One-off actions & reactions', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  [
    '**me alojé** cuatro noches',
    '**visité** el museo y **subí**',
    '**me encantó** la piscina',
    '**me decepcionó** el servicio',
    '**hubo** un problema · **fue** amable',
  ].forEach((ln, i) => T(prtCol, 0, -54 + i * 48, ln, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB }));

  /* 4. Flip-Subject Past Opinion Verbs Table ('opinions') */
  const opG = hpPanel(d.fg, 722, 464, ES9.rose);
  T(opG, 0, -186, 'FLIP-SUBJECT CHECK: PAST OPINION VERBS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(opG, -155, -142, 'WITH SINGULAR NOUN (-ó)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(opG, 172, -142, 'WITH PLURAL NOUN (-aron / -ieron)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const opRows = [
    ['I loved', '**me encantó** (la piscina)', '**me encantaron** (las vistas)', ES9.gold],
    ['I liked', '**me gustó** (el castillo)', '**me gustaron** (las ruinas)', ES9.sky],
    ['Disappointed', '**me decepcionó** (el servicio)', '**me decepcionaron** (las habitaciones)', ES9.rose],
    ['Seemed to me', '**me pareció** (moderno)', '**me parecieron** (caras)', ES9.violet],
  ].map(([en, sg, pl, col], i) => {
    const r = G(opG); tr(r, 0, -90 + i * 74);
    E('rect', { x: -334, y: -28, width: 668, height: 58, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.4 }, r);
    T(r, -318, 6, en, { size: 13.5, weight: 800, fill: col, font: FB });
    T(r, -214, 6, sg, { size: 15, weight: 800, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
    T(r, 20, 6, pl, { size: 14.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });
  T(opG, 0, 198, 'Look AFTER the verb: singular noun → -ó · plural noun → -aron / -ieron!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Positive & Negative Review Adjectives ('adjectives') */
  const adjCmp = es9Compare(d.fg,
    { title: '✓ POSITIVE ADJECTIVES', col: ES9.good, body: '**cómodo/a** (comfortable)\n**limpio/a** (clean) · **espacioso/a**\n**luminoso/a** (bright)\n**acogedor/a** (cosy / welcoming)\n**amable / simpático/a** (friendly)\n**impresionante · excelente**' },
    { title: '✗ NEGATIVE ADJECTIVES', col: ES9.bad, body: '**sucio/a** (dirty) · **ruidoso/a** (noisy)\n**antiguo/a** (old-fashioned)\n**pequeño/a** (small)\n**incómodo/a** (uncomfortable)\n**caro/a** (expensive) · **lento/a** (slow)\n**maleducado/a** (rude)' },
    { w: 720 });

  /* 6. lo recomiendo vs la recomiendo & Future Verdict ('recommend') */
  const recG = hpPanel(d.fg, 720, 444, ES9.sky);
  T(recG, 0, -176, 'CLOSING PRONOUN & SIMPLE FUTURE VERDICT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rM = G(recG); tr(rM, -170, -68);
  E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 15, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 3 }, rM);
  T(rM, 0, -28, 'MASCULINE NOUN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(rM, 0, 8, '**lo recomiendo**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(rM, 0, 42, 'el hotel · el albergue · el camping', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const rF = G(recG); tr(rF, 170, -68);
  E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 15, fill: '#1C2A4A', stroke: ES9.rose, 'stroke-width': 3 }, rF);
  T(rF, 0, -28, 'FEMININE NOUN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FB7185', font: FB });
  T(rF, 0, 8, '**la recomiendo**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(rF, 0, 42, 'la casa rural · la catedral · la ciudad', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -328, y: 24, width: 656, height: 162, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, recG);
  T(recG, 0, 62, 'CRISP SIMPLE FUTURE VERDICTS:', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(recG, 0, 104, '✓ Positive: **volveré sin duda**  (I will definitely return)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(recG, 0, 144, '✗ Negative: **no volveré nunca**  (Spanish double negative = 100% grammatical!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#FB7185', font: FB });

  /* 7. Worked Examples 1 & 2 ('worked') */
  const wkG = hpPanel(d.fg, 722, 456, ES9.good);
  T(wkG, 0, -182, 'WORKED PRACTICE: OPINION VERBS & CLOSINGS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['EX 1 · -ó vs -aron', 'Por un lado, **me encantaron** las vistas al mar; por otro lado, **me decepcionó** el restaurante.', ES9.sky],
    ['YOUR TURN', '**Me encantaron** las habitaciones; sin embargo, **me decepcionó** el ruido.', ES9.gold],
    ['EX 2 · CASA RURAL', '**Le doy cinco estrellas a esta casa rural; la recomiendo y volveré sin duda.**', ES9.good],
  ].map(([tag, ans, col], i) => {
    const r = G(wkG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -332, y: -46, width: 664, height: 94, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -16, tag, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -310, 22, ans, { size: ans.length > 74 ? 15.5 : 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rpcv') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('imppret') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('opinions') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('adjectives') - 0.05, { set: 'room', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('recommend') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(revCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(bpG, at('rpcv') + 0.06, end('rpcv') + 0.2, 775, 390);
  d.pop(ipG, at('imppret') + 0.06, end('imppret') + 0.2, 775, 385);
  d.pop(opG, at('opinions') + 0.06, end('opinions') + 0.2, 775, 385);
  d.pop(adjCmp, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 385);
  d.pop(recG, at('recommend') + 0.06, end('recommend') + 0.2, 775, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    quads.forEach((q, i) => op(q, P(t, mid('rpcv', 0.08 + i * 0.20), 0.24, pop)));
    op(impCol, P(t, mid('imppret', 0.12), 0.26, pop));
    op(prtCol, P(t, mid('imppret', 0.50), 0.26, pop));
    opRows.forEach((r, i) => op(r, P(t, mid('opinions', 0.10 + i * 0.18), 0.24, pop)));
    op(rM, P(t, mid('recommend', 0.12), 0.24, pop));
    op(rF, P(t, mid('recommend', 0.36), 0.24, pop));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.06 + i * 0.28), 0.25, pop)));
  };
});
