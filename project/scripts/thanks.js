import { initNav } from './nav.js';

initNav();

const params = new URLSearchParams(window.location.search);
const summary = document.getElementById('submission-summary');

// Fields to show
const fields = [
  ['cookName', 'Shared by'],
  ['email', 'Email'],
  ['recipeName', 'Recipe'],
  ['origin', 'Origin'],
  ['category', 'Category'],
  ['prepTime', 'Prep time'],
  ['servings', 'Servings'],
  ['vegetarian', 'Vegetarian'],
  ['ingredients', 'Ingredients'],
  ['instructions', 'Instructions'],
  ['story', 'Story'],
  ['timestamp', 'Sent on'],
];

function formatValue(key, value) {
  if (key === 'prepTime') return `${value} minutes`;
  if (key === 'vegetarian') return value === 'yes' ? 'Yes' : 'No';
  if (key === 'timestamp') {
    return new Date(value).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' });
  }
  return value;
}

if (!params.has('recipeName')) {
  document.getElementById('thanks-title').textContent = 'No recipe found';
  document.getElementById('thanks-message').textContent =
    'It looks like you reached this page without sending the form.';
  document.getElementById('summary-title').hidden = true;
} else {
  fields.forEach(([key, label]) => {
    const raw = params.get(key)?.trim();
    // The checkbox is not sent when unchecked
    const value = key === 'vegetarian' ? (raw ?? 'no') : raw;
    if (!value) return;

    const term = document.createElement('dt');
    term.textContent = label;

    const detail = document.createElement('dd');

    detail.textContent = formatValue(key, value);

    summary.append(term, detail);
  });
}
