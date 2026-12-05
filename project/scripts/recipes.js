import { initNav } from "./nav.js";
import { getAllRecipes } from "./data.js";
import { card } from "./card.js";
import { openRecipeModal } from './modal.js';
import { toggleFavorite } from './storage.js';

initNav();

const recipesGrid = document.getElementById('recipes-grid');
const originFilter = document.getElementById('origin-filter');
const categoryFilter = document.getElementById('category-filter');
const resultsCount = document.getElementById('results-count');

const recipes = await getAllRecipes()

function getCategories() {
    const categories = new Set(recipes.map(r => r.category).sort())

    categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.append(option)
    })
}

getCategories();


function renderRecipes() {
    const origin = originFilter.value;
    const category = categoryFilter.value;

    const filtered = recipes.filter(recipe => {
        const isTico = recipe.origin === 'Costa Rica';

        const matchesOrigin =
            origin === 'all' ||
            (origin === 'tico' && isTico) ||
            (origin === 'world' && !isTico);

        const matchesCategory = category === 'all' || recipe.category === category;

        return matchesOrigin && matchesCategory;
    });

    recipesGrid.replaceChildren(...filtered.map(card));

    resultsCount.textContent = filtered.length === 1
        ? '1 recipe'
        : `${filtered.length} recipes`;
}

originFilter.addEventListener('change', renderRecipes);
categoryFilter.addEventListener('change', renderRecipes);

document.querySelector('main').addEventListener('click', (event) => {
    const viewButton = event.target.closest('[data-id]');
    if (viewButton) {
        const recipe = recipes.find(r => r.id === viewButton.dataset.id);
        if (recipe) openRecipeModal(recipe);
        return;
    }

    const favButton = event.target.closest('[data-fav]');
    if (!favButton) return;

    const isNowFav = toggleFavorite(favButton.dataset.fav);
    favButton.setAttribute('aria-pressed', isNowFav);
});

renderRecipes();

