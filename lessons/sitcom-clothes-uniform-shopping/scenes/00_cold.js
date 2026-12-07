/* Scene 0: Cold open (no card). Room S5 (Year 9 Spanish Club), Singapore.
   Lucas films Draft 1 of his 4-Disaster Spanish Fashion & Shopping Vlog;
   Acento, Plaza, and Tense expose every classic Year 9 La ropa trap from guide.ts;
   Señora Ruiz frames the 4 pillars; Lucas gives the 5-scene roadmap;
   ¡VAYA LÍO! Ep 6 Title Card with all 5 cast members! */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: o.stroke || ES9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', es9Room(d.bg));
  d.add('title', es9Title(d.bg, 'Ep 6: Clothes, School Uniform & Shopping'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('lucas'); d.who('sra_ruiz'); d.who('acento9'); d.who('tense9'); d.who('plaza');

  const loc = pill('Room S5 · Year 9 Spanish Club · Singapore', { stroke: ES9.gold });

  /* Showpiece: Lucas's 4-Disaster Spanish Fashion & Shopping Vlog (Draft 1) */
  const vlogG = G(d.fg);
  E('rect', { x: -355, y: -244, width: 710, height: 488, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, vlogG);
  E('rect', { x: -335, y: -224, width: 670, height: 50, rx: 12, fill: '#991B1B' }, vlogG);
  E('circle', { cx: -306, cy: -199, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, vlogG);
  T(vlogG, 8, -191, 'LUCAS’S SPANISH FASHION VLOG (DRAFT 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(vlogG); tr(r, 0, y);
    E('rect', { x: -324, y: -41, width: 648, height: 82, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -306, -8, `${num}. ${sp}`, { size: 15.2, weight: 800, fill: '#1E293B' });
    T(r, -306, 22, hint, { size: 14, weight: 700, fill: tx, font: FB });
    const x = cross(r, 17, '#DC2626'); tr(x, 290, 0);
    return { r, x };
  };

  const r1 = mkRow(-116, 1, 'Las ropas son caras y llevo una roja camiseta con una vestido negra.', 'Singular la ropa es · colour AFTER noun · masculine un vestido negro!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-20,  2, 'El uniforme es práctico y iguala los alumnos.', 'Switch y → e before i- · insert personal a before people!', '#FFE4E6', '#E11D48', '#9F1239');
  const r3 = mkRow(76,   3, '¿Tiene esto jersey en un número más grande? Estos vaqueros me queda bien.', 'Never esto before noun (este) · clothes = talla · plural me quedan!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r4 = mkRow(172,  4, 'Ayer pagé y me poneré zapatos marrónes.', 'Spelling shield pagué (-gar) · irregular me pondré · marrones (no ó)!', '#E0F2FE', '#0284C7', '#075985');

  const lioStamp = es9Stamp(d.fg, '¡VAYA LÍO!', '#EF4444');

  /* Señora Ruiz 4-pillar framing card */
  const ruizCard = es9Card(d.fg,
    '**LA ROPA — FOUR YEAR 9 FLUENCY PILLARS**\n**1. Outfit Agreement:** colours AFTER noun + fixed **de + pattern**\n**2. School Uniform:** balanced **Por un lado… Sin embargo…** debates\n**3. Shop Floor:** **este / ese**, **talla / número**, **quedar & costar**\n**4. 4 Tenses:** **ponerse**, **pagué / busqué**, and **costó / costaron**!',
    { w: 705, size: 22, tab: 'ROOM S5 · YEAR 9 SPANISH', tabCol: '#0F766E', stroke: ES9.teal, boldFill: '#FFE45C' });

  /* Lucas 5-Scene Rescue Roadmap */
  const roadCard = es9Card(d.fg,
    '**5 SCENES TO SAVE MY SPANISH STYLE VLOG:**\n**1.** Clothes, 3 colour groups & invariable patterns\n**2.** Debating **el uniforme escolar** (**P-P-C-W** + **y → e**)\n**3.** Demonstratives (**este vs ese**), sizes & **probármela**\n**4.** Fit (**quedar**), prices (**costar**) & Spain’s **rebajas**\n**5.** Outfits across **4 tenses** (**ponerse** & **-car/-gar**)',
    { w: 705, size: 22, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('acento') - 0.05, { conf: 'acento9', cast: { acento9: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('plaza') - 0.05, { conf: 'plaza', cast: { plaza: { x: 255, y: 455, s: 1.0, mood: 'shock', sweat: 1 } } })
    .shot(at('tense') - 0.05, { set: 'room', cast: { tense9: { x: 215, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ruiz') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'lucas', cast: { lucas: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      lucas:    { x: 185, y: 635, s: 0.44, mood: 'happy' },
      sra_ruiz: { x: 392, y: 635, s: 0.44, mood: 'happy' },
      acento9:  { x: 600, y: 635, s: 0.44, mood: 'happy' },
      tense9:   { x: 808, y: 635, s: 0.44, mood: 'smug' },
      plaza:    { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('lucas', at('draft') + 0.1, 2.8);
  d.lower('acento9', at('acento') + 0.1, 2.8);
  d.lower('plaza', at('plaza') + 0.1, 2.8);
  d.lower('tense9', at('tense') + 0.1, 2.8);
  d.lower('sra_ruiz', at('ruiz') + 0.1, 3.0);

  d.shake(at('acento') + 0.08, 9);
  d.shake(at('plaza') + 0.08, 9);
  d.shake(at('tense') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(ruizCard, at('ruiz') + 0.08, end('ruiz') + 0.2, 775, 375);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('draft') - 0.05, end('tense') + 0.22, 0.22);
    op(vlogG, spVis);
    if (spVis > 0) {
      tr(vlogG, 780, 412, 0.90);
      op(r1.x, P(t, mid('acento', 0.18), 0.25, pop));
      op(r2.x, P(t, mid('plaza', 0.16), 0.25, pop));
      op(r3.x, P(t, mid('plaza', 0.54), 0.25, pop));
      op(r4.x, P(t, mid('tense', 0.24), 0.25, pop));
    }

    const stOn = t >= mid('tense', 0.48) && t <= end('tense') + 0.22;
    op(lioStamp, stOn ? 1 : 0);
    if (stOn) { tr(lioStamp, 975, 165, 0.62); lioStamp.set(P(t, mid('tense', 0.48), 0.36, linear)); }
  };
});
