/* Scene 1: Present tense, boot verbs & yo-go (present).
   Showpieces: Animated preferir Boot Discovery chart, Regular -AR/-ER/-IR Present Table,
   Custom SVG Present-Tense Boot Rule Diagram (querer + all 4 stem-change families),
   Yo-Go + ser vs estar Accent Board, Present + desde hace Duration Bar, and Worked Practice. */
scene('present', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('acento9'); d.who('plaza');

  /* 1. Discovery: preferir 2-column boot loop ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -196, 'DISCOVERY: WHY DOES PREFERIR MAKE A BOOT?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Glowing boot silhouette around yo, tú, él, ellos
  const bootShape = E('path', {
    d: 'M-324,-154 L-12,-154 L-12,20 L324,20 L324,112 L-324,112 Z',
    fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 4, 'stroke-linejoin': 'round'
  }, discG);

  // Outside-the-boot safe box for nosotros / vosotros
  const safeBox = G(discG);
  E('rect', { x: 12, y: -154, width: 312, height: 158, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: ES9.good, 'stroke-width': 3, 'stroke-dasharray': '8 5' }, safeBox);
  T(safeBox, 168, -124, 'OUTSIDE THE BOOT (REGULAR!)', { size: 15.5, weight: 800, anchor: 'middle', fill: ES9.good });
  T(safeBox, 168, -80, 'nosotros  **preferimos**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(safeBox, 168, -36, 'vosotros  **preferís**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(safeBox, 168, -10, 'Stress shifts to ending: pre-fe-RI-mos!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Inside-boot cells
  const inBoot = [
    [-168, -110, 'yo  **prefiero**'],
    [-168, -44,  'tú  **prefieres**'],
    [-168, 66,   'él / ella  **prefiere**'],
    [168,  66,   'ellos / ellas  **prefieren**'],
  ].map(([x, y, txt]) => T(discG, x, y, txt, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' }));

  const discFoot = G(discG); tr(discFoot, 0, 176);
  E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: ES9.sky, 'stroke-width': 2.5 }, discFoot);
  T(discFoot, 0, -2, 'Inside the boot: stress hits stem vowel (**pre-FIE-ro**) → **e → ie**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(discFoot, 0, 22, 'Outside the boot: stress hits the ending (**pre-fe-RI-mos**) → stays **e**!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 2. Regular -AR / -ER / -IR Present Endings Table ('regular') */
  const regG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, regG);
  T(regG, 0, -198, 'REGULAR PRESENT ENDINGS (EL PRESENTE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Header row
  const hBg = E('rect', { x: -332, y: -172, width: 664, height: 40, rx: 10, fill: 'rgba(56,189,248,0.22)' }, regG);
  T(regG, -252, -145, 'Person', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(regG, -90,  -145, '-AR (hablar)', { size: 17, weight: 800, anchor: 'middle', fill: ES9.gold });
  T(regG, 82,   -145, '-ER (comer)', { size: 17, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(regG, 248,  -145, '-IR (vivir)', { size: 17, weight: 800, anchor: 'middle', fill: ES9.good });

  const regRows = [
    ['yo', 'habl**o**', 'com**o**', 'viv**o**', false],
    ['tú', 'habl**as**', 'com**es**', 'viv**es**', false],
    ['él / ella', 'habl**a**', 'com**e**', 'viv**e**', false],
    ['nosotros / -as', 'habl**amos**', 'com**emos**', 'viv**imos**', true],
    ['vosotros / -as', 'habl**áis**', 'com**éis**', 'viv**ís**', true],
    ['ellos / -as', 'habl**an**', 'com**en**', 'viv**en**', false],
  ].map(([p, ar, er, ir, diff], i) => {
    const r = G(regG); tr(r, 0, -98 + i * 50);
    E('rect', { x: -332, y: -20, width: 664, height: 42, rx: 8,
      fill: diff ? 'rgba(245,183,49,0.16)' : 'rgba(255,255,255,0.05)',
      stroke: diff ? ES9.gold : 'rgba(255,255,255,0.14)', 'stroke-width': diff ? 2.2 : 1.2 }, r);
    T(r, -252, 6, p, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(r, -90,  6, ar, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 82,   6, er, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: ES9.sky });
    T(r, 248,  6, ir, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
    return r;
  });

  const regNote = G(regG); tr(regNote, 0, 200);
  T(regNote, 0, 6, '-ER & -IR differ ONLY in **nosotros** & **vosotros** · Endings show WHO acts!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: 4 Boot Stem-Change Families ('boot') */
  const bootG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, bootG);
  T(bootG, 0, -198, 'THE 4 BOOT STEM-CHANGE FAMILIES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const famCards = [
    ['e → ie', 'querer: **quiero** / **queremos**', 'preferir · empezar · pensar · recomendar', ES9.gold],
    ['o → ue', 'poder: **puedo** / **podemos**', 'dormir · volver · almorzar · me duele', ES9.sky],
    ['u → ue', 'jugar: **juego** / **jugamos**', 'The ONLY u → ue boot verb in Spanish!', ES9.rose],
    ['e → i',  'pedir: **pido** / **pedimos**', 'servir · repetir · vestirse (me visto)', ES9.good],
  ].map(([rule, ex, more, col], i) => {
    const r = G(bootG); tr(r, 0, -124 + i * 86);
    E('rect', { x: -332, y: -34, width: 664, height: 72, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    E('rect', { x: -318, y: -22, width: 108, height: 48, rx: 10, fill: col }, r);
    T(r, -264, 9, rule, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -190, -2, ex, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -190, 23, more, { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  const bootBan = G(bootG); tr(bootBan, 0, 200);
  E('rect', { x: -332, y: -24, width: 664, height: 48, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: ES9.bad, 'stroke-width': 2.5 }, bootBan);
  T(bootBan, 0, 7, 'NEVER change **nosotros / vosotros**: write **jugamos · podemos · dormimos**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 4. Yo-Go Verbs + ser vs estar ('yogo') */
  const yogoG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, yogoG);
  T(yogoG, 0, -198, 'YO-GO SUPERSTARS + SER VS ESTAR', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Yo-go pills
  E('rect', { x: -332, y: -168, width: 664, height: 154, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: ES9.rose, 'stroke-width': 2.8 }, yogoG);
  T(yogoG, 0, -138, 'THE YO-GO FAMILY (-g- IN YO ONLY!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(yogoG, 0, -100, '**tengo** · **hago** · **salgo** · **pongo** · **vengo** · **digo**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(yogoG, 0, -64, 'Plus **ver → veo** & **ir → voy, vas, va, vamos, vais, van**', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(yogoG, 0, -32, 'Hybrid alert: **tener** = yo-go (**tengo**) + e→ie boot (**tienes, tiene, tienen**)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  // Bottom split: ser vs estar
  const serBox = G(yogoG); tr(serBox, -168, 96);
  E('rect', { x: -162, y: -96, width: 324, height: 212, rx: 14, fill: '#0F2942', stroke: ES9.sky, 'stroke-width': 3 }, serBox);
  T(serBox, 0, -64, 'SER (identity / traits)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(serBox, 0, -24, '**soy** · eres · **es**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(serBox, 0, 14, 'somos · sois · **son**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(serBox, 0, 62, 'Zero written accents!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const estBox = G(yogoG); tr(estBox, 168, 96);
  E('rect', { x: -162, y: -96, width: 324, height: 212, rx: 14, fill: '#113328', stroke: ES9.good, 'stroke-width': 3 }, estBox);
  T(estBox, 0, -64, 'ESTAR (state / location)', { size: 18, weight: 800, anchor: 'middle', fill: ES9.good });
  T(estBox, 0, -24, '**estoy** · est**ás** · est**á**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(estBox, 0, 14, 'estamos · est**áis** · est**án**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(estBox, 0, 62, 'Watch ALL 4 written accents!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 5. Present Time Markers + desde hace ('desdehace') */
  const dhCard = es9Card(d.fg,
    '**PRESENT TIME MARKERS & DESDE HACE**\nClues: **normalmente** · **todos los días** · **siempre** · **a menudo** · **los fines de semana** · **ahora**\n\n**ONGOING DURATION (“have been doing for…”):**\n**PRESENT TENSE** + **desde hace** + [time]\n• **Estudio español desde hace tres años.**\n• **Juego al tenis desde hace cuatro años.**\n• **Vivo en Singapur desde hace dos años.**',
    { w: 710, size: 21, tab: 'PRESENT + DESDE HACE', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 6. Worked Examples ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED PRACTICE — BOOT, YO-GO & DESDE HACE**\n**1.** Boot Check (**jugar** yo + **dormir** nosotros):\n**Normalmente juego al fútbol y dormimos ocho horas.**\nYour Turn (**poder** nosotros): **Podemos estudiar juntos.**\n\n**2.** Yo-go (**salir**) + ongoing duration:\n**Salgo con mis amigos los fines de semana y estudio español desde hace tres años.**\nYour Turn (**hacer** yo): **Todos los días hago deporte.**',
    { w: 712, size: 20, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('regular') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('boot') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('yogo') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('desdehace') - 0.05, { conf: 'plaza', cast: { plaza: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 780, 385);
  d.pop(regG, at('regular') + 0.06, end('regular') + 0.2, 780, 385);
  d.pop(bootG, at('boot') + 0.06, end('boot') + 0.2, 780, 385);
  d.pop(yogoG, at('yogo') + 0.06, end('yogo') + 0.2, 780, 385);
  d.pop(dhCard, at('desdehace') + 0.06, end('desdehace') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(bootShape, P(t, mid('discovery', 0.22), 0.35, pop));
    op(safeBox, P(t, mid('discovery', 0.36), 0.30, pop));
    op(discFoot, P(t, mid('discovery', 0.56), 0.26, pop));
    regRows.forEach((r, i) => op(r, P(t, mid('regular', 0.06 + i * 0.10), 0.18, pop)));
    op(regNote, P(t, mid('regular', 0.66), 0.24, pop));
    famCards.forEach((r, i) => op(r, P(t, mid('boot', 0.05 + i * 0.14), 0.20, pop)));
    op(bootBan, P(t, mid('boot', 0.62), 0.22, pop));
    op(serBox, P(t, mid('yogo', 0.44), 0.25, pop));
    op(estBox, P(t, mid('yogo', 0.58), 0.25, pop));
  };
});
