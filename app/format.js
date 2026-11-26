// format.js — small formatting helpers for money, percents and dates.
// HomeLedger shows every amount in US dollars with two decimals.

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const dollarsWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// Format an amount as money, e.g. 1234.5 -> "$1,234.50".
export function money(amount) {
  return dollars.format(amount);
}

// Format an amount with no cents, e.g. 1234.5 -> "$1,235".
export function moneyWhole(amount) {
  return dollarsWhole.format(amount);
}

// Format a ratio (0.42) as a percent string ("42%").
export function percent(ratio) {
  return `${Math.round(ratio * 100)}%`;
}

// Format a ratio with one decimal, e.g. 0.426 -> "42.6%".
export function percentOne(ratio) {
  return `${(ratio * 100).toFixed(1)}%`;
}

// Turn "2026-11-07" into "Nov 7".
export function shortDate(isoDate) {
  const [, month, day] = isoDate.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[month - 1]} ${day}`;
}

// Turn "2026-11" into "November 2026".
export function monthLabel(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  const names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${names[month - 1]} ${year}`;
}

// Escape text that is rendered into the page, so a description can never
// break the markup.
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
