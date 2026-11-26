// store.js — HomeLedger's data: three months of household transactions,
// monthly budgets and savings goals, saved in localStorage.
//
// The seed figures are one household's ordinary months: a $4,200 salary,
// a little freelance income, rent on the 1st, groceries every week and the
// usual bills. Every total on screen is computed from these rows, so the
// figures always agree with each other.

// The months the planner covers, newest first.
export const MONTHS = ["2026-11", "2026-10", "2026-09"];

// Spending categories, each with its own chart colour.
export const CATEGORIES = [
  { name: "Rent", color: "#1d4d3b" },
  { name: "Groceries", color: "#3f8f5f" },
  { name: "Utilities", color: "#e8a33d" },
  { name: "Transport", color: "#4d7ea8" },
  { name: "Dining Out", color: "#c65d4e" },
  { name: "Subscriptions", color: "#8a6fb8" },
  { name: "Entertainment", color: "#d97ba6" },
  { name: "Health", color: "#4fa8a0" },
  { name: "Shopping", color: "#a8763e" },
  { name: "Other", color: "#8a8f7a" },
];

export const INCOME_CATEGORIES = ["Salary", "Freelance"];

// Every category a transaction can carry.
export function allCategories() {
  return [...CATEGORIES.map((c) => c.name), ...INCOME_CATEGORIES];
}

// Look up a category's chart colour; income is shown in green.
export function categoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  if (found) return found.color;
  return "#2e7d4f";
}

function txn(id, date, desc, category, kind, amount) {
  return { id, date, desc, category, kind, amount };
}

// --- Seed data -----------------------------------------------------------

function seedTransactions() {
  return [
    // September 2026
    txn("t-sep-01", "2026-09-01", "September rent — Maple Court", "Rent", "expense", 1450),
    txn("t-sep-02", "2026-09-01", "Paycheck — Northwind Studio", "Salary", "income", 4200),
    txn("t-sep-03", "2026-09-02", "Bus and metro pass", "Transport", "expense", 65),
    txn("t-sep-04", "2026-09-04", "Weekly groceries — FreshMart", "Groceries", "expense", 84.6),
    txn("t-sep-05", "2026-09-05", "Internet bill", "Utilities", "expense", 59.99),
    txn("t-sep-06", "2026-09-06", "Fuel — Shell station", "Transport", "expense", 44.75),
    txn("t-sep-07", "2026-09-07", "Electric bill", "Utilities", "expense", 131.2),
    txn("t-sep-08", "2026-09-09", "Lunch with a coworker", "Dining Out", "expense", 24.6),
    txn("t-sep-09", "2026-09-11", "Weekly groceries — FreshMart", "Groceries", "expense", 90.1),
    txn("t-sep-10", "2026-09-12", "Pharmacy — cold medicine", "Health", "expense", 22.4),
    txn("t-sep-11", "2026-09-14", "Dinner out — Casa Verde", "Dining Out", "expense", 44.5),
    txn("t-sep-12", "2026-09-15", "Freelance logo work", "Freelance", "income", 320),
    txn("t-sep-13", "2026-09-16", "Movie night — two tickets", "Entertainment", "expense", 28),
    txn("t-sep-14", "2026-09-17", "Water bill", "Utilities", "expense", 41.8),
    txn("t-sep-15", "2026-09-18", "Weekly groceries — FreshMart", "Groceries", "expense", 77.25),
    txn("t-sep-16", "2026-09-19", "Fuel — Shell station", "Transport", "expense", 39.9),
    txn("t-sep-17", "2026-09-20", "Streaming subscription", "Subscriptions", "expense", 15.99),
    txn("t-sep-18", "2026-09-20", "Music subscription", "Subscriptions", "expense", 10.99),
    txn("t-sep-19", "2026-09-20", "Cloud storage", "Subscriptions", "expense", 2.99),
    txn("t-sep-20", "2026-09-22", "Takeaway — Thai place", "Dining Out", "expense", 29.75),
    txn("t-sep-21", "2026-09-24", "Weekly groceries — FreshMart", "Groceries", "expense", 94.8),
    txn("t-sep-22", "2026-09-25", "Gym membership", "Health", "expense", 29),
    txn("t-sep-23", "2026-09-26", "Home repair tools", "Shopping", "expense", 46.5),
    txn("t-sep-24", "2026-09-27", "Dinner out — ramen bar", "Dining Out", "expense", 36.2),
    txn("t-sep-25", "2026-09-28", "Birthday gift for Dad", "Other", "expense", 30),
    txn("t-sep-26", "2026-09-29", "Fuel — Shell station", "Transport", "expense", 41),
    txn("t-sep-27", "2026-09-30", "Weekly groceries — FreshMart", "Groceries", "expense", 71.55),
    // October 2026
    txn("t-oct-01", "2026-10-01", "October rent — Maple Court", "Rent", "expense", 1450),
    txn("t-oct-02", "2026-10-01", "Paycheck — Northwind Studio", "Salary", "income", 4200),
    txn("t-oct-03", "2026-10-02", "Bus and metro pass", "Transport", "expense", 65),
    txn("t-oct-04", "2026-10-03", "Weekly groceries — FreshMart", "Groceries", "expense", 91.2),
    txn("t-oct-05", "2026-10-05", "Internet bill", "Utilities", "expense", 59.99),
    txn("t-oct-06", "2026-10-06", "Fuel — Shell station", "Transport", "expense", 42),
    txn("t-oct-07", "2026-10-07", "Electric bill", "Utilities", "expense", 124.3),
    txn("t-oct-08", "2026-10-08", "Takeaway — burger joint", "Dining Out", "expense", 26.5),
    txn("t-oct-09", "2026-10-10", "Weekly groceries — FreshMart", "Groceries", "expense", 88.75),
    txn("t-oct-10", "2026-10-11", "Dentist checkup", "Health", "expense", 65),
    txn("t-oct-11", "2026-10-13", "Cleaning supplies", "Shopping", "expense", 58.2),
    txn("t-oct-12", "2026-10-14", "Dinner out — Casa Verde", "Dining Out", "expense", 38.9),
    txn("t-oct-13", "2026-10-15", "Freelance poster design", "Freelance", "income", 410),
    txn("t-oct-14", "2026-10-16", "Movie night — two tickets", "Entertainment", "expense", 30),
    txn("t-oct-15", "2026-10-17", "Weekly groceries — FreshMart", "Groceries", "expense", 79.4),
    txn("t-oct-16", "2026-10-18", "Water bill", "Utilities", "expense", 44.1),
    txn("t-oct-17", "2026-10-20", "Fuel — Shell station", "Transport", "expense", 47.25),
    txn("t-oct-18", "2026-10-21", "Lunch with a coworker", "Dining Out", "expense", 19.8),
    txn("t-oct-19", "2026-10-22", "Streaming subscription", "Subscriptions", "expense", 15.99),
    txn("t-oct-20", "2026-10-22", "Music subscription", "Subscriptions", "expense", 10.99),
    txn("t-oct-21", "2026-10-22", "Cloud storage", "Subscriptions", "expense", 2.99),
    txn("t-oct-22", "2026-10-24", "Weekly groceries — FreshMart", "Groceries", "expense", 96.55),
    txn("t-oct-23", "2026-10-25", "Gym membership", "Health", "expense", 29),
    txn("t-oct-24", "2026-10-26", "New running shoes", "Shopping", "expense", 74),
    txn("t-oct-25", "2026-10-27", "Takeaway — Thai place", "Dining Out", "expense", 33.4),
    txn("t-oct-26", "2026-10-28", "Concert ticket — local band", "Entertainment", "expense", 55),
    txn("t-oct-27", "2026-10-30", "Gift for a housewarming", "Other", "expense", 25),
    txn("t-oct-28", "2026-10-31", "Weekly groceries — FreshMart", "Groceries", "expense", 68.3),
    // November 2026
    txn("t-nov-01", "2026-11-01", "November rent — Maple Court", "Rent", "expense", 1450),
    txn("t-nov-02", "2026-11-01", "Paycheck — Northwind Studio", "Salary", "income", 4200),
    txn("t-nov-03", "2026-11-02", "Bus and metro pass", "Transport", "expense", 65),
    txn("t-nov-04", "2026-11-03", "Weekly groceries — FreshMart", "Groceries", "expense", 86.4),
    txn("t-nov-05", "2026-11-04", "Gym membership", "Health", "expense", 29),
    txn("t-nov-06", "2026-11-05", "Internet bill", "Utilities", "expense", 59.99),
    txn("t-nov-07", "2026-11-06", "Fuel — Shell station", "Transport", "expense", 45),
    txn("t-nov-08", "2026-11-07", "Pizza night at home", "Dining Out", "expense", 28.4),
    txn("t-nov-09", "2026-11-08", "Electric bill", "Utilities", "expense", 118.5),
    txn("t-nov-10", "2026-11-10", "Weekly groceries — FreshMart", "Groceries", "expense", 92.15),
    txn("t-nov-11", "2026-11-11", "Pharmacy — vitamins", "Health", "expense", 18.6),
    txn("t-nov-12", "2026-11-12", "Water bill", "Utilities", "expense", 42.75),
    txn("t-nov-13", "2026-11-13", "Cleaning supplies", "Shopping", "expense", 63.45),
    txn("t-nov-14", "2026-11-14", "Dinner with friends", "Dining Out", "expense", 34.75),
    txn("t-nov-15", "2026-11-15", "Movie night — two tickets", "Entertainment", "expense", 32),
    txn("t-nov-16", "2026-11-15", "Freelance website help", "Freelance", "income", 380),
    txn("t-nov-17", "2026-11-17", "Weekly groceries — FreshMart", "Groceries", "expense", 74.8),
    txn("t-nov-18", "2026-11-19", "Fuel — Shell station", "Transport", "expense", 38.5),
    txn("t-nov-19", "2026-11-20", "Birthday gift for Mum", "Other", "expense", 40),
    txn("t-nov-20", "2026-11-21", "Lunch out — cafe", "Dining Out", "expense", 22.9),
    txn("t-nov-21", "2026-11-22", "Board game for game night", "Entertainment", "expense", 24.95),
    txn("t-nov-22", "2026-11-24", "Weekly groceries — FreshMart", "Groceries", "expense", 101.3),
    txn("t-nov-23", "2026-11-25", "Streaming subscription", "Subscriptions", "expense", 15.99),
    txn("t-nov-24", "2026-11-25", "Music subscription", "Subscriptions", "expense", 10.99),
    txn("t-nov-25", "2026-11-25", "Cloud storage", "Subscriptions", "expense", 2.99),
    txn("t-nov-26", "2026-11-26", "Winter coat", "Shopping", "expense", 89),
    txn("t-nov-27", "2026-11-28", "Takeaway — pizza", "Dining Out", "expense", 41.2),
  ];
}

function seedBudgets() {
  return [
    { category: "Rent", limit: 1450 },
    { category: "Groceries", limit: 420 },
    { category: "Utilities", limit: 250 },
    { category: "Transport", limit: 200 },
    { category: "Dining Out", limit: 150 },
    { category: "Subscriptions", limit: 35 },
    { category: "Entertainment", limit: 90 },
    { category: "Health", limit: 80 },
    { category: "Shopping", limit: 180 },
    { category: "Other", limit: 50 },
  ];
}

function seedGoals() {
  return [
    { id: "g-1", name: "Emergency fund", target: 10000, saved: 6400, note: "Six months of essentials, for peace of mind." },
    { id: "g-2", name: "Family summer trip", target: 2500, saved: 1180, note: "A week by the coast next July." },
    { id: "g-3", name: "New laptop", target: 1200, saved: 450, note: "Replacing the one with the cracked screen." },
  ];
}

// --- Persistence ---------------------------------------------------------

const STORAGE_KEY = "homeledger-v1";

function freshState() {
  return {
    month: "2026-11",
    transactions: seedTransactions(),
    budgets: seedBudgets(),
    goals: seedGoals(),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.budgets) || !Array.isArray(parsed.goals)) {
      return freshState();
    }
    if (!MONTHS.includes(parsed.month)) parsed.month = "2026-11";
    return parsed;
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the site keeps working in memory.
  }
}

// --- Queries -------------------------------------------------------------

export function monthTransactions(state, monthKey) {
  return state.transactions
    .filter((t) => t.date.startsWith(monthKey))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(state, monthKey) {
  let income = 0;
  let spending = 0;
  for (const t of state.transactions) {
    if (!t.date.startsWith(monthKey)) continue;
    if (t.kind === "income") income += t.amount;
    else spending += t.amount;
  }
  const saved = income - spending;
  return { income, spending, saved, rate: income > 0 ? saved / income : 0 };
}

// Spending per category for one month, highest first.
export function spendingByCategory(state, monthKey) {
  const totals = new Map();
  for (const t of state.transactions) {
    if (!t.date.startsWith(monthKey) || t.kind !== "expense") continue;
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  }
  return [...totals.entries()]
    .map(([category, amount]) => ({ category, amount, color: categoryColor(category) }))
    .sort((a, b) => b.amount - a.amount);
}

// Spending totals for every month, in calendar order.
export function spendingByMonth(state) {
  return [...MONTHS].reverse().map((monthKey) => ({
    month: monthKey,
    ...monthTotals(state, monthKey),
  }));
}

// --- Edits ---------------------------------------------------------------

export function addTransaction(state, fields) {
  const tx = {
    id: `t-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    date: fields.date,
    desc: fields.desc.trim(),
    category: fields.category,
    kind: fields.kind,
    amount: Number(fields.amount),
  };
  state.transactions.push(tx);
  saveState(state);
  return tx;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudgetLimit(state, category, limit) {
  const row = state.budgets.find((b) => b.category === category);
  if (row) row.limit = Number(limit);
  else state.budgets.push({ category, limit: Number(limit) });
  saveState(state);
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return null;
  goal.saved = Math.round((goal.saved + Number(amount)) * 100) / 100;
  saveState(state);
  return goal;
}

export function addGoal(state, fields) {
  const goal = {
    id: `g-${Date.now()}`,
    name: fields.name.trim(),
    target: Number(fields.target),
    saved: Number(fields.saved || 0),
    note: (fields.note || "").trim(),
  };
  state.goals.push(goal);
  saveState(state);
  return goal;
}
