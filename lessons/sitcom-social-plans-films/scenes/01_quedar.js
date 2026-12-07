/* Scene 1: Arranging a social meeting (¿Quedamos…?) (quedar).
   Showpieces: quedar vs quedarse + Article-Weld Forge (a+el → al, de+el → del),
   Perforated Golden 4-Step Cinema Ticket Inviter, Animated Analog Cinema Clock Face
   (a la una, a las seis en punto, a las siete menos cuarto), Plaza Meeting-Point Map,
   Spain Cinema Nights Culture Ticket (Día del Espectador & Cine de Verano),
   and Worked Examples 1 & 2 from guide.ts. */
scene('quedar', S => {
  const { at, end, mid } = S;
  const d = es9Director(S);

  d.add('room', es9Room(d.bg));
  d.add('stage', es9StageBg(d.bg));
  d.who('sra_ruiz'); d.who('plaza'); d.who('tense9'); d.who('acento9'); d.who('lucas');

  /* 1. Discovery: quedar vs quedarse + Article-Weld Forge ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'QUEDAR vs QUEDARSE · ARTICLE-WELD FORGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const q1Box = G(discG); tr(q1Box, 0, -118);
  E('rect', { x: -326, y: -35, width: 652, height: 70, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: ES9.good, 'stroke-width': 3 }, q1Box);
  T(q1Box, -306, -8, 'QUEDAR (no reflexive) = ARRANGE TO MEET UP', { size: 15, weight: 800, fill: ES9.good });
  T(q1Box, -306, 20, '¿**Quedamos** el sábado a las seis y media delante **del** cine?', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });

  const q2Box = G(discG); tr(q2Box, 0, -30);
  E('rect', { x: -326, y: -35, width: 652, height: 70, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, q2Box);
  T(q2Box, -306, -8, 'QUEDARSE (with me / nos) = TO STAY', { size: 15, weight: 800, fill: ES9.sky });
  T(q2Box, -306, 20, '**Me quedo** en casa esta noche porque estoy cansado.', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8' });

  const weldL = G(discG); tr(weldL, -166, 118);
  E('rect', { x: -154, y: -86, width: 308, height: 174, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, weldL);
  T(weldL, 0, -50, 'a + el  →  al', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(weldL, 0, -12, 'ir **al cine** · ir **al parque**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(weldL, 0, 18, 'ir **al centro comercial**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(weldL, 0, 56, '✗ a el cine   |   ✓ Keep **a la** apart!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  const weldR = G(discG); tr(weldR, 166, 118);
  E('rect', { x: -154, y: -86, width: 308, height: 174, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: ES9.teal, 'stroke-width': 3 }, weldR);
  T(weldR, 0, -50, 'de + el  →  del', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(weldR, 0, -12, 'delante **del cine**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(weldR, 0, 18, 'al lado **del estadio**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(weldR, 0, 56, '✗ de el cine  |  ✓ Keep **de la** apart!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece: Golden Perforated Cinema Ticket Inviter ('invite') */
  const tickG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: '#1E1B3A', stroke: ES9.gold, 'stroke-width': 4.5 }, tickG);
  // Perforated ticket notches
  E('circle', { cx: -358, cy: -146, r: 18, fill: '#151428', stroke: ES9.gold, 'stroke-width': 3 }, tickG);
  E('circle', { cx: 358, cy: -146, r: 18, fill: '#151428', stroke: ES9.gold, 'stroke-width': 3 }, tickG);
  E('line', { x1: -336, y1: -146, x2: 336, y2: -146, stroke: ES9.gold, 'stroke-width': 2.5, 'stroke-dasharray': '10 8', opacity: 0.7 }, tickG);
  T(tickG, 0, -184, 'ADMIT ONE · INVITING A FRIEND OUT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const invRows = [
    ['¿Quieres ir al cine?', 'Do you want to go to the cinema?', 'quieres + inf.', ES9.sky],
    ['¿Te gustaría ir a la bolera?', 'Would you like to go bowling?', 'politer + inf.', ES9.gold],
    ['¿Quedamos el viernes?', 'Shall we meet up on Friday?', 'present plan', ES9.good],
    ['¿Vamos a tomar un helado?', 'Shall we go for an ice cream?', 'vamos a + inf.', ES9.violet],
  ].map(([sp, en, tag, col], i) => {
    const r = G(tickG); tr(r, 0, -96 + i * 68);
    E('rect', { x: -326, y: -27, width: 652, height: 56, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, -2, sp, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(r, -308, 20, en, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    E('rect', { x: 162, y: -17, width: 150, height: 34, rx: 9, fill: 'rgba(0,0,0,0.45)', stroke: col, 'stroke-width': 2 }, r);
    T(r, 237, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    return r;
  });

  const dayBar = G(tickG); tr(dayBar, 0, 178);
  E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES9.gold, 'stroke-width': 3 }, dayBar);
  T(dayBar, 0, -6, 'DAYS OF THE WEEK: USE LOWERCASE **el** — NEVER **en**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dayBar, 0, 22, '✓ **el sábado** (on Saturday) · **los domingos** (on Sundays)   ✗ en Sábado', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. Showpiece: Animated Analog Cinema Clock Face ('time') */
  const timeG = G(d.fg);
  E('rect', { x: -360, y: -238, width: 720, height: 476, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.sky, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -194, 'FIXING THE TIME (¿A QUÉ HORA QUEDAMOS?)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Analog clock face on left side of panel
  const clk = G(timeG); tr(clk, -218, -12);
  E('circle', { r: 102, fill: '#0F172A', stroke: ES9.gold, 'stroke-width': 6 }, clk);
  E('circle', { r: 90, fill: '#1E293B', stroke: 'rgba(255,255,255,0.18)', 'stroke-width': 2 }, clk);
  for (let h = 1; h <= 12; h++) {
    const a = (h / 12) * TAU - Math.PI / 2;
    const x1 = Math.cos(a) * 78, y1 = Math.sin(a) * 78, x2 = Math.cos(a) * 88, y2 = Math.sin(a) * 88;
    E('line', { x1, y1, x2, y2, stroke: h % 3 === 0 ? '#FFE45C' : '#94A3B8', 'stroke-width': h % 3 === 0 ? 4 : 2 }, clk);
    if (h % 3 === 0) T(clk, Math.cos(a) * 63, Math.sin(a) * 63 + 6, String(h), { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  const hourHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -46, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, clk);
  const minHand  = E('line', { x1: 0, y1: 0, x2: 0, y2: -70, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, clk);
  E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, clk);
  E('rect', { x: -94, y: 118, width: 188, height: 50, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: ES9.sky, 'stroke-width': 2.5 }, clk);
  const digTxt = T(clk, 0, 150, '1:00 · a la una', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-side time rule cards
  const tCards = [
    ['1 O’CLOCK → SINGULAR (a la)', '**a la una** (1:00) · **a la una y cuarto** (1:15)\n**a la una y media** (1:30)', ES9.good, -112],
    ['2–12 → PLURAL (a las) & MENOS', '**a las seis en punto** (6:00 sharp)\n**a las siete menos cuarto** (6:45 = 7 − 15)\n**a las ocho menos cuarto** (7:45 = 8 − 15)', ES9.gold, 8],
    ['PART OF DAY + PREPOSITION A', '**de la mañana** · **de la tarde** · **de la noche**\n**¿A qué hora quedamos?** ≠ **¿Qué hora es?**', ES9.violet, 136],
  ].map(([hd, bd, col, y]) => {
    const c = G(timeG); tr(c, 130, y);
    const h = hd.includes('2–12') ? 118 : 94;
    E('rect', { x: -206, y: -h / 2, width: 412, height: h, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, c);
    T(c, -190, -h / 2 + 25, hd, { size: 15, weight: 800, fill: col });
    T(c, -190, -h / 2 + 50, bd, { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });
    return c;
  });

  /* 4. Meeting Places Map & Inverted Punctuation Guard ('place') */
  const placeG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.teal, 'stroke-width': 4 }, placeG);
  T(placeG, 0, -190, 'FIXING THE MEETING POINT (¿DÓNDE QUEDAMOS?)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const places = [
    ['delante **del** cine', 'in front of the cinema (de + el)', ES9.gold],
    ['delante **de la** estación', 'in front of the station (fem.)', ES9.sky],
    ['enfrente **del** parque', 'opposite the park (de + el)', ES9.good],
    ['detrás **de la** cafetería', 'behind the café (fem.)', ES9.rose],
    ['al lado **de** mi casa', 'next to my house', ES9.violet],
    ['en la entrada **del** centro comercial', 'at the shopping centre entrance', ES9.teal],
  ].map(([sp, en, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const b = G(placeG); tr(b, colIdx === 0 ? -166 : 166, -112 + rowIdx * 92);
    E('rect', { x: -156, y: -36, width: 312, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, -138, -6, sp, { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(b, -138, 20, en, { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
    return b;
  });

  const qMarkBar = G(placeG); tr(qMarkBar, 0, 174);
  E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: ES9.rose, 'stroke-width': 3 }, qMarkBar);
  T(qMarkBar, 0, -6, 'ACCENT & PUNCTUATION GUARD', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(qMarkBar, 0, 22, 'Always wrap questions in **¿ … ?** — keep accents on **¿A qué hora?** and **¿Dónde?**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Real-World Spain Cinema Culture ('culture') */
  const cultG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: ES9.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -190, 'REAL SPAIN: TWO CLASSIC CINEMA NIGHTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wedC = G(cultG); tr(wedC, -166, 22);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 18, fill: 'rgba(245,183,49,0.14)', stroke: ES9.gold, 'stroke-width': 3 }, wedC);
  // Ticket badge icon
  E('rect', { x: -64, y: -140, width: 128, height: 52, rx: 10, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 2.5 }, wedC);
  T(wedC, 0, -106, 'MIÉRCOLES', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wedC, 0, -48, '«EL DÍA DEL\nESPECTADOR»', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 26 });
  T(wedC, 0, 26, 'Discounted cinema tickets\nevery **Wednesday** across\nSpain — the classic teen\nmid-week meet-up!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#56D69B', font: FB, lh: 24 });
  T(wedC, 0, 140, '¿Quedamos **el miércoles**?', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sumC = G(cultG); tr(sumC, 166, 22);
  E('rect', { x: -156, y: -168, width: 312, height: 344, rx: 18, fill: 'rgba(56,189,248,0.14)', stroke: ES9.sky, 'stroke-width': 3 }, sumC);
  // Starry summer sky icon
  E('circle', { cx: -24, cy: -116, r: 22, fill: '#FFE45C' }, sumC);
  E('circle', { cx: -14, cy: -122, r: 19, fill: '#172554' }, sumC);
  E('circle', { cx: 28, cy: -130, r: 4, fill: '#FFE45C' }, sumC);
  E('circle', { cx: 48, cy: -106, r: 3, fill: '#FFFFFF' }, sumC);
  E('circle', { cx: 12, cy: -96, r: 3.5, fill: '#38BDF8' }, sumC);
  T(sumC, 0, -48, 'EL «CINE DE\nVERANO»', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 26 });
  T(sumC, 0, 26, 'Every **July & August**, open-air\nscreens fill plazas and parks\nat **10 p.m.** with folding chairs\nand **pipas** (sunflower seeds)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(sumC, 0, 140, '**a las diez de la noche**', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 6 & 7. Worked Examples ('worked1', 'worked2') */
  const work1 = es9Card(d.fg,
    '**WORKED PRACTICE — TIME & PLACE INVITATIONS**\n**1.** “Would you like to go to the cinema on Saturday at 6:45 p.m.? Let’s meet in front of the shopping centre.”\n**¿Te gustaría ir al cine el sábado a las siete menos cuarto de la tarde? Quedamos delante del centro comercial.**\n\n**2.** Friday at 5:30 in front of the station (fem. **de la**!):\n**¿Quedamos el viernes a las cinco y media delante de la estación?**',
    { w: 714, size: 21, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES9.good, boldFill: '#FFE45C' });

  const work2 = es9Card(d.fg,
    '**WORKED PRACTICE — FIXING 3 CLASSIC TRAPS**\n**✗** ¿Quieres ir **a el** parque **en** domingo **a las** una y cuarto?\n**1.** a + el → **al parque**   **2.** no en → **el domingo**   **3.** 1:15 → **a la una**\n**✓ ¿Quieres ir al parque el domingo a la una y cuarto?**\n\n**YOUR TURN (1:30 opposite the park):**\n**✓ a la una y media enfrente del parque**',
    { w: 714, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#B45309', stroke: ES9.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('invite') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('time') - 0.05, { set: 'stage', cast: { tense9: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('place') - 0.05, { conf: 'acento9', cast: { acento9: { x: 250, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { plaza: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sra_ruiz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { lucas: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(tickG, at('invite') + 0.06, end('invite') + 0.2, 775, 385);
  d.pop(timeG, at('time') + 0.06, end('time') + 0.2, 775, 385);
  d.pop(placeG, at('place') + 0.06, end('place') + 0.2, 775, 385);
  d.pop(cultG, at('culture') + 0.06, end('culture') + 0.2, 775, 385);
  d.pop(work1, at('worked1') + 0.06, end('worked1') + 0.2, 775, 380);
  d.pop(work2, at('worked2') + 0.06, end('worked2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(q1Box, P(t, mid('discovery', 0.05), 0.22, pop));
    op(q2Box, P(t, mid('discovery', 0.25), 0.22, pop));
    op(weldL, P(t, mid('discovery', 0.50), 0.24, pop));
    op(weldR, P(t, mid('discovery', 0.68), 0.24, pop));

    invRows.forEach((r, i) => op(r, P(t, mid('invite', 0.06 + i * 0.14), 0.22, pop)));
    op(dayBar, P(t, mid('invite', 0.64), 0.24, pop));

    // Animate clock hands smoothly through 1:00 -> 6:00 -> 6:45 during 'time'
    tCards.forEach((c, i) => op(c, P(t, mid('time', 0.06 + i * 0.25), 0.22, pop)));
    const p1 = P(t, mid('time', 0.30), 0.7, ease);
    const p2 = P(t, mid('time', 0.52), 0.7, ease);
    const hrDeg = lerp(30, lerp(180, 202.5, p2), p1);
    const minDeg = lerp(0, lerp(0, 270, p2), p1);
    hourHand.setAttribute('transform', `rotate(${hrDeg.toFixed(1)})`);
    minHand.setAttribute('transform', `rotate(${minDeg.toFixed(1)})`);
    setText(digTxt, p2 > 0.5 ? '6:45 · siete − ¼' : (p1 > 0.5 ? '6:00 · a las seis' : '1:00 · a la una'));

    places.forEach((b, i) => op(b, P(t, mid('place', 0.06 + i * 0.09), 0.22, pop)));
    op(qMarkBar, P(t, mid('place', 0.64), 0.24, pop));

    op(wedC, P(t, mid('culture', 0.08), 0.26, pop));
    op(sumC, P(t, mid('culture', 0.44), 0.26, pop));
  };
});
