// HearthLedger — sample data for the Hart family.
// The figures are a worked example: a two-income household in November 2026.
// Every total the site shows is computed from these rows, so the books always balance.

export const HOUSEHOLD = {
  name: 'The Hart Family',
  tagline: 'Two incomes, two kids, one dog, one shared pot.',
  currency: 'USD',
  month: '2026-11',
};

export const CATEGORIES = [
  { id: 'Housing', color: '#5b7c5a', label: 'Housing' },
  { id: 'Groceries', color: '#7a9e4b', label: 'Groceries' },
  { id: 'Dining', color: '#d08a3e', label: 'Eating out' },
  { id: 'Transport', color: '#4f7fa8', label: 'Transport' },
  { id: 'Utilities', color: '#8a7fb8', label: 'Utilities' },
  { id: 'Kids', color: '#c96a7b', label: 'Kids & school' },
  { id: 'Fun', color: '#c9a13b', label: 'Fun & treats' },
  { id: 'Health', color: '#4fa08a', label: 'Health' },
  { id: 'Home', color: '#a8763e', label: 'Home' },
  { id: 'Income', color: '#2e7d4f', label: 'Income' },
  { id: 'Savings', color: '#6b7f8f', label: 'Savings' },
];

export const BUDGETS = {
  Housing: 2000,
  Groceries: 900,
  Dining: 220,
  Transport: 340,
  Utilities: 360,
  Kids: 260,
  Fun: 120,
  Health: 160,
  Home: 150,
};

// Monthly totals for August and September, copied from the family's old notebook
// (October and November are computed live from the transactions below).
export const EARLIER_MONTHS = [
  { month: '2026-08', income: 6850.0, spent: 3590.4, saved: 900.0 },
  { month: '2026-09', income: 6970.0, spent: 3720.15, saved: 900.0 },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 8000, saved: 5450, note: 'Six months of rent, just in case.' },
  { id: 'holiday', name: 'Summer holiday', target: 2400, saved: 1120, note: 'Two weeks by the sea, kids included.' },
  { id: 'sofa', name: 'New sofa', target: 1200, saved: 640, note: 'The old one has survived two kids and a dog.' },
];

export const BILLS = [
  { name: 'Rent — Maple Court', amount: 1850, due: '2026-12-01', auto: true },
  { name: 'Internet', amount: 65, due: '2026-12-02', auto: true },
  { name: 'Car insurance', amount: 148, due: '2026-12-15', auto: true },
  { name: 'Swimming lessons', amount: 85, due: '2026-12-05', auto: false },
  { name: 'Phones (2 lines)', amount: 112, due: '2026-12-14', auto: true },
];

// amount > 0 is money in, amount < 0 is money out.
export const TRANSACTIONS = [
  // ---- October 2026 ----
  { id: 't-oct-01', date: '2026-10-01', desc: 'Rent — Maple Court', cat: 'Housing', amount: -1850.0, method: 'Direct debit' },
  { id: 't-oct-02', date: '2026-10-01', desc: 'Maya salary — Northwind Clinic', cat: 'Income', amount: 4200.0, method: 'Bank transfer' },
  { id: 't-oct-03', date: '2026-10-01', desc: 'Daniel salary — Ferry & Sons', cat: 'Income', amount: 2650.0, method: 'Bank transfer' },
  { id: 't-oct-04', date: '2026-10-03', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -152.1, method: 'Debit card' },
  { id: 't-oct-05', date: '2026-10-05', desc: 'Fuel — Shell', cat: 'Transport', amount: -44.0, method: 'Debit card' },
  { id: 't-oct-06', date: '2026-10-07', desc: 'GreenMart top-up', cat: 'Groceries', amount: -88.4, method: 'Debit card' },
  { id: 't-oct-07', date: '2026-10-08', desc: 'Electric bill', cat: 'Utilities', amount: -118.6, method: 'Direct debit' },
  { id: 't-oct-08', date: '2026-10-08', desc: 'Water bill', cat: 'Utilities', amount: -45.2, method: 'Direct debit' },
  { id: 't-oct-09', date: '2026-10-10', desc: 'Lunch — Bella Italia', cat: 'Dining', amount: -41.2, method: 'Debit card' },
  { id: 't-oct-10', date: '2026-10-12', desc: 'Internet', cat: 'Utilities', amount: -65.0, method: 'Direct debit' },
  { id: 't-oct-11', date: '2026-10-12', desc: 'Phones (2 lines)', cat: 'Utilities', amount: -112.0, method: 'Direct debit' },
  { id: 't-oct-12', date: '2026-10-14', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -119.75, method: 'Debit card' },
  { id: 't-oct-13', date: '2026-10-16', desc: 'School trip — science museum', cat: 'Kids', amount: -72.0, method: 'Cash' },
  { id: 't-oct-14', date: '2026-10-18', desc: 'Fuel — Shell', cat: 'Transport', amount: -39.8, method: 'Debit card' },
  { id: 't-oct-15', date: '2026-10-20', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -94.3, method: 'Debit card' },
  { id: 't-oct-16', date: '2026-10-21', desc: 'Prescription & vitamins', cat: 'Health', amount: -62.5, method: 'Debit card' },
  { id: 't-oct-17', date: '2026-10-23', desc: 'Takeaway — Golden Wok', cat: 'Dining', amount: -31.4, method: 'Debit card' },
  { id: 't-oct-18', date: '2026-10-25', desc: 'Car insurance', cat: 'Transport', amount: -148.0, method: 'Direct debit' },
  { id: 't-oct-19', date: '2026-10-27', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -105.6, method: 'Debit card' },
  { id: 't-oct-20', date: '2026-10-28', desc: 'Concert tickets — local hall', cat: 'Fun', amount: -48.0, method: 'Debit card' },
  { id: 't-oct-21', date: '2026-10-29', desc: 'Fuel — Shell', cat: 'Transport', amount: -40.1, method: 'Debit card' },
  { id: 't-oct-22', date: '2026-10-30', desc: 'Curtains — HomeBase', cat: 'Home', amount: -68.9, method: 'Debit card' },
  { id: 't-oct-23', date: '2026-10-31', desc: 'Transfer to savings', cat: 'Savings', amount: -900.0, method: 'Bank transfer' },
  // ---- November 2026 ----
  { id: 't-nov-01', date: '2026-11-01', desc: 'Rent — Maple Court', cat: 'Housing', amount: -1850.0, method: 'Direct debit' },
  { id: 't-nov-02', date: '2026-11-01', desc: 'Maya salary — Northwind Clinic', cat: 'Income', amount: 4200.0, method: 'Bank transfer' },
  { id: 't-nov-03', date: '2026-11-01', desc: 'Daniel salary — Ferry & Sons', cat: 'Income', amount: 2650.0, method: 'Bank transfer' },
  { id: 't-nov-04', date: '2026-11-02', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -148.2, method: 'Debit card' },
  { id: 't-nov-05', date: '2026-11-02', desc: 'Internet', cat: 'Utilities', amount: -65.0, method: 'Direct debit' },
  { id: 't-nov-06', date: '2026-11-03', desc: 'Fuel — Shell', cat: 'Transport', amount: -42.5, method: 'Debit card' },
  { id: 't-nov-07', date: '2026-11-03', desc: 'School lunch money', cat: 'Kids', amount: -60.0, method: 'Cash' },
  { id: 't-nov-08', date: '2026-11-04', desc: 'Pharmacy', cat: 'Health', amount: -28.4, method: 'Debit card' },
  { id: 't-nov-09', date: '2026-11-05', desc: 'Takeaway — Thai Orchid', cat: 'Dining', amount: -34.8, method: 'Debit card' },
  { id: 't-nov-10', date: '2026-11-06', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -96.75, method: 'Debit card' },
  { id: 't-nov-11', date: '2026-11-07', desc: 'Swimming lessons — both kids', cat: 'Kids', amount: -85.0, method: 'Direct debit' },
  { id: 't-nov-12', date: '2026-11-07', desc: 'Cinema — Saturday film', cat: 'Fun', amount: -26.0, method: 'Debit card' },
  { id: 't-nov-13', date: '2026-11-08', desc: 'Electric bill', cat: 'Utilities', amount: -132.4, method: 'Direct debit' },
  { id: 't-nov-14', date: '2026-11-09', desc: 'Water bill', cat: 'Utilities', amount: -48.1, method: 'Direct debit' },
  { id: 't-nov-15', date: '2026-11-10', desc: 'Fuel — Shell', cat: 'Transport', amount: -38.9, method: 'Debit card' },
  { id: 't-nov-16', date: '2026-11-11', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -121.4, method: 'Debit card' },
  { id: 't-nov-17', date: '2026-11-12', desc: 'Dentist checkup — Maya', cat: 'Health', amount: -45.0, method: 'Debit card' },
  { id: 't-nov-18', date: '2026-11-13', desc: 'Lunch with friends', cat: 'Dining', amount: -22.5, method: 'Debit card' },
  { id: 't-nov-19', date: '2026-11-14', desc: 'Phones (2 lines)', cat: 'Utilities', amount: -112.0, method: 'Direct debit' },
  { id: 't-nov-20', date: '2026-11-15', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -88.3, method: 'Debit card' },
  { id: 't-nov-21', date: '2026-11-15', desc: 'Car insurance', cat: 'Transport', amount: -148.0, method: 'Direct debit' },
  { id: 't-nov-22', date: '2026-11-16', desc: 'School shoes — Leo', cat: 'Kids', amount: -54.99, method: 'Debit card' },
  { id: 't-nov-23', date: '2026-11-17', desc: 'Coffee & cake — Corner Cafe', cat: 'Dining', amount: -18.4, method: 'Debit card' },
  { id: 't-nov-24', date: '2026-11-18', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -104.6, method: 'Debit card' },
  { id: 't-nov-25', date: '2026-11-19', desc: 'Bus passes — both kids', cat: 'Transport', amount: -64.0, method: 'Cash' },
  { id: 't-nov-26', date: '2026-11-20', desc: 'Takeaway pizza — Friday night', cat: 'Dining', amount: -29.5, method: 'Debit card' },
  { id: 't-nov-27', date: '2026-11-21', desc: 'Hardware store — shelf brackets', cat: 'Home', amount: -42.8, method: 'Debit card' },
  { id: 't-nov-28', date: '2026-11-22', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -97.25, method: 'Debit card' },
  { id: 't-nov-29', date: '2026-11-22', desc: 'Streaming — films & shows', cat: 'Fun', amount: -15.99, method: 'Direct debit' },
  { id: 't-nov-30', date: '2026-11-23', desc: 'Gym — Maya', cat: 'Health', amount: -32.0, method: 'Direct debit' },
  { id: 't-nov-31', date: '2026-11-24', desc: 'Fuel — Shell', cat: 'Transport', amount: -41.2, method: 'Debit card' },
  { id: 't-nov-32', date: '2026-11-25', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -110.85, method: 'Debit card' },
  { id: 't-nov-33', date: '2026-11-25', desc: 'Bookshop — bedtime stories', cat: 'Fun', amount: -21.99, method: 'Debit card' },
  { id: 't-nov-34', date: '2026-11-26', desc: 'Dinner out — anniversary', cat: 'Dining', amount: -58.4, method: 'Debit card' },
  { id: 't-nov-35', date: '2026-11-27', desc: 'Transfer to savings', cat: 'Savings', amount: -900.0, method: 'Bank transfer' },
  { id: 't-nov-36', date: '2026-11-28', desc: 'Savings interest', cat: 'Income', amount: 12.4, method: 'Bank transfer' },
  { id: 't-nov-37', date: '2026-11-28', desc: 'Refund — returned kettle', cat: 'Income', amount: 38.0, method: 'Debit card' },
  { id: 't-nov-38', date: '2026-11-29', desc: 'Farmers market', cat: 'Groceries', amount: -36.5, method: 'Cash' },
  { id: 't-nov-39', date: '2026-11-30', desc: 'GreenMart weekly shop', cat: 'Groceries', amount: -79.9, method: 'Debit card' },
];

export function money(n) {
  const sign = n < 0 ? '−' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function monthLabel(key) {
  const [y, m] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function shortDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}
