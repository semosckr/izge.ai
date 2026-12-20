const designBrief = JSON.parse(
  sessionStorage.getItem("izgeDesignBrief") || "{}"
);

const projectName = document.getElementById("projectName");
const projectCategory = document.getElementById("projectCategory");
const projectPurpose = document.getElementById("projectPurpose");
const projectStyle = document.getElementById("projectStyle");
const projectColor = document.getElementById("projectColor");
const projectDescription = document.getElementById("projectDescription");

projectName.textContent = designBrief.designName || "Tasarım Projem";
projectCategory.textContent = designBrief.category || "Belirtilmedi";
projectPurpose.textContent = designBrief.purpose || "Belirtilmedi";
projectStyle.textContent = designBrief.style || "Belirtilmedi";
projectColor.textContent = designBrief.color || "Belirtilmedi";
projectDescription.textContent =
  designBrief.description || "Henüz açıklama eklenmedi.";

const palettes = {
  "Toprak tonları": ["#8C6548", "#C6A783", "#E2D2B8", "#655B4C", "#F1E9DC"],
  "Siyah ve beyaz": ["#171717", "#454545", "#858585", "#D5D5D5", "#F0EEE9"],
  "Pastel tonlar": ["#E9C5C7", "#C7D7CE", "#D3C8E3", "#F1DFB2", "#F6EAE1"],
  "Canlı renkler": ["#ED594B", "#F2C230", "#3C8BBA", "#5C9B68", "#8D5CA6"]
};

const selectedPalette =
  palettes[designBrief.color] ||
  palettes["Toprak tonları"];

const paletteContainer = document.getElementById("palette");

selectedPalette.forEach((color, index) => {
  const item = document.createElement("div");
  item.className = "palette-item";

  const colorBox = document.createElement("div");
  colorBox.className = "palette-color";
  colorBox.style.backgroundColor = color;

  const colorText = document.createElement("p");
  colorText.textContent = color;

  item.appendChild(colorBox);
  item.appendChild(colorText);
  paletteContainer.appendChild(item);
});

const fontSuggestions = document.getElementById("fontSuggestions");

const fontOptions = [
  {
    name: "Arial",
    description: "Sade ve okunaklı"
  },
  {
    name: "Georgia",
    description: "Klasik ve zarif"
  },
  {
    name: "Verdana",
    description: "Modern ve net"
  }
];

fontOptions.forEach((font) => {
  const card = document.createElement("div");
  card.className = "font-card";

  const title = document.createElement("strong");
  title.textContent = font.name;
  title.style.fontFamily = font.name;

  const description = document.createElement("p");
  description.textContent = font.description;

  card.appendChild(title);
  card.appendChild(description);
  fontSuggestions.appendChild(card);
});
document.getElementById("saveButton").addEventListener("click", () => {
  const currentUser = JSON.parse(
    sessionStorage.getItem("izgeCurrentUser") || "null"
  );

  if (!currentUser) {
    alert("Projeni kaydetmek için önce giriş yapmalısın.");
    window.location.href = "giris.html";
    return;
  }

  const savedProjects = JSON.parse(
    localStorage.getItem("izgeProjects") || "[]"
  );

  designBrief.userEmail = currentUser.email;

  savedProjects.unshift(designBrief);

  localStorage.setItem(
    "izgeProjects",
    JSON.stringify(savedProjects)
  );

  alert("Projen başarıyla kaydedildi!");

  window.location.href = "projelerim.html";
});