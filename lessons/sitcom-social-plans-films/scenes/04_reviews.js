/* Scene 4: Writing a top-band film review (La crítica de cine) (reviews).
   Showpieces: 3-Tense Film Review X-Ray ("Dune" + V-P-B-F), Block 1 Viewing +
   4 Short Kings Zero-Accent Crown Board (fui, fue, vi, vio), Block 2 Plot Clapperboard
   (trata de, tiene lugar en), Block 3 Animated Balance Scales (por un lado / lo mejor vs lo peor),
   Block 4 Five-Star Rating + Direct Object Pronoun Swap (la vs lo) + Future,
   VOSE vs Doblaje & Los Premios Goya Culture Showcase, and Worked Examples 1 & 2 from guide.ts. */
scene('reviews', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Showpiece: 3-Tense Dune Review X-Ray + V-P-B-F ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, '3-TENSE FILM REVIEW X-RAY (V-P-B-F)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const duneRows = [
    ['V · PRETERITE', 'El sábado pasado **fui** al cine y **vi** «Dune».', ES9.sky],
    ['P · PRESENT', '**Es** una película de ciencia ficción que **trata de** un joven héroe.', ES9.good],
    ['B · BALANCE', 'Por un lado, los efectos **fueron** impresionantes, aunque el final **fue** lento.', ES9.gold],
    ['F · FUTURE', '**La recomiendo** a todos y el año que viene **veré** la próxima parte.', ES9.violet],
  ].map(([tag, txt, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -328, y: -30, width: 656, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -316, y: -18, width: 146, height: 36, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -243, 6, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    const lns = es9Wrap(txt, 16, 466, FB, 700);
    lns.forEach((ln, k) => T(r, -156, (lns.length === 1 ? 6 : -6 + k * 21), ln, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  const vpbfBar = G(discG); tr(vpbfBar, 0, 180);
  E('rect', { x: -328, y: -28, width: 656, height: 56, rx: 13, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 3 }, vpbfBar);
  T(vpbfBar, 0, 7, '**V**iewed (Past)  →  **P**lot (Present)  →  **B**alance  →  **F**uture & Rating!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Block 1 Viewing + 4 Short Kings Crown Board ('viewing') */
  const viewG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, viewG);
  T(viewG, 0, -190, 'BLOCK 1: VIEWING (PRETERITE) + 4 SHORT KINGS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vLines = [
    'El fin de semana pasado **fui** al cine con mis amigos y **vi**…',
    'Ayer **la vi** en casa con palomitas. (**la** = it, feminine!)',
    '**Compré** las entradas por internet y **comimos** palomitas.',
  ].map((txt, i) => {
    const r = G(viewG); tr(r, 0, -130 + i * 50);
    E('rect', { x: -326, y: -20, width: 652, height: 42, rx: 10, fill: 'rgba(56,189,248,0.12)', stroke: ES9.sky, 'stroke-width': 2 }, r);
    T(r, -308, 7, txt, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const kingsG = G(viewG); tr(kingsG, 0, 108);
  E('rect', { x: -326, y: -102, width: 652, height: 210, rx: 18, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3.5 }, kingsG);
  // Golden crown icon
  E('polygon', { points: '-32,-68 -24,-92 -8,-78 0,-96 8,-78 24,-92 32,-68', fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, kingsG);
  T(kingsG, 0, -40, 'FUI · FUE · VI · VIO — 4 SHORT KINGS, ZERO ACCENTS!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['fui', 'I went', -222],
    ['fue', 'it was', -74],
    ['vi', 'I saw', 74],
    ['vio', 'he/she saw', 222],
  ].forEach(([w, en, x]) => {
    E('rect', { x: x - 64, y: -18, width: 128, height: 76, rx: 12, fill: 'rgba(15,23,42,0.85)', stroke: '#FFE45C', 'stroke-width': 2.5 }, kingsG);
    T(kingsG, x, 18, w, { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(kingsG, x, 44, en, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(kingsG, 0, 88, 'All single-syllable words — NEVER put a written accent on them! (✗ ví)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Block 2 Plot & Genre Clapperboard ('plot') */
  const plotG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, plotG);
  T(plotG, 0, -190, 'BLOCK 2: PLOT & GENRE (STAY IN PRESENT!)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const pRows = [
    ['GENRE & TITLE', 'Es una película de aventuras que **se titula**…', 'It is an adventure film titled…', ES9.sky],
    ['PLOT STARTER', '**Trata de** un grupo de amigos que viajan por el espacio.', 'It is about a group of friends…', ES9.good],
    ['SETTING', '**Tiene lugar en** Madrid / **en** el futuro.', 'It takes place in Madrid / the future.', ES9.gold],
  ].map(([hd, sp, en, col], i) => {
    const r = G(plotG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -326, y: -38, width: 652, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -10, hd, { size: 14.5, weight: 800, fill: col });
    T(r, -306, 14, sp, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -306, 34, en, { size: 13.5, weight: 700, fill: '#94A3B8', font: FB });
    return r;
  });

  const noSobre = G(plotG); tr(noSobre, 0, 174);
  E('rect', { x: -326, y: -34, width: 652, height: 70, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: ES9.bad, 'stroke-width': 3 }, noSobre);
  T(noSobre, 0, 8, '✗ NEVER write “es sobre”   →   ✓ ALWAYS use idiomatic **trata de**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Showpiece: Animated Balance Scales for Balanced Critique ('balance') */
  const balG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -190, 'BLOCK 3: BALANCED CRITIQUE (PROS & CONS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated balance beam icon
  const scaleG = G(balG); tr(scaleG, 0, -106);
  E('polygon', { points: '-20,34 20,34 0,0', fill: ES9.gold }, scaleG);
  const beamG = G(scaleG);
  E('line', { x1: -140, y1: 0, x2: 140, y2: 0, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, beamG);
  E('circle', { cx: -140, cy: 0, r: 7, fill: ES9.good }, beamG);
  E('circle', { cx: 140, cy: 0, r: 7, fill: ES9.rose }, beamG);
  E('rect', { x: -185, y: 12, width: 90, height: 28, rx: 8, fill: '#15803D' }, beamG);
  T(beamG, -140, 31, 'PROS +', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 95, y: 12, width: 90, height: 28, rx: 8, fill: '#BE123C' }, beamG);
  T(beamG, 140, 31, 'CONS −', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const proBox = G(balG); tr(proBox, -168, 78);
  E('rect', { x: -158, y: -120, width: 316, height: 248, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, proBox);
  T(proBox, 0, -86, 'STRENGTHS (POR UN LADO)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(proBox, 0, -44, '**Por un lado, me encantó**\nporque los actores actuaron\nmuy bien y la banda sonora\nfue genial.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });
  E('rect', { x: -140, y: 58, width: 280, height: 52, rx: 11, fill: 'rgba(0,0,0,0.35)', stroke: ES9.good, 'stroke-width': 2 }, proBox);
  T(proBox, 0, 89, '**Lo mejor fue** el final inesperado', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const conBox = G(balG); tr(conBox, 168, 78);
  E('rect', { x: -158, y: -120, width: 316, height: 248, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: ES9.rose, 'stroke-width': 3 }, conBox);
  T(conBox, 0, -86, 'CONTRAST (SIN EMBARGO)', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(conBox, 0, -44, '**Por otro lado / Sin embargo**\n**Aunque** el argumento fue\nun poco predecible\n(or **me pareció** lento).', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });
  E('rect', { x: -140, y: 58, width: 280, height: 52, rx: 11, fill: 'rgba(0,0,0,0.35)', stroke: ES9.rose, 'stroke-width': 2 }, conBox);
  T(conBox, 0, 89, 'pero **lo peor fue** la duración!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });

  /* 5. Showpiece: 5-Star Rating, Direct Object Pronoun Swap & Future ('future') */
  const futG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, futG);
  T(futG, 0, -194, 'BLOCK 4: RATING, PRONOUN “LA” & FUTURE PLAN', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5-Star bar
  const starBar = G(futG); tr(starBar, 0, -126);
  E('rect', { x: -330, y: -36, width: 660, height: 72, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 2.5 }, starBar);
  const starEls = [];
  for (let i = 0; i < 5; i++) {
    const sx = -266 + i * 44;
    let sd = '';
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 7.5 : 17;
      sd += (k ? 'L' : 'M') + (sx + Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1);
    }
    starEls.push(E('path', { d: sd + 'Z', fill: i < 4 ? '#FFE45C' : 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, starBar));
  }
  T(starBar, 92, 8, '**Le doy cuatro estrellas de cinco.**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  const proFem = G(futG); tr(proFem, -168, 22);
  E('rect', { x: -158, y: -90, width: 316, height: 184, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, proFem);
  T(proFem, 0, -58, 'FEMININE: la película → LA', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(proFem, 0, -20, '**La vi** (I saw it) · **La recomiendo**\n**No la recomiendo** porque me\ndecepcionó mucho.\n**La volveré a ver** (watch again)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  const proMasc = G(futG); tr(proMasc, 168, 22);
  E('rect', { x: -158, y: -90, width: 316, height: 184, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, proMasc);
  T(proMasc, 0, -58, 'THINK DEEPER: documental → LO', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(proMasc, 0, -16, 'Reviewing **un documental** (m.)?\nSwap **la** → **lo** before the verb!\n\n✓ **Lo vi** ayer y **lo recomiendo**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  const futBar = G(futG); tr(futBar, 0, 174);
  E('rect', { x: -330, y: -38, width: 660, height: 76, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: ES9.violet, 'stroke-width': 3 }, futBar);
  T(futBar, 0, -8, 'CLOSE WITH A FUTURE VIEWING PLAN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(futBar, 0, 22, 'El mes que viene **voy a ver** / **veré** la segunda parte (or otra película del mismo director).', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Real-World Spanish Cinema Culture: VOSE & Los Premios Goya ('culture') */
  const cultG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -190, 'SPANISH CINEMA INSIDER CULTURE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const voseC = G(cultG); tr(voseC, -166, 22);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 18, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, voseC);
  E('rect', { x: -64, y: -140, width: 128, height: 50, rx: 10, fill: '#0284C7', stroke: '#E0F2FE', 'stroke-width': 2.5 }, voseC);
  T(voseC, 0, -106, 'V.O.S.E.', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(voseC, 0, -54, 'VOSE vs DOBLAJE', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(voseC, 0, -12, 'Spain dubs most releases\n(**películas dobladas**).\n\nLook for **VOSE** on listings:\n**Versión Original Subtitulada**\n**al Español**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 24 });

  const goyaC = G(cultG); tr(goyaC, 166, 22);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 18, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, goyaC);
  // Golden Goya trophy silhouette
  E('ellipse', { cx: 0, cy: -124, rx: 20, ry: 24, fill: ball('#F5B731', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 2 }, goyaC);
  E('rect', { x: -24, y: -98, width: 48, height: 14, rx: 4, fill: '#92400E', stroke: '#FFE45C', 'stroke-width': 2 }, goyaC);
  T(goyaC, 0, -54, 'LOS PREMIOS GOYA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(goyaC, 0, -12, 'Spain’s equivalent of the\nOscars, named after painter\nFrancisco de Goya.\n\nWorld-famous directors:\n**Pedro Almodóvar · Alejandro**\n**Amenábar · J.A. Bayona**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#56D69B', font: FB, lh: 24 });

  /* 7 & 8. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — TOP-BAND 3-TENSE REVIEW**\n**1.** El fin de semana pasado **fui** al cine con mi hermana y **vi** una película de aventuras que **trata de** una isla misteriosa.\n**2.** Por un lado, **me encantó** porque los efectos especiales **fueron** impresionantes, aunque el final **fue** un poco predecible.\n**3.** **La recomiendo** a todos y el mes que viene **veré** la segunda parte.\n\n**YOUR TURN:** “I saw it yesterday and I recommend it” → **La vi ayer y la recomiendo.**',
    { w: 718, size: 19.5, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — LO MEJOR / LO PEOR & STARS**\n“The best thing was the soundtrack, but the worst thing was the ending. I give it three stars out of five.”\n**Lo mejor fue la banda sonora, pero lo peor fue el final. Le doy tres estrellas de cinco.**\n\n**YOUR TURN (plot starter — 2 words):**\n“The film is about a brave detective” → **La película trata de un detective valiente.**',
    { w: 714, size: 20.5, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('viewing') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('plot') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('future') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(viewG, at('viewing') + 0.06, end('viewing') + 0.2, 775, 385);
  d.pop(plotG, at('plot') + 0.06, end('plot') + 0.2, 775, 385);
  d.pop(balG, at('balance') + 0.06, end('balance') + 0.2, 775, 385);
  d.pop(futG, at('future') + 0.06, end('future') + 0.2, 775, 385);
  d.pop(cultG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    duneRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.04 + i * 0.13), 0.22, pop)));
    op(vpbfBar, P(t, mid('discovery', 0.60), 0.24, pop));

    vLines.forEach((r, i) => op(r, P(t, mid('viewing', 0.05 + i * 0.12), 0.22, pop)));
    op(kingsG, P(t, mid('viewing', 0.44), 0.26, pop));

    pRows.forEach((r, i) => op(r, P(t, mid('plot', 0.05 + i * 0.16), 0.22, pop)));
    op(noSobre, P(t, mid('plot', 0.58), 0.24, pop));

    // Gently rock balance beam during 'balance'
    const tilt = S.reduce ? 0 : Math.sin((t - at('balance')) * 2.2) * 5;
    beamG.setAttribute('transform', `rotate(${tilt.toFixed(1)})`);
    op(proBox, P(t, mid('balance', 0.08), 0.24, pop));
    op(conBox, P(t, mid('balance', 0.42), 0.24, pop));

    starEls.forEach((s, i) => op(s, P(t, mid('future', 0.04 + i * 0.04), 0.20, pop)));
    op(proFem, P(t, mid('future', 0.22), 0.24, pop));
    op(proMasc, P(t, mid('future', 0.42), 0.24, pop));
    op(futBar, P(t, mid('future', 0.58), 0.24, pop));

    op(voseC, P(t, mid('culture', 0.08), 0.26, pop));
    op(goyaC, P(t, mid('culture', 0.50), 0.26, pop));
  };
});
