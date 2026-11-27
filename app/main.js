// NestEgg app: hash router and the wiring that makes every control work.
//   #/                dashboard
//   #/transactions    add, edit, delete, search and filter
//   #/budgets         envelopes with progress bars
//   #/goals           savings goals with quick-add buttons
//   #/bills           recurring bills, mark paid
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES } from './data.js';
import {
  addToGoal,
  addTransaction,
  categoryOf,
  deleteTransaction,
  markBillPaid,
  money,
  state,
  updateTransaction,
} from './state.js';
import { budgetsView, dashboardView, goalsView, billsView, missingView, transactionsView } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('nav a');

const ROUTES = [
  { match: /^#\/?$/, title: 'NestEgg — Household Budget', view: dashboardView },
  { match: /^#\/transactions$/, title: 'Transactions | NestEgg', view: transactionsView },
  { match: /^#\/budgets$/, title: 'Budgets | NestEgg', view: budgetsView },
  { match: /^#\/goals$/, title: 'Savings Goals | NestEgg', view: goalsView },
  { match: /^#\/bills$/, title: 'Bills & Reminders | NestEgg', view: billsView },
];

function setActiveNav() {
  const hash = location.hash || '#/';
  nav.forEach((a) => {
    const target = a.getAttribute('href');
    a.classList.toggle('active', target === hash || (target === '#/' && hash === '#/'));
  });
}

// --- Transactions page: form, search, filters, edit, delete ---

function wireTransactions() {
  const form = document.getElementById('tx-form');
  if (!form) return;
  const msg = document.getElementById('tx-msg');
  const table = document.getElementById('tx-table');
  const search = document.getElementById('tx-search');
  const filterCat = document.getElementById('tx-filter-cat');
  const filterType = document.getElementById('tx-filter-type');
  const count = document.getElementById('tx-count');
  const empty = document.getElementById('tx-empty');

  function applyFilters() {
    const q = search.value.trim().toLowerCase();
    const cat = filterCat.value;
    const type = filterType.value;
    let visible = 0;
    table.querySelectorAll('tbody tr').forEach((tr) => {
      const ok =
        (!q || tr.dataset.desc.includes(q)) &&
        (!cat || tr.dataset.cat === cat) &&
        (!type || tr.dataset.type === type);
      tr.hidden = !ok;
      if (ok) visible += 1;
    });
    count.textContent = `${visible} of ${state.transactions.length} transactions`;
    empty.hidden = visible !== 0;
  }

  search.addEventListener('input', applyFilters);
  filterCat.addEventListener('change', applyFilters);
  filterType.addEventListener('change', applyFilters);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const id = document.getElementById('tx-id').value;
    const date = document.getElementById('tx-date').value;
    const description = document.getElementById('tx-desc').value.trim();
    const category = document.getElementById('tx-cat').value;
    const raw = Math.abs(Number(document.getElementById('tx-amount').value));
    const kind = document.getElementById('tx-kind').value;
    if (!date || !description || !(raw > 0)) {
      msg.textContent = 'Fill in a date, a description and an amount above zero.';
      return;
    }
    const amount = kind === 'income' ? raw : -raw;
    const cat = kind === 'income' ? 'income' : category;
    let note;
    if (id) {
      updateTransaction(Number(id), { date, description, category: cat, amount });
      note = `Updated “${description}” — ${money(amount)}.`;
    } else {
      addTransaction({ date, description, category: cat, amount });
      note = `Added “${description}” — ${money(amount)}.`;
    }
    render();
    document.getElementById('tx-msg').textContent = note;
  });

  document.getElementById('tx-cancel').addEventListener('click', () => {
    form.reset();
    document.getElementById('tx-date').value = '2026-11-27';
    document.getElementById('tx-id').value = '';
    document.getElementById('form-title').textContent = 'Add a transaction';
    document.getElementById('tx-submit').textContent = 'Add transaction';
    document.getElementById('tx-cancel').hidden = true;
    msg.textContent = '';
  });

  table.addEventListener('click', (event) => {
    const editBtn = event.target.closest('[data-edit]');
    const delBtn = event.target.closest('[data-del]');
    if (editBtn) {
      const row = state.transactions.find((t) => t.id === Number(editBtn.dataset.edit));
      if (!row) return;
      document.getElementById('tx-id').value = String(row.id);
      document.getElementById('tx-date').value = row.date;
      document.getElementById('tx-desc').value = row.description;
      document.getElementById('tx-cat').value = row.category === 'income' ? 'groceries' : row.category;
      document.getElementById('tx-amount').value = String(Math.abs(row.amount));
      document.getElementById('tx-kind').value = row.amount >= 0 ? 'income' : 'expense';
      document.getElementById('form-title').textContent = `Edit “${row.description}”`;
      document.getElementById('tx-submit').textContent = 'Save changes';
      document.getElementById('tx-cancel').hidden = false;
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (delBtn) {
      const row = state.transactions.find((t) => t.id === Number(delBtn.dataset.del));
      deleteTransaction(Number(delBtn.dataset.del));
      render();
      if (row) document.getElementById('tx-msg').textContent = `Deleted “${row.description}”.`;
    }
  });
}

// --- Goals and bills: buttons that change the state and re-render ---

function wireButtons() {
  app.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = addToGoal(btn.dataset.goal, Number(btn.dataset.add));
      if (goal) render();
    });
  });
  app.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      markBillPaid(btn.dataset.pay);
      render();
    });
  });
}

function render() {
  window.__shotReady = false;
  const route = ROUTES.find((r) => r.match.test(location.hash || '#/'));
  document.title = route ? route.title : 'Not found | NestEgg';
  app.innerHTML = route ? route.view() : missingView();
  setActiveNav();
  wireTransactions();
  wireButtons();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
