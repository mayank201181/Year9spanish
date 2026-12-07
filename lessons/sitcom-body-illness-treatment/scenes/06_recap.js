/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks stack + 6 numbered Year 9 Health Exam Trap cards + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** unforgettable memory hooks\n**6** Year 9 health & illness exam traps to dodge every time!',
    { w: 685, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks stack ('hooks') */
  const hookG = hlPanel(d.fg, 720, 456, ES9.gold);
  T(hookG, 0, -180, '3 MEMORY HOOKS TO LOCK IN', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. 1 = DUELE, 2+ = DUELEN, ZERO “MI”!', 'Count the body parts (duele vs duelen) and ALWAYS use el / la / los / las!', ES9.sky],
    ['2. TENER takes Things · ESTAR takes States!', 'Nouns → tener (fiebre, tos, gripe) · Adjectives → estar + gender (-o/-a)!', ES9.good],
    ['3. ROTO (broken) & HECHO (hurt / done)!', 'Never write rompido or hacido: lock in me he roto & me he hecho daño!', ES9.rose],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -90 + i * 114);
    E('rect', { x: -330, y: -44, width: 660, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -10, hd, { size: 20.5, weight: 800, fill: col });
    T(r, -306, 24, bd, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap cards */
  const mkTrap = (num, wrong, fix, col) => es9Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES9.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**me duele mi cabeza** ✗, **el mano** ✗, or **me duele los pies** ✗.', '**me duele la cabeza** ✓ · **la mano** (fem.!) ✓ · **me duelen los pies** ✓!', ES9.sky);
  const cT2 = mkTrap(2, '**me duele muy la espalda** ✗, or **la oreja** for earache ✗.', '**me duele mucho** ✓ (never muy!) · inner ear **el oído / los oídos** ✓!', ES9.rose);
  const cT3 = mkTrap(3, '**soy enfermo / estoy fiebre** ✗, or thinking **constipado** = constipated.', '**estoy enfermo/a** (fem. -a!) + **tengo fiebre** ✓ · **constipado** = head cold ✓!', ES9.good);
  const cT4 = mkTrap(4, '**me he rompido** el brazo ✗, or **me he hacido** daño ✗.', 'Irregular participles: **me he roto** ✓ and **me he hecho daño** ✓!', ES9.violet);
  const cT5 = mkTrap(5, '**he tenido** / **me dolió** la garganta desde hace tres días ✗.', 'Ongoing pain takes **PRESENT + desde hace**: **me duele… desde hace tres días** ✓!', ES9.gold);
  const cT6 = mkTrap(6, 'Dropping accents on **estómago / oídos / caí**, or writing **fuí / dió** ✗.', 'Keep **estómago, oídos, me caí, me corté, días, médico** · ZERO accent on **fui / dio** ✓!', ES9.teal);

  const readyStamp = es9Stamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 330);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.24), 0.24, pop)));
    const stOn = t >= mid('t6', 0.48);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.48), 0.38, linear)); }
  };
});
