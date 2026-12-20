
const toast = document.getElementById("toast");
const startButton = document.getElementById("startButton");
const categoryCards = document.querySelectorAll(".category-card");

let toastTimer;

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Tasarıma başla butonu
startButton.addEventListener("click", () => {
  document.getElementById("kesfet").scrollIntoView({
    behavior: "smooth"
  });

  showMessage("Başlamak için bir tasarım kategorisi seç!");
});

// Tasarım kategorileri
categoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const selectedCategory = card.dataset.category;

    window.location.href =
      "tasarim.html?kategori=" +
      encodeURIComponent(selectedCategory);
  });
});

const loginLink = document.getElementById("loginLink");
const profileArea = document.getElementById("profileArea");
const userName = document.getElementById("userName");
const profileButton = document.getElementById("profileButton");
const profileDropdown = document.getElementById("profileDropdown");
const logoutButton = document.getElementById("logoutButton");

function updateUserMenu() {
  const currentUser = JSON.parse(
    sessionStorage.getItem("izgeCurrentUser") || "null"
  );

  if (currentUser) {
    loginLink.hidden = true;
    profileArea.hidden = false;
    userName.textContent = currentUser.name;
  } else {
    loginLink.hidden = false;
    profileArea.hidden = true;
    profileDropdown.hidden = true;
  }
}

profileButton.addEventListener("click", function () {
  profileDropdown.hidden = !profileDropdown.hidden;
});

document.addEventListener("click", function (event) {
  if (!profileArea.contains(event.target)) {
    profileDropdown.hidden = true;
  }
});

logoutButton.addEventListener("click", function () {
  sessionStorage.removeItem("izgeCurrentUser");
  updateUserMenu();
  alert("Başarıyla çıkış yaptın.");
});

updateUserMenu();
