
const authForm = document.getElementById("authForm");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const nameGroup = document.getElementById("nameGroup");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");
const submitButton = document.getElementById("submitButton");
const authMessage = document.getElementById("authMessage");

let currentMode = "login";

function changeMode(mode) {
  currentMode = mode;
  authMessage.textContent = "";

  if (mode === "register") {
    nameGroup.hidden = false;
    nameInput.required = true;
    formTitle.textContent = "Aramıza Katıl.";
    formDescription.textContent = "İZGE hesabını oluştur ve tasarımlarını kaydet.";
    submitButton.textContent = "Kayıt Ol";
    loginTab.classList.remove("active");
    registerTab.classList.add("active");
  } else {
    nameGroup.hidden = true;
    nameInput.required = false;
    formTitle.textContent = "Tekrar Hoş Geldin.";
    formDescription.textContent = "Projelerine devam etmek için giriş yap.";
    submitButton.textContent = "Giriş Yap";
    registerTab.classList.remove("active");
    loginTab.classList.add("active");
  }
}

loginTab.addEventListener("click", () => changeMode("login"));
registerTab.addEventListener("click", () => changeMode("register"));

authForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const name = nameInput.value.trim();

  const users = JSON.parse(localStorage.getItem("izgeUsers") || "[]");

  if (currentMode === "register") {
    if (!name) {
      authMessage.textContent = "Lütfen adını ve soyadını yaz.";
      return;
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
      authMessage.textContent = "Bu e-posta adresi zaten kayıtlı.";
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("izgeUsers", JSON.stringify(users));

    authMessage.textContent = "Kayıt başarılı! Şimdi giriş yapabilirsin.";
    changeMode("login");
    emailInput.value = email;
    passwordInput.value = "";
  } else {
    const user = users.find(
      item => item.email === email && item.password === password
    );

    if (!user) {
      authMessage.textContent = "E-posta veya şifre hatalı.";
      return;
    }

    sessionStorage.setItem("izgeCurrentUser", JSON.stringify({
      name: user.name,
      email: user.email
    }));

    authMessage.textContent = "Giriş başarılı! Yönlendiriliyorsun.";

    setTimeout(() => {
  window.location.href = "index.html";
    }, 800);
  }
});
