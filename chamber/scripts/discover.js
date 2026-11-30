import { places } from "../data/places.mjs";

// ---------- Cards ----------
const grid = document.querySelector("#discover-grid");

places.forEach((place, index) => {
    const card = document.createElement("section");
    card.classList.add("discover-card", `card${index + 1}`);

    card.innerHTML = `
    <h2>${place.name}</h2>
    <figure>
      <img src="${place.image}" alt="${place.name}" width="300" height="200" loading="lazy" />
    </figure>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button" class="learn-more">Learn more</button>
  `;

    grid.appendChild(card);
});

// ---------- Last visit message ----------
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const STORAGE_KEY = "chamber-last-visit";

const now = Date.now();
const lastVisit = Number(localStorage.getItem(STORAGE_KEY));
let message;

if (!lastVisit) {
    message = "Welcome! Let us know if you have any questions.";
} else {
    const diff = now - lastVisit;

    if (diff < MS_PER_DAY) {
        message = "Back so soon! Awesome!";
    } else {
        const days = Math.floor(diff / MS_PER_DAY);
        message = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    }
}

localStorage.setItem(STORAGE_KEY, now);

const visitBox = document.querySelector("#visit-message");
document.querySelector("#visit-text").textContent = message;
visitBox.hidden = false;

document.querySelector("#close-visit").addEventListener("click", () => {
    visitBox.hidden = true;
});