/* Scene 4: Doctor & pharmacy consultation (dialogue).
   Showpiece Live 6-Turn Consultation Role-Play Board building turn-by-turn
   (Señora Ruiz as Médico ↔ Lucas as Paciente), plus Counter Payment & Accent Check
   (¿Cuánto cuesta? vs ¿Cuánto cuestan?, ¿ … ?, médico / estómago / días). */
scene('dialogue', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('lucas'); d.who('acento9');

  /* Showpiece: Live Doctor ↔ Patient Consultation Board ('opener' .. 'closing') */
  const dlgG = hlPanel(d.fg, 724, 486, ES9.teal);
  T(dlgG, -20, -206, 'MODEL CONSULTATION: MÉDICO ↔ PACIENTE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stIco = hlIcon(dlgG, 'stethoscope', 0.62); tr(stIco, 294, -212, 0.62);

  const turns = [
    ['MÉDICO', '«Buenos días. **¿Qué te pasa?**»', ES9.sky, -152],
    ['PACIENTE', '«**No me encuentro bien.** Me duele mucho el **estómago desde hace dos días** y tengo náuseas.»', ES9.gold, -90],
    ['MÉDICO', '«**¿Tienes fiebre o tos?**»', ES9.sky, -28],
    ['PACIENTE', '«Sí, tengo un poco de fiebre y **estoy muy cansado** (fem. **cansada**).»', ES9.gold, 34],
    ['MÉDICO', '«A ver… Tienes un virus. **Debes descansar** en cama, **beber** mucha agua y **tomar** estas pastillas cada ocho horas.»', ES9.good, 102],
    ['PAY & END', '«**¿Necesito una receta? ¿Cuánto cuesta todo?**» → «Sí, aquí tienes la receta. Si no mejoras en tres días, **vuelve** a la consulta.»', ES9.rose, 174],
  ].map(([who, line, col, y], i) => {
    const g = G(dlgG); tr(g, 0, y);
    const h = i >= 4 ? 62 : 52;
    E('rect', { x: -334, y: -h / 2, width: 668, height: h, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.4 }, g);
    E('rect', { x: -324, y: -h / 2 + 7, width: 104, height: 24, rx: 7, fill: col, opacity: 0.22 }, g);
    T(g, -272, -h / 2 + 24, who, { size: 12.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    const lines = es9Wrap(line, i >= 4 ? 14.2 : 15.5, 532, FB, 800);
    const tx = -210;
    const baseY = lines.length > 1 ? -5 : 6;
    lines.forEach((ln, k) => T(g, tx, baseY + k * 20, ln, { size: i >= 4 ? 14.2 : 15.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return g;
  });

  /* Counter Checks & Punctuation Panel ('paying') */
  const payG = hlPanel(d.fg, 718, 456, ES9.rose);
  T(payG, 0, -182, 'COUNTER CHECKS: PAYING & SPANISH ACCENTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const payCmp = es9Compare(payG,
    { title: '1 ITEM (SINGULAR)', body: '**¿Cuánto cuesta?**\nHow much does it cost?\n(e.g. **el jarabe**, **la crema**)', col: ES9.sky },
    { title: '2+ ITEMS (PLURAL)', body: '**¿Cuánto cuestan?**\nHow much do they cost?\n(e.g. **las pastillas**, **las gotas**)', col: ES9.good },
    { w: 664 });
  tr(payCmp, 0, -32);

  E('rect', { x: -330, y: 108, width: 660, height: 92, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, payG);
  T(payG, 0, 142, 'KEEP BOTH **¿ … ?** AND EVERY WRITTEN ACCENT:', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(payG, 0, 178, '**¿Qué te pasa?** · **¿Cuánto cuesta?** · **médico** · **estómago** · **días**', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('checkup') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('prescribe') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('closing') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('paying') - 0.05, { set: 'stage', cast: { acento9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(payG, at('paying') + 0.06, end('paying') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const dlgVis = win(t, at('opener') - 0.04, end('closing') + 0.22, 0.22);
    op(dlgG, dlgVis);
    if (dlgVis > 0) {
      tr(dlgG, 775, 388);
      op(turns[0], P(t, mid('opener', 0.06), 0.25, pop));
      op(turns[1], P(t, mid('opener', 0.45), 0.25, pop));
      op(turns[2], P(t, mid('checkup', 0.06), 0.25, pop));
      op(turns[3], P(t, mid('checkup', 0.42), 0.25, pop));
      op(turns[4], P(t, mid('prescribe', 0.12), 0.26, pop));
      op(turns[5], P(t, mid('closing', 0.12), 0.26, pop));
    }
  };
});
