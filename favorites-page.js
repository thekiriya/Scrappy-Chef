// favorites-page.js
import { getFavorites, toggleFavorite } from "./favorites.js";

const listEl = document.querySelector("#favorites-list");
const emptyEl = document.querySelector("#empty-favorites");

function renderFavorites() {
  const favorites = getFavorites();

  listEl.innerHTML = "";

  if (favorites.length === 0) {
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  favorites.forEach((recipe) => {
    const card = document.createElement("article");
    card.className = "recipe-card";

    // image
    const img = document.createElement("img");
    img.src = recipe.image || "images/Chefhatlogo.png";
    img.alt = recipe.title;
    img.loading = "lazy";
    card.appendChild(img);

    // title
    const title = document.createElement("h2");
    title.textContent = recipe.title;
    card.appendChild(title);

    // meta
    const meta = document.createElement("p");
    meta.className = "recipe-meta";
    const parts = [];
    if (recipe.readyInMinutes) parts.push(`${recipe.readyInMinutes} min`);
    if (recipe.servings) parts.push(`Serves ${recipe.servings}`);
    meta.textContent = parts.join(" • ");
    card.appendChild(meta);

    // actions
    const actions = document.createElement("div");
    actions.className = "recipe-actions";

    const link = document.createElement("a");
    link.href =
      recipe.sourceUrl || `https://spoonacular.com/recipes/${recipe.id}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "btn recipe-link";
    link.textContent = "View Recipe";
    actions.appendChild(link);

    // heart button (already favorited, so ♥)
    const favoriteBtn = document.createElement("button");
    favoriteBtn.type = "button";
    favoriteBtn.className = "favorite-btn active";
    favoriteBtn.textContent = "♥";
    favoriteBtn.setAttribute("aria-pressed", "true");
    favoriteBtn.setAttribute("aria-label", "Remove from favorites");
    favoriteBtn.title = "Remove from favorites";

    favoriteBtn.addEventListener("click", () => {
      toggleFavorite(recipe);
      renderFavorites(); // re-render → card disappears, empty state may show
    });

    actions.appendChild(favoriteBtn);
    card.appendChild(actions);

    listEl.appendChild(card);
  });
}

renderFavorites();