# NestEgg — Household Budget

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/naplex666/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/naplex666/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site for the Alvarez family, November 2026 — built for the [make.fun bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

- **Dashboard** — income, spending, balance and savings rate for the month, a donut of spending by category, a six-month spending trend, the latest transactions, what to watch, and the bills still due.
- **Transactions** — all 44 entries of November, with live search, category and type filters, and a working add / edit / delete form. Totals update at once.
- **Budgets** — eleven monthly envelopes with progress bars and honest labels: green while comfortable, amber past 80%, red when over.
- **Savings goals** — emergency fund, Hawaii vacation and a new car, each with a progress bar and working Add $25 / $50 / $100 buttons.
- **Bills** — the month's recurring bills with due dates and working Mark paid buttons.

Everything runs offline from static files under `app/` — no network request, no framework, hand-built SVG charts. Serve `app/` with any static server and open `index.html`.

## Run it

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080
```

Package it the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
