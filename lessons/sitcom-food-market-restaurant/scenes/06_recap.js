/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks from guide.ts (Weight + DE + Naked Noun, 3 De's and a Para,
   ESTAR = Emergency at the Table) + T3 Sandwich + 6 numbered Exam Trap cards
   covering all examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('acento9'); d.who('tense9');

  const introCard = es9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks + the **T3 Sandwich** for **La comida**\n**6** classic Year 9 exam traps to dodge every time!',
    { w: 690, size: 26, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks + T3 Sandwich Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -188, '3 MEMORY HOOKS + T3 SANDWICH', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. WEIGHT + DE + NAKED NOUN', 'No article after de (un kilo de peras) · no un before medio!', ES9.sky],
    ['2. 3 DE’S AND A PARA (D-D-D-P)', 'De primer plato, de segundo plato, de postre — then PARA beber!', ES9.good],
    ['3. ESTAR = EMERGENCY AT THE TABLE', 'Cold soup (está fría), dirty glass (está sucio), salty food → ESTAR!', ES9.bad],
    ['+ T3 SANDWICH', '1 Present → 2 Preterite → 1 Future in every extended food paragraph!', ES9.violet],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -116 + i * 94);
    E('rect', { x: -324, y: -38, width: 648, height: 80, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -8, hd, { size: 19, weight: 800, fill: col });
    T(r, -304, 22, bd, { size: 16.5, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards */
  const mkTrap = (num, wrong, fix, col) => es9Card(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 23, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES9.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**Tengo desayuno**, missing articles (**me gusta pollo**), or **la agua / el pez** on a plate.', '**Desayuno / almuerzo / meriendo / ceno** · keep **el/la/los/las** · **el agua fría** & **el pescado**!', ES9.sky);
  const cT2 = mkTrap(2, '**un litro de la leche**, **un medio kilo**, or dropping **de** (**una docena huevos**).', '**un litro de leche** · **medio kilo / media docena** · **una docena de huevos**!', ES9.gold);
  const cT3 = mkTrap(3, '**Para primer plato** or using **preguntar** to order food.', '**De primer / segundo plato, de postre, para beber** · order with **pedir**!', ES9.teal);
  const cT4 = mkTrap(4, '**La sopa es fría**, **falta dos vasos**, or **soy un vegetariano**.', '**La sopa está fría** (ESTAR!) · **faltan dos vasos** · **Soy vegetariano/a** (no **un**)!', ES9.rose);
  const cT5 = mkTrap(5, '**Ayer pagé**, **yo almorzé**, or **mi amigo pedió pollo**.', '**pagué** (-gar → -gué), **almorcé** (-zar → -cé), **pidió / pidieron** (e→i)!', ES9.violet);
  const cT6 = mkTrap(6, 'Missing final accents (**comi, probe, comere**) or mixing **fue / fueron**.', 'Keep accents: **comí, bebí, pedí, probé, comeré, probaré** · match **fue** vs **fueron**!', ES9.good);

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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.21), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.45), 0.36, linear)); }
  };
});
