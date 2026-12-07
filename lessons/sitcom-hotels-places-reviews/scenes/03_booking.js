/* Scene 3: Polite booking: PARA vs POR (booking).
   Hotel reception booking desk opener (Quisiera / Me gustaría + infinitive),
   Showpiece PARA Nights vs POR Price visual counter, 5 Follow-up Reception Questions,
   ¿ … ? & Question-Word Accents zoom, Booking Worked Example, and Lucas's 3-Step Desk Check. */
scene('booking', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('plaza'); d.who('tense9'); d.who('sra_ruiz'); d.who('acento9'); d.who('lucas');

  /* 1. Reception Desk Polite Openers ('opener') */
  const opnG = hpPanel(d.fg, 718, 444, ES9.gold);
  T(opnG, 0, -176, 'AT LA RECEPCIÓN: POLITE BOOKING OPENERS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bellIco = hpIcon(opnG, 'bell', 1.15); tr(bellIco, -248, -68, 1.15);
  E('rect', { x: -176, y: -124, width: 500, height: 118, rx: 16, fill: '#1C2A4A', stroke: ES9.good, 'stroke-width': 3 }, opnG);
  T(opnG, -152, -84, 'GREETING: **Buenos días / Buenas tardes…**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(opnG, -152, -46, '**Quisiera** (extra polite!) or **Me gustaría** + **INFINITIVE**', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const bPat = hpFormula(opnG, 'POLITE BOOKING FRAME', [
    { role: 'POLITE VERB', main: 'Quisiera', sub: 'I would like', col: ES9.gold, flex: 1 },
    { role: 'INFINITIVE', main: 'reservar', sub: 'to book', col: ES9.good, flex: 1 },
    { role: 'ROOM TYPE', main: 'una habitación doble', sub: 'a double room', col: ES9.sky, flex: 1.8, size: 19 },
  ], { w: 660, h: 136, stroke: ES9.gold });
  tr(bPat, 0, 92);

  /* 2. Showpiece: PARA Nights, POR Price Counter ('parapor') */
  const ppG = hpPanel(d.fg, 720, 464, ES9.gold);
  T(ppG, 0, -186, 'GOLDEN HOOK: PARA NIGHTS, POR PRICE!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const leftPP = G(ppG); tr(leftPP, -172, -16);
  E('rect', { x: -162, y: -134, width: 324, height: 268, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, leftPP);
  T(leftPP, 0, -96, 'BOOKING LENGTH', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(leftPP, 0, -34, 'PARA', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(leftPP, 0, 12, 'para **dos noches**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(leftPP, 0, 48, 'para **tres noches**', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B' });
  T(leftPP, 0, 96, '✗ NEVER “por dos noches”!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const rightPP = G(ppG); tr(rightPP, 172, -16);
  E('rect', { x: -162, y: -134, width: 324, height: 268, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, rightPP);
  T(rightPP, 0, -96, 'NIGHTLY RATE (PRICE)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(rightPP, 0, -34, 'POR', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightPP, 0, 12, '¿Cuánto cuesta **por noche**?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8' });
  T(rightPP, 0, 48, '€95 **por noche**', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#38BDF8' });
  T(rightPP, 0, 96, '“per night” = POR noche ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -334, y: 138, width: 668, height: 64, rx: 12, fill: '#1C2A4A', stroke: ES9.gold, 'stroke-width': 2.5 }, ppG);
  T(ppG, 0, 178, 'Quisiera reservar una habitación doble **para** dos noches. ¿Cuánto cuesta **por** noche?', { size: 15.2, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Five Desk Follow-up Questions ('questions') */
  const qG = hpPanel(d.fg, 720, 464, ES9.sky);
  T(qG, 0, -186, '5 ESSENTIAL RECEPTION QUESTIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const qRows = [
    ['¿**Cuánto cuesta** por noche?', 'How much does it cost per night?', ES9.gold],
    ['¿**Está incluido** el desayuno?', 'Is breakfast included?', ES9.good],
    ['¿**Tiene** balcón / vistas al mar / baño propio?', 'Does it have…?', ES9.sky],
    ['¿**Hay** wifi gratis / aparcamiento / piscina?', 'Is there…?', ES9.violet],
    ['¿**A qué hora** se sirve el desayuno?', 'What time is breakfast served?', ES9.rose],
  ].map(([es, en, col], i) => {
    const r = G(qG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -332, y: -28, width: 664, height: 58, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, 6, es, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, 310, 6, en, { size: 14.5, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 4. Punctuation & Question-Word Accents ('accents') */
  const accG = hpPanel(d.fg, 718, 434, ES9.rose);
  T(accG, 0, -168, 'ACENTO’S QUESTION-MARK & ACCENT ALARM!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -124, width: 652, height: 112, rx: 16, fill: 'rgba(244,63,94,0.18)', stroke: ES9.rose, 'stroke-width': 3 }, accG);
  T(accG, 0, -70, '**¿**  …  **?**', { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(accG, 0, -28, 'Put inverted ¿ at the START and ? at the END of every Spanish question!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  const qWords = [
    [-214, 96, '¿Cu**á**nto…?', 'How much?'],
    [0,    96, '¿D**ó**nde…?', 'Where?'],
    [214,  96, '¿A qu**é** hora…?', 'At what time?'],
  ].map(([cx, cy, es, en]) => {
    const cg = G(accG); tr(cg, cx, cy);
    E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 14, fill: '#1C2A4A', stroke: ES9.gold, 'stroke-width': 3 }, cg);
    T(cg, 0, -6, es, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(cg, 0, 32, en, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return cg;
  });

  /* 5. Booking Worked Example ('worked') */
  const wkG = hpPanel(d.fg, 720, 444, ES9.good);
  T(wkG, 0, -176, 'WORKED EXAMPLE: POLITE BOOKING REQUEST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wkG, 0, -134, '“Good morning, I would like to book a double room for 3 nights. How much does it cost per night?”', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const wSteps = [
    ['1. GREET + VERB', '**Buenos días, quisiera reservar** (or **me gustaría reservar**)', ES9.sky],
    ['2. ROOM + PARA', '**una habitación doble para tres noches.**  (PARA = length!)', ES9.gold],
    ['3. PRICE + ¿…?', '**¿Cuánto cuesta por noche?**  (POR = rate + accent on Cuánto!)', ES9.good],
  ].map(([tag, txt, col], i) => {
    const r = G(wkG); tr(r, 0, -64 + i * 86);
    E('rect', { x: -328, y: -32, width: 656, height: 68, rx: 13, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -308, -6, tag, { size: 14.5, weight: 800, fill: col, font: FB });
    T(r, -308, 22, txt, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 6. Lucas's 3-Step Desk Check + Room 204 Key ('checklist') */
  const chkG = hpPanel(d.fg, 700, 412, ES9.gold);
  T(chkG, 0, -158, 'LUCAS’S 3-STEP RECEPTION CHECK', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const keyIco = hpIcon(chkG, 'key', 1.35); tr(keyIco, 232, -16, 1.35);
  [
    '✓ 1. Polite opener: **Quisiera reservar…**',
    '✓ 2. Stay length: **para tres noches**',
    '✓ 3. Price & marks: **¿Cuánto cuesta por noche?**',
  ].forEach((txt, i) => {
    T(chkG, -306, -68 + i * 58, txt, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  });
  E('rect', { x: -308, y: 102, width: 616, height: 68, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: ES9.rose, 'stroke-width': 2.5 }, chkG);
  T(chkG, 0, 144, '🔑 Checked into **Room 204** — wait… why is the phone ringing?!', { size: 19, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('parapor') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('questions') - 0.05, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('accents') - 0.05, { conf: 'acento9', cast: { acento9: { x: 255, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('checklist') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(opnG, at('opener') + 0.06, end('opener') + 0.2, 775, 385);
  d.pop(ppG, at('parapor') + 0.06, end('parapor') + 0.2, 775, 385);
  d.pop(qG, at('questions') + 0.06, end('questions') + 0.2, 775, 385);
  d.pop(accG, at('accents') + 0.06, end('accents') + 0.2, 775, 380);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 775, 385);
  d.pop(chkG, at('checklist') + 0.06, end('checklist') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(leftPP, P(t, mid('parapor', 0.14), 0.26, pop));
    op(rightPP, P(t, mid('parapor', 0.50), 0.26, pop));
    qRows.forEach((r, i) => op(r, P(t, mid('questions', 0.05 + i * 0.13), 0.24, pop)));
    qWords.forEach((c, i) => op(c, P(t, mid('accents', 0.30 + i * 0.18), 0.24, pop)));
    wSteps.forEach((r, i) => op(r, P(t, mid('worked', 0.10 + i * 0.26), 0.24, pop)));
  };
});
