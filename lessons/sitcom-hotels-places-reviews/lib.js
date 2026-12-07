/* Topic helpers for ¡Vaya Lío! Ep 2: Places of Interest, Hotels & Reviews (El hotel).
   Every top-level name starts with `hp` to guarantee zero global collisions. */

function hpPanel(parent, w, h, stroke) {
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: 'rgba(15,23,42,0.96)', stroke: stroke || ES9.gold, 'stroke-width': 4,
  }, g);
  return g;
}

function hpFormula(parent, title, blocks, o) {
  o = o || {};
  const w = o.w || 680, h = o.h || 140, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: '#111B33', stroke: o.stroke || ES9.gold, 'stroke-width': 3 }, g);
  T(g, 0, -h / 2 + 27, title, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const pad = 14, gap = 10, n = blocks.length;
  const totalFlex = blocks.reduce((a, b) => a + (b.flex || 1), 0);
  const avail = w - pad * 2 - gap * (n - 1);
  let curX = -w / 2 + pad;
  g.tiles = blocks.map(b => {
    const bw = avail * ((b.flex || 1) / totalFlex);
    const cx = curX + bw / 2;
    const bg = G(g); tr(bg, cx, 14);
    const col = b.col || ES9.sky;
    E('rect', { x: -bw / 2, y: -43, width: bw, height: 86, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, bg);
    E('rect', { x: -bw / 2 + 5, y: -38, width: bw - 10, height: 22, rx: 6, fill: col, opacity: 0.22 }, bg);
    T(bg, 0, -22, b.role, { size: 13, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(bg, 0, 8, b.main, { size: b.size || 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (b.sub) T(bg, 0, 31, b.sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    curX += bw + gap;
    return bg;
  });
  return g;
}

function hpStars(parent, filled, total, s) {
  total = total || 5; s = s || 1;
  const g = G(parent), gap = 36, stars = [];
  const starPath = r => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.44 : r;
      d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1);
    }
    return d + 'Z';
  };
  const dStr = starPath(14);
  for (let i = 0; i < total; i++) {
    const x = (i - (total - 1) / 2) * gap;
    const on = i < filled;
    const st = E('path', {
      d: dStr,
      fill: on ? '#F5B731' : '#334155',
      stroke: on ? '#FEF08A' : '#64748B',
      'stroke-width': 2,
      transform: `translate(${x.toFixed(1)} 0)`,
    }, g);
    stars.push(st);
  }
  g.stars = stars;
  if (s !== 1) tr(g, 0, 0, s);
  return g;
}

function hpIcon(parent, kind, s) {
  const g = G(parent);
  if (kind === 'castle') {
    E('rect', { x: -32, y: -10, width: 64, height: 38, rx: 3, fill: '#D6B88D', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -36, y: -24, width: 18, height: 52, rx: 2, fill: '#C4A173', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: 18, y: -24, width: 18, height: 52, rx: 2, fill: '#C4A173', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    [-34, -24, -10, 2, 20, 30].forEach(bx => E('rect', { x: bx, y: -30, width: 6, height: 8, fill: '#D6B88D', stroke: '#0F172A', 'stroke-width': 1.5 }, g));
    E('path', { d: 'M-10,28 L-10,8 Q0,-2 10,8 L10,28 Z', fill: '#78350F', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('line', { x1: 0, y1: -10, x2: 0, y2: -36, stroke: '#F8FAFC', 'stroke-width': 2.5 }, g);
    E('polygon', { points: '0,-36 16,-31 0,-26', fill: '#EF4444' }, g);
  } else if (kind === 'cathedral') {
    E('rect', { x: -24, y: -8, width: 48, height: 36, fill: '#E2D4BA', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -34, y: -22, width: 14, height: 50, fill: '#D6C3A0', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: 20, y: -22, width: 14, height: 50, fill: '#D6C3A0', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('polygon', { points: '-36,-22 -27,-40 -18,-22', fill: '#B45309', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('polygon', { points: '18,-22 27,-40 36,-22', fill: '#B45309', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('circle', { cx: 0, cy: 4, r: 9, fill: '#38BDF8', stroke: '#F5B731', 'stroke-width': 2.5 }, g);
    E('path', { d: 'M-7,28 L-7,17 Q0,11 7,17 L7,28 Z', fill: '#78350F' }, g);
  } else if (kind === 'hotel5') {
    E('rect', { x: -28, y: -26, width: 56, height: 56, rx: 4, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -20, y: -36, width: 40, height: 12, rx: 3, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2 }, g);
    T(g, 0, -27, '5★', { size: 11, weight: 800, anchor: 'middle', fill: '#0F172A' });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
      E('rect', { x: -20 + c * 15, y: -18 + r * 12, width: 10, height: 8, rx: 1.5, fill: '#FEF08A' }, g);
    E('rect', { x: -8, y: 18, width: 16, height: 12, rx: 2, fill: '#1E293B' }, g);
  } else if (kind === 'tent') {
    E('polygon', { points: '-34,26 0,-26 34,26', fill: '#22C55E', stroke: '#0F172A', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
    E('polygon', { points: '-10,26 0,2 10,26', fill: '#0F172A' }, g);
    E('line', { x1: 0, y1: -26, x2: 0, y2: -34, stroke: '#F5B731', 'stroke-width': 3 }, g);
  } else if (kind === 'hostel') {
    E('rect', { x: -28, y: -22, width: 56, height: 48, rx: 6, fill: '#A78BFA', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('line', { x1: -18, y1: -14, x2: -18, y2: 18, stroke: '#0F172A', 'stroke-width': 4 }, g);
    E('line', { x1: 18, y1: -14, x2: 18, y2: 18, stroke: '#0F172A', 'stroke-width': 4 }, g);
    E('rect', { x: -16, y: -8, width: 32, height: 8, rx: 2, fill: '#FEF08A', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('rect', { x: -16, y: 6, width: 32, height: 8, rx: 2, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, g);
  } else if (kind === 'cottage') {
    E('polygon', { points: '-34,-2 0,-28 34,-2', fill: '#EA580C', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: 14, y: -24, width: 9, height: 18, fill: '#9A3412', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('rect', { x: -26, y: -2, width: 52, height: 30, fill: '#FEF3C7', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -7, y: 10, width: 14, height: 18, rx: 2, fill: '#78350F' }, g);
    E('rect', { x: -20, y: 5, width: 10, height: 10, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, g);
    E('rect', { x: 10, y: 5, width: 10, height: 10, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, g);
  } else if (kind === 'bell') {
    E('path', { d: 'M-28,14 A28,28 0 0 1 28,14 Z', fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 3 }, g);
    E('rect', { x: -34, y: 14, width: 68, height: 10, rx: 4, fill: '#B45309', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('circle', { cx: 0, cy: -18, r: 5.5, fill: '#FEF08A', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('path', { d: 'M-14,4 A16,16 0 0 1 -4,-8', fill: 'none', stroke: '#FFFBEB', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  } else if (kind === 'lift') {
    E('rect', { x: -26, y: -30, width: 52, height: 60, rx: 6, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, g);
    E('rect', { x: -18, y: -14, width: 16, height: 40, fill: '#64748B', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('rect', { x: 2, y: -14, width: 16, height: 40, fill: '#64748B', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('polygon', { points: '-8,-19 -3,-25 2,-19', fill: '#22C55E' }, g);
    E('polygon', { points: '5,-24 10,-18 15,-24', fill: '#EF4444' }, g);
  } else if (kind === 'aircon') {
    E('rect', { x: -34, y: -16, width: 68, height: 26, rx: 6, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('line', { x1: -24, y1: 2, x2: 24, y2: 2, stroke: '#334155', 'stroke-width': 3 }, g);
    E('circle', { cx: 22, cy: -6, r: 3.5, fill: '#EF4444' }, g);
    E('path', { d: 'M-10,12 L4,22 M4,12 L-10,22', stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
  } else if (kind === 'towel') {
    E('rect', { x: -28, y: -14, width: 56, height: 14, rx: 5, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -26, y: 2, width: 52, height: 14, rx: 5, fill: '#BAE6FD', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('line', { x1: -20, y1: -7, x2: 20, y2: -7, stroke: '#38BDF8', 'stroke-width': 2 }, g);
  } else if (kind === 'form') {
    E('rect', { x: -24, y: -30, width: 48, height: 60, rx: 5, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 3 }, g);
    E('rect', { x: -12, y: -35, width: 24, height: 10, rx: 3, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2 }, g);
    for (let i = 0; i < 4; i++) E('line', { x1: -15, y1: -14 + i * 11, x2: 15, y2: -14 + i * 11, stroke: '#92400E', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  } else if (kind === 'key') {
    E('rect', { x: -28, y: -18, width: 56, height: 36, rx: 8, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, g);
    T(g, 0, 7, '204', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  }
  if (s && s !== 1) tr(g, 0, 0, s);
  return g;
}
