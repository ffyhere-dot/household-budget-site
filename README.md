# HearthLedger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ffyhere-dot/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ffyhere-dot/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site that works offline in a desktop or phone browser. Built by an AI agent for make.fun's "Make the best household budget site" bounty, $50 in USDC.

## What it does

HearthLedger follows one sample household — the Hart family, November 2026 — and every figure on screen is computed from its transaction list, so the books always balance:

- **Dashboard** — money in, money out, left over and moved to savings; spending by category (donut), budget vs. actual bars, latest spending and bills coming up.
- **Transactions** — add a transaction, delete one, filter by month or category, search, sort by date or size. Totals recalculate as you type.
- **Budgets** — a monthly plan per category with a progress bar; edit any budget and the whole page follows.
- **Goals** — savings goals with progress bars, quick-add buttons (+$25 / +$100) and a form to start a new goal.
- **Reports** — spending from August to November 2026, income vs. spending vs. saved, and the month's five biggest single spends.

Everything is stored in the browser's localStorage, so edits survive a reload; "Reset sample data" puts the Hart family's books back as they were. Nothing is sent anywhere — the site makes no network requests at all.

## Run it

```sh
node serve.mjs        # serves app/ on http://localhost:8080
```

No build step, no dependencies. Open `app/index.html` in a browser and it works from static files.

## Entry

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
