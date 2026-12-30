
const generateButton = document.getElementById("generateAIButton");
const saveButton = document.getElementById("saveAIButton");
const statusText = document.getElementById("aiStatus");
const results = document.getElementById("aiResults");

let selectedImage = "";

const AI_URL = "https://izge-ai.semosckr.workers.dev";

// Birbirinden farklı 9 tasarım yaklaşımı
const variations = [
  "Create a minimal graphic design concept with generous whitespace, simple shapes and elegant typography.",

  "Create a modern graphic design concept using bold geometric forms, strong contrast and an asymmetrical layout.",

  "Create a retro-inspired graphic design with vintage composition, nostalgic visual elements and expressive typography.",

  "Create an editorial graphic design with a magazine-inspired layout, carefully arranged text and visual hierarchy.",

  "Create an artistic graphic design with abstract shapes, experimental composition and creative details.",

  "Create a premium and refined graphic design with balanced spacing, subtle details and sophisticated typography.",

  "Create a colorful and energetic graphic design with expressive shapes, dynamic composition and vivid visual elements.",

  "Create a clean corporate graphic design with structured alignment, clear typography and a professional layout.",

  "Create an unconventional creative graphic design with an unexpected composition, distinctive visual hierarchy and original artistic direction."
];

generateButton.addEventListener("click", async () => {
  const brief = JSON.parse(
    sessionStorage.getItem("izgeDesignBrief") || "{}"
  );

  if (!brief.description) {
    statusText.textContent =
      "Tasarım açıklaması bulunamadı. Lütfen önceki adıma dön.";
    return;
  }

  generateButton.disabled = true;
  saveButton.disabled = true;
  selectedImage = "";
  results.innerHTML = "";

  const basePrompt = `
    Design category: ${brief.category || ""}
    Project name: ${brief.designName || ""}
    Description: ${brief.description}
    Purpose: ${brief.purpose || ""}
    Preferred style: ${brief.style || ""}
    Preferred colors: ${brief.color || ""}

    Create a polished graphic design concept based on the user's project.
    Carefully follow the project description, selected style and color preferences.
    Make the result visually distinct and suitable for the requested design category.
  `;

  try {
    for (let i = 0; i < variations.length; i++) {
      statusText.textContent =
        `${i + 1}/9 tasarım hazırlanıyor. Lütfen bekle...`;

      const response = await fetch(AI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: variations[i] + basePrompt
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Görsel üretilemedi.");
      }

      const card = document.createElement("article");
      card.className = "ai-design-card";

      const image = document.createElement("img");
      image.src = data.image;
      image.alt = `İZGE tasarım alternatifi ${i + 1}`;

      const heading = document.createElement("h3");
      heading.textContent =
        `TASARIM ALTERNATİFİ 0${i + 1}`;

      const chooseButton = document.createElement("button");
      chooseButton.type = "button";
      chooseButton.className = "choose-design-button";
      chooseButton.textContent = "Bu tasarımı seç";

      chooseButton.addEventListener("click", () => {
        document.querySelectorAll(".ai-design-card").forEach(item => {
          item.classList.remove("selected");

          const button = item.querySelector(".choose-design-button");
          button.textContent = "Bu tasarımı seç";
        });

        card.classList.add("selected");
        chooseButton.textContent = "✓ Seçildi";

        selectedImage = data.image;
        saveButton.disabled = false;

        statusText.textContent =
          `Tasarım alternatifi 0${i + 1} seçildi. Projene kaydedebilirsin.`;
      });

      card.append(image, heading, chooseButton);
      results.appendChild(card);
    }

    statusText.textContent =
      "9 tasarım alternatifi hazır! Beğendiğin tasarımı seç.";

  } catch (error) {
    statusText.textContent =
      "Bir sorun oluştu: " + error.message +
      " Yeniden deneyebilirsin.";

  } finally {
    generateButton.disabled = false;
  }
});

saveButton.addEventListener("click", () => {
  if (!selectedImage) {
    statusText.textContent = "Önce bir tasarım seç.";
    return;
  }

  const currentUser = JSON.parse(
    sessionStorage.getItem("izgeCurrentUser") || "null"
  );

  if (!currentUser) {
    alert("Tasarımını kaydetmek için önce giriş yapmalısın.");
    window.location.href = "giris.html";
    return;
  }

  const brief = JSON.parse(
    sessionStorage.getItem("izgeDesignBrief") || "{}"
  );

  const savedProjects = JSON.parse(
    localStorage.getItem("izgeProjects") || "[]"
  );

  const redesignIndex = sessionStorage.getItem("izgeRedesignIndex");

  const updatedProject = {
    ...brief,
    userEmail: currentUser.email,
    generatedImage: selectedImage,
    savedAt: new Date().toISOString()
  };

  if (
    redesignIndex !== null &&
    savedProjects[Number(redesignIndex)] &&
    savedProjects[Number(redesignIndex)].userEmail === currentUser.email
  ) {
    savedProjects[Number(redesignIndex)] = updatedProject;
  } else {
    savedProjects.unshift(updatedProject);
  }

  try {
    localStorage.setItem(
      "izgeProjects",
      JSON.stringify(savedProjects)
    );

    sessionStorage.removeItem("izgeRedesignIndex");

    alert("Yeni tasarımın başarıyla kaydedildi!");
    window.location.href = "projelerim.html";

  } catch (error) {
    statusText.textContent =
      "Depolama alanı yetersiz. Tasarım kaydedilemedi.";
  }
});
