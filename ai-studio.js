
const generateButton = document.getElementById("generateAIButton");
const saveButton = document.getElementById("saveAIButton");
const statusText = document.getElementById("aiStatus");
const results = document.getElementById("aiResults");

let selectedImage = "";

const AI_URL = "https://izge-ai.semosckr.workers.dev";

const variations = [
  "Create an elegant professional graphic design with a refined composition.",
  "Create a creative alternative with a different layout and distinctive visual hierarchy.",
  "Create a bold artistic alternative with a unique and memorable composition."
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

    Create a polished, professional graphic design concept.
    Follow the user's description carefully.
  `;

  try {
    for (let i = 0; i < variations.length; i++) {
      statusText.textContent =
        `Alternatif ${i + 1}/3 hazırlanıyor. Lütfen bekle...`;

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
      heading.textContent = `ALTERNATİF 0${i + 1}`;

      const chooseButton = document.createElement("button");
      chooseButton.type = "button";
      chooseButton.className = "choose-design-button";
      chooseButton.textContent = "Bu Tasarımı Seç";

      chooseButton.addEventListener("click", () => {
        document.querySelectorAll(".ai-design-card").forEach(item => {
          item.classList.remove("selected");
          const button = item.querySelector(".choose-design-button");
          button.textContent = "Bu Tasarımı Seç";
        });

        card.classList.add("selected");
        chooseButton.textContent = "✓ Seçildi";

        selectedImage = data.image;
        saveButton.disabled = false;

        statusText.textContent =
          `Alternatif 0${i + 1} seçildi. Artık projen olarak kaydedebilirsin.`;
      });

      card.append(image, heading, chooseButton);
      results.appendChild(card);
    }

    statusText.textContent =
      "Üç tasarım alternatifi hazır! Beğendiğin tasarımı seç.";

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
