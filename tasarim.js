
const continueButton = document.getElementById("continueButton");

continueButton.addEventListener("click", function () {
  const category = document.getElementById("category").value;
  const designName = document.getElementById("designName").value.trim();
  const description = document.getElementById("description").value.trim();
  const purpose = document.getElementById("purpose").value;

  if (!category || !designName || !description || !purpose) {
    alert("Lütfen tüm alanları doldur.");
    return;
  }

  const designBrief = {
    category: category,
    designName: designName,
    description: description,
    purpose: purpose
  };

  sessionStorage.setItem("izgeDesignBrief", JSON.stringify(designBrief));

 window.location.href = "stil-sec.html";
});

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("kategori");
const categorySelect = document.getElementById("category");

if (selectedCategory && categorySelect) {
  const matchingOption = Array.from(categorySelect.options).find(
    option =>
      option.text.trim().toLocaleLowerCase("tr-TR") ===
      selectedCategory.trim().toLocaleLowerCase("tr-TR")
  );

  if (matchingOption) {
    categorySelect.value = matchingOption.value;
  }
}
console.log("YENİ TASARIM JS ÇALIŞIYOR");