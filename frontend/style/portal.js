/* Content for standalone pages: bahan, tips, kuliner and nutrisi. */
(() => {
  "use strict";
  const { state, escapeHtml, openRecipeModal } = window.DapurApp;
  /* ------------------------------------------------------------------------
     Shared Navigation & Badges
     ------------------------------------------------------------------------ */
  function setupStandalonePortalPages() {
    const ingredientList = document.getElementById("portal-ingredient-list");
    if (ingredientList) {
      const ingredients = ["Ayam", "Telur", "Tahu", "Tempe", "Kentang", "Daging Sapi", "Ikan", "Santan", "Cabai", "Sayuran", "Beras & Mie", "Bawang", "Kelapa", "Tepung"];
      const ingredientImages = { "Ayam": "ayam", "Telur": "telur", "Tahu": "tahu", "Tempe": "tempe", "Kentang": "kentang", "Daging Sapi": "daging-sapi", "Ikan": "ikan", "Santan": "santan", "Cabai": "cabai", "Sayuran": "sayuran", "Beras & Mie": "beras-mie", "Bawang": "bawang", "Kelapa": "kelapa", "Tepung": "tepung" };
      ingredientList.innerHTML = `<section class="portal-ingredient-group"><h3>Bahan Populer</h3>${ingredients.slice(0, 5).map(ingredientRow).join("")}</section><section class="portal-ingredient-group"><h3>Bahan A–Z</h3>${[...ingredients.slice(5)].sort((a,b) => a.localeCompare(b,"id")).map(ingredientRow).join("")}</section>`;
      const input = document.getElementById("portal-ingredient-search");
      const update = () => {
        const selected = [...ingredientList.querySelectorAll("input:checked")].map((box) => box.value);
        const query = input.value.trim().toLocaleLowerCase("id");
        ingredientList.querySelectorAll(".portal-ingredient").forEach((row) => { row.hidden = !row.textContent.toLocaleLowerCase("id").includes(query); });
        const matches = selected.length ? state.recipes.filter((recipe) => selected.some((name) => (recipe.mainIngredients || []).some((part) => part.toLocaleLowerCase("id").includes(name.toLocaleLowerCase("id"))))) : [];
        document.getElementById("portal-result-count").textContent = selected.length ? `${matches.length} resep cocok` : "";
        document.getElementById("portal-ingredient-results").innerHTML = matches.map((recipe) => `<article class="portal-recipe-card"><div class="portal-recipe-card__media" data-open-recipe="${escapeHtml(recipe.id)}"><img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" loading="lazy"></div><div class="portal-recipe-card__body"><h3 data-open-recipe="${escapeHtml(recipe.id)}">${escapeHtml(recipe.title)}</h3><div class="portal-recipe-card__meta"><span>★ ${escapeHtml(recipe.rating)}</span><span>◷ ${escapeHtml(recipe.cookTime)} mnt</span></div></div></article>`).join("");
        document.getElementById("portal-empty").hidden = selected.length > 0;
      };
      input?.addEventListener("input", update);
      ingredientList.addEventListener("change", update);
      const params = new URLSearchParams(location.search);
      const preset = params.get("bahan");
      if (preset) ingredientList.querySelectorAll("input").forEach((box) => { box.checked = box.value.toLowerCase() === preset.toLowerCase(); });
      if (params.has("cari")) input.value = params.get("cari");
      update();

      function ingredientRow(name) {
        return `<label class="portal-ingredient"><img src="./assets/ingredients/${ingredientImages[name]}.svg" alt="" loading="lazy"><span>${escapeHtml(name)}</span><input type="checkbox" value="${escapeHtml(name)}" aria-label="Pilih ${escapeHtml(name)}"></label>`;
      }
    }

    const articleData = [
      { title: "Klepon, si hijau mungil dengan kejutan manis", category: "Cerita Kuliner", text: "Jajanan pasar sederhana yang menyimpan cerita panjang tentang tradisi dan kebersamaan.", image: "klepon.png" },
      { title: "Menyusuri jejak rasa mi Aceh", category: "Jelajah Rasa", text: "Rempah yang berani dan mi kenyal membuat hidangan ini selalu istimewa.", image: "mie-aceh.png" },
      { title: "Rahasia bumbu rendang yang kaya rasa", category: "Dapur & Teknik", text: "Kenali rempah dan proses memasak perlahan yang mengubah bahan sederhana.", image: "rendang.png" },
      { title: "Isi piring berwarna dengan gado-gado", category: "Nutrisi", text: "Paduan sayuran, protein, dan saus kacang untuk makan yang seimbang.", image: "gado-gado.png" },
      { title: "Pilih lauk berprotein untuk menu harian", category: "Nutrisi", text: "Telur, tempe, ikan, dan kacang-kacangan membantu melengkapi kebutuhan protein keluarga.", image: "sate-lilit.png" },
      { title: "Tambah sayur dan buah dalam piring", category: "Nutrisi", text: "Warna dan jenis bahan yang beragam membantu menu harian lebih seimbang.", image: "sayur-asem.png" },
      { title: "Hangatnya semangkuk soto ayam", category: "Cerita Kuliner", text: "Kaldu kaya rasa dan racikan pelengkap di setiap daerah.", image: "soto-lamongan.png" },
      { title: "Simpan rempah agar aromanya awet", category: "Tips Praktis", text: "Letakkan rempah kering di wadah rapat, jauh dari panas dan kelembapan.", image: "rawon.png" },
      { title: "Siapkan bahan sebelum mulai memasak", category: "Tips Praktis", text: "Cuci, potong, dan ukur bahan lebih dulu agar proses memasak rapi dan lancar.", image: "nasi-goreng.png" },
      { title: "Jaga talenan tetap bersih", category: "Tips Praktis", text: "Pisahkan talenan bahan mentah dan siap santap untuk menjaga kebersihan dapur.", image: "gado-gado.png" },
    ];
    const articleCard = (article) => `<article class="portal-article-card"><img src="./assets/recipes/${escapeHtml(article.image)}" alt="" loading="lazy"><div><small>${escapeHtml(article.category)}</small><h2>${escapeHtml(article.title)}</h2><p>${escapeHtml(article.text)}</p></div></article>`;
    const hero = document.getElementById("portal-hero");
    const heroTitle = document.getElementById("portal-hero-title");
    if (hero && heroTitle) {
      const topic = hero.dataset.heroTopic;
      const custom = {
        Bahan: [
          { title: "Masak dari isi dapurmu", category: "Bahan Makanan", text: "Pilih bahan yang tersedia, temukan resep yang cocok.", image: "ayam-betutu.png" },
          { title: "Ayam, telur, tahu, tempe", category: "Bahan Makanan", text: "Bahan sederhana jadi hidangan istimewa.", image: "tempe-orek.png" },
          { title: "Sayur segar setiap hari", category: "Bahan Makanan", text: "Padukan sayuran dengan bumbu Nusantara.", image: "sayur-asem.png" },
        ],
      };
      const picks = custom[topic] ? custom[topic] : topic === "Tips"
        ? articleData.filter((article) => article.category === "Tips Praktis")
        : topic === "Nutrisi"
        ? articleData.filter((article) => article.category === "Nutrisi")
        : articleData.filter((article) => article.category.includes("Kuliner") || article.category === "Jelajah Rasa");
      let active = 0;
      const paintHero = () => {
        const article = picks[active];
        heroTitle.textContent = article.title; heroTitle.style.animation = "none"; void heroTitle.offsetWidth; heroTitle.style.animation = "";
        const heroDesc = document.getElementById("portal-hero-description"); if (heroDesc) heroDesc.textContent = article.text;
        const heroTopic = document.getElementById("portal-hero-topic"); if (heroTopic) heroTopic.textContent = article.category.toLocaleUpperCase("id");
        document.getElementById("portal-hero-image").style.backgroundImage = `url("./assets/recipes/${article.image}")`;
        const heroDots = document.getElementById("portal-hero-dots"); if (heroDots) heroDots.innerHTML = picks.map((_, index) => `<button class="portal-dot${index === active ? " is-active" : ""}" data-hero-slide="${index}" aria-label="Artikel ${index + 1}"></button>`).join("");
      };
      hero.querySelector("#portal-hero-prev")?.addEventListener("click", () => { active = (active - 1 + picks.length) % picks.length; paintHero(); });
      hero.querySelector("#portal-hero-next")?.addEventListener("click", () => { active = (active + 1) % picks.length; paintHero(); });
      hero.querySelector("#portal-hero-dots")?.addEventListener("click", (event) => {
        const dot = event.target.closest("[data-hero-slide]");
        if (dot) { active = Number(dot.dataset.heroSlide); paintHero(); }
      });
      paintHero();
      setInterval(() => { active = (active + 1) % picks.length; paintHero(); }, 4000);
    }
    const tipsGrid = document.getElementById("portal-tips-grid");
    if (tipsGrid) tipsGrid.innerHTML = articleData.filter((article) => article.category === "Tips Praktis").map(articleCard).join("");
    const kulinerGrid = document.getElementById("kuliner-article-grid");
    if (kulinerGrid) kulinerGrid.innerHTML = articleData.filter((article) => article.category.includes("Kuliner") || article.category === "Jelajah Rasa").map(articleCard).join("");
    const nutrisiGrid = document.getElementById("nutrisi-article-grid");
    if (nutrisiGrid) nutrisiGrid.innerHTML = articleData.filter((article) => article.category === "Nutrisi").map(articleCard).join("");
    const featureGrid = document.getElementById("portal-feature-grid");
    if (featureGrid) {
      const topic = document.querySelector("[data-hero-topic]")?.dataset.heroTopic;
      const list = topic === "Nutrisi" ? articleData.filter((article) => article.category === "Nutrisi") : articleData.filter((article) => article.category.includes("Kuliner") || article.category === "Jelajah Rasa");
      featureGrid.innerHTML = list.map(articleCard).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupStandalonePortalPages();
  }, { once: true });
})();
