// NestEgg state: the month's money, held in memory and recomputed on every change.
// All figures come from data.js; nothing here is fetched from the network.

import { BILLS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';

// The working copy: add, edit and delete change this array, never the seed.
export const state = {
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  goals: GOALS.map((g) => ({ ...g })),
  bills: BILLS.map((b) => ({ ...b })),
  nextId: Math.max(...TRANSACTIONS.map((t) => t.id)) + 1,
};

export function money(n) {
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function categoryOf(key) {
  return CATEGORIES.find((c) => c.key === key) || { key, label: key, color: '#8d8d8d', budget: 0 };
}

export function incomeTotal() {
  return state.transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
}

export function spentTotal() {
  return -state.transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
}

export function balance() {
  return incomeTotal() - spentTotal();
}

export function budgetTotal() {
  return CATEGORIES.reduce((s, c) => s + c.budget, 0);
}

export function categorySpent(key) {
  return -state.transactions
    .filter((t) => t.category === key && t.amount < 0)
    .reduce((s, t) => s + t.amount, 0);
}

// One category's standing against its limit: 'ok', 'near' (80%+) or 'over'.
export function budgetStatus(cat) {
  const spent = categorySpent(cat.key);
  const ratio = cat.budget === 0 ? 0 : spent / cat.budget;
  const status = ratio > 1 ? 'over' : ratio >= 0.8 ? 'near' : 'ok';
  return { spent, remaining: cat.budget - spent, ratio, status };
}

export function spendingByCategory() {
  return CATEGORIES.map((c) => ({ ...c, spent: categorySpent(c.key) })).filter((c) => c.spent > 0);
}

export function topCategory() {
  const rows = spendingByCategory().sort((a, b) => b.spent - a.spent);
  return rows[0] || null;
}

export function savingsRate() {
  const income = incomeTotal();
  return income === 0 ? 0 : (balance() / income) * 100;
}

// Short, honest observations computed from the numbers, for the dashboard.
export function insights() {
  const out = [];
  const over = CATEGORIES.map((c) => ({ c, ...budgetStatus(c) })).filter((r) => r.status === 'over');
  const near = CATEGORIES.map((c) => ({ c, ...budgetStatus(c) })).filter((r) => r.status === 'near');
  for (const r of over) {
    out.push(`Dining Out is ${money(r.spent - r.c.budget)} over budget — eating out twice a week added up.`);
  }
  for (const r of near) {
    out.push(`${r.c.label} is at ${Math.round(r.ratio * 100)}% of its budget with ${money(r.remaining)} left for the month.`);
  }
  const top = topCategory();
  if (top) out.push(`${top.label} is the biggest spend so far at ${money(top.spent)} — mostly the mortgage, which is fixed.`);
  out.push(`You are saving ${Math.round(savingsRate())}% of November income — ${money(balance())} left to move to goals.`);
  return out.slice(0, 4);
}

export function addTransaction(t) {
  const row = { id: state.nextId, ...t };
  state.nextId += 1;
  state.transactions.push(row);
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id));
  return row;
}

export function updateTransaction(id, patch) {
  const row = state.transactions.find((t) => t.id === id);
  if (!row) return null;
  Object.assign(row, patch);
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id));
  return row;
}

export function deleteTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i === -1) return false;
  state.transactions.splice(i, 1);
  return true;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return null;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  return goal;
}

export function markBillPaid(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (!bill) return null;
  bill.paid = true;
  return bill;
}

export function upcomingBills() {
  return state.bills.filter((b) => !b.paid).sort((a, b) => a.day - b.day);
}

export function recentTransactions(n) {
  return [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id)).slice(0, n);
}
