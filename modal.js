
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

const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");

const ingredientsForm = document.querySelector(".ingredients-form");
const userGreeting = document.querySelector("#user-greeting");

const fridgeDoor = document.querySelector(".login-fridge-door");
const doorInside = document.querySelector(".door-inside");

// Login content on the refrigerator door
const loginContent = [
  document.querySelector(".fridge-logo"),
  document.querySelector("#login-title"),
  loginForm,
  closeModalButton
];

/* =========================================
   LOCAL STORAGE
========================================= */

// Retrieve previously saved email
const savedEmail = localStorage.getItem("scrappyChefEmail");

// Display a greeting for returning users
if (savedEmail && userGreeting) {
  userGreeting.textContent = "Welcome back to Scrappy Chef!";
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
  // Reset refrigerator animation
  fridgeDoor.classList.remove("opening");
  loginModal.classList.remove("leaving");

  // Restore login content
  showLoginContent();

  // Reset modal state
  isClosing = false;

  // Enable buttons
  closeModalButton.disabled = false;
  emailInput.disabled = false;

  // Show modal
  loginModal.hidden = false;

  // Prevent interaction with the background
  ingredientsForm.inert = true;
  openModalButton.inert = true;

  // Move keyboard focus to email input
  emailInput.focus();
}

/* =========================================
   CLOSE MODAL AND OPEN REFRIGERATOR
========================================= */

function closeModal() {
  // Prevent multiple clicks
  if (isClosing || loginModal.hidden) {
    return;
  }

  isClosing = true;

  // Disable controls during animation
  closeModalButton.disabled = true;
  emailInput.disabled = true;

  // Hide login content from the refrigerator door
  loginContent.forEach((element) => {
    element.style.opacity = "0";
    element.style.pointerEvents = "none";
  });

  // Start refrigerator door animation
  fridgeDoor.classList.add("opening");

  // Wait for the main door animation to finish
  function handleDoorAnimation(event) {
    if (
      event.target !== fridgeDoor ||
      event.animationName !== "openFridge"
    ) {
      return;
    }

    fridgeDoor.removeEventListener(
      "animationend",
      handleDoorAnimation
    );

    // Fade away the modal
    loginModal.classList.add("leaving");

    // Wait for modal fade animation
    function handleModalAnimation(event) {
      if (
        event.target !== loginModal ||
        event.animationName !== "fadeOut"
      ) {
        return;
      }

      loginModal.removeEventListener(
        "animationend",
        handleModalAnimation
      );

      // Hide modal
      loginModal.hidden = true;

      // Restore background interaction
      ingredientsForm.inert = false;
      openModalButton.inert = false;

      // Reset animations
      fridgeDoor.classList.remove("opening");
      loginModal.classList.remove("leaving");

      // Reset login content
      showLoginContent();

      // Re-enable controls
      closeModalButton.disabled = false;
      emailInput.disabled = false;

      // Allow modal to open again
      isClosing = false;

      // Return keyboard focus to Login button
  const focusTarget =
  document.querySelector(".dropdown-toggle") || openModalButton;
focusTarget?.focus();
    }

    loginModal.addEventListener(
      "animationend",
      handleModalAnimation
    );
  }

  fridgeDoor.addEventListener(
    "animationend",
    handleDoorAnimation
  );
}

/* =========================================
   BUTTON EVENT LISTENERS
========================================= */

// Close modal using X
closeModalButton.addEventListener("click", closeModal);

// Reopen modal using Login button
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
    'button:not([disabled]), input:not([disabled])'
  );

  const firstElement = focusableElements[0];
  const lastElement =
    focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) {
    return;
  }

  // Shift + Tab from first element
  if (
    event.shiftKey &&
    document.activeElement === firstElement
  ) {
    event.preventDefault();
    lastElement.focus();
  }

  // Tab from last element
  else if (
    !event.shiftKey &&
    document.activeElement === lastElement
  ) {
    event.preventDefault();
    firstElement.focus();
  }
});

/* =========================================
   EMAIL FORM SUBMISSION
========================================= */

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Get email address
  const email = emailInput.value.trim();

  // Validate email
  if (!email || !emailInput.validity.valid) {
    emailInput.reportValidity();
    return;
  }

  // Save email address
  localStorage.setItem("scrappyChefEmail", email);

  // Update greeting
  if (userGreeting) {
    userGreeting.textContent = "Welcome back to Scrappy Chef!";
  }

  // Clear login form
  loginForm.reset();

  // Open refrigerator
  closeModal();
});


// this boosts ux experience by not making the modal pop up each time the home page loads


const isHomePage = document.body.dataset.page === "home";
const hasVisited = localStorage.getItem("scrappyChefVisited");
const wantsLogin = window.location.hash === "#login";

if (wantsLogin) {
  // Remove #login from URL so refresh doesn't reopen the modal
  history.replaceState(null, "", window.location.pathname);
  localStorage.setItem("scrappyChefVisited", "true");
  openModal();
} else if (isHomePage && !hasVisited) {
  localStorage.setItem("scrappyChefVisited", "true");
  openModal();
}