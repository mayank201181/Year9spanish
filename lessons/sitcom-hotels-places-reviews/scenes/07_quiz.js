/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses es9QuizScene (auto-hides outroC before sting1), then unveils Lucas's spotless
   Version 2.0 4-Star Review Card (every Cold Open error fixed!) stamped ¡EXCEPCIONAL!
   by Señora Ruiz! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Lucas's FIXED Version 2.0 Review Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES9.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -186, width: 656, height: 52, rx: 12, fill: '#14532D' }, panel);
  T(panel, -108, -152, 'LUCAS’S REVIEW (VERSION 2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stars4 = hpStars(panel, 4, 5, 0.72); tr(stars4, 214, -160, 0.72);

  const fixRows = [
    ['1. En el centro había muchos museos y se puede visitar el castillo.', 'había (no -n!) + se puede + infinitive visitar!', '#DCFCE7', '#15803D'],
    ['2. Me alojé en una casa rural durante dos noches: estaba cerca…', 'Reflexive Me alojé + estaba (location) + habitaciones (no accent!)', '#E0F2FE', '#0369A1'],
    ['3. Por un lado, me encantaron las vistas; por otro lado, me decepcionó el wifi.', 'Balanced R→P→C→V + encantaron (pl.) + decepcionó (sg.)!', '#FEF3C7', '#B45309'],
    ['4. El personal fue amable. ¡La recomiendo y volveré sin duda!', 'Singular el personal + feminine LA recomiendo + simple future!', '#EDE9FE', '#6D28D9'],
  ].map(([es, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -90 + i * 74);
    E('rect', { x: -320, y: -31, width: 640, height: 64, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.6 }, r);
    T(r, -300, -5, es, { size: es.length > 68 ? 13 : 15, weight: 800, fill: '#0F172A', font: FB });
    T(r, -300, 19, note, { size: 13.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 292, 0);
    return r;
  });

  const banner = G(panel); tr(banner, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 11, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, banner);
  T(banner, 0, 7, '¡VAYA LÍO RESUELTO! · Spotless ser/estar, accents & 4-star balance!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
