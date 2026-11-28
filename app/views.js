// NestEgg views: HTML for each page, built from the live state.
// Every value is escaped before it goes into the page.

import { CATEGORIES, HOUSEHOLD, TREND } from './data.js';
import {
  balance,
  budgetStatus,
  budgetTotal,
  categoryOf,
  categorySpent,
  incomeTotal,
  insights,
  money,
  recentTransactions,
  savingsRate,
  spendingByCategory,
  spentTotal,
  state,
  upcomingBills,
} from './state.js';
import { categoryDonut, trendBars } from './charts.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(label, value, note, tone) {
  return `<div class="stat${tone ? ` ${tone}` : ''}">
    <span class="stat-label">${label}</span>
    <strong class="stat-value">${value}</strong>
    <span class="stat-note">${note}</span>
  </div>`;
}

function progressBar(ratio, status) {
  const pct = Math.min(100, Math.round(ratio * 100));
  return `<div class="meter ${status}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
    <span style="width:${pct}%"></span>
  </div>`;
}

function txRow(t) {
  const cat = t.category === 'income' ? { label: 'Income', color: '#2e7d5b' } : categoryOf(t.category);
  const cls = t.amount >= 0 ? 'in' : 'out';
  return `<tr>
    <td>${t.date.slice(5)}</td>
    <td>${escape(t.description)}</td>
    <td><span class="tag" style="--tag:${cat.color}">${escape(cat.label)}</span></td>
    <td class="amt ${cls}">${money(t.amount)}</td>
  </tr>`;
}

function goalsBand() {
  const goals = state.goals;
  const saved = goals.reduce((s, g) => s + g.saved, 0);
  const target = goals.reduce((s, g) => s + g.target, 0);
  const pct = Math.round((saved / target) * 100);
  const minis = goals
    .map((g) => {
      const p = Math.round((g.saved / g.target) * 100);
      return `<div class="goal-mini">
        <b class="goal-mini-name">${escape(g.name)}</b>
        <span class="goal-mini-amounts">${money(g.saved)} of ${money(g.target)} &middot; ${p}%</span>
        ${progressBar(g.saved / g.target, 'ok')}
        <button type="button" data-goal="${g.id}" data-add="25">Add $25</button>
      </div>`;
    })
    .join('');
  return `<section class="card goals-band">
    <div class="budget-head">
      <h2>Savings goals</h2>
      <strong>${money(saved)} <span class="muted">of ${money(target)} &middot; ${pct}%</span> <a class="goals-link" href="#/goals">See all goals &rarr;</a></strong>
    </div>
    <div class="goals-strip">${minis}</div>
  </section>`;
}

export function dashboardView() {
  const income = incomeTotal();
  const spent = spentTotal();
  const left = balance();
  const budget = budgetTotal();
  const rows = spendingByCategory();
  const tips = insights();
  const bills = upcomingBills();
  const recent = recentTransactions(5);
  return `<section class="hero">
    <div>
      <p class="eyebrow">${escape(HOUSEHOLD.month)} &middot; ${escape(HOUSEHOLD.members)}</p>
      <h1>Good evening, Alvarez family</h1>
      <p class="lede">November is ${Math.round((spent / budget) * 100)}% through the plan. ${money(left)} is still unspent — enough to cover the two bills left this month and add to the vacation fund.</p>
    </div>
    <div class="hero-card">
      <span class="stat-label">Left to spend or save</span>
      <strong class="hero-balance">${money(left)}</strong>
      <span class="stat-note">of ${money(income)} income</span>
    </div>
  </section>

  <section class="stats">
    ${statCard('Income', money(income), '2 paydays in November', 'good')}
    ${statCard('Spent', money(spent), `${money(budget - spent)} under the plan`, '')}
    ${statCard('Balance', money(left), `${Math.round(savingsRate())}% savings rate`, 'good')}
    ${statCard('Budget used', `${Math.round((spent / budget) * 100)}%`, `${money(budget)} planned for Nov`, '')}
  </section>

  ${goalsBand()}

  <section class="grid-2">
    <div class="card">
      <h2>Where the money went</h2>
      <p class="muted">Spending by category, November 1–26.</p>
      ${categoryDonut(rows, spent)}
    </div>
    <div class="card">
      <h2>Spending trend</h2>
      <p class="muted">Total spending per month, June to November.</p>
      ${trendBars(TREND)}
      <p class="muted">November is the second-highest month of the half year — the mortgage and the winter jackets did it.</p>
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Latest transactions</h2>
      <table class="tx">
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="amt">Amount</th></tr></thead>
        <tbody>${recent.map(txRow).join('')}</tbody>
      </table>
      <p><a class="btn" href="#/transactions">See all ${state.transactions.length} transactions &rarr;</a></p>
    </div>
    <div>
      <div class="card">
        <h2>What to watch</h2>
        <ul class="tips">${tips.map((t) => `<li>${escape(t)}</li>`).join('')}</ul>
      </div>
      <div class="card">
        <h2>Bills still due</h2>
        ${bills.length === 0 ? '<p class="muted">Everything is paid for November. Nice work.</p>' : `<ul class="bills-mini">${bills.map((b) => `<li><b>${escape(b.name)}</b> — ${money(b.amount)} due Nov ${b.day}</li>`).join('')}</ul>`}
        <p><a class="btn" href="#/bills">See all bills &rarr;</a></p>
      </div>
    </div>
  </section>`;
}

export function transactionsView() {
  const options = CATEGORIES.map((c) => `<option value="${c.key}">${escape(c.label)}</option>`).join('');
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id))
    .map((t) => {
      const cat = t.category === 'income' ? { label: 'Income', color: '#2e7d5b' } : categoryOf(t.category);
      const cls = t.amount >= 0 ? 'in' : 'out';
      return `<tr data-id="${t.id}" data-desc="${escape(t.description.toLowerCase())}" data-cat="${t.category}" data-type="${t.amount >= 0 ? 'income' : 'expense'}">
        <td>${t.date.slice(5)}</td>
        <td>${escape(t.description)}</td>
        <td><span class="tag" style="--tag:${cat.color}">${escape(cat.label)}</span></td>
        <td class="amt ${cls}">${money(t.amount)}</td>
        <td class="row-actions"><button type="button" data-edit="${t.id}">Edit</button><button type="button" data-del="${t.id}">Delete</button></td>
      </tr>`;
    })
    .join('');
  return `<h1>Transactions</h1>
  <p class="lede">Every dollar in and out this month. Add one, fix a mistake, or find an old purchase — the totals update at once.</p>

  <section class="card">
    <h2 id="form-title">Add a transaction</h2>
    <form id="tx-form">
      <input type="hidden" id="tx-id" value="">
      <label>Date <input type="date" id="tx-date" value="2026-11-27" required></label>
      <label>Description <input type="text" id="tx-desc" placeholder="e.g. Whole Foods Market" maxlength="80" required></label>
      <label>Category
        <select id="tx-cat">
          <option value="income">Income</option>
          ${options}
        </select>
      </label>
      <label>Amount (USD) <input type="number" id="tx-amount" step="0.01" min="0.01" placeholder="0.00" required></label>
      <label>Type
        <select id="tx-kind">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>
      <div class="form-actions">
        <button class="btn primary" type="submit" id="tx-submit">Add transaction</button>
        <button class="btn" type="button" id="tx-cancel" hidden>Cancel edit</button>
      </div>
      <p class="form-msg" id="tx-msg" role="status"></p>
    </form>
  </section>

  <section class="card">
    <div class="filters">
      <label>Search <input type="search" id="tx-search" placeholder="Search description…"></label>
      <label>Category
        <select id="tx-filter-cat">
          <option value="">All categories</option>
          <option value="income">Income</option>
          ${options}
        </select>
      </label>
      <label>Type
        <select id="tx-filter-type">
          <option value="">All</option>
          <option value="income">Income only</option>
          <option value="expense">Expenses only</option>
        </select>
      </label>
      <span class="count" id="tx-count">${state.transactions.length} transactions</span>
    </div>
    <div class="table-wrap">
      <table class="tx" id="tx-table">
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="amt">Amount</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="muted" id="tx-empty" hidden>No transactions match that search.</p>
  </section>`;
}

export function budgetsView() {
  const cards = CATEGORIES.map((c) => {
    const r = budgetStatus(c);
    const label = r.status === 'over' ? `Over by ${money(r.spent - c.budget)}` : r.status === 'near' ? `${money(r.remaining)} left — nearly there` : `${money(r.remaining)} left`;
    return `<article class="budget-card ${r.status}">
      <div class="budget-head">
        <h3><span class="dot" style="background:${c.color}"></span>${escape(c.label)}</h3>
        <strong>${money(r.spent)} <span class="muted">/ ${money(c.budget)}</span></strong>
      </div>
      ${progressBar(r.ratio, r.status)}
      <p class="budget-note">${label}</p>
    </article>`;
  }).join('');
  const spent = spentTotal();
  const budget = budgetTotal();
  return `<h1>Budgets</h1>
  <p class="lede">Eleven envelopes for November. ${money(spent)} of the ${money(budget)} plan is spent — ${money(budget - spent)} remains, and one envelope is already over.</p>
  <section class="card total-bar">
    <div class="budget-head"><h2>Whole month</h2><strong>${money(spent)} <span class="muted">/ ${money(budget)}</span></strong></div>
    ${progressBar(spent / budget, spent / budget > 1 ? 'over' : spent / budget >= 0.8 ? 'near' : 'ok')}
    <p class="muted">${Math.round((spent / budget) * 100)}% of the November plan used.</p>
  </section>
  <section class="budget-grid">${cards}</section>
  <section class="card">
    <h2>How the envelopes work</h2>
    <p>Each category gets a fixed amount on the first of the month. Green means comfortable, amber means 80% or more is gone, red means the envelope is empty. Moving money between envelopes is simple: spend less in one, and the extra stays in the balance for goals.</p>
  </section>`;
}

export function goalsView() {
  const cards = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<article class="card goal-card">
        <h3>${escape(g.name)}</h3>
        <p class="muted">${escape(g.note)}</p>
        <p class="goal-amount"><strong>${money(g.saved)}</strong> <span class="muted">of ${money(g.target)} — ${pct}%</span></p>
        ${progressBar(g.saved / g.target, 'ok')}
        <div class="goal-actions">
          <button type="button" data-goal="${g.id}" data-add="25">Add $25</button>
          <button type="button" data-goal="${g.id}" data-add="50">Add $50</button>
          <button type="button" data-goal="${g.id}" data-add="100">Add $100</button>
        </div>
        <p class="muted">${money(g.target - g.saved)} to go.</p>
      </article>`;
    })
    .join('');
  const saved = state.goals.reduce((s, g) => s + g.saved, 0);
  const target = state.goals.reduce((s, g) => s + g.target, 0);
  return `<h1>Savings goals</h1>
  <p class="lede">${money(saved)} saved toward ${money(target)} of goals. November's leftover, ${money(balance())}, can move straight into any of them with the buttons below.</p>
  <section class="goal-grid">${cards}</section>
  <section class="card">
    <h2>Spending trend</h2>
    <p class="muted">Total spending per month, June to November — the line the goals have to beat.</p>
    ${trendBars(TREND)}
  </section>`;
}

export function billsView() {
  const rows = state.bills
    .map((b) => {
      const status = b.paid
        ? '<span class="pill paid">Paid</span>'
        : `<span class="pill due">Due Nov ${b.day}</span> <button type="button" data-pay="${b.id}">Mark paid</button>`;
      return `<tr>
        <td><b>${escape(b.name)}</b><br><span class="muted">${escape(b.payee)}</span></td>
        <td class="amt">${money(b.amount)}</td>
        <td>Nov ${b.day}</td>
        <td>${status}</td>
      </tr>`;
    })
    .join('');
  const due = upcomingBills();
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  return `<h1>Bills &amp; reminders</h1>
  <p class="lede">${due.length === 0 ? 'Every November bill is paid.' : `${due.length} bills still to pay in November, ${money(dueTotal)} in total. Mark one paid and it moves off the list.`}</p>
  <section class="card">
    <div class="table-wrap">
      <table class="tx">
        <thead><tr><th>Bill</th><th class="amt">Amount</th><th>Due</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </section>
  <section class="card">
    <h2>Never miss one</h2>
    <p>Rent lands on the 1st, utilities spread across the middle of the month, and insurance closes it on the 30th. The dashboard always shows the next two bills due, so a payment is never a surprise.</p>
  </section>`;
}

export function missingView() {
  return `<h1>Not found</h1>
  <p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
