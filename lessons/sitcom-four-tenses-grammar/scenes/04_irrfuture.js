/* Scene 4: Irregular simple future stems (3 groups) (irrfuture).
   Showpieces: 3-Group Stem Triad Overview (Drop-E · Add-D · Short-2),
   Group 1 Drop-E (Po-Que-Sa-Ha) animated vowel-drop panel,
   Group 2 Add-D (Te-Sa-Ve-Po) letter-swap panel,
   Group 3 Short-2 (Ha-Di) + Regular Fake-Out Check (ir/ser), and Worked Practice. */
scene('irrfuture', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('tense9'); d.who('acento9'); d.who('sra_ruiz');

  /* 1. Showpiece: 3-Group Overview Triad ('hook') */
  const hookG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -198, '10 IRREGULAR FUTURE STEMS — 3 TINY GROUPS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hookG, 0, -162, 'Only the **stem** shifts — endings **-é, -ás, -á, -emos, -éis, -án** stay 100% identical!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const gCols = [
    { x: -226, num: 'GROUP 1', name: 'DROP-E', code: 'Po · Que · Sa · Ha', col: ES9.sky, bg: '#0F2942',
      stems: ['podr-', 'querr-', 'sabr-', 'habr-'] },
    { x: 0,    num: 'GROUP 2', name: 'ADD-D', code: 'Te · Sa · Ve · Po', col: ES9.violet, bg: '#23163D',
      stems: ['tendr-', 'saldr-', 'vendr-', 'pondr-'] },
    { x: 226,  num: 'GROUP 3', name: 'SHORT-2', code: 'Ha · Di', col: ES9.good, bg: '#113328',
      stems: ['har-', 'dir-', '(ir → iré ✓)', '(ser → seré ✓)'] },
  ].map(c => {
    const g = G(hookG); tr(g, c.x, 22);
    E('rect', { x: -104, y: -154, width: 208, height: 334, rx: 16, fill: c.bg, stroke: c.col, 'stroke-width': 3 }, g);
    T(g, 0, -122, c.num, { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(g, 0, -90, c.name, { size: 24, weight: 800, anchor: 'middle', fill: c.col });
    T(g, 0, -60, c.code, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: -84, y1: -44, x2: 84, y2: -44, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 1.5 }, g);
    c.stems.forEach((st, k) => T(g, 0, -2 + k * 46, st, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' }));
    return g;
  });

  /* Helper: Group Detail Table */
  const mkStemTable = (title, sub, rows, footTxt, strokeCol) => {
    const g = G(d.fg);
    E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: strokeCol, 'stroke-width': 4 }, g);
    T(g, 0, -198, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -166, sub, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    const items = rows.map(([inf, stem, yo, nos], i) => {
      const r = G(g); tr(r, 0, -104 + i * 74);
      E('rect', { x: -332, y: -30, width: 664, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: strokeCol, 'stroke-width': 2.2 }, r);
      T(r, -310, 7, inf, { size: 20, weight: 800, fill: '#E2E8F0' });
      T(r, -190, 7, '→  **' + stem + '**', { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
      T(r, -18,  7, yo, { size: 18.5, weight: 800, fill: '#56D69B', boldFill: '#FFE45C' });
      T(r, 312,  7, nos, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
      return r;
    });

    const ft = G(g); tr(ft, 0, 198);
    E('rect', { x: -332, y: -26, width: 664, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 2.5 }, ft);
    T(ft, 0, 7, footTxt, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    g.rows = items; g.ft = ft;
    return g;
  };

  /* 2. Group 1: Drop the -e- ('drope') */
  const g1 = mkStemTable(
    'GROUP 1: DROP THE -E- (PO-QUE-SA-HA)',
    'Drop the infinitive -e- before -r, then attach -é, -ás, -á, -emos, -éis, -án!',
    [
      ['poder', 'podr-', '**podré**', 'podremos'],
      ['querer', 'querr-', '**querré** (double rr!)', 'querremos'],
      ['saber', 'sabr-', '**sabré**', 'sabremos'],
      ['haber', 'habr-', '**habrá**', 'there will be!'],
    ],
    'Watch double **rr** in **querré** & memorize **habrá** = there will be!',
    ES9.sky
  );

  /* 3. Group 2: Swap vowel for -d- ('addd') */
  const g2 = mkStemTable(
    'GROUP 2: SWAP VOWEL FOR -D- (TE-SA-VE-PO)',
    'Replace the -e- or -i- before -r with -d-, then attach the same 6 endings!',
    [
      ['tener', 'tendr-', '**tendré**', 'tendremos'],
      ['salir', 'saldr-', '**saldré**', 'saldremos'],
      ['venir', 'vendr-', '**vendré**', 'vendremos'],
      ['poner', 'pondr-', '**pondré**', 'pondremos'],
    ],
    'NEVER write **teneré** or **saliré** — always **tendré, saldré, vendré, pondré**!',
    ES9.violet
  );

  /* 4. Group 3: Short-2 + Regular Fake-Outs ('shorttwo') */
  const g3 = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, g3);
  T(g3, 0, -198, 'GROUP 3: SHORT-2 (HA-DI) + REGULAR FAKE-OUTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const s3Rows = [
    ['hacer (to do / make)', '**har-**', '**haré** · harás · hará · **haremos** · harán', ES9.good],
    ['decir (to say / tell)', '**dir-**', '**diré** · dirás · dirá · **diremos** · dirán', ES9.good],
  ].map(([inf, st, ex, col], i) => {
    const r = G(g3); tr(r, 0, -118 + i * 86);
    E('rect', { x: -332, y: -34, width: 664, height: 70, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -310, -4, `${inf}  →  ${st}`, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -310, 24, ex, { size: 17, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
    return r;
  });

  const fakeBox = G(g3); tr(fakeBox, 0, 108);
  E('rect', { x: -332, y: -88, width: 664, height: 186, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: ES9.rose, 'stroke-width': 3 }, fakeBox);
  T(fakeBox, 0, -54, 'DON’T GET FOOLED! 100% REGULAR IN SIMPLE FUTURE:', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(fakeBox, 0, -12, '**ir** → **iré, irás, irá, iremos, iréis, irán**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(fakeBox, 0, 28, '**ser** → **seré, serás, será, seremos, seréis, serán**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(fakeBox, 0, 68, 'Still obeying **5 Accents, 1 Free Pass** (zero accent on **-emos**)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 5. Worked Practice ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED PRACTICE — IRREGULAR FUTURE STEMS**\n**1.** **hacer** (**yo**): **El año que viene haré más ejercicio.**\n\n**2.** **salir** (**ellos**) + **poder** (**tú**):\n**Mañana mis amigos saldrán temprano y tú podrás venir también.**\n\n**3.** “There will be” (1 word, **haber** → **habr-** + **-á**):\n**En la fiesta habrá buena música.**',
    { w: 712, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('drope') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('addd') - 0.05, { conf: 'tense9', cast: { tense9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('shorttwo') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(hookG, at('hook') + 0.06, end('hook') + 0.2, 780, 385);
  d.pop(g1, at('drope') + 0.06, end('drope') + 0.2, 780, 385);
  d.pop(g2, at('addd') + 0.06, end('addd') + 0.2, 780, 385);
  d.pop(g3, at('shorttwo') + 0.06, end('shorttwo') + 0.2, 780, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    gCols.forEach((c, i) => op(c, P(t, mid('hook', 0.22 + i * 0.20), 0.22, pop)));
    g1.rows.forEach((r, i) => op(r, P(t, mid('drope', 0.08 + i * 0.16), 0.20, pop)));
    op(g1.ft, P(t, mid('drope', 0.74), 0.22, pop));
    g2.rows.forEach((r, i) => op(r, P(t, mid('addd', 0.08 + i * 0.16), 0.20, pop)));
    op(g2.ft, P(t, mid('addd', 0.74), 0.22, pop));
    s3Rows.forEach((r, i) => op(r, P(t, mid('shorttwo', 0.08 + i * 0.18), 0.20, pop)));
    op(fakeBox, P(t, mid('shorttwo', 0.44), 0.24, pop));
  };
});
