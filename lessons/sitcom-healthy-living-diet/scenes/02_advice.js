/* Scene 2: Giving lifestyle advice (advice).
   Showpieces: 5-Sentence Infinitive Lock Discovery, 3-Slot Animated Spanish Advice Engine
   ([Frame] + [INFINITIVE] + [para + inf.]) + Advice Ladder & Variety Rule,
   Purpose Clause Payoff Bridge, Impersonal -se vs Personal -te Reflexive Switchboard,
   No tienes que vs No se debe / No deberías Meaning Alarm, and Worked Examples from guide.ts. */
scene('advice', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('plaza'); d.who('acento9');

  /* 1. Discovery: Five Advice Lines → Always INFINITIVE ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT THE PATTERN: ALL 5 TAKE AN INFINITIVE!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const discRows = [
    ['Se debe', 'comer', 'fruta todos los días.'],
    ['No se debe', 'saltarse', 'el desayuno.'],
    ['Hay que', 'beber', 'dos litros de agua.'],
    ['Deberías', 'hacer', 'más deporte.'],
    ['Es imprescindible', 'dormir', 'ocho horas.'],
  ].map(([fr, inf, rest], i) => {
    const r = G(discG); tr(r, 0, -124 + i * 56);
    E('rect', { x: -324, y: -22, width: 648, height: 46, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 1.5 }, r);
    T(r, -304, 7, fr, { size: 19, weight: 800, fill: '#38BDF8' });
    E('rect', { x: -116, y: -16, width: 120, height: 34, rx: 9, fill: 'rgba(34,197,94,0.24)', stroke: ES9.good, 'stroke-width': 2 }, r);
    T(r, -56, 7, inf, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(r, 20, 7, rest, { size: 19, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  const bossBar = G(discG); tr(bossBar, 0, 178);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, bossBar);
  T(bossBar, 0, -4, 'MEMORY HOOK: ONE CONJUGATED BOSS PER CLAUSE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bossBar, 0, 22, '✓ **Se debe comer**   ≠   ✗ Se debe comes (NEVER conjugate verb #2!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: 3-Slot Spanish Advice Engine & Ladder ('ladder') */
  const ladG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -192, 'THE SPANISH ADVICE ENGINE (ALL + INFINITIVE)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rungs = [
    ['Impersonal rule', '**Se debe / No se debe**', 'One should / must not', ES9.sky],
    ['Impersonal need', '**Hay que / No hay que**', 'One must (never changes)', ES9.teal],
    ['Direct obligation', '**Tienes que / No tienes que**', 'You have to / don’t have to', ES9.violet],
    ['Polite personal', '**Deberías / No deberías**', 'You should(n’t) — accent í!', ES9.gold],
    ['Value judgement', '**Es importante / imprescindible**', 'No que! + infinitive', ES9.good],
  ].map(([reg, sp, en, col], i) => {
    const r = G(ladG); tr(r, 0, -128 + i * 62);
    E('rect', { x: -328, y: -25, width: 656, height: 52, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -312, 6, reg, { size: 14, weight: 800, fill: col, font: FB });
    T(r, -172, 6, sp, { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 314, 6, en, { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  const varBar = G(ladG); tr(varBar, 0, 186);
  E('rect', { x: -328, y: -28, width: 656, height: 56, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2.5 }, varBar);
  T(varBar, 0, 7, 'VARIETY RULE: Cycle across all 5 openers — never repeat **tienes que** five times!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Slot 3 Purpose Clauses: para + INFINITIVE ('purpose') */
  const purpG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, purpG);
  T(purpG, 0, -190, 'SLOT 3: EXTEND WITH PARA + INFINITIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Blueprint header strip
  E('rect', { x: -324, y: -158, width: 196, height: 50, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: ES9.sky, 'stroke-width': 2.5 }, purpG);
  T(purpG, -226, -126, '1. Advice Frame', { size: 17, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(purpG, -110, -124, '+', { size: 24, weight: 800, anchor: 'middle', fill: ES9.gold });
  E('rect', { x: -92, y: -158, width: 184, height: 50, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: ES9.good, 'stroke-width': 2.5 }, purpG);
  T(purpG, 0, -126, '2. INFINITIVE', { size: 17, weight: 800, anchor: 'middle', fill: ES9.good });
  T(purpG, 110, -124, '+', { size: 24, weight: 800, anchor: 'middle', fill: ES9.gold });
  E('rect', { x: 128, y: -158, width: 196, height: 50, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: ES9.gold, 'stroke-width': 3 }, purpG);
  T(purpG, 226, -126, '3. PARA + INF.', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pTiles = [
    ['**para estar en forma**', 'in order to keep fit'],
    ['**para mantenerse en forma**', 'to stay in shape (impersonal)'],
    ['**para reducir el estrés**', 'to reduce stress'],
    ['**para dormir mejor**', 'to sleep better'],
    ['**para cuidar tu salud**', 'to look after your health'],
    ['**para concentrarte mejor**', 'to concentrate better (personal tú)'],
  ].map(([sp, en], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const b = G(purpG); tr(b, col === 0 ? -166 : 166, -42 + row * 86);
    E('rect', { x: -156, y: -34, width: 312, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES9.gold, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(b, 0, 22, en, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });

  /* 4. Showpiece: Reflexive Pronoun Switchboard (-se vs -te) ('reflexives') */
  const refG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, refG);
  T(refG, 0, -190, 'REFLEXIVE SWITCHBOARD: -SE vs -TE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(refG, 0, -156, 'acostarse · levantarse · relajarse · mantenerse', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const refImp = G(refG); tr(refImp, -168, 22);
  E('rect', { x: -156, y: -148, width: 312, height: 296, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 3 }, refImp);
  T(refImp, 0, -110, 'IMPERSONAL → KEEP -SE', { size: 18, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(refImp, 0, -78, 'se debe · hay que · es importante', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -138, y: -52, width: 276, height: 76, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: ES9.sky, 'stroke-width': 2 }, refImp);
  T(refImp, 0, -20, 'Hay que **acostarse** temprano.', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(refImp, 0, 8, '(One must go to bed early.)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('rect', { x: -138, y: 40, width: 276, height: 76, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: ES9.sky, 'stroke-width': 2 }, refImp);
  T(refImp, 0, 72, 'Es importante **relajarse**.', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(refImp, 0, 100, '(It is important to relax.)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const refPer = G(refG); tr(refPer, 168, 22);
  E('rect', { x: -156, y: -148, width: 312, height: 296, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, refPer);
  T(refPer, 0, -110, 'PERSONAL TÚ → FLIP TO -TE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(refPer, 0, -78, 'deberías · tienes que', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -138, y: -52, width: 276, height: 76, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: ES9.gold, 'stroke-width': 2 }, refPer);
  T(refPer, 0, -20, 'Deberías **acostarte** temprano.', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(refPer, 0, 8, '(You should go to bed early.)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('rect', { x: -138, y: 40, width: 276, height: 76, rx: 12, fill: 'rgba(0,0,0,0.35)', stroke: ES9.gold, 'stroke-width': 2 }, refPer);
  T(refPer, 0, 72, 'Tienes que **mantenerte** en forma.', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(refPer, 0, 100, '(You have to stay in shape.)', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 5. Meaning Trap: No tienes que vs No se debe / No deberías ('trap') */
  const trapComp = es9Compare(d.fg,
    { title: '✗ NO TIENES QUE', col: ES9.bad,
      body: '**No tienes que comer comida basura.**\nMeans: “You **don’t have to** eat junk food” (optional — weak!).\nNOT a strong warning!' },
    { title: '✓ NO SE DEBE / NO DEBERÍAS', col: ES9.good,
      body: '**No se debe comer comida basura.**\n**No deberías picar entre horas.**\nMeans: “One **must not** / You **shouldn’t**” — strong health advice!' },
    { w: 720 });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — IMPERSONAL & PERSONAL ADVICE**\n**1.** “One should drink lots of water and must not eat fast food to keep fit.”\n**Se debe beber mucha agua y no se debe comer comida rápida para estar en forma.**\n\n**2.** “You should do exercise regularly to reduce stress.”\n**Deberías hacer ejercicio regularmente para reducir el estrés.**',
    { w: 710, size: 20.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — REFLEXIVES AFTER ADVICE**\n**(a)** “One must go to bed early.” (impersonal **hay que** → keep **-se**)\n**Hay que acostarse temprano.**\n\n**(b)** “You should go to bed early.” (personal **deberías** → flip to **-te**)\n**Deberías acostarte temprano.**  (or **Te deberías acostar temprano.**)',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('purpose') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('reflexives') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.2, 775, 385);
  d.pop(purpG, at('purpose') + 0.06, end('purpose') + 0.2, 775, 385);
  d.pop(refG, at('reflexives') + 0.06, end('reflexives') + 0.2, 775, 385);
  d.pop(trapComp, at('trap') + 0.06, end('trap') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    discRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.12), 0.20, pop)));
    op(bossBar, P(t, mid('discovery', 0.72), 0.25, pop));

    rungs.forEach((r, i) => op(r, P(t, mid('ladder', 0.06 + i * 0.14), 0.22, pop)));
    op(varBar, P(t, mid('ladder', 0.80), 0.24, pop));

    pTiles.forEach((b, i) => op(b, P(t, mid('purpose', 0.10 + i * 0.12), 0.22, pop)));

    op(refImp, P(t, mid('reflexives', 0.12), 0.25, pop));
    op(refPer, P(t, mid('reflexives', 0.56), 0.25, pop));
  };
});
