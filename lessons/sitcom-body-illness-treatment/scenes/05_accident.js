/* Scene 5: Past accidents & 3-tense arc (accident).
   Football Diary 3-Tense Discovery, Powerhouse Preterite Accident Verbs Table,
   Showpiece Preterite Accent Split (Accented vs Zero-Accent Irregulars),
   Showpiece 3-Tense Health Narrative Arc, and Worked Examples 1 & 2. */
scene('accident', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza'); d.who('lucas');

  /* 1. Football Diary Discovery ('discovery') */
  const disG = hlPanel(d.fg, 720, 456, ES9.gold);
  T(disG, 0, -184, 'WEEKEND FOOTBALL DIARY: SPOT ALL 3 TENSES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -332, y: -146, width: 664, height: 174, rx: 16, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 3 }, disG);
  T(disG, -308, -106, '«El sábado pasado **me caí** jugando al fútbol y **me torcí**', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  T(disG, -308, -70, 'el tobillo. **Fui** al hospital y el médico me **dio** una venda.', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  T(disG, -308, -34, 'Ahora **estoy** mejor, así que la semana que viene', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(disG, -308, 2, '**descansaré** en casa.»', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const tBadges = [
    [-218, 114, '1. PRETERITE', 'me caí · me torcí · fui · dio', ES9.rose],
    [0,    114, '2. PRESENT', 'Ahora estoy mejor', ES9.sky],
    [218,  114, '3. FUTURE', 'descansaré en casa', ES9.good],
  ].map(([cx, cy, hd, bd, col]) => {
    const cg = G(disG); tr(cg, cx, cy);
    E('rect', { x: -102, y: -48, width: 204, height: 98, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -12, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 22, bd, { size: bd.length > 22 ? 13 : 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return cg;
  });

  /* 2. Powerhouse Preterite Accident Verbs ('verbs') */
  const vbG = hlPanel(d.fg, 724, 480, ES9.violet);
  T(vbG, 0, -200, 'POWERHOUSE PRETERITE ACCIDENT VERBS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vRows = [
    ['**caerse** → **me caí / se cayó**', 'fell (i between vowels → y!)', ES9.rose],
    ['**romperse / torcerse / cortarse**', '**me rompí / me torcí / me corté**', ES9.gold],
    ['**jugar** (-gar → -gué!)', '**jugué** al rugby / al fútbol', ES9.sky],
    ['**ir** → **fui / fue**  ·  **dar** → **di / dio**', 'went to A&E · gave pills (NO accent!)', ES9.good],
    ['**hacer** → **hice / hizo**  ·  **poner** → **puse / puso**', 'did an X-ray · put on a cast', ES9.sky],
    ['**tener que** → **tuve que**  ·  **estar** → **estuve**', 'had to stay in bed · was (NO accent!)', ES9.violet],
    ['**examinar** → **examiné / examinó**', 'examined (regular → accent!)', ES9.gold],
  ].map(([l, r, col], i) => {
    const g = G(vbG); tr(g, 0, -142 + i * 54);
    E('rect', { x: -334, y: -22, width: 668, height: 46, rx: 10, fill: '#1C2A4A', stroke: col, 'stroke-width': 2 }, g);
    T(g, -314, 6, l, { size: 15.2, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(g, 314, 6, r, { size: 14, weight: 700, anchor: 'end', fill: col, font: FB });
    return g;
  });

  /* 3. Showpiece: Acento's Preterite Accent Split ('accentsplit') */
  const accG = hlPanel(d.fg, 718, 456, ES9.rose);
  T(accG, 0, -182, 'ACENTO’S PRETERITE ACCENT SPLIT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const accCmp = es9Compare(accG,
    { title: '✓ NEED ACCENTS', body: '**me caí** · **me rompí** · **me torcí**\n**me corté** · **examinó** · **compré**\nRegular verbs + **caerse** ALWAYS wear accents!', col: ES9.good },
    { title: '✗ ZERO ACCENT', body: '**fui** · **dio** · **hizo**\n**puso** · **tuve** · **estuve**\nIrregulars NEVER take accents (**fuí / dió** ✗)!', col: ES9.bad },
    { w: 668 });
  tr(accCmp, 0, -24);

  E('rect', { x: -332, y: 118, width: 664, height: 80, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, accG);
  T(accG, -22, 152, '✗ Ayer fuí al hospital y el médico me dió pastillas.', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(accG, -22, 182, '✓ Ayer **fui** al hospital y el médico me **dio** pastillas.', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const badAccX = cross(accG, 16, '#EF4444'); tr(badAccX, 294, 158);

  /* 4. Showpiece: 3-Tense Health Narrative Arc ('threetense') */
  const arcG = hlPanel(d.fg, 724, 466, ES9.gold);
  T(arcG, 0, -188, 'TOP-BAND 3-TENSE HEALTH NARRATIVE ARC', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stages = [
    [-226, '1. PRETERITE', 'Ayer / El sábado', ['• Me caí en el parque', '• Me torcí el tobillo', '• Fui a urgencias', '• El médico me dio', '  una venda & pastillas'], ES9.rose],
    [0,    '2. PRESENT', 'Hoy / Ahora', ['• Ahora me encuentro', '  mucho mejor', '• Todavía me duele', '  un poco el tobillo', '• Tomo pastillas'], ES9.sky],
    [226,  '3. FUTURE', 'Mañana / Próxima sem.', ['• Voy a descansar', '• No voy a hacer deporte', '• Volveré al médico', '• Seguiré sus consejos', '• Beberé mucha agua'], ES9.good],
  ].map(([cx, hd, sub, lines, col]) => {
    const cg = G(arcG); tr(cg, cx, 18);
    E('rect', { x: -102, y: -168, width: 204, height: 342, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -138, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -112, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    lines.forEach((ln, k) => T(cg, -90, -64 + k * 46, ln, { size: 14.5, weight: 800, fill: '#FFFFFF', font: FB }));
    return cg;
  });
  T(arcG, -113, 18, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arcG, 113,  18, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Worked Practice 1 ('worked1') */
  const wk1G = hlPanel(d.fg, 720, 444, ES9.good);
  T(wk1G, 0, -176, 'WORKED PRACTICE 1: ACCIDENT & PHARMACY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const w1Rows = [
    ['EX 1 · BIKE ACCIDENT', '“Yesterday I fell off my bike, went to the hospital, and the doctor gave me pills.”', '**Ayer me caí de la bicicleta, fui al hospital y el médico me dio pastillas.**', 'Accent on caí & médico · a + el = al · ZERO accent on fui & dio!', ES9.sky],
    ['YOUR TURN · PHARMACY', '“Yesterday I went to the pharmacy and I bought cough syrup.”', '**Ayer fui a la farmacia y compré jarabe para la tos.**', 'Irregular fui (NO accent!) + regular compré (accent on é!)', ES9.gold],
  ].map(([tag, pr, ans, note, col], i) => {
    const r = G(wk1G); tr(r, 0, -66 + i * 168);
    E('rect', { x: -332, y: -70, width: 664, height: 142, rx: 15, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -40, tag, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -310, -12, pr, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -310, 22, ans, { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -310, 52, note, { size: 14, weight: 700, fill: col, font: FB });
    return r;
  });

  /* 6. Worked Practice 2 ('worked2') */
  const wk2G = hlPanel(d.fg, 718, 434, ES9.gold);
  T(wk2G, 0, -168, 'WORKED PRACTICE 2: FUTURE RECOVERY FINISH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const xIco = hlIcon(wk2G, 'bandage', 0.95); tr(xIco, -252, -62, 0.95);
  E('rect', { x: -186, y: -124, width: 516, height: 130, rx: 15, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 2.8 }, wk2G);
  T(wk2G, -164, -84, 'PROMPT (Preterite + Future recovery):', { size: 15.5, weight: 800, fill: ES9.sky, font: FB });
  T(wk2G, -164, -48, '«El médico me puso una venda, así que esta semana…»', { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
  T(wk2G, -164, -14, '(“I will rest at home and I will not play football.”)', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });

  E('rect', { x: -330, y: 34, width: 660, height: 146, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 3 }, wk2G);
  T(wk2G, 0, 74, '✓ El médico me **puso** una venda, así que esta semana', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(wk2G, 0, 110, '**descansaré** en casa y no **jugaré al fútbol.**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(wk2G, 0, 150, 'Simple Future accents (-é) · jugar + al + sport · accent on fútbol!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('accentsplit') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('threetense') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(disG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(vbG, at('verbs') + 0.06, end('verbs') + 0.2, 775, 388);
  d.pop(accG, at('accentsplit') + 0.06, end('accentsplit') + 0.2, 775, 385);
  d.pop(arcG, at('threetense') + 0.06, end('threetense') + 0.2, 775, 385);
  d.pop(wk1G, at('worked1') + 0.06, end('worked1') + 0.2, 775, 385);
  d.pop(wk2G, at('worked2') + 0.06, end('worked2') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    tBadges.forEach((b, i) => op(b, P(t, mid('discovery', 0.22 + i * 0.22), 0.25, pop)));
    vRows.forEach((r, i) => op(r, P(t, mid('verbs', 0.04 + i * 0.095), 0.22, pop)));
    op(badAccX, P(t, mid('accentsplit', 0.62), 0.24, pop));
    stages.forEach((s, i) => op(s, P(t, mid('threetense', 0.08 + i * 0.26), 0.26, pop)));
    w1Rows.forEach((r, i) => op(r, P(t, mid('worked1', 0.08 + i * 0.42), 0.26, pop)));
  };
});
