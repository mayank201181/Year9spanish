/* Scene 0: Cold open (no card). Room S5 (Year 9 Spanish Club), Singapore.
   Lucas fires off Draft 1 of his 4-Disaster Spanish Cinema Group Chat & Mini-Review;
   Plaza, Tense, and Acento expose every classic Year 9 trap from guide.ts;
   Señora Ruiz frames the 4 pillars; Lucas gives the 4-scene roadmap;
   ¡VAYA LÍO! Ep 7 Title Card with all 5 cast puppets! */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: o.stroke || ES9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', es9Room(d.bg));
  d.add('title', es9Title(d.bg, 'Ep 7: Social Meetings, Films & Reviews'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('lucas'); d.who('sra_ruiz'); d.who('acento9'); d.who('tense9'); d.who('plaza');

  const loc = pill('Room S5 · Year 9 Spanish Club · Singapore', { stroke: ES9.gold });

  /* Showpiece: Lucas's 4-Bubble Cinema Group Chat & Mini-Review (Draft 1) */
  const chatG = G(d.fg);
  E('rect', { x: -356, y: -248, width: 712, height: 496, rx: 28, fill: '#0F172A', stroke: '#475569', 'stroke-width': 6 }, chatG);
  E('rect', { x: -338, y: -230, width: 676, height: 460, rx: 18, fill: '#F8FAFC' }, chatG);
  E('rect', { x: -338, y: -230, width: 676, height: 54, rx: 14, fill: '#1E293B' }, chatG);
  E('circle', { cx: -306, cy: -203, r: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, chatG);
  T(chatG, 10, -195, 'CINEMA GROUP CHAT & REVIEW (DRAFT 1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkMsg = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(chatG); tr(r, 0, y);
    E('rect', { x: -322, y: -42, width: 644, height: 84, rx: 16, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -304, -10, `${num}. ${sp}`, { size: 15.8, weight: 800, fill: '#0F172A' });
    T(r, -304, 21, hint, { size: 14.5, weight: 700, fill: tx, font: FB });
    const x = cross(r, 15, '#DC2626'); tr(x, 296, 0);
    return { r, x };
  };

  const r1 = mkMsg(-120, 1, '¿Me quedo en Sábado a las una delante de el cine?', 'quedar (meet) · el sábado · a la una · delante del cine!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkMsg(-22,  2, 'No puedo que salir porque tengo que hago deberes y cuidar mi hermano.', 'No que after poder · infinitive hacer · personal a!', '#FFE4E6', '#E11D48', '#9F1239');
  const r3 = mkMsg(76,   3, 'Me encanta las películas de terror porque es muy excitante.', 'Plural encantan + son · emocionante (NOT excitante)!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r4 = mkMsg(174,  4, 'Ayer ví una película; es sobre un héroe.', 'Zero accent on vi · plot summaries use trata de!', '#E0F2FE', '#0284C7', '#075985');

  const lioStamp = es9Stamp(d.fg, '¡VAYA LÍO!', '#EF4444');

  /* Señora Ruiz 4-pillar framing card */
  const ruizCard = es9Card(d.fg,
    '**QUEDAR Y EL CINE — FOUR YEAR 9 PILLARS**\n**1. Arranging Plans:** **¿Quedamos…?** + days (**el**), times (**a la / a las**) & **al / del**\n**2. Polite Excuses:** accept warmly or lock **modal + infinitive** (**T-Q vs P-Q-D**)\n**3. Genres & Opinions:** **gustar / encantar** + crisp adjective agreement\n**4. Film Reviews:** three-tense **V-P-B-F** critique with **la** & **trata de**!',
    { w: 710, size: 21.5, tab: 'ROOM S5 · YEAR 9 SPANISH', tabCol: '#0F766E', stroke: ES9.teal, boldFill: '#FFE45C' });

  /* Lucas 4-Scene Rescue Roadmap */
  const roadCard = es9Card(d.fg,
    '**4 SCENES TO RESCUE MY CINEMA CHAT:**\n**1.** **¿Quedamos…?** — inviting, clock times, meeting points & Spain cinema nights\n**2.** Polite excuses — **tengo que + infinitive**, personal **a** & Sandwich Refusals\n**3.** Film genres, cinema features, agreement & **emocionante** vs **excitante**\n**4.** Top-band **crítica de cine** — **V-P-B-F**, **fui/fue/vi/vio**, **VOSE** & **Goyas**',
    { w: 710, size: 21.5, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('plaza') - 0.05, { conf: 'plaza', cast: { plaza: { x: 255, y: 455, s: 1.0, mood: 'shock', sweat: 1 } } })
    .shot(at('tense') - 0.05, { conf: 'tense9', cast: { tense9: { x: 255, y: 455, s: 1.0, mood: 'annoyed', sweat: 1 } } })
    .shot(at('acento') - 0.05, { set: 'room', cast: { acento9: { x: 215, y: 470, s: 0.96, mood: 'shock', sweat: 1 } } })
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
  d.lower('plaza', at('plaza') + 0.1, 2.8);
  d.lower('tense9', at('tense') + 0.1, 2.8);
  d.lower('acento9', at('acento') + 0.1, 2.8);
  d.lower('sra_ruiz', at('ruiz') + 0.1, 3.0);

  d.shake(at('plaza') + 0.08, 9);
  d.shake(at('tense') + 0.08, 9);
  d.shake(at('acento') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(ruizCard, at('ruiz') + 0.08, end('ruiz') + 0.2, 775, 375);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('draft') - 0.05, end('acento') + 0.22, 0.22);
    op(chatG, spVis);
    if (spVis > 0) {
      tr(chatG, 780, 412, 0.90);
      op(r1.x, P(t, mid('plaza', 0.18), 0.25, pop));
      op(r2.x, P(t, mid('tense', 0.18), 0.25, pop));
      op(r3.x, P(t, mid('acento', 0.16), 0.25, pop));
      op(r4.x, P(t, mid('acento', 0.54), 0.25, pop));
    }

    const stOn = t >= mid('acento', 0.62) && t <= end('acento') + 0.22;
    op(lioStamp, stOn ? 1 : 0);
    if (stOn) { tr(lioStamp, 975, 165, 0.62); lioStamp.set(P(t, mid('acento', 0.62), 0.36, linear)); }
  };
});
