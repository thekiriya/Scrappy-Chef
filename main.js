/* 
   keeps submit button above footer
*/

const submitBtn = document.querySelector(".submit-btn");
const siteFooter = document.querySelector(".site-footer");

if (submitBtn && siteFooter) {
  const MARGIN = 24; // gap from viewport bottom / footer top

  function positionSubmitBtn() {
    // Mobile: CSS sets position: static — bail out
    if (getComputedStyle(submitBtn).position !== "fixed") {
      submitBtn.style.bottom = "";
      return;
    }

    const viewportHeight = window.innerHeight;
    const footerTop = siteFooter.getBoundingClientRect().top;

    if (footerTop >= viewportHeight) {
      // Footer not in view — sit 24px from the bottom of the screen
      submitBtn.style.bottom = `${MARGIN}px`;
    } else {
      // Footer is visible — sit 24px above the footer's top edge
      const distanceFromViewportBottom = viewportHeight - footerTop;
      submitBtn.style.bottom = `${distanceFromViewportBottom + MARGIN}px`;
    }
  }

  window.addEventListener("scroll", positionSubmitBtn, { passive: true });
  window.addEventListener("resize", positionSubmitBtn);
  positionSubmitBtn(); // run once on load
}