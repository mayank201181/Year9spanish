/* Scene 4: Future plans & 3-tense weather (futureweather).
   Showpieces: V-A-I 3-Brick Immediate Future Chain (ir + a + infinitive),
   Simple Future Engine (full infinitive + -é/-ás/-á/-emos/-éis/-án + haré/tendré/saldré),
   Custom 3-Tense Weather Switchboard (Past · Present · Future),
   Noun-or-Adjective mucho vs muy card + Costa del Sol 300 sunny days, and Worked Examples. */
scene('futureweather', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('plaza'); d.who('acento9');

  /* 1. Discovery: 2 Futures + mucho calor mystery ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -184, 'TWO FUTURE PLANS & ONE WEATHER PUZZLE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['1. Going to', 'El año que viene **voy a viajar** a México.', 'Immediate future', ES9.sky],
    ['2. Will', 'El año que viene **viajaré** a México.', 'Simple future', ES9.good],
    ['3. Forecast', 'Mañana **va a hacer mucho calor**.', 'NOT muy calor!', ES9.accent2],
  ].map(([tag, sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -96 + i * 94);
    E('rect', { x: -324, y: -36, width: 648, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -6, tag, { size: 19, weight: 800, fill: col });
    T(r, 304, -6, note, { size: 17, weight: 800, anchor: 'end', fill: col, font: FB });
    T(r, -304, 24, sp, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });
  const dQ = G(discG); tr(dQ, 0, 178);
  E('rect', { x: -324, y: -26, width: 648, height: 52, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, dQ);
  T(dQ, 0, 7, 'Why **mucho calor** instead of **muy calor**? Check noun vs adjective!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece: V-A-I 3-Brick Immediate Future Chain ('immfuture') */
  const vaiG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, vaiG);
  T(vaiG, 0, -196, 'IMMEDIATE FUTURE — THE V-A-I 3-BRICK CHAIN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 giant chain bricks at top
  const br1 = G(vaiG); tr(br1, -214, -124);
  E('rect', { x: -104, y: -38, width: 208, height: 76, rx: 14, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3 }, br1);
  T(br1, 0, -4, 'V — VERB IR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(br1, 0, 22, 'voy / vas / va / vamos…', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const br2 = G(vaiG); tr(br2, -14, -124);
  E('rect', { x: -64, y: -38, width: 128, height: 76, rx: 14, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 3.5 }, br2);
  T(br2, 0, -2, 'A', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(br2, 0, 24, 'NEVER DROP!', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const br3 = G(vaiG); tr(br3, 198, -124);
  E('rect', { x: -118, y: -38, width: 236, height: 76, rx: 14, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, br3);
  T(br3, 0, -4, 'I — INFINITIVE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(br3, 0, 22, '-ar / -er / -ir untouched!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const vaiEx = [
    ['yo:', '**voy a visitar**'], ['nosotros:', '**vamos a viajar**'],
    ['tú:', '**vas a nadar**'], ['vosotros:', '**vais a comprar recuerdos**'],
    ['él/ella:', '**va a tomar el sol**'], ['ellos:', '**van a esquiar**'],
  ].map(([p, ex], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const r = G(vaiG); tr(r, col === 0 ? -168 : 168, -22 + row * 56);
    E('rect', { x: -156, y: -22, width: 312, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, r);
    T(r, -144, 6, p, { size: 16, weight: 700, fill: '#94A3B8', font: FB });
    T(r, -50, 6, ex, { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  const vaiWarn = G(vaiG); tr(vaiWarn, 0, 178);
  E('rect', { x: -328, y: -28, width: 656, height: 56, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: ES9.bad, 'stroke-width': 2.5 }, vaiWarn);
  T(vaiWarn, 0, 7, 'NEVER **voy visitar** (missing **a**) or **va a llueve** (keep verb 2 infinitive!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Simple Future Engine ('simplefuture') */
  const sfG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, sfG);
  T(sfG, 0, -196, 'SIMPLE FUTURE (I WILL…) — FULL INFINITIVE + ENDINGS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -162, width: 652, height: 76, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 3 }, sfG);
  T(sfG, 0, -126, 'FULL INFINITIVE  +  **-é · -ás · -á · -emos · -éis · -án**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sfG, 0, -98, 'Accent on EVERY ending except **-emos**! (Born from infinitive + **haber**)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const sfEx = [
    ['viajar → **viajaré** a Italia', 'I will travel to Italy'],
    ['comer → **comeremos** tapas', 'we will eat tapas (no accent!)'],
    ['ir → **iré** a la playa', 'I will go to the beach'],
  ].map(([sp, en], i) => {
    const r = G(sfG); tr(r, 0, -40 + i * 56);
    E('rect', { x: -326, y: -22, width: 652, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, r);
    T(r, -306, 6, sp, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 306, 6, en, { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
    return r;
  });

  const sfIrr = G(sfG); tr(sfIrr, 0, 152);
  E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, sfIrr);
  T(sfIrr, 0, -14, 'KEY IRREGULAR HOLIDAY STEMS (+ SAME ENDINGS):', { size: 18, weight: 800, anchor: 'middle', fill: ES9.gold });
  T(sfIrr, 0, 22, 'hacer → **haré**   ·   tener → **tendré**   ·   salir → **saldré**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 4. Wishes & Future Triggers ('wishes') */
  const wishCard = es9Card(d.fg,
    '**WISHES & FUTURE TIME MARKERS**\n**Me gustaría + infinitive** = “I would like to…”\n**Me gustaría ir a Costa Rica porque hay playas preciosas.**\n\n**FUTURE TIME TRIGGERS:**\n**el año que viene / el próximo año** (next year)\n**el verano que viene** (next summer)\n**mañana** (tomorrow) · **en el futuro** (in the future)',
    { w: 705, size: 23, tab: 'WISHES & TRIGGERS', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 5. Showpiece: 3-Tense Weather Switchboard ('weathergrid') */
  const wG = G(d.fg);
  E('rect', { x: -362, y: -242, width: 724, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, wG);
  T(wG, 0, -196, '3-TENSE WEATHER SWITCHBOARD (EL TIEMPO)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wCols = [
    { x: -230, hd: 'PAST (Preterite)', col: ES9.violet, bg: '#23163D',
      lines: ['**hizo** sol / calor / frío', '**hizo** buen / mal tiempo', '**hizo** viento', '**llovió / nevó**', '**estuvo** nublado', '**hubo** tormenta'] },
    { x: 0,    hd: 'PRESENT', col: ES9.sky, bg: '#0F2942',
      lines: ['**hace** sol / calor / frío', '**hace** buen / mal tiempo', '**hace** viento', '**llueve / nieva**', '**está** nublado', '**hay** tormenta'] },
    { x: 230,  hd: 'FUTURE', col: ES9.good, bg: '#113328',
      lines: ['**va a hacer** (hará) sol', '**va a hacer** buen tiempo', '**va a hacer** viento', '**va a llover / nevar**', '**va a estar** nublado', '**va a haber** tormenta'] },
  ].map(c => {
    const colG = G(wG); tr(colG, c.x, 12);
    E('rect', { x: -108, y: -176, width: 216, height: 376, rx: 14, fill: c.bg, stroke: c.col, 'stroke-width': 3 }, colG);
    T(colG, 0, -144, c.hd, { size: 17, weight: 800, anchor: 'middle', fill: c.col });
    E('line', { x1: -92, y1: -130, x2: 92, y2: -130, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, colG);
    c.lines.forEach((ln, k) => T(colG, 0, -90 + k * 52, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return colG;
  });

  /* 6. Noun-or-Adjective Test + Costa del Sol ('muchomuy') */
  const mmC = es9Compare(d.fg,
    { title: 'MUCHO + NOUNS (HACER)', col: ES9.good,
      body: '**calor** (heat) · **frío** (cold)\n**sol** (sun) · **viento** (wind)\n\n**Hace mucho calor / sol!**\n(NEVER **muy calor**!)' },
    { title: 'MUY + ADJECTIVES', col: ES9.sky,
      body: '**muy caluroso** (very hot)\n**muy nublado** (very cloudy)\n**muy soleado** (very sunny)\n\nAdjectives take **muy**!' },
    { w: 720 });
  const sunChip = chip(d.fg, 'Costa del Sol & Islas Baleares: 300+ sunny days a year!', { size: 19, fill: 'rgba(180,83,9,0.94)', stroke: ES9.gold, sw: 2.5, color: '#FEF3C7' });

  /* 7. Worked Examples ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED PRACTICE — FUTURE & WEATHER**\n**1.** Immediate future + weather + wish:\n**El año que viene vamos a viajar a Grecia porque va a hacer mucho sol y me gustaría nadar en el mar.**\n\n**2.** Rain tomorrow: **Mañana va a llover.** (infinitive **llover**!)\n**3.** Simple future upgrade: **Visitaré Madrid y haré muchas fotos.**',
    { w: 710, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('immfuture') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('simplefuture') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('wishes') - 0.05, { conf: 'plaza', cast: { plaza: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('weathergrid') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('muchomuy') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(vaiG, at('immfuture') + 0.06, end('immfuture') + 0.2, 780, 385);
  d.pop(sfG, at('simplefuture') + 0.06, end('simplefuture') + 0.2, 780, 385);
  d.pop(wishCard, at('wishes') + 0.06, end('wishes') + 0.2, 775, 375);
  d.pop(wG, at('weathergrid') + 0.06, end('weathergrid') + 0.2, 780, 385);
  d.pop(mmC, at('muchomuy') + 0.06, end('muchomuy') + 0.2, 775, 330);
  d.pop(sunChip, mid('muchomuy', 0.56), end('muchomuy') + 0.2, 775, 535);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.05 + i * 0.16), 0.20, pop)));
    op(dQ, P(t, mid('discovery', 0.56), 0.20, pop));
    vaiEx.forEach((r, i) => op(r, P(t, mid('immfuture', 0.10 + i * 0.07), 0.18, pop)));
    op(vaiWarn, P(t, mid('immfuture', 0.56), 0.22, pop));
    sfEx.forEach((r, i) => op(r, P(t, mid('simplefuture', 0.14 + i * 0.12), 0.20, pop)));
    op(sfIrr, P(t, mid('simplefuture', 0.56), 0.22, pop));
    wCols.forEach((c, i) => op(c, P(t, mid('weathergrid', 0.06 + i * 0.22), 0.24, pop)));
  };
});
