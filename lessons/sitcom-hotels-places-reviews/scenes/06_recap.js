/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks stack + 6 numbered Year 9 Exam Trap cards + EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** unforgettable memory hooks\n**6** Year 9 hotel & review exam traps to dodge every time!',
    { w: 685, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks stack ('hooks') */
  const hookG = hpPanel(d.fg, 720, 456, ES9.gold);
  T(hookG, 0, -180, '3 MEMORY HOOKS TO LOCK IN', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. How You FEEL & Where You ARE → ESTAR!', 'Location (está cerca) & temporary state (está sucia / roto) ALWAYS take estar!', ES9.good],
    ['2. PARA Nights, POR Price', 'Book a room PARA dos noches · Ask the rate POR noche!', ES9.sky],
    ['3. R → P → C → V (Rating · Pros · Cons · Verdict)', 'Stars → Por un lado… → Por otro lado… → Lo/la recomiendo & Volveré!', ES9.gold],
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

  const cT1 = mkTrap(1, '**habían** muchos museos ✗, or **se puede visitas** ✗.', '**había** muchos museos ✓ (no -n!) · **se puede visitar** ✓ · **al / del** ✓!', ES9.sky);
  const cT2 = mkTrap(2, '**Alojé** en un hotel ✗, or plural **habitaciónes** ✗.', '**Me alojé** en un hotel ✓ · Drop the accent: **las habitaciones** ✓!', ES9.rose);
  const cT3 = mkTrap(3, 'El hotel **es** cerca de la playa ✗, la habitación **es** sucia ✗.', 'Location & temporary state take **ESTAR**: **está cerca / está sucia / está roto** ✓!', ES9.violet);
  const cT4 = mkTrap(4, 'Reservar **por** dos noches ✗, or dropping **¿ … ?** & accents.', '**para** dos noches · **por** noche · **¿Cuánto…? ¿Dónde…? ¿A qué hora…?** ✓!', ES9.gold);
  const cT5 = mkTrap(5, 'El personal **son** amables ✗, or **falta** toallas ✗.', '**El personal es** amable ✓ (singular!) · **falta** una toalla vs **faltan** toallas ✓!', ES9.teal);
  const cT6 = mkTrap(6, '**Me encantó** las vistas ✗, or **lo** recomiendo for **la casa rural** ✗.', '**Me encantaron** las vistas ✓ · **lo recomiendo** (masc.) vs **la recomiendo** (fem.) ✓!', ES9.good);

  const readyStamp = es9Stamp(d.fg, 'EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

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
