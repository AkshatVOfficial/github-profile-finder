const nextRepo = document.getElementById("next-repo");
const previousRepo = document.getElementById("previous-repo");

let currentPage = 1;
console.log(currentPage);
nextRepo.addEventListener("click", async () => {
  previousRepo.style.display = "inline";
  currentPage++;
  repositories.innerHTML = "";
  topRepositories.innerHTML = "";
  recentSearch.innerHTML = "";
  loadingScreen.classList.remove("hidden-element");

  try {
    await findUser(searchUser.value, currentPage);
    updateHistoryData();
  } catch (err) {
    console.error(err);
  } finally {
    loadingScreen.classList.add("hidden-element");
  }
});

previousRepo.addEventListener("click", async () => {
  currentPage--;
  if (currentPage <= 1) {
    previousRepo.style.display = "none";
  }
  repositories.innerHTML = "";
  topRepositories.innerHTML = "";
  recentSearch.innerHTML = "";
  loadingScreen.classList.remove("hidden-element");

  try {
    await findUser(searchUser.value, currentPage);
    updateHistoryData();
  } catch (err) {
    console.error(err);
  } finally {
    loadingScreen.classList.add("hidden-element");
  }
});
