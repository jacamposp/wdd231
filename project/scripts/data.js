const CR_URL = "data/costa-rica.json"
const MEALDB_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?f=c';

async function fetchJSON(url) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`HTTP ${response.status} – ${url}`);
    return response.json();
}

export async function getCostaRicaRecipes() {
    try {
        const meals = await fetchJSON(CR_URL)
        return meals;
    }
    catch (error) {
        console.error('Costa Rica recipes:', error);
        return []
    }
}

export async function getWorldRecipes() {
    try {
        const meals = await fetchJSON(MEALDB_URL)
        return (meals.meals ?? []).map(normalizeMeal)
    } catch (error) {
        console.error('TheMealDB:', error);
        return [];
    }
}

function normalizeMeal(meal) {
    const ingredients = Array.from({ length: 20 }, (_, i) => {
        const name = meal[`strIngredient${i + 1}`]?.trim();
        const measure = meal[`strMeasure${i + 1}`]?.trim();
        return name ? `${measure} ${name}`.trim() : null;
    }).filter(Boolean);

    const instructions = meal.strInstructions.split(/\r?\n/).filter(step => step.trim());

    return {
        id: meal.idMeal,
        name: meal.strMeal,
        category: meal.strCategory,
        origin: meal.strArea,
        image: `${meal.strMealThumb}/medium`,
        description: `A classic ${meal.strArea} ${meal.strCategory.toLowerCase()} recipe with ${ingredients.length} ingredients.`,
        ingredients,
        instructions,
    };
}

export async function getAllRecipes() {
    const [costaRica, world] = await Promise.all([
        getCostaRicaRecipes(),
        getWorldRecipes(),
    ]);
    return [...costaRica, ...world];
}