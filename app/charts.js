// NestEgg charts: hand-built SVG, no library. One donut for spending by category,
// one bar chart for the six-month spending trend.

import { money } from './state.js';

function polar(cx, cy, r, degrees) {
  const rad = ((degrees - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx, cy, r, startDeg, endDeg) {
  const [sx, sy] = polar(cx, cy, r, startDeg);
  const [ex, ey] = polar(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
}

// Donut: each category is an arc sized by its share of spending.
export function categoryDonut(rows, total) {
  const cx = 110;
  const cy = 110;
  const r = 82;
  let start = 0;
  const arcs = rows
    .map((row) => {
      const sweep = (row.spent / total) * 360;
      const d = arcPath(cx, cy, r, start, start + sweep - 0.6);
      start += sweep;
      return `<path d="${d}" fill="none" stroke="${row.color}" stroke-width="30"><title>${row.label}: ${money(row.spent)}</title></path>`;
    })
    .join('');
  const legend = rows
    .map(
      (row) =>
        `<li><span class="dot" style="background:${row.color}"></span>${row.label}<b>${money(row.spent)}</b><span class="pct">${Math.round((row.spent / total) * 100)}%</span></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 220 220" role="img" aria-label="Spending by category" class="donut">${arcs}
      <text x="110" y="104" text-anchor="middle" class="donut-total">${money(total)}</text>
      <text x="110" y="126" text-anchor="middle" class="donut-label">spent in Nov</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Vertical bars: one per month, scaled to the biggest month.
export function trendBars(trend) {
  const max = Math.max(...trend.map((t) => t.spent));
  const bars = trend
    .map((t) => {
      const h = Math.max(6, Math.round((t.spent / max) * 120));
      const current = t.month === 'Nov' ? ' current' : '';
      return `<div class="bar-col${current}">
        <span class="bar-value">${money(t.spent)}</span>
        <div class="bar" style="height:${h}px"></div>
        <span class="bar-month">${t.month}</span>
      </div>`;
    })
    .join('');
  return `<div class="bars" role="img" aria-label="Monthly spending, June to November">${bars}</div>`;
}
