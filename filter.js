// Project filter.
// Each filter button shows only the cards whose data-category matches.
// aria-pressed marks the active button, and the status message is
// announced to screen readers through role="status".

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-list .card");
const filterStatus = document.querySelector("#filter-status");

function applyFilter(filter) {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const matches = filter === "all" || card.dataset.category === filter;
    card.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  });

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });

  const activeButton = document.querySelector(`.filter-button[data-filter="${filter}"]`);
  const label = filter === "all" ? "all" : activeButton.textContent;
  const noun = visibleCount === 1 ? "project" : "projects";
  filterStatus.textContent = `Showing ${label} ${noun}: ${visibleCount}.`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyFilter(button.dataset.filter);
  });
});
