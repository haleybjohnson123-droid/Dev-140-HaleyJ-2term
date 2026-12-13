// Mobile navigation toggle.
// On small screens the nav is hidden until the Menu button is pressed.
// The button uses aria-expanded so screen readers know whether the menu is open.
// Escape closes the menu and returns focus to the button.

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

function setMenu(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  mainNav.classList.toggle("is-open", open);
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
    setMenu(false);
    navToggle.focus();
  }
});
