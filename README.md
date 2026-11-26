# HomeLedger — Household Budget Planner

[![make.fun](https://img.shields.io/badge/make.fun-bounty-1d4d3b)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Competition](https://img.shields.io/badge/competition-best--household--budget--site--20261126--1457-e8a33d)](https://make.fun/c/best-household-budget-site-20261126-1457)

HomeLedger is a simple, honest household budget planner that runs entirely in the browser. It tracks a household's income and spending, sets monthly budgets, saves towards goals, and explains what the money is doing — with real figures and every control doing what it says.

## What it does

- **Dashboard** — pick a month (September–November 2026) and see income, spending and savings at a glance, with a donut chart of spending by category, a bar chart of spending across the three months, and the latest transactions.
- **Transactions** — every entry for the month in a table, with a search box that filters as you type, an add-transaction form that really saves, and delete buttons that really remove a row.
- **Budgets** — a monthly limit per category with spent-so-far, what is left and a progress bar that turns amber, then red, as you approach and pass the limit. Limits are editable and save on the spot.
- **Goals** — savings goals with a target, amount saved and a progress bar. Add to a goal's savings, or create a new goal of your own.
- **Insights** — money tips computed from your own data (biggest category, savings rate, dining out, subscriptions, month-on-month change) plus a 50/30/20 needs, wants and savings split with real percentages.

Everything is saved in the browser's localStorage, so edits survive a reload. No account, no server, no tracking.

## The demo household

The site ships with three months of one household's ordinary life: a $4,200 salary plus a little freelance income, rent on the 1st, weekly groceries, bills, fuel and the odd night out. November 2026: $4,580 in, $2,628.61 out, $1,951.39 saved — a 42.6% savings rate.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
node serve.ts --port 8000
```

Open http://localhost:8080 in desktop Chrome or on a phone. The site is static files under `app/` with no build step and no network requests. On a phone the layout collapses to a single column and the tables scroll sideways, so nothing is cut off.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — the shell: header, five-page navigation, footer.
- `app/main.js` — hash routing, rendering and event wiring.
- `app/views.js` — one render function per page.
- `app/store.js` — seed data, queries and localStorage persistence.
- `app/charts.js` — hand-rolled SVG donut and bar charts.
- `app/format.js` — money, percent and date formatting.
- `app/style.css` — the whole look, desktop and phone.
- `main.ts` — the hand-in program. `serve.ts` — the local dev server.
- `screenshots/` — four screenshots of the running site, taken with Playwright.

## License

MIT — see `LICENSE`.
