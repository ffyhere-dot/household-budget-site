// Small SVG chart helpers. No libraries, no network: everything is drawn here.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Horizontal bars: [{label, value, color, note}]
export function hbars(rows, maxValue) {
  const max = maxValue || Math.max(1, ...rows.map((r) => r.value));
  const body = rows.map((r) => {
    const pct = Math.max(0, Math.min(100, (r.value / max) * 100));
    return `<div class="bar-row"><span class="bar-label">${esc(r.label)}</span>` +
      `<span class="bar-track"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${r.color}"></span></span>` +
      `<span class="bar-value">${esc(r.note ?? '')}</span></div>`;
  }).join('');
  return `<div class="hbars">${body}</div>`;
}

// Vertical month bars: [{label, value, color}]
export function vbars(rows) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const w = 560, h = 190, pad = 34, bw = 64, gap = 46;
  const bars = rows.map((r, i) => {
    const bh = Math.max(2, ((h - pad - 30) / max) * r.value);
    const x = pad + i * (bw + gap);
    const y = h - 30 - bh;
    return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="5" fill="${r.color}"/>` +
      `<text x="${x + bw / 2}" y="${y - 7}" text-anchor="middle" class="chart-num">$${Math.round(r.value).toLocaleString('en-US')}</text>` +
      `<text x="${x + bw / 2}" y="${h - 10}" text-anchor="middle" class="chart-lab">${esc(r.label)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Monthly spending bar chart">${bars}</svg>`;
}

// Donut: [{label, value, color}]
export function donut(rows) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const cx = 110, cy = 110, r = 78, circ = 2 * Math.PI * r;
  let off = 0;
  const rings = rows.map((row) => {
    const frac = row.value / total;
    const len = frac * circ;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${row.color}" stroke-width="30" ` +
      `stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}"/>`;
    off += len;
    return el;
  }).join('');
  const legend = rows.map((row) => {
    const pct = ((row.value / total) * 100).toFixed(0);
    return `<li><span class="dot" style="background:${row.color}"></span>${esc(row.label)} — ${pct}%</li>`;
  }).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 220 220" class="donut" role="img" aria-label="Spending by category">` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#efe9dd" stroke-width="30"/>${rings}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">$${Math.round(total).toLocaleString('en-US')}</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-cap">spent</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}
