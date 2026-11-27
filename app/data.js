// NestEgg seed data: one household, one month, real figures that add up.
// The Alvarez family (Daniel, Maria, Sofia, Leo) — November 2026.
// Income $6,850.00, planned spending $3,795.00 across 11 budget categories.

export const HOUSEHOLD = {
  name: 'Alvarez Family',
  members: 'Daniel, Maria, Sofia & Leo',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
  currency: 'USD',
};

export const CATEGORIES = [
  { key: 'groceries', label: 'Groceries', color: '#2e7d5b', budget: 650 },
  { key: 'dining', label: 'Dining Out', color: '#e8a838', budget: 220 },
  { key: 'transport', label: 'Transport', color: '#4a7fb5', budget: 280 },
  { key: 'utilities', label: 'Utilities', color: '#7a5fb0', budget: 330 },
  { key: 'housing', label: 'Housing', color: '#b05a4a', budget: 1450 },
  { key: 'entertainment', label: 'Entertainment', color: '#d66a9e', budget: 150 },
  { key: 'health', label: 'Health', color: '#4aa8a0', budget: 180 },
  { key: 'clothing', label: 'Clothing', color: '#8a6d3b', budget: 120 },
  { key: 'kids', label: 'Kids', color: '#6aab4e', budget: 200 },
  { key: 'subscriptions', label: 'Subscriptions', color: '#5b7a99', budget: 65 },
  { key: 'misc', label: 'Miscellaneous', color: '#8d8d8d', budget: 150 },
];

export const INCOME_CATEGORY = { key: 'income', label: 'Income', color: '#2e7d5b' };

// Every transaction of November 2026, in date order.
// Expenses total $3,572.54; income totals $6,850.00; balance $3,277.46.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', description: 'Mortgage — First National Bank', category: 'housing', amount: -1450.0 },
  { id: 2, date: '2026-11-02', description: 'Whole Foods Market', category: 'groceries', amount: -148.2 },
  { id: 3, date: '2026-11-03', description: 'Daniel Alvarez — Salary', category: 'income', amount: 4200.0 },
  { id: 4, date: '2026-11-03', description: 'Amazon Prime', category: 'subscriptions', amount: -14.99 },
  { id: 5, date: '2026-11-04', description: 'Shell Gas Station', category: 'transport', amount: -48.2 },
  { id: 6, date: '2026-11-05', description: 'Olive Garden — family dinner', category: 'dining', amount: -86.4 },
  { id: 7, date: '2026-11-05', description: 'iCloud Storage', category: 'subscriptions', amount: -2.99 },
  { id: 8, date: '2026-11-06', description: "Trader Joe's", category: 'groceries', amount: -86.45 },
  { id: 9, date: '2026-11-06', description: 'Electric — City Power', category: 'utilities', amount: -118.4 },
  { id: 10, date: '2026-11-07', description: 'AMC Theatres', category: 'entertainment', amount: -42.0 },
  { id: 11, date: '2026-11-08', description: 'Metro Transit Pass', category: 'transport', amount: -72.0 },
  { id: 12, date: '2026-11-09', description: 'Chipotle', category: 'dining', amount: -34.2 },
  { id: 13, date: '2026-11-09', description: 'Soccer registration — City Youth League', category: 'kids', amount: -95.0 },
  { id: 14, date: '2026-11-10', description: 'CVS Pharmacy', category: 'health', amount: -28.4 },
  { id: 15, date: '2026-11-10', description: 'Costco', category: 'groceries', amount: -172.8 },
  { id: 16, date: '2026-11-11', description: "Old Navy — kids' winter jackets", category: 'clothing', amount: -84.99 },
  { id: 17, date: '2026-11-12', description: 'Internet — Spectrum', category: 'utilities', amount: -79.99 },
  { id: 18, date: '2026-11-12', description: 'Shell Gas Station', category: 'transport', amount: -52.6 },
  { id: 19, date: '2026-11-13', description: "Domino's Pizza", category: 'dining', amount: -28.95 },
  { id: 20, date: '2026-11-13', description: 'Home Depot — light bulbs', category: 'misc', amount: -38.2 },
  { id: 21, date: '2026-11-14', description: 'Whole Foods Market', category: 'groceries', amount: -94.6 },
  { id: 22, date: '2026-11-14', description: 'Netflix', category: 'entertainment', amount: -15.99 },
  { id: 23, date: '2026-11-15', description: 'Water — City Water', category: 'utilities', amount: -42.5 },
  { id: 24, date: '2026-11-15', description: 'Spotify', category: 'entertainment', amount: -11.99 },
  { id: 25, date: '2026-11-15', description: 'YouTube Premium', category: 'subscriptions', amount: -13.99 },
  { id: 26, date: '2026-11-16', description: 'Uber', category: 'transport', amount: -24.5 },
  { id: 27, date: '2026-11-16', description: 'School supplies — Target', category: 'kids', amount: -42.5 },
  { id: 28, date: '2026-11-17', description: 'Maria Alvarez — Salary', category: 'income', amount: 2650.0 },
  { id: 29, date: '2026-11-17', description: 'Dental checkup — Bright Smile Dental', category: 'health', amount: -45.0 },
  { id: 30, date: '2026-11-18', description: 'Starbucks', category: 'dining', amount: -18.6 },
  { id: 31, date: '2026-11-19', description: "Trader Joe's", category: 'groceries', amount: -67.35 },
  { id: 32, date: '2026-11-19', description: 'Audible', category: 'subscriptions', amount: -14.95 },
  { id: 33, date: '2026-11-20', description: 'Phone — T-Mobile', category: 'utilities', amount: -85.0 },
  { id: 34, date: '2026-11-20', description: 'Gift for Grandma', category: 'misc', amount: -45.0 },
  { id: 35, date: '2026-11-21', description: 'Shell Gas Station', category: 'transport', amount: -47.5 },
  { id: 36, date: '2026-11-21', description: 'AMC Theatres', category: 'entertainment', amount: -38.0 },
  { id: 37, date: '2026-11-22', description: 'Olive Garden — family dinner', category: 'dining', amount: -74.3 },
  { id: 38, date: '2026-11-22', description: 'Disney+', category: 'subscriptions', amount: -10.99 },
  { id: 39, date: '2026-11-23', description: 'CVS Pharmacy', category: 'health', amount: -23.0 },
  { id: 40, date: '2026-11-24', description: 'Corner Market', category: 'groceries', amount: -43.0 },
  { id: 41, date: '2026-11-24', description: 'Pet food — PetSmart', category: 'misc', amount: -35.0 },
  { id: 42, date: '2026-11-25', description: 'Piano lessons — Ms. Chen', category: 'kids', amount: -35.0 },
  { id: 43, date: '2026-11-25', description: 'FitLife Gym', category: 'health', amount: -35.0 },
  { id: 44, date: '2026-11-26', description: 'Board games — Target', category: 'entertainment', amount: -24.02 },
];

// Savings goals: what is saved so far against each target.
export const GOALS = [
  { id: 'emergency', name: 'Emergency Fund', note: 'Six months of essentials, kept in a high-yield savings account.', target: 10000, saved: 6400 },
  { id: 'vacation', name: 'Family Vacation — Hawaii 2027', note: 'Flights, hotel and food for four, next summer.', target: 3500, saved: 1850 },
  { id: 'car', name: 'New Car Down Payment', note: 'Replacing the 2012 sedan before it gives up.', target: 5000, saved: 2300 },
];

// Bills that repeat every month: amount, day of month, and November status.
export const BILLS = [
  { id: 'mortgage', name: 'Mortgage', payee: 'First National Bank', amount: 1450.0, day: 1, paid: true },
  { id: 'electric', name: 'Electric', payee: 'City Power', amount: 118.4, day: 12, paid: true },
  { id: 'internet', name: 'Internet', payee: 'Spectrum', amount: 79.99, day: 15, paid: true },
  { id: 'water', name: 'Water', payee: 'City Water', amount: 42.5, day: 18, paid: true },
  { id: 'phone', name: 'Phone', payee: 'T-Mobile', amount: 85.0, day: 20, paid: true },
  { id: 'gym', name: 'Gym', payee: 'FitLife', amount: 35.0, day: 25, paid: true },
  { id: 'streaming', name: 'Streaming', payee: 'Netflix', amount: 15.99, day: 28, paid: false },
  { id: 'insurance', name: 'Car Insurance', payee: 'Geico', amount: 112.0, day: 30, paid: false },
];

// Total spending per month, June to November 2026, for the trend chart.
export const TREND = [
  { month: 'Jun', spent: 3210 },
  { month: 'Jul', spent: 3480 },
  { month: 'Aug', spent: 3320 },
  { month: 'Sep', spent: 3590 },
  { month: 'Oct', spent: 3410 },
  { month: 'Nov', spent: 3573 },
];
