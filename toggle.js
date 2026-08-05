const overviewBtn = document.getElementById("overview-btn");
const repositoriesBtn = document.getElementById("repositories-btn");
const favoritesBtn = document.getElementById("favorite-btn");
const settingsBtn = document.getElementById("settings-btn");
const aboutBtn = document.getElementById("about-btn");
const viewAllFavoritesBtn = document.getElementById("view-all-favorites");

const searchTop = document.getElementById("search-top");
const overview = document.getElementById("bottom");
const repositoriesTop = document.getElementById("repo-page-top");
const favorites = document.getElementById("fav-page");
const settings = document.getElementById("settings-page");
const about = document.getElementById("about");

const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const menuToggle = document.getElementById("menu-toggle");
const navItems = document.querySelectorAll("#sidebar nav ul span");

function isMobileNav() {
  return window.matchMedia("(max-width: 768px)").matches;
}

function openSidebar() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.remove("hidden-element");
  sidebarOverlay.classList.add("active");
  sidebarOverlay.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
  menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
  sidebarOverlay.classList.add("hidden-element");
  sidebarOverlay.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  document.body.style.overflow = "";
}

function toggleSidebar() {
  if (sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

menuToggle.addEventListener("click", toggleSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

window.addEventListener("resize", () => {
  if (!isMobileNav()) {
    closeSidebar();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sidebar.classList.contains("open")) {
    closeSidebar();
  }
});

function navigateTo(showSection) {
  overview.classList.add("hidden-element");
  searchTop.classList.add("hidden-element");
  repositoriesTop.classList.add("hidden-element");
  favorites.classList.add("hidden-element");
  settings.classList.add("hidden-element");
  about.classList.add("hidden-element");

  showSection();

  if (isMobileNav()) {
    closeSidebar();
  }
}

overviewBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
  navigateTo(() => {
    overview.classList.remove("hidden-element");
    searchTop.classList.remove("hidden-element");
  });
});

repositoriesBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
  navigateTo(() => {
    repositoriesTop.classList.remove("hidden-element");
  });
});

viewAllFavoritesBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
  navigateTo(() => {
    favorites.classList.remove("hidden-element");
  });
});

favoritesBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
  navigateTo(() => {
    favorites.classList.remove("hidden-element");
  });
});

settingsBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
  navigateTo(() => {
    settings.classList.remove("hidden-element");
  });
});

aboutBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
  navigateTo(() => {
    about.classList.remove("hidden-element");
  });
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((nav) => nav.classList.remove("nav-active"));
    item.classList.add("nav-active");
  });
});

overviewBtn.classList.add("nav-active");

const accent = document.getElementById("accent");
console.log(accent);
const accentPurple = document.getElementById("accent-purple");
const accentBlue = document.getElementById("accent-blue");
const accentGreen = document.getElementById("accent-green");
const accentYellow = document.getElementById("accent-yellow");
const accentOrange = document.getElementById("accent-orange");
const accentRed = document.getElementById("accent-red");
const accentPink = document.getElementById("accent-pink");

document.body.classList.add(localStorage.getItem("accent"));

accentPurple.addEventListener("click", () => {
  document.body.classList.remove("blue");
  document.body.classList.remove("green");
  document.body.classList.remove("yellow");
  document.body.classList.remove("orange");
  document.body.classList.remove("red");
  document.body.classList.remove("pink");
  document.body.classList.add("purple");
  accentBlue.classList.remove("fa-circle-dot");
  accentGreen.classList.remove("fa-circle-dot");
  accentOrange.classList.remove("fa-circle-dot");
  accentPink.classList.remove("fa-circle-dot");
  accentRed.classList.remove("fa-circle-dot");
  accentYellow.classList.remove("fa-circle-dot");

  accentBlue.classList.add("fa-circle");
  accentGreen.classList.add("fa-circle");
  accentOrange.classList.add("fa-circle");
  accentPink.classList.add("fa-circle");
  accentRed.classList.add("fa-circle");
  accentYellow.classList.add("fa-circle");

  accentPurple.classList.remove("fa-circle");
  accentPurple.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "purple");
});
accentBlue.addEventListener("click", () => {
  document.body.classList.remove("purple");
  document.body.classList.remove("yellow");
  document.body.classList.remove("green");
  document.body.classList.remove("orange");
  document.body.classList.remove("red");
  document.body.classList.remove("pink");
  document.body.classList.add("blue");
  accentPurple.classList.remove("fa-circle-dot");
  accentGreen.classList.remove("fa-circle-dot");
  accentOrange.classList.remove("fa-circle-dot");
  accentPink.classList.remove("fa-circle-dot");
  accentRed.classList.remove("fa-circle-dot");
  accentYellow.classList.remove("fa-circle-dot");

  accentPurple.classList.add("fa-circle");
  accentGreen.classList.add("fa-circle");
  accentOrange.classList.add("fa-circle");
  accentPink.classList.add("fa-circle");
  accentRed.classList.add("fa-circle");
  accentYellow.classList.add("fa-circle");

  accentBlue.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "blue");
});
accentGreen.addEventListener("click", () => {
  document.body.classList.remove("blue");
  document.body.classList.remove("purple");
  document.body.classList.remove("yellow");
  document.body.classList.remove("orange");
  document.body.classList.remove("red");
  document.body.classList.remove("pink");
  document.body.classList.add("green");
  accentBlue.classList.remove("fa-circle-dot");
  accentPurple.classList.remove("fa-circle-dot");
  accentOrange.classList.remove("fa-circle-dot");
  accentPink.classList.remove("fa-circle-dot");
  accentRed.classList.remove("fa-circle-dot");
  accentYellow.classList.remove("fa-circle-dot");

  accentBlue.classList.add("fa-circle");
  accentPurple.classList.add("fa-circle");
  accentOrange.classList.add("fa-circle");
  accentPink.classList.add("fa-circle");
  accentRed.classList.add("fa-circle");
  accentYellow.classList.add("fa-circle");

  accentGreen.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "green");
});
accentYellow.addEventListener("click", () => {
  document.body.classList.remove("blue");
  document.body.classList.remove("green");
  document.body.classList.remove("purple");
  document.body.classList.remove("orange");
  document.body.classList.remove("red");
  document.body.classList.remove("pink");
  document.body.classList.add("yellow");
  accentBlue.classList.remove("fa-circle-dot");
  accentGreen.classList.remove("fa-circle-dot");
  accentOrange.classList.remove("fa-circle-dot");
  accentPink.classList.remove("fa-circle-dot");
  accentRed.classList.remove("fa-circle-dot");
  accentPurple.classList.remove("fa-circle-dot");

  accentBlue.classList.add("fa-circle");
  accentGreen.classList.add("fa-circle");
  accentOrange.classList.add("fa-circle");
  accentPink.classList.add("fa-circle");
  accentRed.classList.add("fa-circle");
  accentPurple.classList.add("fa-circle");

  accentYellow.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "yellow");
});
accentOrange.addEventListener("click", () => {
  document.body.classList.remove("blue");
  document.body.classList.remove("green");
  document.body.classList.remove("yellow");
  document.body.classList.remove("purple");
  document.body.classList.remove("red");
  document.body.classList.remove("pink");
  document.body.classList.add("orange");
  accentBlue.classList.remove("fa-circle-dot");
  accentGreen.classList.remove("fa-circle-dot");
  accentPurple.classList.remove("fa-circle-dot");
  accentPink.classList.remove("fa-circle-dot");
  accentRed.classList.remove("fa-circle-dot");
  accentYellow.classList.remove("fa-circle-dot");

  accentBlue.classList.add("fa-circle");
  accentGreen.classList.add("fa-circle");
  accentPurple.classList.add("fa-circle");
  accentPink.classList.add("fa-circle");
  accentRed.classList.add("fa-circle");
  accentYellow.classList.add("fa-circle");

  accentOrange.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "orange");
});
accentRed.addEventListener("click", () => {
  document.body.classList.remove("blue");
  document.body.classList.remove("green");
  document.body.classList.remove("yellow");
  document.body.classList.remove("orange");
  document.body.classList.remove("purple");
  document.body.classList.remove("pink");
  document.body.classList.add("red");
  accentBlue.classList.remove("fa-circle-dot");
  accentGreen.classList.remove("fa-circle-dot");
  accentOrange.classList.remove("fa-circle-dot");
  accentPink.classList.remove("fa-circle-dot");
  accentPurple.classList.remove("fa-circle-dot");
  accentYellow.classList.remove("fa-circle-dot");

  accentBlue.classList.add("fa-circle");
  accentGreen.classList.add("fa-circle");
  accentOrange.classList.add("fa-circle");
  accentPink.classList.add("fa-circle");
  accentPurple.classList.add("fa-circle");
  accentYellow.classList.add("fa-circle");

  accentRed.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "red");
});
accentPink.addEventListener("click", () => {
  document.body.classList.remove("blue");
  document.body.classList.remove("green");
  document.body.classList.remove("yellow");
  document.body.classList.remove("orange");
  document.body.classList.remove("red");
  document.body.classList.remove("purple");
  document.body.classList.add("pink");
  accentBlue.classList.remove("fa-circle-dot");
  accentGreen.classList.remove("fa-circle-dot");
  accentOrange.classList.remove("fa-circle-dot");
  accentPurple.classList.remove("fa-circle-dot");
  accentRed.classList.remove("fa-circle-dot");
  accentYellow.classList.remove("fa-circle-dot");

  accentBlue.classList.add("fa-circle");
  accentGreen.classList.add("fa-circle");
  accentOrange.classList.add("fa-circle");
  accentPurple.classList.add("fa-circle");
  accentRed.classList.add("fa-circle");
  accentYellow.classList.add("fa-circle");

  accentPink.classList.add("fa-circle-dot");

  localStorage.setItem("accent", "pink");
});
