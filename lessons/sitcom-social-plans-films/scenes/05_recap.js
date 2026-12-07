/* Scene 5: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks from guide.ts (T-Q vs P-Q-D, V-P-B-F, FUI · FUE · VI · VIO)
   + 6 numbered Exam Trap cards covering all examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('tense9');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks for **Quedar y el cine**\n**6** classic Year 9 exam traps to dodge every time!',
    { w: 690, size: 26, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -182, '3 MEMORY HOOKS FOR QUEDAR Y EL CINE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. T-Q vs P-Q-D (QUE OR NO QUE?)', 'Only tener que carries que (tengo que estudiar) — poder, querer, deber stand alone!', ES9.sky],
    ['2. V-P-B-F (4-PART FILM REVIEW)', 'Viewed (Preterite) → Plot (Present: trata de) → Balance → Future & Rating!', ES9.good],
    ['3. FUI · FUE · VI · VIO — 4 SHORT KINGS', 'Four single-syllable cinema preterites — ZERO written accents under modern RAE!', ES9.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -10, hd, { size: 19, weight: 800, fill: col });
    const lns = es9Wrap(bd, 16.5, 608, FB, 700);
    lns.forEach((ln, k) => T(r, -304, 18 + k * 21, ln, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB }));
    return r;
  });

  /* 6 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es9Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 704, size: 22.5, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES9.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**en Sábado**, uncontracted **a el / de el**, **a las una**, or **me quedo** to meet up.', 'Lowercase **el sábado** · weld **al / del** · singular **a la una** · **quedar** (meet) vs **quedarse** (stay)!', ES9.sky);
  const cT2 = mkTrap(2, '**tengo que hago**, **tengo estudiar**, or **puedo que salir**.', 'Lock Verb 2 as infinitive (**tengo que hacer**) · keep **que** ONLY with **tener que** (**puedo salir**)!', ES9.gold);
  const cT3 = mkTrap(3, 'Dropping personal **a** (**cuidar mi hermano**) or mixing **¿Por qué?** / **porque**.', '**cuidar a mi hermano pequeño**, **pasear al perro** · accents on **¿Por qué? / ¿Dónde? / ¡Qué pena!**', ES9.rose);
  const cT4 = mkTrap(4, '**Me encanta las películas** (sg. verb), missing **las**, or false friend **excitante**.', 'Plural **me encantan las películas / los efectos especiales** + **son** · ALWAYS **emocionante**!', ES9.teal);
  const cT5 = mkTrap(5, 'Putting accents on **fuí / ví** or writing **es sobre** for a film plot.', 'Zero accents on **fui, fue, vi, vio** · summarise film plots in Present with **trata de**!', ES9.violet);
  const cT6 = mkTrap(6, 'Repeating **la película** four times or forgetting a future tense sentence.', 'Use pronoun **la** (**la vi, la recomiendo**; **lo** for **un documental**) + balance + **voy a ver / veré**!', ES9.good);

  const readyStamp = es9Stamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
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
