import { initNav } from "./nav.js";
import { getAllRecipes } from "./data.js";
import { featuredCard, card } from "./card.js";
import { getFavorites, toggleFavorite } from "./storage.js";
import { openRecipeModal } from "./modal.js";

initNav();

// Get all recipes
const recipes = await getAllRecipes();

// ------------------ Recipe of the day feature -----------------------------
const recipeOfDay = document.getElementById('recipe-of-day');

const d = new Date();
const dayOfYear = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 86_400_000;

const todayRecipe = recipes[dayOfYear % recipes.length];

if (todayRecipe) recipeOfDay.append(featuredCard(todayRecipe));

// --------------------- Recipe Favs -----------------------------------------
const favoritesGrid = document.getElementById('favorites-grid');
const emptyMessage = document.getElementById('favorites-empty');

function renderFavorites() {
    const favorites = getFavorites();
    const favoritesRecipes = recipes.filter(recipe => favorites.includes(recipe.id));

    // Replace old cards so they don't duplicate
    favoritesGrid.replaceChildren(...favoritesRecipes.map(card));

    // Show message if there are no favorites
    emptyMessage.hidden = favoritesRecipes.length > 0;
}

renderFavorites();

// --------------------- Click handling (event delegation) --------------------
document.querySelector('main').addEventListener('click', (event) => {
    const viewButton = event.target.closest('[data-id]');
    if (viewButton) {
        const recipe = recipes.find(r => r.id === viewButton.dataset.id);
        if (recipe) openRecipeModal(recipe);
        return;
    }

    const favButton = event.target.closest('[data-fav]');
    if (!favButton) return;

    const id = favButton.dataset.fav;
    const isNowFav = toggleFavorite(id);

    document.querySelectorAll(`[data-fav="${id}"]`).forEach(btn => {
        btn.setAttribute('aria-pressed', isNowFav);
    });

    renderFavorites();
});