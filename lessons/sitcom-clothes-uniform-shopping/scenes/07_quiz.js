/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses es9QuizScene (which automatically hides outroC before sting1), then unveils
   Lucas's SPOTLESS Version 2.0 Spanish Fashion Vlog (all 4 Cold Open rows fixed!)
   stamped ¡QUÉ ESTILO! with Señora Ruiz's "¡Vaya lío resuelto!" banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Lucas's FIXED Fashion Vlog Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES9.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  E('circle', { cx: -298, cy: -164, r: 8, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, panel);
  T(panel, 8, -155, 'LUCAS’S SPANISH FASHION VLOG (VERSION 2.0)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. La ropa es cara y llevo una camiseta roja con un vestido negro.', 'Singular la ropa es · colour AFTER noun · masculine el vestido!', '#DCFCE7', '#15803D'],
    ['2. El uniforme es práctico e iguala a los alumnos.', 'Y → E Radar before i- · personal a before people!', '#E0F2FE', '#0369A1'],
    ['3. ¿Tiene este jersey en una talla más grande? Me quedan bien.', 'este (not esto) · la talla for clothes · plural me quedan!', '#FEF3C7', '#B45309'],
    ['4. Ayer pagué y me pondré zapatos marrones.', 'Preterite pagué (-gar) · Simple Future me pondré · marrones (no ó)!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -320, y: -30, width: 640, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -300, -4, sp, { size: 15.5, weight: 800, fill: '#0F172A' });
    T(r, -300, 21, note, { size: 13.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 294, 0);
    return r;
  });

  const yayBar = G(panel); tr(yayBar, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, yayBar);
  T(yayBar, 0, 7, '¡Vaya lío resuelto! — Spotless agreements, demonstratives & 4 tenses!', { size: 16, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  const perfStamp = es9Stamp(stg, '¡QUÉ ESTILO!', '#22C55E');

  const base = es9QuizScene(S, {
    accent: ES9.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      es9Pop(panel, t, at('sting1'), 760, 445);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.08 + i * 0.20), 0.22, pop)));
      op(yayBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.08);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 990, 178, 0.56); perfStamp.set(P(t, mid('sting2', 0.08), 0.36, linear)); }
    },
  });
  return base;
});
