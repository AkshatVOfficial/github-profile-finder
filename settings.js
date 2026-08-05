const checkboxHistory = document.getElementById("checkbox-history");
const checkboxFavorites = document.getElementById("checkbox-favorites");
const recentSearchSection = document.getElementById("recent-search-section");
const favoritesSection = document.getElementById("favorites-section");
const bottom = document.getElementById("bottom");

function switchGrid() {
  const isCompact = window.matchMedia("(max-width: 1024px)").matches;

  if (isCompact) {
    bottom.style.gridTemplateColumns = "1fr";
    return;
  }

  if (!checkboxHistory.checked && !checkboxFavorites.checked) {
    bottom.style.gridTemplateColumns = "100%";
  } else {
    bottom.style.gridTemplateColumns = "70% 30%";
  }
}

checkboxHistory.checked = JSON.parse(
  localStorage.getItem("checkboxHistory") ?? true,
);
recentSearchSection.classList.toggle(
  "hidden-element",
  !checkboxHistory.checked,
);
checkboxFavorites.checked = JSON.parse(
  localStorage.getItem("checkboxFavorites") ?? true,
);
favoritesSection.classList.toggle("hidden-element", !checkboxFavorites.checked);

checkboxHistory.addEventListener("change", () => {
  recentSearchSection.classList.toggle("hidden-element");
  if (recentSearchSection.classList.contains("hidden-element")) {
    console.log("hidden element present");
    localStorage.setItem("checkboxHistory", JSON.stringify(false));
  } else {
    console.log("hidden element not present");
    localStorage.setItem("checkboxHistory", JSON.stringify(true));
  }
  switchGrid();
});
checkboxFavorites.addEventListener("change", () => {
  favoritesSection.classList.toggle("hidden-element");
  if (favoritesSection.classList.contains("hidden-element")) {
    console.log("hidden element present");
    localStorage.setItem("checkboxFavorites", JSON.stringify(false));
  } else {
    console.log("hidden element not present");
    localStorage.setItem("checkboxFavorites", JSON.stringify(true));
  }
  switchGrid();
});
window.addEventListener("resize", switchGrid);
switchGrid();
