
const styleCards = document.querySelectorAll(".style-card");
const colorCards = document.querySelectorAll(".color-card");
const continueButton = document.getElementById("continueButton");

let selectedStyle = "";
let selectedColor = "";

styleCards.forEach((card) => {
  card.addEventListener("click", () => {
    styleCards.forEach((item) => item.classList.remove("selected"));

    card.classList.add("selected");
    selectedStyle = card.dataset.style;
  });
});

colorCards.forEach((card) => {
  card.addEventListener("click", () => {
    colorCards.forEach((item) => item.classList.remove("selected"));

    card.classList.add("selected");
    selectedColor = card.dataset.color;
  });
});

continueButton.addEventListener("click", () => {
  if (!selectedStyle || !selectedColor) {
    alert("Lütfen bir tasarım stili ve renk tercihi seç.");
    return;
  }

  const designBrief = JSON.parse(
    sessionStorage.getItem("izgeDesignBrief") || "{}"
  );

  designBrief.style = selectedStyle;
  designBrief.color = selectedColor;

  sessionStorage.setItem(
    "izgeDesignBrief",
    JSON.stringify(designBrief)
  );

  window.location.href = "sonuc.html";
});
