/* Scene 3: Sound shield & irregular superstars (irregulars).
   Showpieces: Custom Yo Sound Shield Forge (-car → -qué, -gar → -gué, -zar → -cé),
   ir & ser Identical Twins Split Card, Irregular Superstars Table (hacer, ver, tener),
   Acento's NO ACCENTS Alarm, and Tenerife Worked Example. */
scene('irregulars', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('lucas'); d.who('tense9'); d.who('acento9'); d.who('sra_ruiz');

  /* 1. Lucas's question ('whyshield') */
  const qCard = es9Card(d.fg,
    '**LUCAS’S QUESTION:**\n“Why cross out **sacé** and **jugé**?\nAren’t **sacar** and **jugar** regular **-ar** verbs?”\n\nSound test: read **sacé** aloud → it sounds like **sathé**!\nSpanish spelling changes to **protect the hard consonant sound**!',
    { w: 700, size: 23, tab: 'PHONETIC MYSTERY', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* 2. Showpiece: Yo Sound Shield Forge ('shield') */
  const shG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.violet, 'stroke-width': 4 }, shG);
  T(shG, 0, -196, 'YO SOUND SHIELD — ONLY IN YO (-É)!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shRows = [
    ['-CAR → -QUÉ', 'sacar → **saqué** · practicar → **practiqué** · buscar → **busqué**', 'keeps hard /k/ sound!', ES9.gold],
    ['-GAR → -GUÉ', 'jugar → **jugué** · llegar → **llegué** · pagar → **pagué**', 'keeps hard /g/ sound!', ES9.sky],
    ['-ZAR → -CÉ', 'cruzar → **crucé** · empezar → **empecé** · organizar → **organicé**', 'never write z before e!', ES9.good],
  ].map(([badge, ex, why, col], i) => {
    const r = G(shG); tr(r, 0, -104 + i * 96);
    E('rect', { x: -328, y: -38, width: 656, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    // mini shield badge
    E('path', { d: 'M-314,-24 L-180,-24 L-180,14 L-247,32 L-314,14 Z', fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -247, 4, badge, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(r, -164, -4, ex, { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -164, 24, why, { size: 14.5, weight: 700, fill: col, font: FB });
    return r;
  });
  const rhymeBar = G(shG); tr(rhymeBar, 0, 184);
  E('rect', { x: -328, y: -28, width: 656, height: 56, rx: 12, fill: 'rgba(245,183,49,0.20)', stroke: ES9.gold, 'stroke-width': 2.5 }, rhymeBar);
  T(rhymeBar, 0, 7, 'Memory Hook: **CAR-GAR-ZAR → QUÉ-GUÉ-CÉ** (ONLY in **yo**!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Yo Only + No Boot ('yoonly') */
  const yoCard = es9Card(d.fg,
    '**ONLY YO (-É) CHANGES SPELLING!**\nEvery other person stays 100% regular:\n**sacaste · sacó · jugamos · llegaron**\n\n**WHY NO BOOT IN JUGUÉ?**\nPresent: **JUE**-go (stress on stem → **u → ue**)\nPreterite: ju-**GUÉ** (stress shifts to ending → stays **u**, NEVER **juegué**!)',
    { w: 705, size: 22, tab: 'SOUND GUARD · NO BOOT', tabCol: '#9F1239', stroke: ES9.rose, boldFill: '#FFE45C' });

  /* 4. Showpiece: ir & ser Identical Twins ('twins') */
  const twG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.good, 'stroke-width': 4 }, twG);
  T(twG, 0, -190, 'IDENTICAL TWINS: IR (TO GO) & SER (TO BE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const formsBar = G(twG); tr(formsBar, 0, -112);
  E('rect', { x: -324, y: -38, width: 648, height: 76, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 3 }, formsBar);
  T(formsBar, 0, -6, '**fui  ·  fuiste  ·  fue  ·  fuimos  ·  fuisteis  ·  fueron**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(formsBar, 0, 24, 'ALL six forms identical — context tells you which verb it is!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const twinL = G(twG); tr(twinL, -168, 56);
  E('rect', { x: -154, y: -92, width: 308, height: 184, rx: 16, fill: '#0F2942', stroke: ES9.sky, 'stroke-width': 3 }, twinL);
  T(twinL, 0, -56, 'IR (TO GO)', { size: 22, weight: 800, anchor: 'middle', fill: ES9.sky });
  T(twinL, 0, -10, '**Fui a Málaga.**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(twinL, 0, 28, '= I went to Málaga', { size: 19, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(twinL, 0, 64, 'Clue: followed by **a + place**', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  const twinR = G(twG); tr(twinR, 168, 56);
  E('rect', { x: -154, y: -92, width: 308, height: 184, rx: 16, fill: '#2B1640', stroke: ES9.violet, 'stroke-width': 3 }, twinR);
  T(twinR, 0, -56, 'SER (TO BE)', { size: 22, weight: 800, anchor: 'middle', fill: ES9.violet });
  T(twinR, 0, -10, '**Fue increíble.**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(twinR, 0, 28, '= It was incredible', { size: 19, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(twinR, 0, 64, 'Clue: followed by **adjective / noun**', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  T(twG, 0, 192, 'ZERO written accents on **fui, fuiste, fue, fuimos, fueron**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 5. Three More Superstars ('others') */
  const othG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, othG);
  T(othG, 0, -184, 'THREE MORE IRREGULAR HOLIDAY SUPERSTARS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oRows = [
    ['HACER (do/make)', 'hice · hiciste · **hizo** · hicimos · hicisteis · hicieron', '**Hice turismo · Hizo sol**', ES9.gold],
    ['VER (to see)', 'vi · viste · vio · vimos · visteis · vieron', '**Vi muchos monumentos**', ES9.sky],
    ['TENER (to have)', 'tuve · tuviste · tuvo · tuvimos · tuvisteis · tuvieron', '**Tuve un problema**', ES9.good],
  ].map(([vb, conj, ex, col], i) => {
    const r = G(othG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -326, y: -44, width: 652, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -14, vb, { size: 20, weight: 800, fill: col });
    T(r, 306, -14, ex, { size: 18, weight: 700, anchor: 'end', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -306, 22, conj, { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 6. Accent Alarm ('noaccents') */
  const accC = es9Compare(d.fg,
    { title: 'NEVER WRITE ACCENTS!', col: ES9.bad,
      body: '**fuí · fué · ví · vió**\n**hicé · hizó · tuvé**\n\nStrong irregulars & 1-beat verbs wear ZERO accents!' },
    { title: 'ALWAYS BARE + REACTIONS', col: ES9.good,
      body: '**fui · fue · vi · vio · hice · hizo · tuve**\n\n**Fue inolvidable / increíble**\n**Fue un desastre!**' },
    { w: 720 });
  const noAccStamp = es9Stamp(d.fg, 'ZERO ACCENTS!', '#22C55E');

  /* 7. Tenerife Worked Example ('worked') */
  const workCard = es9Card(d.fg,
    '**WORKED EXAMPLE — TENERIFE (YO PRETERITE)**\nEl verano pasado (**ir**) a Tenerife, (**tomar**) el sol,\n(**sacar**) muchas fotos y (**jugar**) al tenis en la playa.\n\n→ **fui** (irreg., no accent) · **tomé** (reg. -AR)\n→ **saqué** (-car → -qué) · **jugué** (-gar → -gué, no boot!)\n\nYour Turn: **practicar** (yo) → **practiqué**!',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('shield') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('yoonly') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('twins') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('others') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('noaccents') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(qCard, at('whyshield') + 0.06, end('whyshield') + 0.2, 775, 375);
  d.pop(shG, at('shield') + 0.06, end('shield') + 0.2, 780, 385);
  d.pop(yoCard, at('yoonly') + 0.06, end('yoonly') + 0.2, 775, 375);
  d.pop(twG, at('twins') + 0.06, end('twins') + 0.2, 775, 385);
  d.pop(othG, at('others') + 0.06, end('others') + 0.2, 775, 385);
  d.pop(accC, at('noaccents') + 0.06, end('noaccents') + 0.2, 775, 345);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    shRows.forEach((r, i) => op(r, P(t, mid('shield', 0.10 + i * 0.16), 0.22, pop)));
    op(rhymeBar, P(t, mid('shield', 0.62), 0.22, pop));
    op(twinL, P(t, mid('twins', 0.36), 0.24, pop));
    op(twinR, P(t, mid('twins', 0.62), 0.24, pop));
    oRows.forEach((r, i) => op(r, P(t, mid('others', 0.08 + i * 0.26), 0.24, pop)));
    const stOn = t >= mid('noaccents', 0.42) && t <= end('noaccents') + 0.2;
    op(noAccStamp, stOn ? 1 : 0);
    if (stOn) { tr(noAccStamp, 775, 575, 0.72); noAccStamp.set(P(t, mid('noaccents', 0.42), 0.36, linear)); }
  };
});
