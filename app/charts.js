// charts.js — hand-rolled SVG charts, no libraries.
// The dashboard uses two of them: a donut of spending by category and a
// bar chart of spending across the three months.

import { moneyWhole, percent } from "./format.js";

// Build a donut chart from [{category, amount, color}].
// Returns an SVG string, 220x220, with a hole in the middle for a label.
export function donutChart(parts, total) {
  const size = 220;
  const center = size / 2;
  const radius = 84;
  const hole = 58;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  let rings = "";
  for (const part of parts) {
    const share = total > 0 ? part.amount / total : 0;
    if (share <= 0) continue;
    const length = share * circumference;
    // A tiny gap between slices so they read as separate pieces.
    const gap = Math.min(2, length / 4);
    rings += `<circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="${part.color}" stroke-width="26" stroke-dasharray="${Math.max(0, length - gap)} ${circumference - Math.max(0, length - gap)}" stroke-dashoffset="${-offset}" />`;
    offset += length;
  }
  // The hole, drawn as a white disc so the middle stays clean.
  const holeDisc = `<circle cx="${center}" cy="${center}" r="${hole}" fill="#fffdf7" />`;
  const label = total > 0
    ? `<text x="${center}" y="${center - 6}" text-anchor="middle" class="donut-total">${moneyWhole(total)}</text><text x="${center}" y="${center + 18}" text-anchor="middle" class="donut-caption">spent</text>`
    : `<text x="${center}" y="${center}" text-anchor="middle" class="donut-caption">no spending</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="Donut chart of spending by category">${rings}${holeDisc}${label}</svg>`;
}

// Legend rows to sit beside the donut: a colour dot, the category name,
// the amount and its share of the month's spending.
export function donutLegend(parts, total) {
  return parts
    .map(
      (part) => `<li><span class="dot" style="background:${part.color}"></span><span class="legend-name">${part.category}</span><span class="legend-amount">${moneyWhole(part.amount)}</span><span class="legend-share">${total > 0 ? percent(part.amount / total) : "0%"}</span></li>`,
    )
    .join("");
}

// Build a bar chart from [{month, spending}] — one bar per month.
// Returns an SVG string, 460x200, with a label under each bar.
export function barsChart(rows) {
  const width = 460;
  const height = 200;
  const top = 18;
  const bottom = 30;
  const max = Math.max(...rows.map((r) => r.spending), 1);
  const slot = width / rows.length;
  const barWidth = Math.min(72, slot * 0.55);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let bars = "";
  rows.forEach((row, i) => {
    const barHeight = ((height - top - bottom) * row.spending) / max;
    const x = slot * i + (slot - barWidth) / 2;
    const y = height - bottom - barHeight;
    const [, month] = row.month.split("-").map(Number);
    const isTop = row.spending === max;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth}" height="${barHeight.toFixed(1)}" rx="6" fill="${isTop ? "#1d4d3b" : "#7fb08a"}" />`;
    bars += `<text x="${(x + barWidth / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="bar-value">${moneyWhole(row.spending)}</text>`;
    bars += `<text x="${(x + barWidth / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" class="bar-label">${names[month - 1]}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" class="bars" role="img" aria-label="Bar chart of spending by month">${bars}</svg>`;
}
