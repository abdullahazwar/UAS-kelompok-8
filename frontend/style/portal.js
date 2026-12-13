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
      const resultCount = document.getElementById("portal-result-count");
      const resultGrid = document.getElementById("portal-ingredient-results");
      const emptyState = document.getElementById("portal-empty");
      const emptyHeading = emptyState.querySelector("h3");
      const emptyText = emptyState.querySelector("p");
      const defaultEmptyHeading = emptyHeading.textContent;
      const defaultEmptyText = emptyText.textContent;
      const params = new URLSearchParams(location.search);
      const preset = params.getAll("bahan").flatMap((value) => value.split(",")).map((name) => name.trim()).filter(Boolean);
      const category = params.get("kategori")?.trim() || "";
      const update = () => {
        const selected = [...ingredientList.querySelectorAll("input:checked")].map((box) => box.value.toLocaleLowerCase("id"));
        const query = input.value.trim().toLocaleLowerCase("id");
        const queryWords = query.split(/\s+/).filter(Boolean);
        ingredientList.querySelectorAll(".portal-ingredient").forEach((row) => {
          const name = row.dataset.ingredientName.toLocaleLowerCase("id");
          const wordsMatch = queryWords.every((word) => name.includes(word));
          row.hidden = Boolean(query) && !wordsMatch && !row.querySelector("input").checked;
        });
        const isFiltering = selected.length > 0 || query.length > 0 || category.length > 0;
        const matches = isFiltering ? state.recipes.filter((recipe) => {
          const ingredientNames = [
            ...(recipe.mainIngredients || []),
            ...(recipe.ingredients || []).map((ingredient) => ingredient.name || ""),
          ].map((name) => String(name).toLocaleLowerCase("id"));
          const searchableText = [
            recipe.title,
            recipe.region,
            recipe.regionLabel,
            recipe.category,
            recipe.summary,
            ...ingredientNames,
          ].filter(Boolean).join(" ").toLocaleLowerCase("id");
          const matchesSelected = !selected.length || selected.some((name) => ingredientNames.some((ingredient) => ingredient.includes(name)));
          const matchesQuery = !queryWords.length || queryWords.every((word) => searchableText.includes(word));
          const matchesCategory = !category || recipe.category.toLocaleLowerCase("id") === category.toLocaleLowerCase("id");
          return matchesSelected && matchesQuery && matchesCategory;
        }) : [];
        resultCount.textContent = isFiltering ? `${matches.length} resep cocok` : "";
        resultGrid.innerHTML = matches.map((recipe) => `<article class="portal-recipe-card"><div class="portal-recipe-card__media" data-open-recipe="${escapeHtml(recipe.id)}"><img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" loading="lazy"></div><div class="portal-recipe-card__body"><h3 data-open-recipe="${escapeHtml(recipe.id)}">${escapeHtml(recipe.title)}</h3><div class="portal-recipe-card__meta"><span>★ ${escapeHtml(recipe.rating)}</span><span>◷ ${escapeHtml(recipe.cookTime)} mnt</span></div></div></article>`).join("");
        emptyState.hidden = !isFiltering || matches.length > 0;
        emptyHeading.textContent = isFiltering ? "Belum ada resep yang cocok" : defaultEmptyHeading;
        emptyText.textContent = isFiltering ? "Coba kata kunci bahan lain atau pilih bahan yang tersedia." : defaultEmptyText;
      };
      input?.addEventListener("input", update);
      input?.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && input.value) {
          input.value = "";
          update();
        }
      });
      ingredientList.addEventListener("change", update);
      if (preset.length) ingredientList.querySelectorAll("input").forEach((box) => { box.checked = preset.some((name) => box.value.toLocaleLowerCase("id") === name.toLocaleLowerCase("id")); });
      if (params.has("cari")) input.value = params.get("cari");
      update();

      function ingredientRow(name) {
        return `<label class="portal-ingredient" data-ingredient-name="${escapeHtml(name)}"><img src="./assets/ingredients/${ingredientImages[name]}.svg" alt="" loading="lazy"><span>${escapeHtml(name)}</span><input type="checkbox" value="${escapeHtml(name)}" aria-label="Pilih ${escapeHtml(name)}"></label>`;
      }
    }

    const articleData = [
      { title: "Klepon diisi gula merah sebelum direbus", category: "Cerita Kuliner", text: "Adonan tepung ketan dibentuk mengelilingi gula merah, lalu direbus sampai mengapung. Kelapa parut jadi pelengkapnya.", image: "klepon.png" },
      { title: "Mi Aceh bisa disajikan goreng atau berkuah", category: "Jelajah Rasa", text: "Bumbu rempah dan cabai menjadi dasar rasanya. Banyaknya kuah bisa disesuaikan saat memasak.", image: "mie-aceh.png" },
      { title: "Rendang dimasak sampai santannya menyusut", category: "Cerita Kuliner", text: "Daging dan bumbu dimasak perlahan. Aduk bagian dasar wajan sesekali agar bumbu tidak cepat gosong.", image: "rendang.png" },
      { title: "Koya ditambahkan saat Soto Lamongan disajikan", category: "Cerita Kuliner", text: "Kerupuk udang dan bawang putih goreng dihaluskan menjadi koya, lalu ditaburkan ke mangkuk soto.", image: "soto-lamongan.png" },
      { title: "Sate lilit memakai batang serai", category: "Jelajah Rasa", text: "Adonan ikan berbumbu dililitkan ke batang serai sebelum dipanggang. Serai ikut memberi aroma saat sate matang.", image: "sate-lilit.png" },
      { title: "Coto Makassar disajikan dengan buras", category: "Jelajah Rasa", text: "Kuah kacang dan rempah disajikan bersama potongan daging. Buras atau ketupat biasanya jadi teman makannya.", image: "coto-makassar.png" },
      { title: "Ayam betutu dimasak bersama bumbu Bali", category: "Cerita Kuliner", text: "Bumbu rajang dan rempah dilumurkan ke ayam, lalu dimasak perlahan sampai bumbunya meresap.", image: "ayam-betutu.png" },
      { title: "Rawon mendapat warna dari kluwek", category: "Kenal Masakan", text: "Isi kluwek dihaluskan bersama bumbu, lalu dimasak dengan kaldu sapi. Cicipi kluwek lebih dulu agar kuah tidak pahit.", image: "rawon.png" },
      { title: "Sayur asem punya banyak isi", category: "Kenal Masakan", text: "Jagung, labu siam, kacang panjang, dan melinjo dimasak dalam kuah asam. Isi sayurnya bisa mengikuti bahan yang ada.", image: "sayur-asem.png" },
      { title: "Isi setengah piring dengan sayur dan buah", category: "Nutrisi", text: "Panduan Isi Piringku menganjurkan setengah piring berisi sayur dan buah. Setengah lainnya untuk makanan pokok dan lauk.", image: "sayur-asem.png", sourceUrl: "https://ayosehat.kemkes.go.id/isi-piringku-kebutuhan-gizi-harian-seimbang", sourceLabel: "Sumber: Kementerian Kesehatan RI" },
      { title: "Lauk bisa berasal dari hewan atau tumbuhan", category: "Nutrisi", text: "Ikan, ayam, dan telur termasuk lauk hewani. Tahu, tempe, serta kacang-kacangan bisa jadi pilihan lauk nabati.", image: "sate-lilit.png", sourceUrl: "https://ayosehat.kemkes.go.id/isi-piringku-kebutuhan-gizi-harian-seimbang", sourceLabel: "Sumber: Kementerian Kesehatan RI" },
      { title: "Gado-gado menyatukan sayur dan lauk", category: "Nutrisi", text: "Kangkung, kacang panjang, tauge, tahu, dan telur bisa disajikan bersama saus kacang. Isi dan porsinya dapat disesuaikan dengan bahan di rumah.", image: "gado-gado.png" },
      { title: "Jangan lupa variasi makanan pokok", category: "Nutrisi", text: "Selain nasi, jagung, kentang, singkong, dan ubi bisa menjadi sumber makanan pokok. Pilihannya dapat diganti-ganti sesuai menu.", image: "nasi-goreng.png", sourceUrl: "https://ayosehat.kemkes.go.id/isi-piringku-kebutuhan-gizi-harian-seimbang", sourceLabel: "Panduan Isi Piringku · Kemenkes RI" },
      { title: "Batasi gula, garam, dan lemak", category: "Nutrisi", text: "Cek jumlah gula, garam, dan minyak saat memasak. Rasa tetap bisa dibangun dari rempah, bawang, cabai, dan bahan segar.", image: "tempe-orek.png", sourceUrl: "https://ayosehat.kemkes.go.id/batasi-asupan-gula-garam-dan-lemak-biar-kamu-makin-keren", sourceLabel: "Panduan Kemenkes RI" },
      { title: "Air putih juga bagian dari kebiasaan makan", category: "Nutrisi", text: "Sediakan air putih saat makan dan sepanjang hari. Kebutuhan tiap orang bisa berbeda, misalnya karena aktivitas dan kondisi tubuh.", image: "soto-lamongan.png", sourceUrl: "https://ayosehat.kemkes.go.id/isi-piringku-kebutuhan-gizi-harian-seimbang", sourceLabel: "Panduan Isi Piringku · Kemenkes RI" },
      { title: "Simpan rempah agar aromanya awet", category: "Tips Praktis", text: "Letakkan rempah kering di wadah rapat, jauh dari panas dan kelembapan.", image: "rawon.png" },
      { title: "Siapkan bahan sebelum mulai memasak", category: "Tips Praktis", text: "Cuci, potong, dan ukur bahan lebih dulu agar proses memasak rapi dan lancar.", image: "nasi-goreng.png" },
      { title: "Jaga talenan tetap bersih", category: "Tips Praktis", text: "Pisahkan talenan bahan mentah dan siap santap untuk menjaga kebersihan dapur.", image: "gado-gado.png" },
    ];
    const articleCard = (article) => `<article class="portal-article-card"><img src="./assets/recipes/${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" loading="lazy"><div><small>${escapeHtml(article.category)}</small><h2>${escapeHtml(article.title)}</h2><p>${escapeHtml(article.text)}</p>${article.sourceUrl ? `<a class="portal-article-source" href="${escapeHtml(article.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(article.sourceLabel || "Baca sumber")}</a>` : ""}</div></article>`;
    const hero = document.getElementById("portal-hero");
    const heroTitle = document.getElementById("portal-hero-title");
    if (hero && heroTitle) {
      const topic = hero.dataset.heroTopic;
      const custom = {
        Bahan: [
          { title: "Cari resep dari bahan yang ada", category: "Bahan Makanan", text: "Pilih bahan di daftar atau ketik nama resep untuk melihat kecocokannya.", image: "ayam-betutu.png" },
          { title: "Mulai dari ayam, telur, atau tempe", category: "Bahan Makanan", text: "Pencarian akan menampilkan resep yang memakai bahan pilihanmu.", image: "tempe-orek.png" },
          { title: "Pilih sayuran yang tersedia", category: "Bahan Makanan", text: "Gunakan daftar bahan untuk mencari resep sayur yang ada di katalog.", image: "sayur-asem.png" },
        ],
      };
      const picks = custom[topic] ? custom[topic] : topic === "Tips"
        ? articleData.filter((article) => article.category === "Tips Praktis")
        : topic === "Nutrisi"
        ? articleData.filter((article) => article.category === "Nutrisi")
        : articleData.filter((article) => article.category.includes("Kuliner") || article.category === "Jelajah Rasa" || article.category === "Kenal Masakan");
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
    if (kulinerGrid) kulinerGrid.innerHTML = articleData.filter((article) => article.category.includes("Kuliner") || article.category === "Jelajah Rasa" || article.category === "Kenal Masakan").map(articleCard).join("");
    const nutrisiGrid = document.getElementById("nutrisi-article-grid");
    if (nutrisiGrid) nutrisiGrid.innerHTML = articleData.filter((article) => article.category === "Nutrisi").map(articleCard).join("");
    const featureGrid = document.getElementById("portal-feature-grid");
    if (featureGrid) {
      const topic = document.querySelector("[data-hero-topic]")?.dataset.heroTopic;
      const list = topic === "Nutrisi" ? articleData.filter((article) => article.category === "Nutrisi") : articleData.filter((article) => article.category.includes("Kuliner") || article.category === "Jelajah Rasa" || article.category === "Kenal Masakan");
      featureGrid.innerHTML = list.map(articleCard).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupStandalonePortalPages();
  }, { once: true });
})();
