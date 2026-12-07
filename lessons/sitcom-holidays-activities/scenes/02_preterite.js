/* Scene 2: Regular preterite & the accent rule (preterite).
   Showpieces: Custom 6-row -AR (visitar) and shared -ER/-IR (comer / subir) Preterite Tables,
   PLUS Acento's animated Stress Spotlight (Nado/tomo present I vs Nadó/tomó past he/she,
   and nadé vs broken nade), nosotros comparison, and Paella Worked Example. */
scene('preterite', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('acento9'); d.who('sra_ruiz'); d.who('tense9');

  /* Helper: Custom 6-row verb table inside d.fg */
  const mkVerbTable = (title, rows, strokeCol) => {
    const g = G(d.fg);
    E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: strokeCol, 'stroke-width': 4 }, g);
    T(g, 0, -196, title, { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const items = rows.map(([pron, form, note, hat], i) => {
      const r = G(g); tr(r, 0, -138 + i * 62);
      E('rect', { x: -326, y: -25, width: 652, height: 52, rx: 10,
        fill: hat ? 'rgba(245,183,49,0.18)' : 'rgba(255,255,255,0.05)',
        stroke: hat ? ES9.gold : 'rgba(255,255,255,0.16)', 'stroke-width': hat ? 2.5 : 1.5 }, r);
      T(r, -306, 7, pron, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
      T(r, -144, 7, form, { size: 21, weight: 800, fill: hat ? '#FFE45C' : '#FFFFFF', boldFill: '#FFE45C' });
      T(r, 308, 7, note, { size: 15.5, weight: 700, anchor: 'end', fill: hat ? '#56D69B' : '#94A3B8', font: FB });
      return r;
    });
    g.rows = items;
    return g;
  };

  /* 1. Discovery: Sentence A vs B ('discovery') */
  const discC = es9Compare(d.fg,
    { title: 'A: NO ACCENTS (PRESENT)', col: ES9.sky,
      body: '**Nado** en el mar y **tomo** el sol.\n\nSubject: **yo (I)**\n“**I** swim and **I** sunbathe.”' },
    { title: 'B: ACCENT ON -Ó (PAST)', col: ES9.gold,
      body: '**Nadó** en el mar y **tomó** el sol.\n\nSubject: **él / ella (he/she)**\n“**He/she** swam & sunbathed!”' },
    { w: 720 });
  const nadeWarn = chip(d.fg, 'Drop the accent on nadé → nade is NOT past tense at all!', { size: 21, fill: 'rgba(185,28,28,0.92)', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });

  /* 2. What is the Preterite ('whatis') */
  const whatCard = es9Card(d.fg,
    '**EL PRETÉRITO INDEFINIDO (THE PRETERITE)**\nHeadline tense for **completed past holiday actions**\non a **specific finished trip**!\n\nTime triggers:\n**el verano pasado** (last summer) · **el año pasado** (last year)\n**ayer** (yesterday) · **la semana pasada** (last week)',
    { w: 705, size: 23, tab: 'COMPLETED PAST', tabCol: '#0F766E', stroke: ES9.teal, boldFill: '#FFE45C' });

  /* 3. Regular -AR Table ('arendings') */
  const arTbl = mkVerbTable('REGULAR -AR PRETERITE — VISITAR (TO VISIT)', [
    ['yo (I)', 'visit**é**', 'ACCENT ON -É!', true],
    ['tú (you)', 'visit**aste**', 'no accent · NO final -s!', false],
    ['él / ella', 'visit**ó**', 'ACCENT ON -Ó!', true],
    ['nosotros / -as', 'visit**amos**', 'same as present!', false],
    ['vosotros / -as', 'visit**asteis**', '-asteis', false],
    ['ellos / -as', 'visit**aron**', '-aron', false],
  ], ES9.gold);

  /* 4. Shared -ER / -IR Table ('erirendings') */
  const erirTbl = mkVerbTable('SHARED -ER & -IR PRETERITE — COMER / SUBIR', [
    ['yo (I)', 'com**í**  /  sub**í**', 'ACCENT ON -Í!', true],
    ['tú (you)', 'com**iste**  /  sub**iste**', 'no final -s!', false],
    ['él / ella', 'com**ió**  /  sub**ió**', 'ACCENT ON -IÓ!', true],
    ['nosotros / -as', 'com**imos**  /  sub**imos**', '-ER changes · -IR matches!', false],
    ['vosotros / -as', 'com**isteis**  /  sub**isteis**', '-isteis', false],
    ['ellos / -as', 'com**ieron**  /  sub**ieron**', '-ieron', false],
  ], ES9.violet);

  /* 5. Showpiece: Acento's Accent Spotlight ('spotlight') */
  const spotG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, spotG);
  T(spotG, 0, -196, 'ACENTO SPOTLIGHT: TENSE + PERSON IN ONE MARK', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkPanel = (cx, title, s1, s2, word, gloss, accentEnd, bg, bd, hi) => {
    const p = G(spotG); tr(p, cx, -18);
    E('rect', { x: -104, y: -146, width: 208, height: 284, rx: 16, fill: bg, stroke: bd, 'stroke-width': 3.5 }, p);
    T(p, 0, -112, title, { size: 17, weight: 800, anchor: 'middle', fill: bd });
    const glowE = accentEnd ? E('ellipse', { cx: 34, cy: -34, rx: 58, ry: 42, fill: glow('#FFE45C') }, p) : null;
    E('rect', { x: -86, y: -62, width: 78, height: 56, rx: 10, fill: accentEnd ? '#1E293B' : hi, stroke: accentEnd ? '#64748B' : '#FFFFFF', 'stroke-width': 2.5 }, p);
    E('rect', { x: 4, y: -62, width: 82, height: 56, rx: 10, fill: accentEnd ? hi : '#1E293B', stroke: accentEnd ? '#FFE45C' : '#64748B', 'stroke-width': accentEnd ? 3.5 : 2.5 }, p);
    T(p, -47, -25, s1, { size: 24, weight: 800, anchor: 'middle', fill: accentEnd ? '#CBD5E1' : '#FFFFFF' });
    T(p, 45, -25, s2, { size: 24, weight: 800, anchor: 'middle', fill: accentEnd ? '#FFE45C' : '#CBD5E1' });
    T(p, 0, 38, word, { size: 28, weight: 800, anchor: 'middle', fill: accentEnd ? '#FFE45C' : '#FFFFFF' });
    T(p, 0, 74, gloss, { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    p.glowE = glowE;
    return p;
  };
  const spA = mkPanel(-224, 'PRESENT (YO)', 'NA', 'do', 'nado / tomo', 'I swim / sunbathe', false, '#0F2942', ES9.sky, '#1D4ED8');
  const spB = mkPanel(0,    'PAST (ÉL/ELLA)', 'na', 'DÓ', 'nadó / tomó', 'he/she swam', true, '#3B1228', ES9.gold, '#DC2626');
  const spC = mkPanel(224,  'PAST (YO)', 'na', 'DÉ', 'nadé / tomé', 'I swam / sunbathed', true, '#133829', ES9.good, '#15803D');

  const spotFoot = G(spotG); tr(spotFoot, 0, 182);
  E('rect', { x: -330, y: -28, width: 660, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, spotFoot);
  T(spotFoot, 0, 7, 'Regular accents carry BOTH **tense** and **person** — never drop them!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Nosotros Comparison ('nosotros') */
  const nosC = es9Compare(d.fg,
    { title: '-AR & -IR: SAME AS PRESENT', col: ES9.gold,
      body: '**visitamos** (we visit / visited)\n**salimos** (we go out / went out)\n\nTime markers (**ayer · el verano pasado**) show the tense!' },
    { title: '-ER: SPELLING CHANGES!', col: ES9.good,
      body: 'Present: **comemos** (we eat)\nPreterite: **comimos** (we ate)\n\n**-er** shifts from **-emos** to **-imos**!' },
    { w: 720 });

  /* 7. Worked Example ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED PRACTICE — WHO DID THE ACTION?**\n“My sister swam in the sea, we ate paella, and I had a fantastic time.”\n\n• My sister (**ella**, -AR) → **Mi hermana nadó en el mar**\n• We ate (**nosotros**, -ER) → **comimos paella**\n• Fantastic time → **y lo pasé fenomenal** (or **lo pasé bomba / genial**)\n  Negative reaction: **lo pasé fatal / mal**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('whatis') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('arendings') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('erirendings') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('spotlight') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('nosotros') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discC, at('discovery') + 0.06, end('discovery') + 0.2, 775, 330);
  d.pop(nadeWarn, mid('discovery', 0.60), end('discovery') + 0.2, 775, 535);
  d.pop(whatCard, at('whatis') + 0.06, end('whatis') + 0.2, 775, 375);
  d.pop(arTbl, at('arendings') + 0.06, end('arendings') + 0.2, 775, 385);
  d.pop(erirTbl, at('erirendings') + 0.06, end('erirendings') + 0.2, 775, 385);
  d.pop(spotG, at('spotlight') + 0.06, end('spotlight') + 0.2, 780, 385);
  d.pop(nosC, at('nosotros') + 0.06, end('nosotros') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    arTbl.rows.forEach((r, i) => op(r, P(t, mid('arendings', 0.05 + i * 0.11), 0.20, pop)));
    erirTbl.rows.forEach((r, i) => op(r, P(t, mid('erirendings', 0.05 + i * 0.11), 0.20, pop)));
    const pulse = 0.72 + 0.28 * wave(t, 1.1);
    if (spB.glowE) op(spB.glowE, P(t, mid('spotlight', 0.22), 0.25, linear) * pulse);
    if (spC.glowE) op(spC.glowE, P(t, mid('spotlight', 0.55), 0.25, linear) * pulse);
  };
});
