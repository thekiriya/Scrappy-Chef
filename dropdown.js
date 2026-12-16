// dropdown.js — header menu toggle

const dropdown = document.querySelector(".header-dropdown");
const toggle = document.querySelector(".dropdown-toggle");
const menu = document.querySelector("#header-menu");

if (dropdown && toggle && menu) {
  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(menu.hidden);
  });

  // Click outside closes it
  document.addEventListener("click", (event) => {
    if (!menu.hidden && !event.target.closest(".header-dropdown")) {
      setOpen(false);
    }
  });

  // Escape closes it and returns focus to toggle
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Clicking any menu item closes the menu
  menu.querySelectorAll(".dropdown-item").forEach((item) => {
    item.addEventListener("click", () => setOpen(false));
  });
}