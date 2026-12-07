/* Scene 0: Cold open (no card). Room S5, Year 9 Spanish Club, Singapore.
   Lucas limps in waving Draft 1 of his Emergency Spanish Doctor Card (4 classic trap rows);
   Acento, Tense, and Plaza mark every trap with crosses & CLINIC ALERT! stamp;
   Señora Ruiz reveals the 4-Toolkit Health Board; ¡VAYA LÍO! Ep 5 Title Card with all 5 cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: o.stroke || ES9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', es9Room(d.bg));
  d.add('title', es9Title(d.bg, 'Ep 5: Body Parts, Illness & Treatment (El cuerpo)'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('lucas'); d.who('sra_ruiz'); d.who('acento9'); d.who('tense9'); d.who('plaza');

  const loc = pill('Room S5 · Year 9 Spanish Club · Singapore', { stroke: ES9.gold });

  /* Showpiece: Lucas's Draft 1 Emergency Spanish Doctor Card */
  const draftG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: '#FFFDF5', stroke: '#991B1B', 'stroke-width': 6 }, draftG);
  E('rect', { x: -328, y: -222, width: 656, height: 54, rx: 12, fill: '#991B1B' }, draftG);
  T(draftG, -46, -187, 'LUCAS’S EMERGENCY DOCTOR CARD (DRAFT 1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hIco = hlIcon(draftG, 'hospital', 0.68); tr(hIco, 274, -195, 0.68);

  const mkRow = (y, num, es, note, bg, bd, noteCol) => {
    const p = G(draftG); tr(p, 0, y);
    E('rect', { x: -320, y: -39, width: 640, height: 78, rx: 13, fill: bg, stroke: bd, 'stroke-width': 3 }, p);
    T(p, -300, -7, num + ' ' + es, { size: es.length > 58 ? 14.5 : 16.5, weight: 800, fill: '#1E293B', font: FB });
    T(p, -300, 22, note, { size: 15, weight: 700, fill: noteCol, font: FB });
    const x = cross(p, 18, '#DC2626'); tr(x, 288, 0);
    return { p, x };
  };

  const r1 = mkRow(-112, '1.', 'Me duele mi cabeza, me duele los pies y me duele el mano!', 'NEVER mi + plural los pies needs duelen + la mano is fem.!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-22,  '2.', 'Soy enfermo, estoy fiebre, estoy constipado, me he rompido…', 'estoy enfermo + tengo fiebre + false friend + irregular ROTO!', '#FFE4E6', '#E11D48', '#9F1239');
  const r3 = mkRow(68,   '3.', 'Me dolió la garganta desde hace tres días!', 'Ongoing pain + desde hace MUST stay in the PRESENT tense!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r4 = mkRow(158,  '4.', 'Ayer me cai de la bici, fuí al hospital y me dió pastillas!', 'me caí NEEDS í — irregular fui & dio take ZERO accent!', '#E0F2FE', '#0284C7', '#0369A1');

  const alertStamp = es9Stamp(d.fg, 'CLINIC ALERT!', '#EF4444');

  /* Señora Ruiz's 4-Toolkit Health Panel */
  const ruizG = hlPanel(d.fg, 696, 436, ES9.teal);
  T(ruizG, 0, -172, 'TERM 2 HEALTH TOOLKIT: EL CUERPO Y LA SALUD', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tools = [
    [-162, -62, '1. BODY & DOLER', 'me duele / duelen', 'el/la (no mi) · la mano', ES9.sky, 'stethoscope'],
    [162,  -62, '2. SYMPTOMS', 'tener + noun · estar + adj', 'me he roto / hecho', ES9.rose, 'thermometer'],
    [-162, 102, '3. PHARMACY', 'Present + desde hace', 'pastillas · jarabe · tirita', ES9.good, 'pill'],
    [162,  102, '4. CLINIC & PAST', '¿Qué te pasa? · receta', 'me caí · fui · descansaré', ES9.gold, 'xray'],
  ];
  tools.forEach(([cx, cy, title, l1, l2, col, ic]) => {
    const b = G(ruizG); tr(b, cx, cy);
    E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 16, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, b);
    const ico = hlIcon(b, ic, 0.72); tr(ico, -110, 0, 0.72);
    T(b, -66, -32, title, { size: 17, weight: 800, fill: col });
    T(b, -66, 2, l1, { size: 16, weight: 800, fill: '#FFFFFF', font: FB });
    T(b, -66, 30, l2, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
  });

  /* Roadmap card */
  const roadCard = es9Card(d.fg,
    '**5 ROOM S5 HEALTH UPGRADES TODAY:**\n**1.** Body Parts & **me duele / me duelen**\n**2.** **Tener**, **estar** & Recent Injuries (**roto / hecho**)\n**3.** Pharmacy Remedies & **Present + desde hace**\n**4.** Doctor Role-Play   **5.** Past Accidents & 3-Tense Arc',
    { w: 700, size: 22, tab: 'EPISODE 5 ROADMAP', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('acento') - 0.05, { conf: 'acento9', cast: { acento9: { x: 255, y: 455, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('tense') - 0.05, { conf: 'tense9', cast: { tense9: { x: 255, y: 455, s: 1.00, mood: 'shock', sweat: 1 } } })
    .shot(at('plaza') - 0.05, { set: 'room', cast: { plaza: { x: 215, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ruiz') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'lucas', cast: { lucas: { x: 255, y: 465, s: 1.00, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      lucas:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      sra_ruiz: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      acento9:  { x: 600, y: 635, s: 0.44, mood: 'happy' },
      tense9:   { x: 808, y: 635, s: 0.44, mood: 'smug' },
      plaza:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('lucas', at('draft') + 0.1, 2.8);
  d.lower('acento9', at('acento') + 0.1, 2.8);
  d.lower('tense9', at('tense') + 0.1, 2.8);
  d.lower('plaza', at('plaza') + 0.1, 2.8);
  d.lower('sra_ruiz', at('ruiz') + 0.1, 3.0);

  d.shake(at('acento') + 0.08, 9);
  d.shake(at('tense') + 0.08, 8);
  d.shake(at('plaza') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(ruizG, at('ruiz') + 0.08, end('ruiz') + 0.2, 775, 385);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const drVis = win(t, at('draft') - 0.05, end('plaza') + 0.22, 0.22);
    op(draftG, drVis);
    if (drVis > 0) {
      tr(draftG, 780, 395, 0.94);
      op(r1.x, P(t, mid('acento', 0.15), 0.25, pop));
      op(r4.x, P(t, mid('acento', 0.58), 0.25, pop));
      op(r3.x, P(t, mid('tense', 0.48), 0.25, pop));
      op(r2.x, P(t, mid('plaza', 0.20), 0.25, pop));
    }

    const stOn = t >= mid('plaza', 0.45) && t <= end('plaza') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 795, 145, 0.74); alertStamp.set(P(t, mid('plaza', 0.45), 0.38, linear)); }
  };
});
