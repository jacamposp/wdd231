const FAVORITES_KEY = 'sabor-favs';

export function getFavorites() {
    try {
        const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

export function isFavorite(id) {
    const favorites = getFavorites()

    return favorites.includes(id)
}


export function toggleFavorite(id) {
    const favorites = getFavorites();
    const isFav = favorites.includes(id);

    const updated = isFav
        ? favorites.filter(favId => favId !== id)
        : [...favorites, id];

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));

    return !isFav;
}
