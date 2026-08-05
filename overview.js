const loadingScreen = document.getElementById("loading-screen");

const searchUser = document.getElementById("search-user");
const searchBtn = document.getElementById("search-btn");

const overviewLeftTop = document.getElementById("left-top");
const repositories = document.getElementById("repo-page");
const topRepositories = document.getElementById("all-repositories");

let favProfiles = JSON.parse(localStorage.getItem("favProfiles")) || [];
let recentProfiles = JSON.parse(localStorage.getItem("recentProfiles")) || [];

const recentSearch = document.getElementById("recent-search");
const recentFavorites = document.getElementById("favorites");

const favoriteList = document.getElementById("favorite-list");

const clearSearchHistoryBtn = document.getElementById("clear-search-history");
const clearFavoritesBtn = document.getElementById("clear-favorites");

function formatJoinedDate(createdAt) {
  const joinedDate = new Date(createdAt);

  if (Number.isNaN(joinedDate.getTime())) {
    return "Unknown";
  }

  return joinedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isFavorite(userName) {
  return favProfiles.some((user) => user.userName === userName);
}

function saveFavorites() {
  localStorage.setItem("favProfiles", JSON.stringify(favProfiles));
}

function updateFavoriteButton(isSaved) {
  const addFavorite = document.getElementById("add-favorite");

  if (!addFavorite) return;

  const starIcon = addFavorite.querySelector("i");
  const buttonText = addFavorite.querySelector("span");

  addFavorite.setAttribute("aria-pressed", isSaved);
  starIcon.classList.toggle("fa-solid", isSaved);
  starIcon.classList.toggle("fa-regular", !isSaved);

  if (buttonText) {
    buttonText.textContent = isSaved ? "Saved" : "Add to favorite";
  }
}

function refreshFavorites() {
  favoriteList.innerHTML = "";
  recentFavorites.innerHTML = "";
  updateFavData();
  updateFavoriteList();
}

favoriteList.addEventListener("click", (e) => {
  if (!e.target.classList.contains("fa-trash")) return;

  const card = e.target.closest(".favorite-item");
  const username = card.dataset.username;

  const index = favProfiles.findIndex((user) => user.userName === username);

  if (index !== -1) {
    favProfiles.splice(index, 1);
  }

  saveFavorites();
  refreshFavorites();

  const addFavorite = document.getElementById("add-favorite");
  const currentUserName = addFavorite?.dataset.username;

  if (currentUserName) {
    updateFavoriteButton(isFavorite(currentUserName));
  }
});

function createElementTopRepositories(
  repoName,
  repoDescription,
  repoLanguage,
  repoStar,
) {
  topRepositories.insertAdjacentHTML(
    "beforeend",
    `<section class="repositories">
              <h3>${repoName}</h3>
              <p>${repoDescription}</p>
              <div>
                <span
                  ><i class="fa-solid fa-circle"></i>
                  <h5>${repoLanguage}</h5></span
                >
                <span
                  ><i class="fa-regular fa-star"></i>
                  <h5>${repoStar}</h5></span
                >
              </div>
            </section>`,
  );
}
function createElementAllRepositories(
  repoName,
  repoDescription,
  repoLanguage,
  repoStar,
) {
  repositories.insertAdjacentHTML(
    "beforeend",
    `<section class="repositories">
                  <h3>${repoName}</h3>
                  <p>${repoDescription}</p>
                  <div>
                    <span 
                      ><i class="fa-solid fa-circle"></i>
                      <h5>${repoLanguage}</h5></span
                    >
                    <span
                      ><i class="fa-regular fa-star"></i>
                      <h5>${repoStar}</h5></span
                    >
                  </div>
                </section>`,
  );
}
function createElementPortfolio(
  userIMG,
  user,
  userName,
  userLocation,
  userBio,
  userURL,
  userRepoCount,
  userFollwers,
  userFollowing,
  createdAt,
) {
  const favoriteSaved = isFavorite(userName);

  //   return new Promise((resolve, reject) => {
  overviewLeftTop.innerHTML = `<section id="profile-card">
            <div>
              <img
                id="user-img"
                src=${userIMG}
                alt="Profile"
              />
            </div>
            <div id="profile-card-right">
              <span><h2>${user}</h2></span>
              <span id="user-loc"
                ><h3>@${userName}</h3>
                <span style="display: flex">
                  <i class="fa-solid fa-location-dot"></i>
                  <h3>${userLocation}</h3></span
                ></span
              >
              <p id="bio">${userBio}</p>
              <div id="profile-card-bottom">
                <span
                  ><i class="fa-regular fa-building"></i>
                  <h5>GitHub</h5></span
                >
                <span
                  ><i class="fa-solid fa-link"></i
                  ><a id="github-link" href="${userURL}"
                    >${userURL}</a
                  ></span
                >
                <span
                  ><i class="fa-regular fa-calendar"></i>
                  <h5 id="date-joined">Joined ${createdAt}</h5></span
                >
              </div>
              <div id="buttons">
                <a href=${userURL}
                  ><button id="visit-github">
                    Visit GitHub
                    <i
                      class="fa-solid fa-arrow-up-right-from-square"
                    ></i></button
                ></a>

                <a id="copy-link" href=""
                  ><button>
                    <i class="fa-regular fa-copy"></i>Copy Profile Link
                  </button></a>

                  <button id="add-favorite" data-username="${userName}" aria-pressed="${favoriteSaved}">
                    <i
                      class="${favoriteSaved ? "fa-solid" : "fa-regular"} fa-star"
                      style="color: rgb(255, 200, 0)"
                    ></i
                    ><span>${favoriteSaved ? "Saved" : "Unsaved"}</span>
                  </button>
              </div>
            </div>
          </section>

          <section id="portfolio">
          <div>
            <div>
              <i class="fa-brands fa-bitbucket"></i>
              <span>
                <h2>${userRepoCount}</h2>
                <p>Repositories</p>
              </span>
            </div>
            <div>
              <i class="fa-solid fa-users"></i>
              <span>
                <h2>${userFollwers}</h2>
                <p>Followers</p>
              </span>
            </div>
            <div>
              <i class="fa-solid fa-user-group"></i>
              <span>
                <h2>${userFollowing}</h2>
                <p>Following</p>
              </span>
            </div>
            </div>

          </section>
          <div class="repo-top"><h1>Top Repositories</h1></div>
          `;

  //   });
}

async function findUser(login, currentPage) {
  let URL = `https://api.github.com/users/${login}`;
  let URL2 = `https://api.github.com/users/${login}/repos?per_page=30&page=${currentPage}`;
  let res = await fetch(URL);
  let res2 = await fetch(URL2);
  if (res.status === 403) {
    throw new Error("GitHub API rate limit exceeded. Try again later.");
  }

  if (res.status === 404) {
    throw new Error("User does not exist");
  }

  if (!res.ok) {
    throw new Error("Unable to find user. Try again later.");
  }

  let data = await res.json();
  let data2 = await res2.json();
  // const ctx = document.getElementById("myChart").getContext("2d");

  let userIMG = data.avatar_url;
  let user = data.name ?? data.login;
  let userName = data.login;
  let userLocation = data.location ?? "N/A";
  let userBio = data.bio ?? "";
  let userURL = data.html_url;
  let userRepoCount = data.public_repos;
  let userFollwers = data.followers;
  let userFollowing = data.following;
  let createdAt = formatJoinedDate(data.created_at);
  let repoLanguage = [];
  console.log(data);
  let loginURL = `https://github.com/${data.login}`;
  const profileElements = {
    userImg: `${userIMG}`,
    loginURL: `${loginURL}`,
    user: `${user}`,
    userName: `${userName}`,
    userBio: `${userBio}`,
    userRepo: `${userRepoCount}`,
    userFollowers: `${userFollwers}`,
    userFollowing: `${userFollowing}`,
  };

  recentProfiles.push(profileElements);
  localStorage.setItem("recentProfiles", JSON.stringify(recentProfiles));

  await createElementPortfolio(
    userIMG,
    user,
    userName,
    userLocation,
    userBio,
    userURL,
    userRepoCount,
    userFollwers,
    userFollowing,
    createdAt,
  );

  const addFavorite = document.getElementById("add-favorite");

  addFavorite.addEventListener("click", async () => {
    const favoriteIndex = favProfiles.findIndex(
      (profile) => profile.userName === profileElements.userName,
    );
    const shouldSave = favoriteIndex === -1;

    if (shouldSave) {
      favProfiles.push(profileElements);
    } else {
      favProfiles.splice(favoriteIndex, 1);
    }

    saveFavorites();
    refreshFavorites();
    updateFavoriteButton(shouldSave);
  });

  await data2.forEach((repo) => {
    repoLanguage.push(repo.language ?? "other");
    createElementAllRepositories(
      repo.name,
      repo.description ?? "",
      repo.language ?? "other",
      repo.stargazers_count,
    );
  });

  await data2.slice(0, 5).forEach((repo) => {
    createElementTopRepositories(
      repo.name,
      repo.description ?? "",
      repo.language ?? "other",
      repo.stargazers_count,
    );
  });
}

searchBtn.addEventListener("click", async () => {
  if (
    searchUser.value === "" ||
    searchUser.value === " " ||
    searchUser.value === "  " ||
    searchUser.value === undefined
  ) {
    searchUser.value = "";
    alert("Enter something before search");
    return;
  }
  repositories.innerHTML = "";
  topRepositories.innerHTML = "";
  recentSearch.innerHTML = "";

  loadingScreen.classList.remove("hidden-element");

  try {
    await findUser(searchUser.value, 1);
    updateHistoryData();
  } catch (err) {
    console.error(err);
    alert(err.message);
  } finally {
    loadingScreen.classList.add("hidden-element");
  }
  nextRepo.style.display = "inline";
});

function createElementSearchHistory(userImg, userName) {
  recentSearch.insertAdjacentHTML(
    "beforeend",
    `
        <div>
              <img
                src=${userImg}
                alt=""
              />
              <h4>@${userName}</h4>
            </div>
        `,
  );
}
function createElementRecentFavorites(userImg, userName) {
  recentFavorites.insertAdjacentHTML(
    "beforeend",
    `
            <div>
              <img
                src=${userImg}
                alt=""
              />
              <h4>@${userName}</h4>
            </div>
        `,
  );
}
function createFavoriteListItems(
  userImg,
  loginURL,
  user,
  userName,
  userBio,
  userRepo,
  userFollowers,
  userFollowing,
) {
  favoriteList.insertAdjacentHTML(
    "beforeend",
    `
  <section class="favorite-item" data-username="${userName}">
            <div class="fav-top">
              <img
                src=${userImg}
                alt=""
              />
              
              <div>
                <h2><a href="${loginURL}">${user}</a></h2>
                <h4>@${userName}</h4>
              </div>
              <i class="fa-solid fa-trash"></i>
            </div>
            <p>${userBio}</p>
            <div class="fav-bottom">
              <div>
                <h2>${userRepo}</h2>
                <h4>Repos</h4>
              </div>
              <div>
                <h2>${userFollowers}</h2>
                <h4>Followers</h4>
              </div>
              <div>
                <h2>${userFollowing}</h2>
                <h4>Following</h4>
              </div>
            </div>
          </section>
    `,
  );
}
function updateHistoryData() {
  recentProfiles
    .slice(-5)
    .toReversed()
    .forEach((fav) => {
      createElementSearchHistory(fav.userImg, fav.userName);
    });
}
function updateFavData() {
  favProfiles.slice(0, 5).forEach((fav) => {
    createElementRecentFavorites(fav.userImg, fav.userName);
  });
}
updateHistoryData();
updateFavData();

function updateFavoriteList() {
  favProfiles.forEach((fav) => {
    console.log(fav);
    createFavoriteListItems(
      fav.userImg,
      fav.loginURL,
      fav.user,
      fav.userName,
      fav.userBio,
      fav.userRepo,
      fav.userFollowers,
      fav.userFollowing,
    );
  });
}
updateFavoriteList();

clearSearchHistoryBtn.addEventListener("click", () => {
  recentSearch.innerHTML = "";
  localStorage.removeItem("recentProfiles");
});

clearFavoritesBtn.addEventListener("click", () => {
  favProfiles = [];
  recentFavorites.innerHTML = "";
  favoriteList.innerHTML = "";
  localStorage.removeItem("favProfiles");
  updateFavoriteButton(false);
});
