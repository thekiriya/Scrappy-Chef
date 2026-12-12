/* 
    SIDEBAR
 */

const sidebar = document.querySelector("#recipe-sidebar");
const toggleBtn = document.querySelector("#sidebar-toggle");
const closeBtn = document.querySelector("#sidebar-close");
const overlay = document.querySelector("#sidebar-overlay");
const searchInput = document.querySelector("#recipe-search");
const noResults = document.querySelector("#no-results");
const recipeButtons = document.querySelectorAll(".recipe-btn");
const categories = document.querySelectorAll(".recipe-category");

/*- Open / close*/

function openSidebar() {
  sidebar.classList.add("is-open");
  sidebar.inert = false;              // allow clicks + keyboard inside
  overlay.hidden = false;
  toggleBtn.setAttribute("aria-expanded", "true");
  document.body.classList.add("sidebar-open");  // lock page scroll
  searchInput.focus();
}

function closeSidebar() {
  sidebar.classList.remove("is-open");
  sidebar.inert = true;               // block clicks + keyboard inside
  overlay.hidden = true;
  toggleBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("sidebar-open");
  toggleBtn.focus();                  // return focus where it came from
}

toggleBtn.addEventListener("click", () => {
  if (sidebar.classList.contains("is-open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeBtn.addEventListener("click", closeSidebar);

// Click the dark overlay to close
overlay.addEventListener("click", closeSidebar);

// Press Escape to close
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    closeSidebar();
  }
});

/* --- Toggle ingredient buttons - */

recipeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isPressed = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isPressed));
  });
});

/*  Search filter */

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let totalVisible = 0;

  categories.forEach((category) => {
    let visibleInCategory = 0;

    category.querySelectorAll(".recipe-btn").forEach((button) => {
      const matches = button.textContent.toLowerCase().includes(query);
      button.hidden = !matches;              // hide non-matching buttons
      if (matches) visibleInCategory++;
    });

    // Hide the whole category if nothing inside it matches
    category.hidden = visibleInCategory === 0;
    totalVisible += visibleInCategory;
  });

  // Show "no results" only when everything is hidden
  noResults.hidden = totalVisible !== 0;
});



///api listener// 



const submitBtn = document.querySelector(".submit-btn"); // your existing Submit button

submitBtn.addEventListener("click", (event) => {
  event.preventDefault(); // stops  form from  submitting

//grabs all selected ingredient buttons
  const selectedIngredients = [];
  document.querySelectorAll(".recipe-btn[aria-pressed='true']").forEach((btn) => {
    selectedIngredients.push(btn.textContent.trim());
  });

  // checks filters of dietary restrictions
  const checkedDiets = [];
  document.querySelectorAll(".dietary input[type='checkbox']:checked").forEach((box) => {
    checkedDiets.push(box.value); // values are already "vegan", "gluten-free", etc.
  });

  // saves to localStorage
  localStorage.setItem("scrappyIngredients", JSON.stringify(selectedIngredients));
  localStorage.setItem("scrappyDiets", JSON.stringify(checkedDiets));

  //redirects to recipes page
  window.location.href = "recipes.html";
});