
const projectList = document.getElementById("projectList");
const emptyMessage = document.getElementById("emptyMessage");

const currentUser = JSON.parse(
  sessionStorage.getItem("izgeCurrentUser") || "null"
);

const allProjects = JSON.parse(
  localStorage.getItem("izgeProjects") || "[]"
);

let savedProjects = currentUser
  ? allProjects.filter(project => project.userEmail === currentUser.email)
  : [];

function updateStorage() {
  localStorage.setItem(
    "izgeProjects",
    JSON.stringify(allProjects)
  );
}

function downloadImage(project, format) {
  if (!project.generatedImage) {
    alert("Bu projede indirilebilir bir görsel bulunmuyor.");
    return;
  }

  if (format === "png" && project.generatedImage.startsWith("data:image/png")) {
    const link = document.createElement("a");
    link.href = project.generatedImage;
    link.download = (project.designName || "izge-tasarim") + ".png";
    link.click();
    return;
  }

  const image = new Image();
  image.onload = function () {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext("2d");

    if (format === "jpg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    context.drawImage(image, 0, 0);

    const link = document.createElement("a");
    link.href = canvas.toDataURL(
      format === "jpg" ? "image/jpeg" : "image/png",
      0.95
    );
    link.download =
      (project.designName || "izge-tasarim") +
      (format === "jpg" ? ".jpg" : ".png");

    link.click();
  };

  image.onerror = function () {
    alert("Görsel dönüştürülemedi. Lütfen tekrar dene.");
  };

  image.src = project.generatedImage;
}

function displayProjects() {
  projectList.innerHTML = "";

  if (savedProjects.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  emptyMessage.hidden = true;

  savedProjects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const number = document.createElement("p");
    number.className = "project-number";
    number.textContent =
      "PROJE " + String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = project.designName || "İsimsiz Proje";

    card.append(number);

    if (project.generatedImage) {
      const image = document.createElement("img");
      image.src = project.generatedImage;
      image.alt = project.designName || "İZGE tasarımı";
      image.className = "project-image";
      image.style.cursor = "zoom-in";

      image.addEventListener("click", () => {
        const preview = document.createElement("div");
        preview.style.cssText = `
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.88);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px;
          z-index: 9999;
          cursor: zoom-out;
        `;

        const largeImage = document.createElement("img");
        largeImage.src = project.generatedImage;
        largeImage.alt = project.designName || "İZGE tasarımı";
        largeImage.style.cssText = `
          max-width: 95%;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 4px;
        `;

        preview.appendChild(largeImage);
        preview.addEventListener("click", () => preview.remove());
        document.body.appendChild(preview);
      });

      card.appendChild(image);
    }

    const category = document.createElement("p");
    category.className = "project-detail";
    category.textContent = "Kategori: " + (project.category || "-");

    const style = document.createElement("p");
    style.className = "project-detail";
    style.textContent = "Stil: " + (project.style || "-");

    const color = document.createElement("p");
    color.className = "project-detail";
    color.textContent = "Renk: " + (project.color || "-");

    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description || "Açıklama yok.";

    card.append(title, category, style, color, description);

    if (project.generatedImage) {
      const downloadArea = document.createElement("div");
      downloadArea.className = "download-buttons";

      const pngButton = document.createElement("button");
      pngButton.className = "edit-button";
      pngButton.textContent = "PNG İndir";
      pngButton.addEventListener("click", () => {
        downloadImage(project, "png");
      });

      const jpgButton = document.createElement("button");
      jpgButton.className = "edit-button";
      jpgButton.textContent = "JPG İndir";
      jpgButton.addEventListener("click", () => {
        downloadImage(project, "jpg");
      });

      downloadArea.append(pngButton, jpgButton);
      card.appendChild(downloadArea);
    }

    const editButton = document.createElement("button");
    editButton.className = "edit-button";
    editButton.textContent = "Projeyi Düzenle";

    editButton.addEventListener("click", () => {
      const newName = prompt(
        "Proje adını düzenle:",
        project.designName || ""
      );

      if (newName === null) return;

      const newDescription = prompt(
        "Proje açıklamasını düzenle:",
        project.description || ""
      );

      if (newDescription === null) return;

      if (!newName.trim() || !newDescription.trim()) {
        alert("Proje adı ve açıklaması boş bırakılamaz.");
        return;
      }

      project.designName = newName.trim();
      project.description = newDescription.trim();

      updateStorage();
      displayProjects();
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Projeyi Sil";

    deleteButton.addEventListener("click", () => {
      const confirmed = confirm(
        "Bu projeyi silmek istediğine emin misin?"
      );

      if (!confirmed) return;

      const projectIndex = allProjects.indexOf(project);

      if (projectIndex !== -1) {
        allProjects.splice(projectIndex, 1);
      }

      savedProjects = savedProjects.filter(item => item !== project);

      updateStorage();
      displayProjects();
    });

    card.append(editButton, deleteButton);
    projectList.appendChild(card);
  });
}

displayProjects();
