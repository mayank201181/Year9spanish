/* Scene 3: Pharmacy, remedies & desde hace (pharmacy).
   Real Spain Healthcare (glowing green cross, farmacia de guardia, centro de salud, 112),
   Showpiece Animated Present-Tense + desde hace Timeline, Asking "How long?",
   9-Tile Spain-Standard Pharmacy Shelf (hlIcon), Medical Advice + Infinitives, Worked Examples. */
scene('pharmacy', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('sra_ruiz'); d.who('lucas');

  /* 1. Real Spain Healthcare Map ('culture') */
  const culG = hlPanel(d.fg, 720, 460, ES9.good);
  T(culG, 0, -184, 'REAL SPAIN: WHERE TO GO WHEN YOU ARE ILL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const crossG = hlGreenCross(culG, 0.92); tr(crossG, -242, -58, 0.92);
  E('rect', { x: -168, y: -132, width: 498, height: 148, rx: 16, fill: '#1C2A4A', stroke: '#22C55E', 'stroke-width': 3 }, culG);
  T(culG, -146, -94, '**La farmacia** (Glowing Neon Green Cross!)', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#4ADE80' });
  T(culG, -146, -58, 'First stop for colds, coughs, bites & sunburn.', { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
  T(culG, -146, -26, 'One **farmacia de guardia** stays open **24 hours**!', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cBoxes = [
    [-218, 108, 'el centro de salud', 'Local GP clinic', ES9.sky],
    [0,    108, 'el hospital / urgencias', 'Hospital / A&E', ES9.rose],
    [218,  108, 'EU Emergency: 112', 'Free universal helpline', ES9.gold],
  ].map(([cx, cy, t1, t2, col]) => {
    const cg = G(culG); tr(cg, cx, cy);
    E('rect', { x: -102, y: -52, width: 204, height: 108, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, 0, -12, t1, { size: t1.length > 20 ? 15.5 : 17.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 22, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });

  /* 2. Showpiece: Animated Present Tense + desde hace Timeline ('desdehace') */
  const dhG = hlPanel(d.fg, 720, 470, ES9.violet);
  T(dhG, 0, -192, 'ONGOING SYMPTOMS: PRESENT TENSE + DESDE HACE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated timeline bar
  const tlBox = G(dhG); tr(tlBox, 0, -96);
  E('rect', { x: -332, y: -62, width: 664, height: 124, rx: 16, fill: '#111B33', stroke: ES9.sky, 'stroke-width': 2.5 }, tlBox);
  E('line', { x1: -246, y1: 4, x2: 236, y2: 4, stroke: '#334155', 'stroke-width': 8, 'stroke-linecap': 'round' }, tlBox);
  const tlProg = E('line', { x1: -246, y1: 4, x2: 236, y2: 4, stroke: ES9.good, 'stroke-width': 8, 'stroke-linecap': 'round' }, tlBox);
  E('circle', { cx: -246, cy: 4, r: 10, fill: ES9.sky }, tlBox);
  const nowPulse = E('circle', { cx: 236, cy: 4, r: 16, fill: 'none', stroke: ES9.good, 'stroke-width': 3 }, tlBox);
  E('circle', { cx: 236, cy: 4, r: 11, fill: ES9.good }, tlBox);
  T(tlBox, -246, -24, '3 días atrás', { size: 15, weight: 800, anchor: 'middle', fill: ES9.sky, font: FB });
  T(tlBox, -246, 36, 'Pain started', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tlBox, -4, -20, '←  desde hace tres días  →', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(tlBox, 236, -24, 'AHORA (PRESENT!)', { size: 15, weight: 800, anchor: 'middle', fill: ES9.good, font: FB });
  T(tlBox, 236, 36, 'Still hurting!', { size: 14, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const dhRows = [
    ['✓ **Me duele** la garganta **desde hace tres días.**', 'My throat has hurt for 3 days.', ES9.good],
    ['✓ **Tengo** tos **desde hace una semana.**', 'I have had a cough for 1 week.', ES9.sky],
    ['✓ **Estoy** mareado **desde hace dos horas.**', 'I have felt dizzy for 2 hours.', ES9.gold],
    ['✓ **Me duelen** los oídos **desde hace cuatro días.**', 'My ears have hurt for 4 days.', ES9.violet],
  ].map(([es, en, col], i) => {
    const r = G(dhG); tr(r, 0, -4 + i * 44);
    E('rect', { x: -332, y: -17, width: 664, height: 36, rx: 9, fill: '#1C2A4A', stroke: col, 'stroke-width': 2 }, r);
    T(r, -312, 6, es, { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, 312, 6, en, { size: 14, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });

  E('rect', { x: -332, y: 166, width: 664, height: 42, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, dhG);
  T(dhG, 0, 193, '✗ NEVER he tenido / me dolió + desde hace!  Keep the verb in the PRESENT!', { size: 16, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });

  /* 3. Asking "How long?" & Flipped Order ('howlong') */
  const hlG = hlPanel(d.fg, 718, 446, ES9.gold);
  T(hlG, 0, -176, 'ASKING “HOW LONG?” & WORD-ORDER FLIP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const qCards = [
    ['DOCTOR QUESTION 1', '**¿Desde cuándo** te duele la cabeza?', 'Since when has your head hurt? (accent on cuándo!)', ES9.sky],
    ['DOCTOR QUESTION 2', '**¿Cuánto tiempo hace que** tienes fiebre?', 'How long have you had a fever? (accent on Cuánto!)', ES9.gold],
    ['TIME-FIRST ALTERNATIVE', '**Hace dos días que** tengo fiebre.', 'Put time first with Hace + time + que + Present! Accent on días!', ES9.good],
  ].map(([tag, es, en, col], i) => {
    const r = G(hlG); tr(r, 0, -86 + i * 114);
    E('rect', { x: -330, y: -46, width: 660, height: 94, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -306, -18, tag, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -306, 12, es, { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -306, 38, en, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 4. Showpiece: 9-Tile Spain-Standard Pharmacy Shelf ('remedies') */
  const remG = hlPanel(d.fg, 724, 482, ES9.teal);
  T(remG, 0, -204, 'SPAIN’S PHARMACY SHELF & DOSAGE PHRASES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const items = [
    ['las pastillas', 'tablets / pills', 'pill', ES9.rose],
    ['el jarabe', 'cough syrup', 'syrup', ES9.gold],
    ['la crema / pomada', 'cream / ointment', 'cream', ES9.sky],
    ['una tirita', 'plaster (vs curita)', 'plaster', ES9.gold],
    ['una venda', 'bandage (sprains)', 'bandage', ES9.good],
    ['las gotas', 'eye / ear drops', 'drops', ES9.sky],
    ['la receta', 'prescription / recipe', 'rx', ES9.violet],
    ['el antibiótico', 'needs prescription', 'pill', ES9.rose],
    ['la escayola', 'plaster cast', 'cast', ES9.good],
  ];
  const shelfTiles = items.map(([es, en, ic, col], i) => {
    const c = i % 3, r = Math.floor(i / 3);
    const tg = G(remG); tr(tg, (c - 1) * 224, -118 + r * 114);
    E('rect', { x: -104, y: -48, width: 208, height: 98, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, tg);
    const ico = hlIcon(tg, ic, 0.56); tr(ico, -70, -4, 0.56);
    T(tg, -34, -8, es, { size: es.length > 15 ? 14 : 15.5, weight: 800, fill: '#FFFFFF', font: FB });
    T(tg, -34, 20, en, { size: 12.5, weight: 700, fill: col, font: FB });
    return tg;
  });

  E('rect', { x: -332, y: 174, width: 664, height: 48, rx: 11, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, remG);
  T(remG, 0, 204, 'DOSAGE:  **dos veces al día** · **cada ocho horas** · **antes / después de comer**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Medical Advice Frames + Infinitives ('advice') */
  const advG = hlPanel(d.fg, 720, 466, ES9.sky);
  T(advG, 0, -188, 'GIVING MEDICAL ADVICE: MODAL + INFINITIVE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const advF = hlFormula(advG, 'NEVER CONJUGATE THE SECOND VERB!', [
    { role: 'ADVICE FRAME', main: 'Tienes que / Debes', sub: 'Tiene que (usted) / Hay que', col: ES9.gold, flex: 1.25, size: 17 },
    { role: 'INFINITIVE (-ar/-er/-ir)', main: 'descansar / beber / tomar', sub: 'stays unchanged!', col: ES9.good, flex: 1.45, size: 17 },
  ], { w: 672, h: 130, stroke: ES9.sky });
  tr(advF, 0, -90);

  const advList = [
    ['**Tienes que** (tú) / **Tiene que** (polite usted) / **Debes / Deberías / Hay que / Es importante**', ES9.gold],
    ['• **descansar en cama** (rest in bed)  ·  **beber mucha agua / líquidos**', ES9.sky],
    ['• **tomar estas pastillas**  ·  **evitar el sol**  ·  **no hacer deporte**', ES9.good],
    ['★ REFLEXIVE: **Tienes que ponerte esta crema**  (= **Te tienes que poner**)', ES9.rose],
  ].map(([txt, col], i) => {
    const r = G(advG); tr(r, 0, 18 + i * 50);
    E('rect', { x: -334, y: -20, width: 668, height: 42, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -314, 7, txt, { size: txt.length > 74 ? 14.5 : 16.5, weight: 800, fill: '#FFFFFF', boldFill: col, font: FB });
    return r;
  });

  /* 6. Worked Examples 1 & 2 ('worked') */
  const wkG = hlPanel(d.fg, 720, 458, ES9.good);
  T(wkG, 0, -184, 'WORKED PRACTICE: DESDE HACE & PHARMACY ADVICE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['EX 1 · HEADACHE', '“I have had a headache for two days and I need some pills.”', '**Me duele la cabeza desde hace dos días y necesito unas pastillas.**', ES9.sky],
    ['YOUR TURN', '“I have had a cough for four days.”', '**Tengo tos desde hace cuatro días.**  (Present + accent on días!)', ES9.gold],
    ['EX 2 · ADVICE', 'Pharmacist to a teenager (tú): syrup twice a day + rest in bed', '**Tienes que tomar este jarabe dos veces al día y descansar en cama.**', ES9.good],
  ].map(([tag, pr, ans, col], i) => {
    const r = G(wkG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -334, y: -48, width: 668, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -312, -20, tag, { size: 14.5, weight: 800, fill: col, font: FB });
    T(r, -162, -20, pr, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -312, 22, ans, { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('desdehace') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('howlong') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('remedies') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('advice') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(culG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(dhG, at('desdehace') + 0.06, end('desdehace') + 0.2, 775, 388);
  d.pop(hlG, at('howlong') + 0.06, end('howlong') + 0.2, 775, 385);
  d.pop(remG, at('remedies') + 0.06, end('remedies') + 0.2, 775, 388);
  d.pop(advG, at('advice') + 0.06, end('advice') + 0.2, 775, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    crossG.upd(t);
    cBoxes.forEach((b, i) => op(b, P(t, mid('culture', 0.28 + i * 0.18), 0.24, pop)));

    const prog = P(t, at('desdehace') + 0.25, 1.4, easeOut);
    attr(tlProg, 'x2', lerp(-246, 236, prog));
    const pw = wave(t, 1.1);
    tr(nowPulse, 236, 4, 0.8 + 0.5 * pw);
    op(nowPulse, 1 - 0.7 * pw);
    dhRows.forEach((r, i) => op(r, P(t, mid('desdehace', 0.22 + i * 0.15), 0.24, pop)));

    qCards.forEach((c, i) => op(c, P(t, mid('howlong', 0.08 + i * 0.26), 0.25, pop)));
    shelfTiles.forEach((c, i) => op(c, P(t, mid('remedies', 0.04 + i * 0.075), 0.22, pop)));
    advList.forEach((r, i) => op(r, P(t, mid('advice', 0.12 + i * 0.18), 0.24, pop)));
    wRows.forEach((r, i) => op(r, P(t, mid('worked', 0.06 + i * 0.28), 0.25, pop)));
  };
});
