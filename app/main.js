// HearthLedger — routing, state and every control on the site.
//
//   #/                dashboard
//   #/transactions    add, search, filter, delete
//   #/budgets         monthly budgets, editable
//   #/goals           savings goals, add funds
//   #/reports         monthly trends and biggest spends
//
// State lives in localStorage (key below): edits survive a reload, and
// "Reset sample data" puts the Hart family's books back as they were.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { BUDGETS, GOALS, TRANSACTIONS, HOUSEHOLD } from './data.js';
import { dashboard, transactionsView, budgetsView, goalsView, reportsView, missing } from './views.js';

const STORE_KEY = 'hearthledger-v1';
const app = document.getElementById('app');

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.txs) && saved.budgets && Array.isArray(saved.goals)) return saved;
    }
  } catch { /* a bad store just falls back to the sample books */ }
  return freshState();
}

function freshState() {
  return {
    txs: structuredClone(TRANSACTIONS),
    budgets: { ...BUDGETS },
    goals: structuredClone(GOALS),
    month: HOUSEHOLD.month,
    txFilter: { month: HOUSEHOLD.month, cat: 'all', q: '', sort: 'date' },
  };
}

let state = loadState();
let route = '#/';

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ txs: state.txs, budgets: state.budgets, goals: state.goals }));
  } catch { /* private mode: the page still works for the session */ }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  route = hash;
  const path = hash.replace(/^#/, '') || '/';
  let html = '';
  if (path === '/' || path === '') html = dashboard(state);
  else if (path === '/transactions') html = transactionsView(state);
  else if (path === '/budgets') html = budgetsView(state);
  else if (path === '/goals') html = goalsView(state);
  else if (path === '/reports') html = reportsView(state);
  else html = missing();
  app.innerHTML = html + `<p class="reset-line"><button class="mini" data-action="reset">Reset sample data</button> <span class="muted">Puts the Hart family's books back as they were.</span></p>`;
  document.title = `${document.querySelector('h1')?.textContent || 'HearthLedger'} | HearthLedger`;
  for (const a of document.querySelectorAll('[data-nav]')) {
    a.classList.toggle('active', a.dataset.nav === path);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function uid() {
  return `t-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

// ---- events: one delegated listener for clicks, one for changes, one for submits ----

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'month') {
    state.month = el.dataset.month;
    state.txFilter.month = el.dataset.month;
    render();
  } else if (action === 'del-tx') {
    state.txs = state.txs.filter((t) => t.id !== el.dataset.id);
    save();
    render();
  } else if (action === 'save-budget') {
    const input = document.querySelector(`input[data-budget="${el.dataset.cat}"]`);
    const value = Number(input?.value);
    if (Number.isFinite(value) && value >= 0) {
      state.budgets[el.dataset.cat] = value;
      save();
      render();
    } else if (input) {
      input.focus();
    }
  } else if (action === 'quick-fund') {
    const goal = state.goals.find((g) => g.id === el.dataset.goal);
    if (goal) {
      goal.saved += Number(el.dataset.amount);
      save();
      render();
    }
  } else if (action === 'reset') {
    try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
    state = freshState();
    render();
  }
});

document.addEventListener('change', (ev) => {
  const el = ev.target.closest('[data-filter]');
  if (!el) return;
  state.txFilter[el.dataset.filter] = el.value;
  render();
  // Keep the search box focused after a re-render while typing.
  if (el.dataset.filter === 'q') {
    const again = document.querySelector('input[data-filter="q"]');
    if (again) {
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    }
  }
});

document.addEventListener('input', (ev) => {
  const el = ev.target.closest('input[data-filter="q"]');
  if (!el) return;
  state.txFilter.q = el.value;
  // Re-render, but only the table part, so typing never loses the caret.
  const view = transactionsView(state);
  const tmp = document.createElement('div');
  tmp.innerHTML = view;
  const newTable = tmp.querySelector('.card table');
  const oldTable = document.querySelector('.card table');
  if (newTable && oldTable) oldTable.replaceWith(newTable);
  const newTotals = tmp.querySelector('.totals');
  const oldTotals = document.querySelector('.totals');
  if (newTotals && oldTotals) oldTotals.replaceWith(newTotals);
});

document.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const form = ev.target;
  if (form.id === 'add-tx') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    state.txs.push({
      id: uid(),
      date: String(data.get('date')),
      desc: String(data.get('desc')).trim(),
      cat: String(data.get('cat')),
      amount: data.get('kind') === 'in' ? amount : -amount,
      method: String(data.get('method')),
    });
    state.txFilter.month = String(data.get('date')).slice(0, 7);
    state.month = state.txFilter.month;
    save();
    render();
  } else if (form.classList.contains('add-funds')) {
    const amount = Number(new FormData(form).get('amount'));
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (goal && Number.isFinite(amount) && amount > 0) {
      goal.saved += amount;
      save();
      render();
    }
  } else if (form.id === 'add-goal') {
    const data = new FormData(form);
    const target = Number(data.get('target'));
    const saved = Number(data.get('saved')) || 0;
    if (!Number.isFinite(target) || target <= 0) return;
    state.goals.push({
      id: uid(),
      name: String(data.get('name')).trim(),
      target,
      saved,
      note: String(data.get('note')).trim() || 'A new thing to save for.',
    });
    save();
    render();
  }
});

window.addEventListener('hashchange', render);
render();
