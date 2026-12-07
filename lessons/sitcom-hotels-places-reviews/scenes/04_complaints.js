/* Scene 4: Hotel problems & ser vs estar (complaints).
   Room 204 discovery (es moderno vs está sucia), Showpiece SER vs ESTAR Hotel Scanner,
   5 Hotel Disasters (no funciona, está sucia, está roto, no hay agua caliente + el agua fría,
   demasiado ruido), 3 Agreement Traps (falta/faltan, las sábanas están sucias, el personal es),
   Polite Complaint Sandwich, Spanish Hoja de Reclamaciones law, and Worked Examples. */
scene('complaints', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('stage', es9StageBg(d.bg));
  d.add('room', es9Room(d.bg));
  d.who('sra_ruiz'); d.who('tense9'); d.who('lucas'); d.who('plaza'); d.who('acento9');

  /* 1. Discovery Contrast ('discovery') */
  const discG = hpPanel(d.fg, 718, 444, ES9.rose);
  T(discG, 0, -176, 'ROOM 204 CALLS RECEPTION: SPOT THE SWITCH!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dA = G(discG); tr(dA, 0, -76);
  E('rect', { x: -328, y: -52, width: 656, height: 104, rx: 16, fill: '#1C2A4A', stroke: ES9.gold, 'stroke-width': 3 }, dA);
  T(dA, -304, -14, 'SENTENCE A:', { size: 15, weight: 800, fill: '#FFE45C', font: FB });
  T(dA, -304, 24, 'El hotel **es** moderno, pero mi habitación **está** sucia.', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });

  const dB = G(discG); tr(dB, 0, 56);
  E('rect', { x: -328, y: -52, width: 656, height: 104, rx: 16, fill: '#1C2A4A', stroke: ES9.rose, 'stroke-width': 3 }, dB);
  T(dB, -304, -14, 'SENTENCE B:', { size: 15, weight: 800, fill: '#FB7185', font: FB });
  T(dB, -304, 24, 'El ascensor **no funciona** y **no hay** agua caliente.', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });

  T(discG, 0, 168, 'Why did Sentence A jump from **es** (ser) to **está** (estar)?', { size: 20, weight: 800, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C' });

  /* 2. Showpiece: SER vs ESTAR Hotel Scanner ('serestar') */
  const seG = hpPanel(d.fg, 722, 470, ES9.gold);
  T(seG, 0, -192, 'SER vs ESTAR · #1 YEAR 9 HOTEL TRAP!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const serBox = G(seG); tr(serBox, -172, -24);
  E('rect', { x: -162, y: -130, width: 324, height: 260, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: ES9.violet, 'stroke-width': 3 }, serBox);
  T(serBox, 0, -92, 'SER (es / fue)', { size: 25, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(serBox, 0, -56, 'DEFINING TRAITS (DOCTOR)', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(serBox, 0, -8, 'El hotel **es moderno**.', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(serBox, 0, 28, 'El hostal **es antiguo / barato**.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(serBox, 0, 68, 'El personal **es amable**.', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(serBox, 0, 108, 'Permanent identity & style', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const estBox = G(seG); tr(estBox, 172, -24);
  E('rect', { x: -162, y: -130, width: 324, height: 260, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, estBox);
  T(estBox, 0, -92, 'ESTAR (está / estaba)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(estBox, 0, -56, 'CONDITION + LOCATION (PLACE)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(estBox, 0, -8, 'La habitación **está sucia / limpia**.', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(estBox, 0, 28, 'El aire acondicionado **está roto**.', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(estBox, 0, 68, 'El hotel **está cerca de la playa**.', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(estBox, 0, 108, 'Temporary state & WHERE it sits!', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  E('rect', { x: -334, y: 134, width: 668, height: 68, rx: 14, fill: '#1C2A4A', stroke: ES9.gold, 'stroke-width': 2.8 }, seG);
  T(seG, 0, 175, 'HOOK: **How You FEEL & Where You ARE → Always Use ESTAR!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 3. Five Hotel Disasters Dashboard ('disasters1') */
  const dis1G = hpPanel(d.fg, 722, 470, ES9.rose);
  T(dis1G, 0, -192, 'QUEJARSE · 5 CLASSIC HOTEL DISASTERS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const d1Rows = [
    ['El ascensor **no funciona**.', 'Lift broken (pl. no funcionan)', 'lift', ES9.rose],
    ['La habitación **está sucia**.', 'Dirty room (estar + fem. sucia)', 'key', ES9.gold],
    ['El aire acondicionado **está roto**.', 'Broken AC (estar + roto/rota)', 'aircon', ES9.sky],
    ['**No hay agua caliente.**', 'No hot water (el agua fría = fem.!)', 'towel', ES9.violet],
    ['**Hay demasiado ruido.**', 'It is too noisy (hay / hace)', 'bell', ES9.good],
  ].map(([es, note, ic, col], i) => {
    const r = G(dis1G); tr(r, 0, -124 + i * 74);
    E('rect', { x: -332, y: -29, width: 664, height: 60, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.4 }, r);
    const ico = hpIcon(r, ic, 0.48); tr(ico, -296, 0, 0.48);
    T(r, -252, 6, es, { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, 314, 6, note, { size: 14.5, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 4. Three Agreement Traps ('disasters2') */
  const dis2G = hpPanel(d.fg, 720, 456, ES9.violet);
  T(dis2G, 0, -182, '3 AGREEMENT TRAPS IN HOTEL COMPLAINTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const d2Rows = [
    ['1. FALTAR (like gustar!)', '**Falta** una toalla (sg.)  vs  **Faltan** toallas (pl.)', 'The missing item is the grammatical subject!', ES9.gold],
    ['2. PLURAL SHEETS', '**Las sábanas están sucias.**', 'Plural verb están + feminine plural sucias!', ES9.sky],
    ['3. EL PERSONAL = SINGULAR!', '**El personal es** maleducado / amable ✓', 'NEVER “el personal son” — collective singular!', ES9.rose],
  ].map(([tag, es, sub, col], i) => {
    const r = G(dis2G); tr(r, 0, -96 + i * 114);
    E('rect', { x: -330, y: -46, width: 660, height: 96, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -308, -18, tag, { size: 15, weight: 800, fill: col, font: FB });
    T(r, -308, 14, es, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -308, 39, sub, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 5. Polite Complaint Sandwich ('sandwich') */
  const swG = hpPanel(d.fg, 720, 464, ES9.good);
  T(swG, 0, -186, 'THE POLITE COMPLAINT SANDWICH (PEDIR SOLUCIÓN)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const swLayers = [
    ['1. POLITE OPENER', '**Perdone… / Disculpe…** tengo un problema:', ES9.sky],
    ['2. TWO CLEAR FACTS', 'El ascensor **no funciona** y **no hay** agua caliente.', ES9.rose],
    ['3. CALM SOLUTION', '**Quiero cambiar de habitación, por favor.**\n**¿Puede reparar el aire acondicionado?** · **hablar con el director / la directora**', ES9.good],
  ].map(([tag, body, col], i) => {
    const r = G(swG); tr(r, 0, -104 + i * (i === 2 ? 116 : 96));
    const h = i === 2 ? 114 : 76;
    E('rect', { x: -330, y: -h / 2, width: 660, height: h, rx: 14, fill: '#1C2A4A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -308, -h / 2 + 26, tag, { size: 15, weight: 800, fill: col, font: FB });
    body.split('\n').forEach((ln, k) => {
      T(r, -308, -h / 2 + 56 + k * 30, ln, { size: k === 1 ? 15.5 : 18.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    });
    return r;
  });

  /* 6. Culture: La Hoja de Reclamaciones ('culture') */
  const lawG = hpPanel(d.fg, 718, 424, ES9.gold);
  T(lawG, 0, -162, 'REAL SPAIN: LA HOJA DE RECLAMACIONES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const frmIco = hpIcon(lawG, 'form', 1.45); tr(frmIco, -238, 12, 1.45);
  E('rect', { x: -162, y: -116, width: 486, height: 260, rx: 16, fill: '#1C2A4A', stroke: ES9.gold, 'stroke-width': 3 }, lawG);
  T(lawG, -138, -74, '📋 **Spanish Consumer Law Right**', { size: 21, weight: 800, fill: '#FFE45C' });
  T(lawG, -138, -32, 'Every hotel, restaurant & shop in Spain MUST', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  T(lawG, -138, -4, 'display official **hojas de reclamaciones**', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(lawG, -138, 24, '(official complaint forms) available on request!', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  E('rect', { x: -140, y: 54, width: 444, height: 66, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES9.good, 'stroke-width': 2.5 }, lawG);
  T(lawG, 82, 94, '**Quiero rellenar una hoja de reclamaciones.**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. Worked Practice ('worked') */
  const wkG = hpPanel(d.fg, 722, 456, ES9.good);
  T(wkG, 0, -182, 'WORKED PRACTICE: COMPLAINTS & SER vs ESTAR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const w1 = G(wkG); tr(w1, 0, -82);
  E('rect', { x: -332, y: -56, width: 664, height: 112, rx: 14, fill: '#1C2A4A', stroke: ES9.sky, 'stroke-width': 2.8 }, w1);
  T(w1, -310, -24, 'COMPLAINT TRANSLATION (“Excuse me, the lift doesn’t work & no hot water”):', { size: 14.5, weight: 800, fill: '#38BDF8', font: FB });
  T(w1, -310, 18, '✓ **Perdone, el ascensor no funciona y no hay agua caliente.**', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const w2 = G(wkG); tr(w2, 0, 84);
  E('rect', { x: -332, y: -88, width: 664, height: 176, rx: 14, fill: '#1C2A4A', stroke: ES9.good, 'stroke-width': 2.8 }, w2);
  T(w2, -310, -56, '4-GAP SER vs ESTAR TEST (es · está · están · está):', { size: 15, weight: 800, fill: '#56D69B', font: FB });
  T(w2, -310, -16, 'El hotel **es** muy moderno (trait) y **está** cerca de la playa (location),', { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(w2, -310, 22, 'pero las sábanas **están** sucias (pl. state) y el aire', { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(w2, -310, 56, 'acondicionado **está** roto (sg. state)!', { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('serestar') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('disasters1') - 0.05, { set: 'stage', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'shock', sweat: 1 } } })
    .shot(at('disasters2') - 0.05, { set: 'stage', cast: { tense9: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('sandwich') - 0.05, { set: 'room', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'room', cast: { plaza: { x: 210, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(seG, at('serestar') + 0.06, end('serestar') + 0.2, 775, 390);
  d.pop(dis1G, at('disasters1') + 0.06, end('disasters1') + 0.2, 775, 390);
  d.pop(dis2G, at('disasters2') + 0.06, end('disasters2') + 0.2, 775, 385);
  d.pop(swG, at('sandwich') + 0.06, end('sandwich') + 0.2, 775, 385);
  d.pop(lawG, at('culture') + 0.06, end('culture') + 0.2, 775, 380);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(dA, P(t, mid('discovery', 0.12), 0.25, pop));
    op(dB, P(t, mid('discovery', 0.45), 0.25, pop));
    op(serBox, P(t, mid('serestar', 0.14), 0.26, pop));
    op(estBox, P(t, mid('serestar', 0.42), 0.26, pop));
    d1Rows.forEach((r, i) => op(r, P(t, mid('disasters1', 0.05 + i * 0.13), 0.22, pop)));
    d2Rows.forEach((r, i) => op(r, P(t, mid('disasters2', 0.08 + i * 0.28), 0.24, pop)));
    swLayers.forEach((r, i) => op(r, P(t, mid('sandwich', 0.08 + i * 0.28), 0.24, pop)));
    op(w1, P(t, mid('worked', 0.06), 0.25, pop));
    op(w2, P(t, mid('worked', 0.42), 0.25, pop));
  };
});
