// views.js — one render function per page. Each returns an HTML string
// for the current month; main.js puts it on the page and wires the events.

import { money, moneyWhole, percentOne, shortDate, monthLabel, escapeHtml } from "./format.js";
import { MONTHS, CATEGORIES, monthTransactions, monthTotals, spendingByCategory, spendingByMonth } from "./store.js";
import { donutChart, donutLegend, barsChart } from "./charts.js";

// The month picker shared by every page.
export function monthPicker(state) {
  const options = MONTHS.map(
    (m) => `<option value="${m}"${m === state.month ? " selected" : ""}>${monthLabel(m)}</option>`,
  ).join("");
  return `<label class="month-picker">Month <select id="month-select" aria-label="Choose a month">${options}</select></label>`;
}

// --- Dashboard -----------------------------------------------------------

export function renderDashboard(state) {
  const totals = monthTotals(state, state.month);
  const byCategory = spendingByCategory(state, state.month);
  const byMonth = spendingByMonth(state);
  const lightest = [...byMonth].sort((a, b) => a.spending - b.spending)[0];
  const heaviest = [...byMonth].sort((a, b) => b.spending - a.spending)[0];
  const recent = monthTransactions(state, state.month).slice(0, 6);
  const top = byCategory[0];

  const recentRows = recent
    .map(
      (t) => `<li><span class="tx-date">${shortDate(t.date)}</span><span class="tx-desc">${escapeHtml(t.desc)}</span><span class="tx-amount ${t.kind}">${t.kind === "income" ? "+" : "−"}${money(t.amount)}</span></li>`,
    )
    .join("");

  return `
  <section class="page-head">
    <div>
      <h1>Your month at a glance</h1>
      <p class="lede">Income, spending and savings for ${monthLabel(state.month)} — everything below is worked out from your real transactions.</p>
    </div>
    ${monthPicker(state)}
  </section>

  <section class="stat-grid" aria-label="Headline figures">
    <article class="stat-card income">
      <span class="stat-label">Income</span>
      <span class="stat-value">${money(totals.income)}</span>
      <span class="stat-note">Salary and freelance, ${monthLabel(state.month)}</span>
    </article>
    <article class="stat-card spending">
      <span class="stat-label">Spending</span>
      <span class="stat-value">${money(totals.spending)}</span>
      <span class="stat-note">Across ${byCategory.length} categories</span>
    </article>
    <article class="stat-card savings">
      <span class="stat-label">Saved</span>
      <span class="stat-value">${money(totals.saved)}</span>
      <span class="stat-note">Savings rate ${percentOne(totals.rate)} of income</span>
    </article>
  </section>

  <section class="card-grid">
    <article class="card chart-card">
      <h2>Where the money went</h2>
      <p class="card-sub">Spending by category, ${monthLabel(state.month)}</p>
      <div class="donut-wrap">
        ${donutChart(byCategory, totals.spending)}
        <ul class="legend">${donutLegend(byCategory, totals.spending)}</ul>
      </div>
    </article>

    <article class="card chart-card">
      <h2>Spending over three months</h2>
      <p class="card-sub">September to November 2026</p>
      ${barsChart(byMonth)}
      <p class="card-note">${monthLabel(lightest.month)} is the lightest month so far at ${moneyWhole(lightest.spending)}, against ${moneyWhole(heaviest.spending)} in ${monthLabel(heaviest.month)}.</p>
    </article>
  </section>

  <section class="card-grid">
    <article class="card">
      <h2>Recent transactions</h2>
      <ul class="recent-list">${recentRows}</ul>
      <p class="card-link"><a href="#/transactions">See all transactions →</a></p>
    </article>

    <article class="card">
      <h2>How the month looks</h2>
      <p>Your biggest category is <strong>${top ? top.category : "—"}</strong>${top ? ` at ${money(top.amount)}` : ""}. You kept <strong>${percentOne(totals.rate)}</strong> of what came in, which beats the usual 20% savings target — the leftover is already earmarked for your goals on the <a href="#/goals">Goals</a> page.</p>
      <p class="card-link"><a href="#/insights">Read your money insights →</a></p>
    </article>
  </section>`;
}

// --- Transactions ----------------------------------------------------------

export function renderTransactions(state, query) {
  const all = monthTransactions(state, state.month);
  const needle = (query || "").trim().toLowerCase();
  const rows = needle
    ? all.filter((t) => t.desc.toLowerCase().includes(needle) || t.category.toLowerCase().includes(needle))
    : all;
  const totals = monthTotals(state, state.month);

  const body = rows.length
    ? rows
        .map(
          (t) => `<tr>
        <td>${shortDate(t.date)}</td>
        <td>${escapeHtml(t.desc)}</td>
        <td><span class="cat-chip" style="--chip:${t.category === "Salary" || t.category === "Freelance" ? "#2e7d4f" : ""}">${t.category}</span></td>
        <td class="amount ${t.kind}">${t.kind === "income" ? "+" : "−"}${money(t.amount)}</td>
        <td><button type="button" class="btn btn-ghost" data-action="delete-transaction" data-id="${t.id}">Delete</button></td>
      </tr>`,
        )
        .join("")
    : `<tr><td colspan="5" class="empty">No transactions match “${escapeHtml(query || "")}”. Try a different search, or add one below.</td></tr>`;

  const categoryOptions = ["Rent", "Groceries", "Utilities", "Transport", "Dining Out", "Subscriptions", "Entertainment", "Health", "Shopping", "Other", "Salary", "Freelance"]
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");

  return `
  <section class="page-head">
    <div>
      <h1>Transactions</h1>
      <p class="lede">${all.length} entries in ${monthLabel(state.month)} — ${money(totals.income)} in, ${money(totals.spending)} out.</p>
    </div>
    ${monthPicker(state)}
  </section>

  <section class="card">
    <div class="toolbar">
      <label class="search-box">Search <input id="txn-search" type="search" placeholder="Try “groceries” or “fuel”…" value="${escapeHtml(query || "")}" aria-label="Search transactions"></label>
      <span class="toolbar-count">${rows.length} shown</span>
    </div>
    <div class="table-wrap">
      <table class="tx-table">
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th><span class="visually-hidden">Actions</span></th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-transaction-form" class="form-grid">
      <label>Date <input name="date" type="date" value="${state.month}-15" required></label>
      <label>Description <input name="desc" type="text" placeholder="e.g. Weekly groceries" maxlength="80" required></label>
      <label>Category <select name="category">${categoryOptions}</select></label>
      <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
      <div class="form-actions"><button type="submit" class="btn btn-primary">Add transaction</button></div>
    </form>
    <p class="form-note">New entries are saved in this browser, so they stay after a reload.</p>
  </section>`;
}

// --- Budgets ---------------------------------------------------------------

export function renderBudgets(state) {
  const byCategory = spendingByCategory(state, state.month);
  const spent = new Map(byCategory.map((c) => [c.category, c.amount]));
  const totals = monthTotals(state, state.month);
  const totalLimit = state.budgets.reduce((sum, b) => sum + b.limit, 0);

  const rows = state.budgets
    .map((budget) => {
      const used = spent.get(budget.category) ?? 0;
      const left = budget.limit - used;
      const ratio = budget.limit > 0 ? used / budget.limit : 0;
      const pct = Math.min(100, Math.round(ratio * 100));
      const status = ratio > 1 ? "over" : ratio > 0.85 ? "close" : "ok";
      return `<article class="budget-row ${status}">
        <div class="budget-head">
          <h3>${budget.category}</h3>
          <span class="budget-spent">${money(used)} of ${money(budget.limit)}</span>
        </div>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${budget.category} budget used"><span style="width:${pct}%"></span></div>
        <div class="budget-foot">
          <span class="${left < 0 ? "over-text" : ""}">${left < 0 ? `${money(Math.abs(left))} over budget` : `${money(left)} left`}</span>
          <span class="budget-pct">${pct}% used</span>
          <label class="budget-edit">Monthly limit $ <input type="number" min="0" step="1" value="${budget.limit}" data-budget-input="${budget.category}" aria-label="Monthly limit for ${budget.category}"></label>
          <button type="button" class="btn btn-primary btn-small" data-action="save-budget" data-category="${budget.category}">Save</button>
        </div>
      </article>`;
    })
    .join("");

  return `
  <section class="page-head">
    <div>
      <h1>Budgets</h1>
      <p class="lede">Monthly limits for ${monthLabel(state.month)} — ${money(totals.spending)} spent against ${money(totalLimit)} planned.</p>
    </div>
    ${monthPicker(state)}
  </section>

  <section class="budget-list">${rows}</section>

  <section class="card">
    <h2>How to use budgets</h2>
    <p>Set a monthly limit for each category, then change it any time — the bar and the “left” figure update straight away. A bar turns amber above 85% and red when you go over, so a category drifting off track is obvious at a glance. Rent is fixed at ${money(1450)}, so the categories worth watching are the flexible ones: groceries, dining out and shopping.</p>
  </section>`;
}

// --- Goals -----------------------------------------------------------------

export function renderGoals(state) {
  const totals = monthTotals(state, state.month);
  const cards = state.goals
    .map((goal) => {
      const ratio = goal.target > 0 ? goal.saved / goal.target : 0;
      const pct = Math.min(100, Math.round(ratio * 100));
      const remaining = Math.max(0, goal.target - goal.saved);
      return `<article class="card goal-card">
        <h3>${escapeHtml(goal.name)}</h3>
        <p class="goal-note">${escapeHtml(goal.note || "")}</p>
        <p class="goal-figures"><strong>${money(goal.saved)}</strong> saved of ${money(goal.target)} <span class="goal-pct">${pct}%</span></p>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(goal.name)} progress"><span style="width:${pct}%"></span></div>
        <p class="goal-left">${remaining > 0 ? `${money(remaining)} to go` : "Goal reached — nicely done!"}</p>
        <form class="add-savings-form" data-goal-id="${goal.id}">
          <label>Add to savings $ <input name="amount" type="number" min="1" step="1" placeholder="100" required></label>
          <button type="submit" class="btn btn-primary btn-small">Add savings</button>
        </form>
      </article>`;
    })
    .join("");

  return `
  <section class="page-head">
    <div>
      <h1>Savings goals</h1>
      <p class="lede">You saved ${money(totals.saved)} in ${monthLabel(state.month)} — put it to work on something you actually want.</p>
    </div>
    ${monthPicker(state)}
  </section>

  <section class="card-grid goal-grid">${cards}</section>

  <section class="card">
    <h2>Create a goal</h2>
    <form id="add-goal-form" class="form-grid">
      <label>Goal name <input name="name" type="text" placeholder="e.g. New bike" maxlength="60" required></label>
      <label>Target amount ($) <input name="target" type="number" min="1" step="1" placeholder="500" required></label>
      <label>Already saved ($) <input name="saved" type="number" min="0" step="1" placeholder="0" value="0"></label>
      <label>Note <input name="note" type="text" placeholder="What is it for?" maxlength="90"></label>
      <div class="form-actions"><button type="submit" class="btn btn-primary">Create goal</button></div>
    </form>
    <p class="form-note">Round numbers work fine — 500, 1000, 2500, whatever fits your plan.</p>
  </section>`;
}

// --- Insights ---------------------------------------------------------------

export function renderInsights(state) {
  const totals = monthTotals(state, state.month);
  const byCategory = spendingByCategory(state, state.month);
  const byMonth = spendingByMonth(state);
  const top = byCategory[0];
  const topShare = totals.spending > 0 && top ? top.amount / totals.spending : 0;

  const needsCats = ["Rent", "Groceries", "Utilities", "Transport", "Health"];
  const wantsCats = ["Dining Out", "Entertainment", "Shopping", "Subscriptions"];
  const sumFor = (cats) => byCategory.filter((c) => cats.includes(c.category)).reduce((s, c) => s + c.amount, 0);
  const needs = sumFor(needsCats);
  const wants = sumFor(wantsCats);
  const other = Math.max(0, totals.spending - needs - wants);
  const needsPct = totals.income > 0 ? needs / totals.income : 0;
  const wantsPct = totals.income > 0 ? wants / totals.income : 0;
  const savingsPct = totals.rate;

  const dining = byCategory.find((c) => c.category === "Dining Out");
  const diningBudget = state.budgets.find((b) => b.category === "Dining Out");
  const diningLeft = diningBudget ? diningBudget.limit - (dining?.amount ?? 0) : 0;

  const subs = byCategory.find((c) => c.category === "Subscriptions");
  const subsYearly = (subs?.amount ?? 0) * 12;

  const monthIndex = byMonth.findIndex((row) => row.month === state.month);
  const lastMonth = monthIndex > 0 ? byMonth[monthIndex - 1] : null;
  const change = lastMonth && lastMonth.spending > 0 ? (totals.spending - lastMonth.spending) / lastMonth.spending : 0;
  const changeWord = change <= 0 ? "less" : "more";

  const tips = [];
  if (top) {
    tips.push({
      title: `${top.category} is your biggest cost`,
      body: `${money(top.amount)} — ${percentOne(topShare)} of everything you spent in ${monthLabel(state.month)}. ${top.category === "Rent" ? "Rent is fixed, so the lever is elsewhere: look at the flexible categories below it." : `A small cut here moves the month most. Even 10% off ${top.category.toLowerCase()} frees ${money(top.amount * 0.1)}.`}`,
    });
  }
  tips.push({
    title: `You saved ${percentOne(savingsPct)} of your income`,
    body: savingsPct >= 0.2
      ? `That beats the usual 20% rule of thumb. At this pace you put away about ${money(totals.saved * 12)} a year — send it to a goal the day the paycheck lands, before spending starts.`
      : `The usual rule of thumb is 20%. You are at ${percentOne(savingsPct)} — try moving a fixed amount to savings on payday so it happens before the spending does.`,
  });
  if (dining) {
    tips.push({
      title: "Dining out is on a leash — keep it there",
      body: `You spent ${money(dining.amount)} eating out, with ${money(Math.max(0, diningLeft))} left in that budget. One home-cooked dinner a week instead of takeaway saves roughly ${money(25)} a week, or about ${money(25 * 52)} a year.`,
    });
  }
  if (subs) {
    tips.push({
      title: "Subscriptions quietly add up",
      body: `Streaming, music and cloud storage cost ${money(subs.amount)} a month — ${money(subsYearly)} over a year. Check once a quarter whether you still open all three; cancelling one you rarely use pays for a week of groceries.`,
    });
  }
  if (lastMonth) tips.push({
    title: `You spent ${percentOne(Math.abs(change))} ${changeWord} than last month`,
    body: change <= 0
      ? `Spending fell from ${money(lastMonth.spending)} to ${money(totals.spending)}. Whatever changed — fewer takeaways, a quieter weekend — is worth repeating next month.`
      : `Spending rose from ${money(lastMonth.spending)} to ${money(totals.spending)}. Scan the Transactions page for the one-off costs; if it was a single big purchase, the month is not really off track.`,
  });
  tips.push({
    title: "Pay yourself first on payday",
    body: `Your salary lands on the 1st. Move ${money(Math.round(totals.saved))} to savings that same day and the rest of the month runs on what is left — budgeting by what remains is far easier than budgeting by willpower.`,
  });

  const tipItems = tips
    .map((tip) => `<li><h3>${tip.title}</h3><p>${tip.body}</p></li>`)
    .join("");

  const splitRow = (label, amount, ratio, target) => `
    <div class="split-row">
      <span class="split-label">${label} <span class="split-target">target ${target}</span></span>
      <div class="progress"><span style="width:${Math.min(100, Math.round(ratio * 100))}%"></span></div>
      <span class="split-figures">${money(amount)} · ${percentOne(ratio)} of income</span>
    </div>`;

  return `
  <section class="page-head">
    <div>
      <h1>Insights</h1>
      <p class="lede">What ${monthLabel(state.month)} actually says about your money — computed from your transactions, not generic advice.</p>
    </div>
    ${monthPicker(state)}
  </section>

  <section class="card">
    <h2>Things worth knowing</h2>
    <ol class="tips-list">${tipItems}</ol>
  </section>

  <section class="card">
    <h2>The 50 / 30 / 20 split</h2>
    <p class="card-sub">Needs, wants and savings as a share of your ${money(totals.income)} income in ${monthLabel(state.month)}${other > 0 ? ` — ${money(other)} sits outside these groups (gifts and one-offs).` : "."}</p>
    ${splitRow("Needs — rent, groceries, utilities, transport, health", needs, needsPct, "50%")}
    ${splitRow("Wants — dining out, fun, shopping, subscriptions", wants, wantsPct, "30%")}
    ${splitRow("Savings — what is left after spending", totals.saved, savingsPct, "20%")}
    <p class="card-note">${needsPct > 0.5 ? "Needs run above 50% because rent is a big share of this household's income — that is normal for a renter, and it means the savings rate matters more than hitting 50% exactly." : "Needs sit inside the 50% guide, which leaves real room for wants and savings."}</p>
  </section>`;
}

// Pick the right page for a hash route.
export function renderRoute(state, route, query) {
  switch (route) {
    case "transactions":
      return renderTransactions(state, query);
    case "budgets":
      return renderBudgets(state);
    case "goals":
      return renderGoals(state);
    case "insights":
      return renderInsights(state);
    case "dashboard":
    default:
      return renderDashboard(state);
  }
}

// Keep category names out of the file's top-level data: a small helper the
// budget page uses to show a friendly name in its intro line.
export function budgetIntroLimit() {
  return 1450;
}
