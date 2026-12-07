/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks from guide.ts (3 Irregular Future Groups, 5 Accents 1 Free Pass, The R-Test + 4-Color Audit)
   + 6 numbered Exam Trap cards covering all examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('tense9');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in **Los cuatro tiempos**\n**6** classic Year 9 four-tense traps to dodge every time!',
    { w: 696, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -224, width: 716, height: 448, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -178, '3 MEMORY HOOKS + 4-COLOR AUDIT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 10 Irregular Future Stems (3 Groups)', 'Drop-E (Po-Que-Sa-Ha) · Add-D (Te-Sa-Ve-Po) · Short-2 (Ha-Di)!', ES9.violet],
    ['2. 5 Accents, 1 Free Pass (-emos!)', 'Accent -é, -ás, -á, -éis, -án; ZERO accent on nosotros -emos!', ES9.sky],
    ['3. The R-Test + 4-Color Audit', 'compré (-ar- gone = Past) vs compraré (full inf. = Future) + 4 tenses!', ES9.good],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -90 + i * 114);
    E('rect', { x: -326, y: -44, width: 652, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -10, hd, { size: 20.5, weight: 800, fill: col });
    T(r, -306, 24, bd, { size: 17.5, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es9Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 704, size: 22.5, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES9.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Stem-changing **nosotros / vosotros** (**puedemos, juegamos, quieréis**).', 'Outside the boot stays regular: **podemos, jugamos, queréis**!', ES9.sky);
  const cT2 = mkTrap(2, 'Dropping regular preterite accents (**hablo / compro** for he/she).', 'Keep **yo (-é / -í)** & **él/ella (-ó / -ió)**: **habló, compró, hablé**!', ES9.rose);
  const cT3 = mkTrap(3, 'Illegal accents on strong irregulars (**fuí, fué, ví, tuvé, hicé**) or **hico**.', 'ZERO accents on **fui, fue, vi, vio, tuve, hice, hizo** (**c → z**)!', ES9.violet);
  const cT4 = mkTrap(4, 'Applying **-car/-gar/-zar** to all persons (**juguaste, lleguó**).', 'Guard **yo** ONLY (**jugué, saqué, empecé**) — keep **jugaste, llegó** regular!', ES9.gold);
  const cT5 = mkTrap(5, 'Dropping **a** (**voy viajar**) or chopping Simple Future (**hablé**).', 'Keep **voy a viajar, vamos a comer** & FULL infinitive **hablaré**!', ES9.teal);
  const cT6 = mkTrap(6, 'Regular future guesses (**teneré, poderé, haberá**) or **hablarémos**.', 'Use **tendré, haré, podré, saldré, habrá** + ZERO accent on **-emos**!', ES9.good);

  const readyStamp = es9Stamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 778, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 345);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.24), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.36, linear)); }
  };
});
