import { initNav } from './nav.js';

initNav();

const form = document.querySelector('.recipe-form');
const nameInput = document.getElementById('cook-name');
const emailInput = document.getElementById('email');
const timestamp = document.getElementById('timestamp');

// Remember the cook's name and email for next time
const COOK_KEY = 'sabor-cook';

try {
  const saved = JSON.parse(localStorage.getItem(COOK_KEY));
  if (saved) {
    nameInput.value = saved.name ?? '';
    emailInput.value = saved.email ?? '';
  }
} catch {
  localStorage.removeItem(COOK_KEY);
}

form.addEventListener('submit', () => {
  timestamp.value = new Date().toISOString();
  localStorage.setItem(COOK_KEY, JSON.stringify({
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
  }));
});
