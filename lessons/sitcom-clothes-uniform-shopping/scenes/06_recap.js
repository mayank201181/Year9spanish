/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks from guide.ts (This & These have T's; P-P-C-W; PONGO → PUSE → VOY A PONERME → PONDRÉ)
   + 6 numbered Exam Trap cards covering all 8 examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('tense9');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks for **La ropa**\n**6** classic Year 9 exam traps to dodge every single time!',
    { w: 690, size: 26, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -184, '3 MEMORY HOOKS FOR LA ROPA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. THIS & THESE HAVE T’S; THAT & THOSE, NO T GOES!', 'esTe / esTa / esTos / esTas (near) vs ese / esa / esos / esas (far) — NEVER esto / eso!', ES9.sky],
    ['2. P-P-C-W: PRO → PIVOT → CON → WISH', 'One pro (ahorra tiempo) → sin embargo → one con (es incómodo) → me gustaría llevar…', ES9.good],
    ['3. PONGO → PUSE → VOY A PONERME → PONDRÉ', 'Ponerse across Present, Preterite, Near Future & Simple Future!', ES9.violet],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -96 + i * 124);
    E('rect', { x: -326, y: -48, width: 652, height: 100, rx: 15, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -12, hd, { size: 18, weight: 800, fill: col });
    const lns = es9Wrap(bd, 16.5, 610, FB, 700);
    lns.forEach((ln, k) => T(r, -306, 20 + k * 22, ln, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB }));
    return r;
  });

  /* 6 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es9Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 22.5, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES9.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**una negra chaqueta**, **una vestido negra**, or **las ropas son caras**.', 'Colours AFTER noun (**una chaqueta negra**) · masc. **el vestido / el uniforme** · **La ropa es cara**!', ES9.sky);
  const cT2 = mkTrap(2, '**una camisa azula marina**, **falda de cuadras**, or **zapatos marrónes**.', 'Freeze 2-word colours (**azul marino**) & **de cuadros** · drop accent in **marrones**!', ES9.gold);
  const cT3 = mkTrap(3, '**esto abrigo**, **eso jersey**, or asking for **un número** for a shirt.', 'Never **esto / eso** before a noun (**este abrigo, ese jersey**) · **la talla** = clothes, **el número** = shoes!', ES9.teal);
  const cT4 = mkTrap(4, '**Estos vaqueros me queda bien** or **práctico y iguala los alumnos**.', 'Plural echo: **cuestan / me quedan / me los llevo** · **y → e** + **personal a** (**e iguala a los alumnos**)!', ES9.rose);
  const cT5 = mkTrap(5, '**Ayer buscé**, **pagé**, or **unos zapatos que costó 40 €**.', 'Preterite shields: **busqué** (-car), **pagué** (-gar) · plural **costaron** for shoes/trainers!', ES9.violet);
  const cT6 = mkTrap(6, '**me poní**, **me poneré**, or mixing **compro / compró / compré**.', 'Irregular **ponerse**: **me puse / me pondré** · guard accents on **compro / compró / compré**!', ES9.good);

  const readyStamp = es9Stamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.28), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.45), 0.36, linear)); }
  };
});
