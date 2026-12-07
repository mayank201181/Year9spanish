/* Scene 2: Preterite: regulars, -car/-gar/-zar & irregulars (preterite).
   Showpieces: Phonics -car/-gar/-zar Discovery, Dual Regular Preterite Table + hablo/habló Alert,
   Animated Yo Spelling Guard (-qué / -gué / -cé), Identical Twins ir/ser Card,
   Zero-Accent Strong Irregular Kings Grid (tuve/hice/hizo/estuve/vi/di), and Worked Practice. */
scene('preterite', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('lucas'); d.who('acento9'); d.who('tense9'); d.who('plaza'); d.who('sra_ruiz');

  /* 1. Discovery: Lucas's -car/-gar/-zar mystery ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -184, 'PRETERITE MYSTERY: WHY CHANGE ONLY IN YO?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dRows = [
    ['sacar', '**saqué**', 'NOT sacé!', 'tú sacaste · él sacó', ES9.sky],
    ['llegar', '**llegué**', 'NOT llegé!', 'tú llegaste · él llegó', ES9.violet],
    ['empezar', '**empecé**', 'NOT empezé!', 'tú empezaste · él empezó', ES9.good],
  ].map(([inf, good, bad, rest, col], i) => {
    const r = G(discG); tr(r, 0, -96 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -4, `${inf}  →  ${good}`, { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -304, 24, rest + '  (100% regular!)', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 306, 6, bad, { size: 18, weight: 800, anchor: 'end', fill: '#FCA5A5' });
    return r;
  });

  const dFoot = G(discG); tr(dFoot, 0, 178);
  E('rect', { x: -326, y: -26, width: 652, height: 52, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, 'First check regular preterite endings — then unlock the phonics rule!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Regular Preterite Table + hablo vs habló Alert ('regular') */
  const regG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.rose, 'stroke-width': 4 }, regG);
  T(regG, 0, -198, 'REGULAR PRETERITE ENDINGS & ACCENTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -172, width: 664, height: 38, rx: 10, fill: 'rgba(244,63,94,0.22)' }, regG);
  T(regG, -238, -146, 'Person', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(regG, -46,  -146, '-AR (hablar)', { size: 16.5, weight: 800, anchor: 'middle', fill: ES9.gold });
  T(regG, 188,  -146, 'SHARED -ER / -IR (comer · vivir)', { size: 16.5, weight: 800, anchor: 'middle', fill: ES9.good });

  const regRows = [
    ['yo', 'habl**é**', 'com**í**  /  viv**í**', true],
    ['tú', 'habl**aste**', 'com**iste**  /  viv**iste**', false],
    ['él / ella', 'habl**ó**', 'com**ió**  /  viv**ió**', true],
    ['nosotros / -as', 'habl**amos**', 'com**imos**  /  viv**imos**', false],
    ['vosotros / -as', 'habl**asteis**', 'com**isteis**  /  viv**isteis**', false],
    ['ellos / -as', 'habl**aron**', 'com**ieron**  /  viv**ieron**', false],
  ].map(([p, ar, erir, hat], i) => {
    const r = G(regG); tr(r, 0, -104 + i * 44);
    E('rect', { x: -332, y: -18, width: 664, height: 38, rx: 8,
      fill: hat ? 'rgba(245,183,49,0.20)' : 'rgba(255,255,255,0.05)',
      stroke: hat ? ES9.gold : 'rgba(255,255,255,0.14)', 'stroke-width': hat ? 2.2 : 1.2 }, r);
    T(r, -238, 6, p, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(r, -46,  6, ar, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 188,  6, erir, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: hat ? '#FFE45C' : '#56D69B' });
    return r;
  });

  const flipBar = G(regG); tr(flipBar, 0, 186);
  E('rect', { x: -332, y: -36, width: 664, height: 72, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: ES9.bad, 'stroke-width': 2.8 }, flipBar);
  T(flipBar, 0, -6, '**hablo** (I speak)  ≠  **habló** (he/she spoke)!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(flipBar, 0, 22, 'News headlines too: **gano** (I win) vs **El equipo ganó** (The team won)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: Yo Spelling Guard (-car/-gar/-zar) ('cargarzar') */
  const cgzG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, cgzG);
  T(cgzG, 0, -198, 'THE YO SPELLING GUARD (-CAR / -GAR / -ZAR)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cgzG, 0, -162, 'Only **yo (-é)** starts with **e** — protect the sound in **yo** ONLY!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const shields = [
    { x: -226, hd: '-car → -qué', why: 'Keeps hard k', list: ['**saqué** (sacar)', '**toqué** (tocar)', '**busqué** (buscar)', '**practiqué**'], col: ES9.sky, bg: '#0F2942' },
    { x: 0,    hd: '-gar → -gué', why: 'Keeps hard g', list: ['**jugué** (jugar)', '**llegué** (llegar)', '**pagué** (pagar)', '**navegué**'], col: ES9.violet, bg: '#23163D' },
    { x: 226,  hd: '-zar → -cé',  why: 'No «ze» in ES', list: ['**empecé**', '**almorcé**', '**organicé**', '**crucé** (cruzar)'], col: ES9.good, bg: '#113328' },
  ].map(s => {
    const colG = G(cgzG); tr(colG, s.x, 12);
    E('rect', { x: -104, y: -148, width: 208, height: 296, rx: 16, fill: s.bg, stroke: s.col, 'stroke-width': 3 }, colG);
    T(colG, 0, -114, s.hd, { size: 20, weight: 800, anchor: 'middle', fill: s.col });
    T(colG, 0, -88, s.why, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -86, y1: -72, x2: 86, y2: -72, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.5 }, colG);
    s.list.forEach((ln, k) => T(colG, 0, -34 + k * 46, ln, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return colG;
  });

  const cgzFoot = G(cgzG); tr(cgzFoot, 0, 198);
  E('rect', { x: -332, y: -24, width: 664, height: 48, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES9.gold, 'stroke-width': 2.5 }, cgzFoot);
  T(cgzFoot, 0, 7, 'NO **u→ue** boot in **jugué** · NEVER **juguaste** or **lleguó** (use **jugaste, llegó**)!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Identical Twins: ir & ser ('twins') */
  const twinG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, twinG);
  T(twinG, 0, -190, 'IDENTICAL PRETERITE TWINS: IR (WENT) & SER (WAS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -158, width: 652, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, twinG);
  T(twinG, 0, -120, '**fui** · **fuiste** · **fue** · **fuimos** · **fuisteis** · **fueron**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(twinG, 0, -88, 'ZERO written accents on ANY form! (Borrowed from Latin esse)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const twLeft = G(twinG); tr(twLeft, -166, 12);
  E('rect', { x: -154, y: -64, width: 308, height: 128, rx: 14, fill: '#0F2942', stroke: ES9.sky, 'stroke-width': 2.8 }, twLeft);
  T(twLeft, 0, -28, 'IR (to go)', { size: 19, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(twLeft, 0, 10, '**Fui a Madrid.**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(twLeft, 0, 42, 'I went to Madrid.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const twRight = G(twinG); tr(twRight, 166, 12);
  E('rect', { x: -154, y: -64, width: 308, height: 128, rx: 14, fill: '#23163D', stroke: ES9.violet, 'stroke-width': 2.8 }, twRight);
  T(twRight, 0, -28, 'SER (to be)', { size: 19, weight: 800, anchor: 'middle', fill: ES9.violet });
  T(twRight, 0, 10, '**Fue genial.**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(twRight, 0, 42, 'It was brilliant.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const twNote = G(twinG); tr(twNote, 0, 152);
  E('rect', { x: -326, y: -42, width: 652, height: 84, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: ES9.good, 'stroke-width': 2.5 }, twNote);
  T(twNote, 0, -8, 'Just like English: “Have you **been** to Madrid?” = “gone”!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(twNote, 0, 22, 'Context tells you 100% instantly whether it means went or was.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5. Showpiece: Zero-Accent Strong Irregular Kings ('irregulars') */
  const irrG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, irrG);
  T(irrG, 0, -198, 'ZERO-ACCENT STRONG IRREGULAR PRETERITES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const irrRows = [
    ['tener (had)', '**tuve** / **tuvo**', 'tuviste · tuvimos · tuvieron'],
    ['hacer (did/made)', '**hice** / **hizo**', 'c → z before o (NEVER hico!)'],
    ['estar (was)', '**estuve** / **estuvo**', 'estuviste · estuvimos · estuvieron'],
    ['ver / dar', '**vi · vio** / **di · dio**', 'monosyllables = ZERO accents!'],
    ['poder · poner · querer', '**pude · puse · quise**', 'pudo · puso · quiso · -ieron'],
    ['venir · decir', '**vine** / **dije → dijeron**', 'no i in dijeron · ZERO accents!'],
  ].map(([v, main, note], i) => {
    const r = G(irrG); tr(r, 0, -142 + i * 54);
    E('rect', { x: -332, y: -22, width: 664, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(167,139,250,0.45)', 'stroke-width': 1.8 }, r);
    T(r, -314, 6, v, { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -96,  6, main, { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 314,  6, note, { size: 14.5, weight: 700, anchor: 'end', fill: '#56D69B', font: FB });
    return r;
  });

  const irrFoot = G(irrG); tr(irrFoot, 0, 198);
  E('rect', { x: -332, y: -26, width: 664, height: 52, rx: 12, fill: 'rgba(239,68,68,0.20)', stroke: ES9.bad, 'stroke-width': 2.5 }, irrFoot);
  T(irrFoot, 0, 7, 'Stress hits the stem (**TU-ve · HI-ce**) → NEVER **fuí, ví, tuvé, hicé**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Examples ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED PRACTICE — PRETERITE SURVIVAL**\n**1.** Combine **-gar** + strong irregulars (**yo**):\n**Ayer jugué al baloncesto, hice mis deberes y fui al cine.**\nYour Turn (**sacar**, yo): **El verano pasado saqué muchas fotos.**\n\n**2.** Spotting **él/ella** irregular **tuvo** and **hizo**:\n**El sábado pasado mi hermana tuvo una fiesta e hizo un pastel.**\n(Zero accents on **tuvo / hizo**; **c → z** before **o**!)',
    { w: 712, size: 20, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('regular') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('cargarzar') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('twins') - 0.05, { conf: 'plaza', cast: { plaza: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('irregulars') - 0.05, { set: 'stage', cast: { acento9: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 780, 385);
  d.pop(regG, at('regular') + 0.06, end('regular') + 0.2, 780, 385);
  d.pop(cgzG, at('cargarzar') + 0.06, end('cargarzar') + 0.2, 780, 385);
  d.pop(twinG, at('twins') + 0.06, end('twins') + 0.2, 780, 385);
  d.pop(irrG, at('irregulars') + 0.06, end('irregulars') + 0.2, 780, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.20), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.68), 0.22, pop));
    regRows.forEach((r, i) => op(r, P(t, mid('regular', 0.08 + i * 0.08), 0.18, pop)));
    op(flipBar, P(t, mid('regular', 0.58), 0.24, pop));
    shields.forEach((c, i) => op(c, P(t, mid('cargarzar', 0.22 + i * 0.20), 0.22, pop)));
    op(cgzFoot, P(t, mid('cargarzar', 0.78), 0.22, pop));
    op(twLeft, P(t, mid('twins', 0.50), 0.22, pop));
    op(twRight, P(t, mid('twins', 0.64), 0.22, pop));
    op(twNote, P(t, mid('twins', 0.30), 0.22, pop));
    irrRows.forEach((r, i) => op(r, P(t, mid('irregulars', 0.05 + i * 0.11), 0.18, pop)));
    op(irrFoot, P(t, mid('irregulars', 0.72), 0.22, pop));
  };
});
