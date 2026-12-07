/* Topic helpers for ¡Vaya Lío! Ep 5: Body Parts, Illness & Treatment (El cuerpo y la salud).
   Every top-level name starts with `hl` to guarantee zero global collisions. */

function hlPanel(parent, w, h, stroke) {
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: 'rgba(15,23,42,0.96)', stroke: stroke || ES9.gold, 'stroke-width': 4,
  }, g);
  return g;
}

function hlFormula(parent, title, blocks, o) {
  o = o || {};
  const w = o.w || 670, h = o.h || 138, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: '#111B33', stroke: o.stroke || ES9.gold, 'stroke-width': 3 }, g);
  T(g, 0, -h / 2 + 26, title, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const pad = 12, gap = 8, n = blocks.length;
  const totalFlex = blocks.reduce((a, b) => a + (b.flex || 1), 0);
  const avail = w - pad * 2 - gap * (n - 1);
  let curX = -w / 2 + pad;
  g.tiles = blocks.map(b => {
    const bw = avail * ((b.flex || 1) / totalFlex);
    const cx = curX + bw / 2;
    const bg = G(g); tr(bg, cx, 14);
    const col = b.col || ES9.sky;
    E('rect', { x: -bw / 2, y: -42, width: bw, height: 84, rx: 12, fill: '#1C2A4A', stroke: col, 'stroke-width': 2.5 }, bg);
    E('rect', { x: -bw / 2 + 5, y: -37, width: bw - 10, height: 22, rx: 6, fill: col, opacity: 0.22 }, bg);
    T(bg, 0, -21, b.role, { size: 12.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(bg, 0, 8, b.main, { size: b.size || 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (b.sub) T(bg, 0, 30, b.sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    curX += bw + gap;
    return bg;
  });
  return g;
}

/* Glowing Spanish pharmacy green cross (la farmacia). g.upd(t) pulses the neon aura. */
function hlGreenCross(parent, s) {
  const g = G(parent);
  const aura = E('circle', { cx: 0, cy: 0, r: 54, fill: glow('#22C55E') }, g);
  E('rect', { x: -16, y: -44, width: 32, height: 88, rx: 7, fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 3 }, g);
  E('rect', { x: -44, y: -16, width: 88, height: 32, rx: 7, fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 3 }, g);
  E('rect', { x: -11, y: -36, width: 22, height: 72, rx: 4, fill: '#4ADE80', opacity: 0.7 }, g);
  E('rect', { x: -36, y: -11, width: 72, height: 22, rx: 4, fill: '#4ADE80', opacity: 0.7 }, g);
  if (s && s !== 1) tr(g, 0, 0, s);
  g.upd = t => tr(aura, 0, 0, 0.9 + 0.18 * wave(t, 1.4));
  return g;
}

/* Animated Human Body Map silhouette with pulsing pain-hotspots (centred at 0,0, ~180w x 320h).
   Call g.pulse(t, ['head', 'hand', ...]) to animate specific hotspots. */
function hlBodyMap(parent) {
  const g = G(parent);
  const skin = '#38BDF8', skinFill = 'rgba(56,189,248,0.18)';
  // Head & neck
  E('circle', { cx: 0, cy: -118, r: 28, fill: skinFill, stroke: skin, 'stroke-width': 3.5 }, g);
  E('rect', { x: -9, y: -90, width: 18, height: 16, fill: skinFill, stroke: skin, 'stroke-width': 2.5 }, g);
  // Torso
  E('rect', { x: -34, y: -74, width: 68, height: 106, rx: 18, fill: skinFill, stroke: skin, 'stroke-width': 3.5 }, g);
  // Arms & hands
  E('line', { x1: -34, y1: -60, x2: -68, y2: 18, stroke: skin, 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  E('line', { x1: 34, y1: -60, x2: 68, y2: 18, stroke: skin, 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  E('circle', { cx: -71, cy: 26, r: 10, fill: '#FB7185', stroke: '#FFE4E6', 'stroke-width': 2 }, g);
  E('circle', { cx: 71, cy: 26, r: 10, fill: skinFill, stroke: skin, 'stroke-width': 2.5 }, g);
  // Legs & feet
  E('line', { x1: -17, y1: 32, x2: -24, y2: 132, stroke: skin, 'stroke-width': 15, 'stroke-linecap': 'round' }, g);
  E('line', { x1: 17, y1: 32, x2: 24, y2: 132, stroke: skin, 'stroke-width': 15, 'stroke-linecap': 'round' }, g);
  E('ellipse', { cx: -30, cy: 142, rx: 15, ry: 8, fill: skinFill, stroke: skin, 'stroke-width': 2.5 }, g);
  E('ellipse', { cx: 30, cy: 142, rx: 15, ry: 8, fill: skinFill, stroke: skin, 'stroke-width': 2.5 }, g);

  const coords = {
    head: [0, -124], ears: [-28, -118], throat: [0, -82], chest: [0, -48],
    stomach: [0, -8], back: [26, -34], arm: [-52, -22], hand: [-71, 26],
    knee: [-21, 82], ankle: [23, 124], feet: [0, 142],
  };
  const spots = {};
  for (const k in coords) {
    const [x, y] = coords[k];
    const sg = G(g); tr(sg, x, y);
    const ringEl = E('circle', { r: 14, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3 }, sg);
    const dotEl = E('circle', { r: 5.5, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 2 }, sg);
    op(sg, 0);
    spots[k] = { sg, ringEl, dotEl };
  }
  g.pulse = (t, activeList) => {
    const set = new Set(activeList || []);
    for (const k in spots) {
      const on = set.has(k);
      op(spots[k].sg, on ? 1 : 0);
      if (on) {
        const w = wave(t, 1.0, k.length * 0.13);
        tr(spots[k].ringEl, 0, 0, 0.75 + 0.55 * w);
        op(spots[k].ringEl, 1 - 0.65 * w);
      }
    }
  };
  return g;
}

/* Crisp custom medical & pharmacy icons (centred at 0,0, ~64x64 at s=1). */
function hlIcon(parent, kind, s) {
  const g = G(parent);
  if (kind === 'pill') {
    const p = G(g); tr(p, 0, 0, 1, -35);
    E('rect', { x: -28, y: -12, width: 56, height: 24, rx: 12, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, p);
    E('path', { d: 'M-16,-12 L0,-12 L0,12 L-16,12 A12,12 0 0 1 -16,-12 Z', fill: '#EF4444', stroke: '#0F172A', 'stroke-width': 2 }, p);
    E('line', { x1: 0, y1: -12, x2: 0, y2: 12, stroke: '#0F172A', 'stroke-width': 2.5 }, p);
  } else if (kind === 'syrup') {
    E('rect', { x: -16, y: -16, width: 32, height: 42, rx: 6, fill: '#D97706', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -8, y: -26, width: 16, height: 10, rx: 2, fill: '#B45309', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('rect', { x: -10, y: -33, width: 20, height: 8, rx: 2, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('rect', { x: -12, y: -5, width: 24, height: 20, rx: 3, fill: '#FEF3C7' }, g);
    E('path', { d: 'M-4,5 L4,5 M0,1 L0,9', stroke: '#DC2626', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
  } else if (kind === 'cream') {
    const p = G(g); tr(p, 0, 0, 1, -25);
    E('polygon', { points: '-26,-10 18,-8 18,8 -26,10', fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2.5 }, p);
    E('rect', { x: 18, y: -6, width: 10, height: 12, rx: 2, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, p);
    E('rect', { x: -18, y: -5, width: 24, height: 10, rx: 2, fill: '#E0F2FE' }, p);
  } else if (kind === 'plaster') {
    const p = G(g); tr(p, 0, 0, 1, -20);
    E('rect', { x: -30, y: -11, width: 60, height: 22, rx: 11, fill: '#FBBF24', stroke: '#78350F', 'stroke-width': 2.5 }, p);
    E('rect', { x: -10, y: -9, width: 20, height: 18, rx: 3, fill: '#FEF3C7', stroke: '#B45309', 'stroke-width': 1.5 }, p);
    [-20, -15, 15, 20].forEach(dx => {
      E('circle', { cx: dx, cy: -4, r: 1.4, fill: '#92400E' }, p);
      E('circle', { cx: dx, cy: 4, r: 1.4, fill: '#92400E' }, p);
    });
  } else if (kind === 'bandage') {
    E('circle', { cx: -6, cy: 0, r: 18, fill: '#F1F5F9', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('circle', { cx: -6, cy: 0, r: 7, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2 }, g);
    E('rect', { x: -4, y: 10, width: 32, height: 12, rx: 3, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
  } else if (kind === 'drops') {
    E('path', { d: 'M0,-28 C14,-6 18,6 18,14 A18,18 0 1 1 -18,14 C-18,6 -14,-6 0,-28 Z', fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('ellipse', { cx: -6, cy: 10, rx: 3.5, ry: 7, fill: '#E0F2FE', opacity: 0.75 }, g);
  } else if (kind === 'rx') {
    E('rect', { x: -22, y: -28, width: 44, height: 56, rx: 6, fill: '#FEF9C3', stroke: '#B45309', 'stroke-width': 2.5 }, g);
    T(g, -13, -4, 'Rx', { size: 19, weight: 800, fill: '#1D4ED8' });
    E('line', { x1: -14, y1: 8, x2: 14, y2: 8, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
    E('line', { x1: -14, y1: 17, x2: 10, y2: 17, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
  } else if (kind === 'cast') {
    E('path', { d: 'M-14,-28 L8,-28 L12,12 L28,16 L24,28 L-10,26 Z', fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
    E('line', { x1: -10, y1: -10, x2: 9, y2: -4, stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
    E('line', { x1: -10, y1: 4, x2: 11, y2: 10, stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
  } else if (kind === 'thermometer') {
    E('rect', { x: -6, y: -28, width: 12, height: 42, rx: 6, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('circle', { cx: 0, cy: 18, r: 11, fill: '#EF4444', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -3, y: -14, width: 6, height: 32, rx: 3, fill: '#EF4444' }, g);
  } else if (kind === 'hospital') {
    E('rect', { x: -26, y: -24, width: 52, height: 50, rx: 5, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('rect', { x: -5, y: -18, width: 10, height: 22, rx: 2, fill: '#EF4444' }, g);
    E('rect', { x: -11, y: -12, width: 22, height: 10, rx: 2, fill: '#EF4444' }, g);
    E('rect', { x: -8, y: 12, width: 16, height: 14, rx: 2, fill: '#334155' }, g);
  } else if (kind === 'xray') {
    E('rect', { x: -24, y: -28, width: 48, height: 56, rx: 6, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, g);
    E('line', { x1: 0, y1: -18, x2: 0, y2: 18, stroke: '#BAE6FD', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    [-10, -2, 6].forEach(y => E('path', { d: `M-14,${y} Q0,${y - 4} 14,${y}`, fill: 'none', stroke: '#BAE6FD', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g));
  } else if (kind === 'stethoscope') {
    E('path', { d: 'M-16,-22 L-16,-4 A16,16 0 0 0 16,-4 L16,-22', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('path', { d: 'M0,12 L0,20 A10,10 0 0 0 20,20 L20,4', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('circle', { cx: 20, cy: 2, r: 8, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
  }
  if (s && s !== 1) tr(g, 0, 0, s);
  return g;
}
