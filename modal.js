import { oauthLogin, handleAuthCallback, getUser } from "https://esm.sh/@netlify/identity@2.0.1";
// Process OAuth redirect, email confirmation, etc.
// MUST run on page load.
const authResult = await handleAuthCallback();

if (authResult) {
  console.log("Auth callback processed:", authResult.type, authResult.user?.email);
}

const currentUser = await getUser();
if (currentUser) {
  console.log("Logged in as:", currentUser.email);
}

/* =========================================
   SCRAPPY CHEF - LOGIN MODAL
========================================= */

console.log("Scrappy Chef JavaScript connected!");

/* =========================================
   GET HTML ELEMENTS
========================================= */

const loginModal = document.querySelector("#login-modal");
const openModalButton = document.querySelector("#open-login");
const closeModalButton = document.querySelector("#close-modal");
const guestButton = document.querySelector("#continue-guest");
const loginForm = document.querySelector("#login-form");
const loginSubmitButton = loginForm.querySelector('button[type="submit"]');

const ingredientsForm = document.querySelector(".ingredients-form");
const userGreeting = document.querySelector("#user-greeting");

const fridgeDoor = document.querySelector(".login-fridge-door");
const doorInside = document.querySelector(".door-inside");

// Login content on the refrigerator door
const loginContent = [
  document.querySelector(".fridge-logo"),
  document.querySelector("#login-title"),
  loginForm,
  closeModalButton,
  guestButton
].filter(Boolean);

/* =========================================
   GREETING
========================================= */

if (currentUser && userGreeting) {
  userGreeting.textContent = `Welcome back, ${currentUser.email}!`;
} else if (userGreeting) {
  userGreeting.textContent = "Welcome, guest!";
}

/* =========================================
   MODAL STATE
========================================= */

let isClosing = false;

/* =========================================
   RESET LOGIN CONTENT
========================================= */

function showLoginContent() {
  loginContent.forEach((element) => {
    element.style.opacity = "1";
    element.style.pointerEvents = "auto";
  });

  doorInside.style.opacity = "0";
}

/* =========================================
   OPEN LOGIN MODAL
========================================= */

function openModal() {
  fridgeDoor.classList.remove("opening");
  loginModal.classList.remove("leaving");
  showLoginContent();
  isClosing = false;
  closeModalButton.disabled = false;
  loginModal.hidden = false;

  ingredientsForm.inert = true;
  openModalButton.inert = true;

  // Focus the primary action
  loginSubmitButton?.focus();
}

/* =========================================
   CLOSE MODAL AND OPEN REFRIGERATOR
========================================= */

function closeModal() {
  if (isClosing || loginModal.hidden) {
    return;
  }

  isClosing = true;
  closeModalButton.disabled = true;

  loginContent.forEach((element) => {
    element.style.opacity = "0";
    element.style.pointerEvents = "none";
  });

  fridgeDoor.classList.add("opening");

  function handleDoorAnimation(event) {
    if (
      event.target !== fridgeDoor ||
      event.animationName !== "openFridge"
    ) {
      return;
    }

    fridgeDoor.removeEventListener("animationend", handleDoorAnimation);
    loginModal.classList.add("leaving");

    function handleModalAnimation(event) {
      if (
        event.target !== loginModal ||
        event.animationName !== "fadeOut"
      ) {
        return;
      }

      loginModal.removeEventListener("animationend", handleModalAnimation);

      loginModal.hidden = true;
      ingredientsForm.inert = false;
      openModalButton.inert = false;

      fridgeDoor.classList.remove("opening");
      loginModal.classList.remove("leaving");
      showLoginContent();

      closeModalButton.disabled = false;
      isClosing = false;

      const focusTarget =
        document.querySelector(".dropdown-toggle") || openModalButton;
      focusTarget?.focus();
    }

    loginModal.addEventListener("animationend", handleModalAnimation);
  }

  fridgeDoor.addEventListener("animationend", handleDoorAnimation);
}

/* =========================================
   BUTTON EVENT LISTENERS
========================================= */

closeModalButton.addEventListener("click", closeModal);
guestButton?.addEventListener("click", () => {
  closeModal();
});
openModalButton.addEventListener("click", openModal);

/* =========================================
   CLICK OUTSIDE MODAL
========================================= */

loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) {
    closeModal();
  }
});

/* =========================================
   ESCAPE KEY
========================================= */

document.addEventListener("keydown", (event) => {
  if (loginModal.hidden || isClosing) {
    return;
  }

  if (event.key === "Escape") {
    closeModal();
  }
});

/* =========================================
   KEYBOARD FOCUS MANAGEMENT
========================================= */

loginModal.addEventListener("keydown", (event) => {
  if (event.key !== "Tab" || isClosing) {
    return;
  }

  const focusableElements = loginModal.querySelectorAll(
    'button:not([disabled]), input:not([disabled]), a[href]'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) {
    return;
  }

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
});

/* =========================================
   GOOGLE OAUTH LOGIN
========================================= */

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Redirect to Google for authentication.
  // The browser navigates away — nothing after this line runs.
  oauthLogin("google");
});

/* =========================================
   FIRST-VISIT MODAL
========================================= */

const isHomePage = document.body.dataset.page === "home";
const hasVisited = localStorage.getItem("scrappyChefVisited");
const wantsLogin = window.location.hash === "#login";

if (wantsLogin) {
  history.replaceState(null, "", window.location.pathname);
  localStorage.setItem("scrappyChefVisited", "true");
  openModal();
} else if (isHomePage && !hasVisited && !currentUser) {
  localStorage.setItem("scrappyChefVisited", "true");
  openModal();
}