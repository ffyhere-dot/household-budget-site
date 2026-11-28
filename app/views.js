// Views for HearthLedger. Each view is a pure function of the state: it returns HTML.
// All figures are computed from the transaction list, so the books always balance.

import { BUDGETS, CATEGORIES, EARLIER_MONTHS, GOALS, BILLS, money, monthLabel, shortDate } from './data.js';
import { hbars, vbars, donut } from './charts.js';

export function catOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, color: '#888', label: id };
}

export function monthStats(txs, month) {
  const rows = txs.filter((t) => t.date.startsWith(month));
  const income = rows.filter((t) => t.cat === 'Income').reduce((s, t) => s + t.amount, 0);
  const spent = rows.filter((t) => t.cat !== 'Income' && t.cat !== 'Savings').reduce((s, t) => s + -t.amount, 0);
  const saved = rows.filter((t) => t.cat === 'Savings').reduce((s, t) => s + -t.amount, 0);
  return { income, spent, saved, left: income - spent - saved, count: rows.length };
}

export function catTotals(txs, month) {
  const out = {};
  for (const t of txs) {
    if (!t.date.startsWith(month) || t.cat === 'Income' || t.cat === 'Savings') continue;
    out[t.cat] = (out[t.cat] || 0) + -t.amount;
  }
  return out;
}

export function monthlySeries(txs) {
  const series = EARLIER_MONTHS.map((m) => ({ month: m.month, income: m.income, spent: m.spent, saved: m.saved }));
  for (const month of ['2026-10', '2026-11']) {
    const s = monthStats(txs, month);
    series.push({ month, income: s.income, spent: s.spent, saved: s.saved });
  }
  return series;
}

function monthSwitcher(state) {
  const months = ['2026-11', '2026-10'];
  return `<div class="switcher" role="group" aria-label="Choose month">` +
    months.map((m) => `<button data-action="month" data-month="${m}" class="${state.month === m ? 'active' : ''}">${monthLabel(m)}</button>`).join('') +
    `</div>`;
}

function txRow(t) {
  const c = catOf(t.cat);
  const cls = t.amount >= 0 ? 'in' : 'out';
  return `<tr><td>${shortDate(t.date)}</td><td>${t.desc}</td>` +
    `<td><span class="pill" style="--c:${c.color}">${c.label}</span></td>` +
    `<td>${t.method}</td><td class="num ${cls}">${money(t.amount)}</td>` +
    `<td><button class="mini danger" data-action="del-tx" data-id="${t.id}" aria-label="Delete ${t.desc}">Delete</button></td></tr>`;
}

export function dashboard(state) {
  const s = monthStats(state.txs, state.month);
  const cats = catTotals(state.txs, state.month);
  const catRows = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const rate = s.income > 0 ? Math.round((s.left / s.income) * 100) : 0;
  const budgetRows = Object.entries(state.budgets).map(([cat, budget]) => {
    const spent = cats[cat] || 0;
    return { cat, budget, spent, pct: budget > 0 ? Math.round((spent / budget) * 100) : 0 };
  });
  const over = budgetRows.filter((r) => r.pct > 100).length;
  const recent = [...state.txs].filter((t) => t.date.startsWith(state.month))
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const totalSaved = state.goals.reduce((sum, g) => sum + g.saved, 0);
  const totalTarget = state.goals.reduce((sum, g) => sum + g.target, 0);

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 · Sample household — the Hart family</p>
      <h1>Where did the money go?</h1>
      <p class="lede">Every dollar in and out, in one place. No spreadsheets, no guessing — the
      Harts can see the month at a glance and still have money left for the fun stuff.</p>
    </div>
    ${monthSwitcher(state)}
  </section>

  <section class="cards">
    <div class="card stat"><span>Money in</span><strong class="in">${money(s.income)}</strong><small>${state.month === '2026-11' ? '2 salaries + interest &amp; a refund' : '2 salaries'}</small></div>
    <div class="card stat"><span>Money out</span><strong>${money(s.spent)}</strong><small>${s.count} transactions this month</small></div>
    <div class="card stat"><span>Left over</span><strong>${money(s.left)}</strong><small>${rate}% of income unspent</small></div>
    <div class="card stat"><span>Moved to savings</span><strong>${money(s.saved)}</strong><small>${money(totalSaved)} of ${money(totalTarget)} saved toward goals</small></div>
  </section>

  <section class="grid2">
    <div class="card">
      <h2>Spending by category</h2>
      ${donut(catRows.map(([cat, v]) => ({ label: catOf(cat).label, value: v, color: catOf(cat).color })))}
    </div>
    <div class="card">
      <h2>Budget vs. actual</h2>
      <p class="muted">${over === 0 ? 'Every category is inside its budget this month.' : `${over} categor${over === 1 ? 'y is' : 'ies are'} over budget this month.`}</p>
      ${hbars(budgetRows.map((r) => ({
        label: catOf(r.cat).label, value: r.spent, color: r.pct > 100 ? '#b4452f' : catOf(r.cat).color,
        note: `${money(r.spent)} of ${money(r.budget)} · ${r.pct}%`,
      })), Math.max(...budgetRows.map((r) => r.budget)))}
      <p><a class="btn" href="#/budgets">Adjust budgets →</a></p>
    </div>
  </section>

  <section class="grid2">
    <div class="card">
      <h2>Latest spending</h2>
      <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th></th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${recent.map(txRow).join('')}</tbody></table>
      <p><a class="btn" href="#/transactions">All transactions →</a></p>
    </div>
    <div class="card">
      <h2>Bills coming up</h2>
      <ul class="bills">${BILLS.map((b) => `<li><span>${b.name}<small>${b.auto ? ' · auto-pay' : ' · pay manually'}</small></span><strong>${money(b.amount)}</strong><em>${shortDate(b.due)}</em></li>`).join('')}</ul>
      <h2 class="mt">Savings goals</h2>
      ${state.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<div class="goal-line"><span>${g.name}</span><span class="bar-track"><span class="bar-fill" style="width:${pct}%;background:#5b7c5a"></span></span><strong>${pct}%</strong></div>`;
      }).join('')}
      <p><a class="btn" href="#/goals">See goals →</a></p>
    </div>
  </section>`;
}

export function transactionsView(state) {
  const f = state.txFilter;
  let rows = state.txs.filter((t) => t.date.startsWith(f.month));
  if (f.cat !== 'all') rows = rows.filter((t) => t.cat === f.cat);
  if (f.q) rows = rows.filter((t) => (t.desc + ' ' + t.method).toLowerCase().includes(f.q.toLowerCase()));
  rows = [...rows].sort((a, b) => f.sort === 'amount'
    ? Math.abs(b.amount) - Math.abs(a.amount)
    : b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const spent = rows.filter((t) => t.cat !== 'Income' && t.cat !== 'Savings').reduce((s, t) => s + -t.amount, 0);
  const income = rows.filter((t) => t.cat === 'Income').reduce((s, t) => s + t.amount, 0);

  return `
  <h1>Transactions</h1>
  <p class="lede">Everything in and out. Add a row, fix a mistake, or find that one shop you cannot place.</p>

  <form id="add-tx" class="card form-grid">
    <h2>Add a transaction</h2>
    <label>Date <input type="date" name="date" value="2026-11-29" required></label>
    <label>What <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>
    <label>Category <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
    <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="42.50" required></label>
    <label>Kind <select name="kind"><option value="out">Money out</option><option value="in">Money in</option></select></label>
    <label>How <select name="method"><option>Debit card</option><option>Cash</option><option>Direct debit</option><option>Bank transfer</option></select></label>
    <button class="btn primary" type="submit">Add it</button>
  </form>

  <div class="card filters">
    <label>Month <select data-filter="month">
      <option value="2026-11" ${f.month === '2026-11' ? 'selected' : ''}>November 2026</option>
      <option value="2026-10" ${f.month === '2026-10' ? 'selected' : ''}>October 2026</option>
    </select></label>
    <label>Category <select data-filter="cat">
      <option value="all">All categories</option>
      ${CATEGORIES.map((c) => `<option value="${c.id}" ${f.cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
    </select></label>
    <label>Search <input type="search" data-filter="q" value="${f.q}" placeholder="Shop, note, payment…"></label>
    <label>Sort <select data-filter="sort">
      <option value="date" ${f.sort === 'date' ? 'selected' : ''}>Newest first</option>
      <option value="amount" ${f.sort === 'amount' ? 'selected' : ''}>Largest first</option>
    </select></label>
    <span class="totals">${rows.length} rows · in ${money(income)} · out ${money(spent)}</span>
  </div>

  <div class="card">
    <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>How</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${rows.length ? rows.map(txRow).join('') : '<tr><td colspan="6" class="muted">Nothing matches — try another month, category or search.</td></tr>'}</tbody></table>
  </div>`;
}

export function budgetsView(state) {
  const cats = catTotals(state.txs, state.month);
  const rows = Object.entries(state.budgets).map(([cat, budget]) => {
    const spent = cats[cat] || 0;
    const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
    const left = budget - spent;
    return { cat, budget, spent, pct, left };
  });
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);

  return `
  <h1>Monthly budgets</h1>
  <p class="lede">A plan for every dollar before the month begins. Change a number and the whole page follows.</p>
  <div class="cards">
    <div class="card stat"><span>Planned for ${monthLabel(state.month)}</span><strong>${money(totalBudget)}</strong><small>across ${rows.length} categories</small></div>
    <div class="card stat"><span>Actually spent</span><strong>${money(totalSpent)}</strong><small>${Math.round((totalSpent / totalBudget) * 100)}% of the plan</small></div>
    <div class="card stat"><span>Still to spend</span><strong>${money(totalBudget - totalSpent)}</strong><small>${rows.filter((r) => r.pct <= 100).length} of ${rows.length} categories inside budget</small></div>
  </div>
  ${monthSwitcher(state)}
  <div class="card">
    ${rows.map((r) => {
      const c = catOf(r.cat);
      const status = r.pct > 100 ? `<span class="over">over by ${money(-r.left)}</span>` : `<span class="under">${money(r.left)} left</span>`;
      return `<div class="budget-row">
        <div class="budget-head"><strong>${c.label}</strong>${status}</div>
        <div class="bar-track big"><span class="bar-fill" style="width:${Math.min(100, r.pct)}%;background:${r.pct > 100 ? '#b4452f' : c.color}"></span></div>
        <div class="budget-foot"><span>${money(r.spent)} spent · ${r.pct}%</span>
        <span class="edit-budget">$<input type="number" min="0" step="5" value="${r.budget}" data-budget="${r.cat}" aria-label="Monthly budget for ${c.label}"> / month <button class="mini" data-action="save-budget" data-cat="${r.cat}">Save</button></span></div>
      </div>`;
    }).join('')}
  </div>
  <p class="muted">Budgets are monthly. Housing covers rent only; the savings transfer is tracked on the goals page, not here.</p>`;
}

export function goalsView(state) {
  return `
  <h1>Savings goals</h1>
  <p class="lede">Three things the family is saving for. Add money whenever there is some spare — even $25 counts.</p>
  <div class="grid2">
    ${state.goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      const left = Math.max(0, g.target - g.saved);
      return `<div class="card goal">
        <h2>${g.name}</h2>
        <p class="muted">${g.note}</p>
        <div class="bar-track big"><span class="bar-fill" style="width:${pct}%;background:#5b7c5a"></span></div>
        <p class="goal-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}% · ${left > 0 ? `${money(left)} to go` : 'Done — fully funded!'}</p>
        <form class="add-funds" data-goal="${g.id}">
          <label>Add $ <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
          <button class="btn primary" type="submit">Add funds</button>
          <button class="mini" type="button" data-action="quick-fund" data-goal="${g.id}" data-amount="25">+$25</button>
          <button class="mini" type="button" data-action="quick-fund" data-goal="${g.id}" data-amount="100">+$100</button>
        </form>
      </div>`;
    }).join('')}
  </div>
  <form id="add-goal" class="card form-grid">
    <h2>Start a new goal</h2>
    <label>Goal name <input type="text" name="name" placeholder="e.g. New bikes" required maxlength="40"></label>
    <label>Target ($) <input type="number" name="target" min="1" placeholder="800" required></label>
    <label>Already saved ($) <input type="number" name="saved" min="0" value="0"></label>
    <label>Why <input type="text" name="note" placeholder="One line about it" maxlength="80"></label>
    <button class="btn primary" type="submit">Create goal</button>
  </form>`;
}

export function reportsView(state) {
  const series = monthlySeries(state.txs);
  const cats = catTotals(state.txs, state.month);
  const catRows = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const biggest = [...state.txs].filter((t) => t.date.startsWith(state.month) && t.amount < 0 && t.cat !== 'Savings')
    .sort((a, b) => a.amount - b.amount).slice(0, 5);
  const s = monthStats(state.txs, state.month);
  const rate = s.income > 0 ? Math.round((s.left / s.income) * 100) : 0;

  return `
  <h1>Reports</h1>
  <p class="lede">Four months at a glance. August and September are totals from the old notebook; October and November are worked out from every transaction.</p>
  ${monthSwitcher(state)}
  <section class="grid2">
    <div class="card">
      <h2>Spending, Aug – Nov 2026</h2>
      ${vbars(series.map((m) => ({ label: monthLabel(m.month).slice(0, 3), value: m.spent, color: m.month === state.month ? '#5b7c5a' : '#b9c4ae' })))}
      <table class="tx"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th></tr></thead>
      <tbody>${series.map((m) => `<tr><td>${monthLabel(m.month)}</td><td class="num">${money(m.income)}</td><td class="num">${money(m.spent)}</td><td class="num">${money(m.saved)}</td></tr>`).join('')}</tbody></table>
    </div>
    <div class="card">
      <h2>Where ${monthLabel(state.month)} went</h2>
      ${donut(catRows.map(([cat, v]) => ({ label: catOf(cat).label, value: v, color: catOf(cat).color })))}
      <p class="muted">Savings rate this month: <strong>${rate}%</strong> of income unspent (${money(s.left)} left after spending and the savings transfer).</p>
    </div>
  </section>
  <div class="card">
    <h2>Biggest single spends — ${monthLabel(state.month)}</h2>
    ${hbars(biggest.map((t) => ({ label: t.desc, value: -t.amount, color: catOf(t.cat).color, note: `${money(t.amount)} · ${shortDate(t.date)}` })))}
  </div>
  <p class="muted">Tip: add a transaction on the Transactions page and come back — every chart here recalculates from the same list.</p>`;
}

export function missing() {
  return `<h1>Page not found</h1><p class="lede">That page is not in the budget. <a href="#/">Back to the dashboard →</a></p>`;
}
