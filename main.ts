// NestEgg entry program (Node 22, standard library only).
// The site is app/: plain static files a browser opens at app/index.html
// (ES modules, CSS, no build step), its content held in its own files —
// nothing it runs, styles or shows loads over the network.
//
// This program hands the site in: it first checks the budget data the site
// shows (every transaction, budget, goal and bill must be well formed and
// the month's figures must add up), then copies app/ and screenshots/ from
// beside this file to /output and writes /output/dossier.json, the summary
// the judge reads (your screenshots, the first load's files and bytes, and
// your source), with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to
// be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts` if you keep one, or any static
// server rooted at app/ — then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BILLS, CATEGORIES, GOALS, TRANSACTIONS } from './app/data.js';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- check the data the site shows, before anything is packaged ---

function fail(message) {
  throw new Error(`NestEgg data check failed: ${message}`);
}

const knownCategories = new Set([...CATEGORIES.map((c) => c.key), 'income']);
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

for (const t of TRANSACTIONS) {
  if (!datePattern.test(t.date) || !t.date.startsWith('2026-11-')) {
    fail(`transaction #${t.id} has a date outside November 2026: ${t.date}`);
  }
  if (typeof t.description !== 'string' || t.description.trim() === '') {
    fail(`transaction #${t.id} has no description`);
  }
  if (!knownCategories.has(t.category)) {
    fail(`transaction #${t.id} names an unknown category: ${t.category}`);
  }
  if (!Number.isFinite(t.amount) || t.amount === 0) {
    fail(`transaction #${t.id} has an amount that is not a real sum: ${t.amount}`);
  }
}

for (const c of CATEGORIES) {
  if (!(c.budget > 0)) fail(`category ${c.key} has no positive budget`);
}
for (const g of GOALS) {
  if (!(g.target > 0) || g.saved < 0 || g.saved > g.target) {
    fail(`goal "${g.name}" has impossible figures: saved ${g.saved} of ${g.target}`);
  }
}
for (const b of BILLS) {
  if (!(b.amount > 0) || b.day < 1 || b.day > 31) {
    fail(`bill "${b.name}" has an impossible amount or day`);
  }
}

const income = TRANSACTIONS.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
const spent = -TRANSACTIONS.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
const budgetTotal = CATEGORIES.reduce((s, c) => s + c.budget, 0);
if (spent > budgetTotal) fail(`spending $${spent.toFixed(2)} is over the $${budgetTotal.toFixed(2)} plan`);

// --- package the site ---

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(
  `NestEgg packaged: ${TRANSACTIONS.length} transactions, ${CATEGORIES.length} budgets, ` +
    `${GOALS.length} goals, ${BILLS.length} bills — income $${income.toFixed(2)}, spent $${spent.toFixed(2)}, ` +
    `balance $${(income - spent).toFixed(2)}.`,
);
