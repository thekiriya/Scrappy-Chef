// favorites.js

// Get the storage key for the current user
function getStorageKey() {
  const email = localStorage.getItem("scrappyChefEmail");

  return `scrappyChefFavorites:${email?.trim().toLowerCase() || "guest"}`;
}

// Retrieve saved favorites
export function getFavorites() {
  return JSON.parse(localStorage.getItem(getStorageKey())) || [];
}

// Save favorites to localStorage
function saveFavorites(favorites) {
  localStorage.setItem(getStorageKey(), JSON.stringify(favorites));
}

// Check if a recipe is already saved
export function isFavorite(id) {
  return getFavorites().some(
    (recipe) => String(recipe.id) === String(id)
  );
}

// Add a recipe to favorites
export function addFavorite(recipe) {
  const favorites = getFavorites();

  if (!isFavorite(recipe.id)) {
    favorites.push(recipe);
    saveFavorites(favorites);
  }
}

// Remove a recipe from favorites
export function removeFavorite(id) {
  const favorites = getFavorites().filter(
    (recipe) => String(recipe.id) !== String(id)
  );

  saveFavorites(favorites);
}

// Toggle a recipe between saved and unsaved
export function toggleFavorite(recipe) {
  if (isFavorite(recipe.id)) {
    removeFavorite(recipe.id);
    return false;
  }

  addFavorite(recipe);
  return true;
}