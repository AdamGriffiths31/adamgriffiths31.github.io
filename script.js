// The project cards and stack marquee are written in index.html so the page
// works without JavaScript. This script only adds the category filters.

const CATEGORIES = ["All", "Backend", "Frontend", "Full Stack", "Algorithms"];

let activeFilter = "All";

const els = {
  filters: document.getElementById("filters"),
  cards: Array.from(document.querySelectorAll("#grid .card")),
  count: document.getElementById("count"),
  year: document.getElementById("year"),
};

// Buttons are built once and then only updated, so keyboard focus stays on
// the button the user just pressed.
function buildFilters() {
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter";
    btn.type = "button";
    btn.textContent = cat;
    btn.dataset.cat = cat;
    btn.addEventListener("click", () => {
      if (activeFilter === cat) return;
      activeFilter = cat;
      render();
    });
    els.filters.appendChild(btn);
  });
}

function renderFilters() {
  els.filters.querySelectorAll(".filter").forEach((btn) => {
    const active = btn.dataset.cat === activeFilter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderGrid() {
  let shown = 0;
  els.cards.forEach((card) => {
    const visible = activeFilter === "All" || card.dataset.cat === activeFilter;
    card.hidden = !visible;
    if (visible) shown++;
  });
  els.count.textContent =
    activeFilter === "All"
      ? shown + " Repositories"
      : shown + " / " + activeFilter;
}

function render() {
  renderFilters();
  renderGrid();
}

els.year.textContent = new Date().getFullYear();
buildFilters();
render();
