/* Scene 2: Accepting invitations & making polite excuses (excuses).
   Showpieces: Modal + Infinitive Lock-In Vault (with padlock icon),
   Enthusiastic Reply Chat Bubbles, T-Q vs P-Q-D Que-Filter Machine,
   Excuse Chore Checklist + Personal 'a' Spotlight, 3-Layer Sandwich Refusal
   + Accent Guard (¿Por qué? vs porque / ¡Qué pena! vs tengo que),
   and Worked Examples 1 & 2 from guide.ts. */
scene('excuses', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Showpiece: Modal + Infinitive Lock-In Vault ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'THE MODAL + INFINITIVE LOCK-IN RULE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const badBox = G(discG); tr(badBox, 0, -120);
  E('rect', { x: -326, y: -34, width: 652, height: 68, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: ES9.bad, 'stroke-width': 3 }, badBox);
  T(badBox, -306, -8, '✗ NEVER CONJUGATE VERB 2 (“I have to I do!”)', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(badBox, -306, 20, 'Lo siento, no puedo porque **tengo que hago** mis deberes.', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5' });
  tr(cross(badBox, 13, '#EF4444'), 296, 0);

  const okBox = G(discG); tr(okBox, 0, -34);
  E('rect', { x: -326, y: -34, width: 652, height: 68, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 3 }, okBox);
  T(okBox, -306, -8, '✓ LOCK VERB 2 AS AN INFINITIVE (-ar / -er / -ir)', { size: 15, weight: 800, fill: ES9.good });
  T(okBox, -306, 20, 'Lo siento, no puedo porque **tengo que hacer** mis deberes.', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });
  tr(tick(okBox, 13, '#22C55E'), 296, 0);

  // Vault visual: Verb 1 + Padlock + Verb 2
  const vaultG = G(discG); tr(vaultG, 0, 118);
  E('rect', { x: -326, y: -82, width: 266, height: 164, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, vaultG);
  T(vaultG, -193, -48, 'VERB 1 (CONJUGATED)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vaultG, -193, -12, 'tengo que · puedo', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vaultG, -193, 18, 'quiero · debo · me gustaría', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vaultG, -193, 56, 'Matches the person!', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // SVG Padlock icon in centre
  const lockG = G(vaultG); tr(lockG, 0, 0);
  E('path', { d: 'M-18,-10 L-18,-28 A18,18 0 0 1 18,-28 L18,-10', fill: 'none', stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, lockG);
  E('rect', { x: -28, y: -12, width: 56, height: 46, rx: 10, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 3.5 }, lockG);
  E('circle', { cx: 0, cy: 7, r: 6, fill: '#0F172A' }, lockG);
  E('rect', { x: -2.5, y: 10, width: 5, height: 13, rx: 2, fill: '#0F172A' }, lockG);

  E('rect', { x: 60, y: -82, width: 266, height: 164, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, vaultG);
  T(vaultG, 193, -48, 'VERB 2 (LOCKED INF.)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vaultG, 193, -12, '**hacer** · **ordenar**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(vaultG, 193, 18, '**cuidar** · **salir** · **estudiar**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(vaultG, 193, 56, 'Always ends in -ar / -er / -ir!', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  /* 2. Accepting Enthusiastically ('accept') */
  const accG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, accG);
  T(accG, 0, -190, 'ACCEPTING ENTHUSIASTICALLY (¡SÍ!)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const accBubbles = [
    ['¡Sí, me encantaría!', 'Yes, I would love to!', ES9.gold],
    ['¡Vale, qué buena idea!', 'OK, what a great idea!', ES9.good],
    ['¡De acuerdo!', 'Agreed!', ES9.sky],
    ['¡Genial!', 'Great!', ES9.teal],
    ['¡Por supuesto!', 'Of course!', ES9.violet],
    ['¡Claro que sí! ¿A qué hora?', 'Of course! What time?', ES9.rose],
  ].map(([sp, en, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const b = G(accG); tr(b, colIdx === 0 ? -166 : 166, -112 + rowIdx * 92);
    E('rect', { x: -156, y: -36, width: 312, height: 74, rx: 18, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, -138, -6, sp, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(b, -138, 20, en, { size: 15, weight: 700, fill: col, font: FB });
    return b;
  });

  const excBar = G(accG); tr(excBar, 0, 174);
  E('rect', { x: -326, y: -34, width: 652, height: 70, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, excBar);
  T(excBar, 0, -4, 'INVERTED EXCLAMATION MARKS: **¡ … !**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(excBar, 0, 22, 'Always open reactions with **¡** — and keep the accent on **¡Qué buena idea!**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. Showpiece: T-Q vs P-Q-D Que-Filter Machine ('modals') */
  const modG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, modG);
  T(modG, 0, -194, 'SOFT APOLOGIES & THE T-Q vs P-Q-D QUE-FILTER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const softBox = G(modG); tr(softBox, 0, -132);
  E('rect', { x: -330, y: -32, width: 660, height: 64, rx: 13, fill: 'rgba(56,189,248,0.13)', stroke: ES9.sky, 'stroke-width': 2.5 }, softBox);
  T(softBox, 0, -5, '**Lo siento, no puedo porque…**  ·  **¡Qué pena! Me gustaría, pero…**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(softBox, 0, 20, '**Lo siento mucho, pero estoy ocupado / ocupada porque…**', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  const tqBox = G(modG); tr(tqBox, -172, 62);
  E('rect', { x: -158, y: -140, width: 316, height: 286, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, tqBox);
  E('rect', { x: -114, y: -124, width: 228, height: 38, rx: 10, fill: '#B45309' }, tqBox);
  T(tqBox, 0, -98, 'T-Q: NEEDS QUE!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tqBox, 0, -52, '**tengo que** + infinitive', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(tqBox, 0, -14, '✓ tengo **que** estudiar', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(tqBox, 0, 18, '✓ tengo **que** hacer mis deberes', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(tqBox, 0, 58, '✗ tengo estudiar', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tqBox, 0, 108, 'Only **tener** takes **que**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  const pqdBox = G(modG); tr(pqdBox, 172, 62);
  E('rect', { x: -158, y: -140, width: 316, height: 286, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, pqdBox);
  E('rect', { x: -118, y: -124, width: 236, height: 38, rx: 10, fill: '#15803D' }, pqdBox);
  T(pqdBox, 0, -98, 'P-Q-D: ZERO QUE!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pqdBox, 0, -54, '**poder** (o→ue): puedo, puedes…', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pqdBox, 0, -24, '✓ no **puedo salir**  (✗ puedo que)', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });
  T(pqdBox, 0, 12, '**querer** (e→ie): quiero, quieres…', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pqdBox, 0, 42, '✓ no **quiero llegar tarde**', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });
  T(pqdBox, 0, 80, '**deber** & **me gustaría**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pqdBox, 0, 110, '✓ **debo estudiar** (no que!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* 4. Excuse Chore Checklist + Personal 'a' Spotlight ('chores') */
  const chG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, chG);
  T(chG, 0, -190, 'GOLD-STANDARD EXCUSES + PERSONAL “A”', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const choreItems = [
    ['hacer mis deberes', 'do my homework'],
    ['ordenar mi dormitorio', 'tidy my bedroom'],
    ['lavar los platos', 'wash the dishes'],
    ['ayudar en casa', 'help at home'],
    ['estudiar para un examen', 'study for an exam'],
    ['salir esta noche / llegar tarde', 'go out tonight / arrive late'],
  ].map(([sp, en], i) => {
    const r = G(chG); tr(r, -158, -118 + i * 58);
    E('rect', { x: -168, y: -23, width: 336, height: 48, rx: 11, fill: 'rgba(255,255,255,0.06)', stroke: ES9.sky, 'stroke-width': 2 }, r);
    T(r, -152, -1, sp, { size: 16, weight: 800, fill: '#FFFFFF' });
    T(r, -152, 18, en, { size: 13.5, weight: 700, fill: '#94A3B8', font: FB });
    return r;
  });

  const persA = G(chG); tr(persA, 174, 24);
  E('rect', { x: -152, y: -168, width: 304, height: 344, rx: 18, fill: 'rgba(244,63,94,0.16)', stroke: ES9.rose, 'stroke-width': 3.5 }, persA);
  E('circle', { cx: 0, cy: -112, r: 32, fill: '#E11D48', stroke: '#FFE45C', 'stroke-width': 3.5 }, persA);
  T(persA, 0, -101, 'a', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(persA, 0, -52, 'PERSONAL “A” RULE', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(persA, 0, -20, 'Mandatory before people\nand family pets!', { size: 16, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 22 });
  E('rect', { x: -136, y: 26, width: 272, height: 52, rx: 11, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2 }, persA);
  T(persA, 0, 58, 'cuidar **a** mi hermano pequeño', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -136, y: 90, width: 272, height: 52, rx: 11, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2 }, persA);
  T(persA, 0, 122, 'pasear **al** perro (a + el → al)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Showpiece: 3-Layer Sandwich Refusal + Accent Guard ('sandwich') */
  const sandG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, sandG);
  T(sandG, 0, -190, 'THE SANDWICH REFUSAL + ACCENT GUARD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sandLayers = [
    ['1. SOFT APOLOGY', 'Lo siento, no puedo…', '#D97706', 'rgba(245,158,11,0.22)', -100],
    ['2. EXCUSE (modal + inf.)', 'porque tengo que estudiar…', '#16A34A', 'rgba(34,197,94,0.20)', 16],
    ['3. COUNTER-PROPOSAL', '¿Qué tal el domingo por la tarde?\n¿Podemos quedar mañana? · Quizá otro día.', '#0284C7', 'rgba(56,189,248,0.20)', 136],
  ].map(([hd, bd, bdCol, bgCol, y]) => {
    const l = G(sandG); tr(l, -166, y);
    const h = hd.startsWith('3.') ? 104 : 88;
    E('rect', { x: -162, y: -h / 2, width: 324, height: h, rx: 20, fill: bgCol, stroke: bdCol, 'stroke-width': 3 }, l);
    T(l, 0, -h / 2 + 28, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(l, 0, -h / 2 + 56, bd, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return l;
  });

  const accGuard = G(sandG); tr(accGuard, 174, 24);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 18, fill: 'rgba(244,63,94,0.14)', stroke: ES9.rose, 'stroke-width': 3 }, accGuard);
  T(accGuard, 0, -130, 'ACCENT GUARD', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('rect', { x: -138, y: -102, width: 276, height: 112, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: ES9.gold, 'stroke-width': 2 }, accGuard);
  T(accGuard, 0, -72, 'QUESTIONS & EXCLAMATIONS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(accGuard, 0, -40, '**¿Por qué?** (Why? 2 words!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(accGuard, 0, -10, '**¡Qué pena!** (What a shame!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -138, y: 28, width: 276, height: 112, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: ES9.sky, 'stroke-width': 2 }, accGuard);
  T(accGuard, 0, 58, 'CONJUNCTIONS (NO ACCENT!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(accGuard, 0, 90, '**porque** (because — 1 word!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(accGuard, 0, 120, 'tengo **que** estudiar (no accent!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — 3-PART POLITE REFUSAL**\nRefuse **la bolera** (walk dog + study Maths) & suggest Sunday:\n**Lo siento, no puedo ir a la bolera porque tengo que pasear al perro y estudiar para un examen de matemáticas. ¿Qué tal el domingo?**\n\n**YOUR TURN (look after little brother — keep personal a!):**\n**Lo siento, no puedo porque tengo que cuidar a mi hermano pequeño.**',
    { w: 714, size: 20.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — POR QUÉ vs PORQUE & TENER vs PODER**\n**1.** Question “Why?” → **¿Por qué…?** (2 words + accent)\n**2.** **poder** takes NO que → **puedes venir**\n**3.** Answer “Because” → **Porque** (1 word, no accent)\n**4.** **tener** needs que → **tengo que ordenar**\n**✓ ¿Por qué no puedes venir? — Porque tengo que ordenar mi dormitorio.**',
    { w: 714, size: 20.5, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('accept') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('modals') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('chores') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('sandwich') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(accG, at('accept') + 0.06, end('accept') + 0.2, 775, 385);
  d.pop(modG, at('modals') + 0.06, end('modals') + 0.2, 775, 385);
  d.pop(chG, at('chores') + 0.06, end('chores') + 0.2, 775, 385);
  d.pop(sandG, at('sandwich') + 0.06, end('sandwich') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(badBox, P(t, mid('discovery', 0.05), 0.22, pop));
    op(okBox, P(t, mid('discovery', 0.22), 0.22, pop));
    op(vaultG, P(t, mid('discovery', 0.44), 0.28, pop));

    accBubbles.forEach((b, i) => op(b, P(t, mid('accept', 0.05 + i * 0.10), 0.22, pop)));
    op(excBar, P(t, mid('accept', 0.66), 0.24, pop));

    op(softBox, P(t, mid('modals', 0.04), 0.22, pop));
    op(tqBox, P(t, mid('modals', 0.30), 0.25, pop));
    op(pqdBox, P(t, mid('modals', 0.56), 0.25, pop));

    choreItems.forEach((r, i) => op(r, P(t, mid('chores', 0.04 + i * 0.08), 0.20, pop)));
    op(persA, P(t, mid('chores', 0.52), 0.26, pop));

    sandLayers.forEach((l, i) => op(l, P(t, mid('sandwich', 0.06 + i * 0.16), 0.24, pop)));
    op(accGuard, P(t, mid('sandwich', 0.52), 0.26, pop));
  };
});
