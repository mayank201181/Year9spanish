/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses es9QuizScene (auto-hides outroC before sting1), then unveils Lucas's spotless
   Version 2.0 Madrid Emergency Survival Card (every Cold Open trap fixed!) stamped
   ¡EXCEPCIONAL! by Señora Ruiz! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Lucas's FIXED Version 2.0 Madrid Survival Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES9.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -186, width: 656, height: 52, rx: 12, fill: '#14532D' }, panel);
  T(panel, -46, -152, 'LUCAS’S MADRID SURVIVAL CARD (VERSION 2.0)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cIco = hlGreenCross(panel, 0.44); tr(cIco, 276, -160, 0.44);

  const fixRows = [
    ['1. Me duele la cabeza, me duelen los pies y me duele la mano.', 'Definite articles (zero mi!) + plural duelen + feminine la mano!', '#DCFCE7', '#15803D'],
    ['2. Estoy enfermo, tengo fiebre y me he roto el brazo.', 'estar + state · tener + noun · irregular participle ROTO!', '#E0F2FE', '#0369A1'],
    ['3. Me duele la garganta desde hace tres días.', 'Ongoing pain locked in PRESENT TENSE + desde hace + días!', '#FEF3C7', '#B45309'],
    ['4. Ayer me caí, fui al hospital y el médico me dio pastillas — ¡mañana descansaré!', 'Accented caí / médico / descansaré · ZERO accent on fui & dio!', '#EDE9FE', '#6D28D9'],
  ].map(([es, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -90 + i * 74);
    E('rect', { x: -320, y: -31, width: 640, height: 64, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.6 }, r);
    T(r, -300, -5, es, { size: es.length > 68 ? 13.2 : 15.2, weight: 800, fill: '#0F172A', font: FB });
    T(r, -300, 19, note, { size: 13.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 292, 0);
    return r;
  });

  const banner = G(panel); tr(banner, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 11, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, banner);
  T(banner, 0, 7, '¡VAYA LÍO RESUELTO! · Spotless doler, desde hace & 3-tense accents!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  const excStamp = es9Stamp(stg, '¡EXCEPCIONAL!', '#22C55E');

  const base = es9QuizScene(S, {
    accent: ES9.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      es9Pop(panel, t, at('sting1'), 760, 445);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.08 + i * 0.20), 0.24, pop)));
      op(banner, P(t, mid('sting2', 0.35), 0.28, pop));
      const st2 = t >= mid('sting2', 0.08);
      op(excStamp, st2 ? 1 : 0);
      if (st2) { tr(excStamp, 955, 222, 0.56); excStamp.set(P(t, mid('sting2', 0.08), 0.38, linear)); }
    },
  });
  return base;
});
