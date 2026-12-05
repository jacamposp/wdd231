import { isFavorite } from "./storage.js";

export function card(recipe) {
    const article = document.createElement('article');
    article.className = 'card';

    article.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.name}" width="400" height="300" loading="lazy">
    ${favButton(recipe)}
    <div class="card-body">
      <h3>${recipe.name}</h3>
      <p>${recipe.category} · ${recipe.origin}</p>
      <button class="button" data-id="${recipe.id}">View Recipe</button>
    </div>
  `;

    return article;
}

export function featuredCard(recipe) {
    const article = document.createElement('article');
    article.className = 'featured';

    article.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.name}" width="480" height="360" loading="lazy">
    ${favButton(recipe)}
    <div class="featured-body">
      <p class="featured-tag">${recipe.category} · ${recipe.origin}</p>
      <h3>${recipe.name}</h3>
      <p>${recipe.description}</p>
      <ul class="featured-meta">
        ${recipe.prepTime ? `<li>${recipe.prepTime} min</li>` : ''}
        <li>${recipe.ingredients.length} ingredients</li>
        <li>${recipe.instructions.length} steps</li>
      </ul>
      <button class="button" data-id="${recipe.id}">View Recipe</button>
    </div>
  `;

    return article;
}

function favButton(recipe) {
    const fav = isFavorite(recipe.id);
    return `
    <button class="fav-button" data-fav="${recipe.id}" aria-pressed="${fav}"
            aria-label="Save ${recipe.name} to favorites">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/>
      </svg>
    </button>
  `;
}