/* Scene 5: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks from guide.ts (One Conjugated Boss Per Clause, H-T-P-S-P,
   Five Hats One Bare Head -emos) + 6 numbered Exam Trap cards covering all 7 examMistakes
   and 7 misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('tense9');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks for **La vida sana**\n**6** classic Year 9 exam traps to dodge every time!',
    { w: 690, size: 26, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '3 MEMORY HOOKS FOR LA VIDA SANA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. ONE CONJUGATED BOSS PER CLAUSE', 'After se debe, hay que, tienes que, deberías, es imprescindible → ALWAYS INFINITIVE!', ES9.sky],
    ['2. H-T-P-S-P: HARÉ · TENDRÉ · PODRÉ · SALDRÉ · PONDRÉ', 'Haré deporte, tendré energía, podré dormir mejor, saldré a correr y me pondré en forma!', ES9.good],
    ['3. FIVE HATS, ONE BARE HEAD (-EMOS)', 'Simple Future accents on -é, -ás, -á, -éis, -án — ONLY nosotros (-emos) goes bareheaded!', ES9.violet],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 124);
    E('rect', { x: -324, y: -48, width: 648, height: 100, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -12, hd, { size: 18, weight: 800, fill: col });
    const lns = es9Wrap(bd, 16.5, 608, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 18 + k * 22, ln, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB }));
    return r;
  });

  /* 6 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es9Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 22.5, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES9.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**Se debe comes** or using **no tienes que** to mean “you must not”.', '**Se debe comer** (+ infinitive!) · use **no se debe / no deberías** for “must not”!', ES9.sky);
  const cT2 = mkTrap(2, '**mucho agua**, **demasiado grasa**, or **demasiado patatas fritas**.', '**mucha agua** (f.), **demasiada grasa / sal** (f.), **demasiado azúcar** (m.)!', ES9.gold);
  const cT3 = mkTrap(3, '**voy hacer ejercicio**, **me ayuda relajarme**, or **tres veces en una semana**.', 'Keep **a**: **voy a hacer**, **me ayuda a relajarme**, **tres veces a la semana**!', ES9.teal);
  const cT4 = mkTrap(4, '**Deberías acostarse temprano** (leaving **-se** after personal **tú**).', 'Impersonal **Hay que acostarse** (-se) vs personal **Deberías acostarte** (-te)!', ES9.rose);
  const cT5 = mkTrap(5, 'Inventing regular stems: **haceré, teneré, poderé, saliré**.', 'Guard **H-T-P-S-P**: **haré, tendré, podré, saldré, pondré**!', ES9.violet);
  const cT6 = mkTrap(6, '**nosotros comerémos**, missing **yo** accents (**comere**), or **dejaré de comiendo**.', 'Bareheaded **comeremos**, keep **comeré**, and infinitive **dejaré de comer**!', ES9.good);

  const readyStamp = es9Stamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 340);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.26), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.45), 0.36, linear)); }
  };
});
