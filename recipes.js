// recipe display page
import { isFavorite, toggleFavorite } from "./favorites.js";
const summaryEl = document.querySelector("#recipes-summary");
const loadingEl = document.querySelector("#loading");
const errorEl = document.querySelector("#error-message");
const gridEl = document.querySelector("#recipe-grid");

/* --selections from localstorage is read----- */

const ingredients = JSON.parse(localStorage.getItem("scrappyIngredients")) || [];
const diets = JSON.parse(localStorage.getItem("scrappyDiets")) || [];

/* ----what user chosses-- */

if (ingredients.length > 0) {
  summaryEl.textContent = "Using: " + ingredients.join(", ");
} else {
  summaryEl.textContent = "No ingredients selected — showing popular recipes instead.";
}

/* ---map checkbox--- */

// one diet only can be sent at a time
const dietMap = {
  vegan: "vegan",
  vegetarian: "vegetarian",
  pescatarian: "pescatarian"
};

// multiple restrictions can be chosen
const intoleranceMap = {
  "gluten-free": "gluten",
  "dairy-free": "dairy",
  "nut-free": "nut"
};

let selectedDiet = "";
for (const d of diets) {
  if (dietMap[d]) {
    selectedDiet = dietMap[d];
    break; // use the first matching diet
  }
}

const selectedIntolerances = diets
  .filter((d) => intoleranceMap[d])
  .map((d) => intoleranceMap[d])
  .join(",");

/* --proxy---- */

const params = new URLSearchParams();

// Add ingredients if any were selected
if (ingredients.length > 0) {
  params.set("includeIngredients", ingredients.join(","));
}

// Add diet filter if applicable
if (selectedDiet) {
  params.set("diet", selectedDiet);
}

//  intolerances if applicable
if (selectedIntolerances) {
  params.set("intolerances", selectedIntolerances);
}

// Always request 12 results, then sort by most used ingredients
params.set("number", "12");
params.set("sort", "max-used-ingredients");
params.set("addRecipeInformation", "true");

/* ----fetch from my proxy and not api----- */

async function loadRecipes() {
  loadingEl.hidden = false;
  errorEl.hidden = true;
  gridEl.innerHTML = "";

 try {
    const API_URL =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.protocol === "file:"
        ? "http://localhost:3000/api/recipes"
        : "/.netlify/functions/recipes";

    const response = await fetch(`${API_URL}?${params.toString()}`);
  

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(
        errData.message ||
          `Request failed with status ${response.status}`
      );
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      loadingEl.hidden = true;
      errorEl.hidden = false;
      errorEl.textContent =
        "No recipes found. Try selecting fewer ingredients or different filters.";
      return;
    }

    renderRecipes(data.results);
  } catch (error) {
    loadingEl.hidden = true;
    errorEl.hidden = false;
    errorEl.textContent =
      "Could not load recipes. Is the proxy server running? (" +
      error.message +
      ")";
  }
}

/* --build a card to hold each recipe--- */

function renderRecipes(recipes) {
  loadingEl.hidden = true;

  recipes.forEach((recipe) => {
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

    // ,meta info
    const meta = document.createElement("p");
    meta.className = "recipe-meta";
    const parts = [];
    if (recipe.readyInMinutes) parts.push(`${recipe.readyInMinutes} min`);
    if (recipe.servings) parts.push(`Serves ${recipe.servings}`);
    meta.textContent = parts.join(" • ");
    card.appendChild(meta);

    // link to recipes
    const link = document.createElement("a");
    link.href = recipe.sourceUrl || `https://spoonacular.com/recipes/${recipe.id}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "btn recipe-link";
link.textContent = "View Recipe";

// Container for recipe buttons
const actions = document.createElement("div");
actions.className = "recipe-actions";

// Create favorites button
const favoriteBtn = document.createElement("button");
favoriteBtn.type = "button";
favoriteBtn.className = "favorite-btn";

// Update the heart based on saved status
function updateFavoriteButton(saved) {
  favoriteBtn.textContent = saved ? "♥" : "♡";
  favoriteBtn.classList.toggle("active", saved);

  favoriteBtn.setAttribute("aria-pressed", String(saved));

  favoriteBtn.setAttribute(
    "aria-label",
    saved ? "Remove from favorites" : "Add to favorites"
  );

  favoriteBtn.title = saved
    ? "Remove from favorites"
    : "Add to favorites";
}

// Check if the recipe is already saved
updateFavoriteButton(isFavorite(recipe.id));

// Save or remove recipe when clicked
favoriteBtn.addEventListener("click", () => {
  const saved = toggleFavorite(recipe);
  updateFavoriteButton(saved);
});

// Add both buttons to the card
actions.appendChild(link);
actions.appendChild(favoriteBtn);
card.appendChild(actions);

gridEl.appendChild(card);
  });
}

/* --calling function----- */

loadRecipes();