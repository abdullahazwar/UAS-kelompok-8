/* Interaksi khusus halaman beranda. */
(() => {
  "use strict";
  const { state, escapeHtml, searchRecipes } = window.DapurApp;
  function setupRecipePortal() {
    const root = document.querySelector(".portal-home-extra");
    if (!root) return;
    const recipes = state.recipes;
    const asset = (name) => `./assets/recipes/${name}`;
    const stories = [
      { img: "klepon.png", label: "Klepon", id: "klepon-pandan-gula-merah" },
      { img: "mie-aceh.png", label: "Mi Aceh", id: "mie-goreng-aceh" },
      { img: "rendang.png", label: "Rendang", id: "rendang-minang" },
      { img: "gado-gado.png", label: "Gado-gado", id: "gado-gado-siram" },
      { img: "soto-lamongan.png", label: "Soto Lamongan", id: "soto-ayam-lamongan" },
      { img: "nasi-goreng.png", label: "Nasi goreng", id: "nasi-goreng-kampung" },
      { img: "tempe-orek.png", label: "Tempe orek", id: "tempe-orek-kecap" },
    ];
    const articles = [
      { title: "Klepon matang akan mengapung", category: "Tips Praktis", text: "Masukkan klepon satu per satu ke air mendidih. Angkat saat sudah mengapung, lalu gulingkan di kelapa parut.", image: "klepon.png" },
      { title: "Mi Aceh: pilih goreng atau berkuah", category: "Kenal Masakan", text: "Bumbu rempahnya tetap kuat di dua versi. Atur banyak kuah sesuai selera saat memasak.", image: "mie-aceh.png" },
      { title: "Jaga api saat memasak rendang", category: "Dapur & Teknik", text: "Setelah santan menyusut, kecilkan api dan aduk bagian dasar wajan agar bumbu tidak cepat gosong.", image: "rendang.png" },
      { title: "Saus kacang gado-gado bisa diatur kekentalannya", category: "Tips Praktis", text: "Tambahkan air sedikit demi sedikit sambil diaduk sampai saus mudah disiram ke sayuran.", image: "gado-gado.png" },
      { title: "Koya ditambahkan saat soto akan disajikan", category: "Dapur & Teknik", text: "Taburkan koya di mangkuk sesaat sebelum makan supaya aromanya terasa dan teksturnya tidak cepat lembek.", image: "soto-lamongan.png" },
      { title: "Nasi dingin cocok untuk nasi goreng", category: "Tips Praktis", text: "Nasi yang sudah dingin lebih mudah diurai di wajan. Pisahkan gumpalannya sebelum mulai menumis.", image: "nasi-goreng.png" },
    ];
    const card = (recipe) => `<article class="portal-recipe-card"><div class="portal-recipe-card__media" data-open-recipe="${escapeHtml(recipe.id)}"><img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" loading="lazy"></div><div class="portal-recipe-card__body"><h3 data-open-recipe="${escapeHtml(recipe.id)}">${escapeHtml(recipe.title)}</h3><div class="portal-recipe-card__meta"><span>★ ${escapeHtml(Number(recipe.rating).toFixed(1))}</span><span>◷ ${escapeHtml(recipe.cookTime)} mnt</span></div></div></article>`;
    const promoData = [
      { title: "Hangatkan hari dengan rasa rumah", image: "rendang.png", tag: "CERITA DARI SUMATERA", id: "rendang-minang" },
      { title: "Ada cerita di setiap suapan", image: "klepon.png", tag: "MANISNYA TRADISI", id: "klepon-pandan-gula-merah" },
      { title: "Masak seru, mulai dari yang ada", image: "mie-aceh.png", tag: "MENU FAVORIT", id: "mie-goreng-aceh" },
    ];
    const promoTrack = document.getElementById("portal-promo-track");
    promoTrack.innerHTML = promoData.map((item, i) => `<article class="portal-promo-card${i === 1 ? " is-active" : ""}" data-promo-card="${i}" data-open-recipe="${escapeHtml(item.id)}" style="--promo-image:url('${escapeHtml(asset(item.image))}')"><small>${escapeHtml(item.tag)}</small><h2>${escapeHtml(item.title)}</h2></article>`).join("");
    document.getElementById("portal-promo-dots").innerHTML = promoData.map((_, i) => `<button type="button" class="portal-dot${i === 1 ? " is-active" : ""}" data-portal-promo="${i}" aria-label="Promo ${i + 1}"></button>`).join("");
    document.getElementById("portal-story-list").innerHTML = stories.map((story) => `<button type="button" class="portal-story" data-open-recipe="${escapeHtml(story.id)}" aria-label="Lihat resep ${escapeHtml(story.label)}"><span><img src="${escapeHtml(asset(story.img))}" alt="" loading="lazy"></span><small>${escapeHtml(story.label)}</small></button>`).join("");
    document.getElementById("portal-favorites").innerHTML = recipes.slice(0, 6).map(card).join("");
    document.getElementById("portal-today").innerHTML = recipes.filter((recipe) => recipe.cookTime <= 45).sort((a, b) => a.cookTime - b.cookTime).slice(0, 6).map(card).join("");
    const premiumTrack = document.getElementById("portal-premium");
    if (premiumTrack) premiumTrack.innerHTML = [...recipes].sort((a, b) => b.rating - a.rating).slice(0, 6).map(card).join("");
    const latestArticles = document.getElementById("portal-latest-articles");
    if (latestArticles) latestArticles.innerHTML = articles.slice(0, 3).map((article) => `<article class="portal-article-card"><img src="${escapeHtml(asset(article.image))}" alt="" loading="lazy"><div><small>${escapeHtml(article.category)}</small><h2>${escapeHtml(article.title)}</h2><p>${escapeHtml(article.text)}</p></div></article>`).join("");
    const updateIngredients = () => {
      const search = document.getElementById("portal-ingredient-search");
      const resultCount = document.getElementById("portal-result-count");
      const results = document.getElementById("portal-ingredient-results");
      const empty = document.getElementById("portal-empty");
      if (!search || !resultCount || !results || !empty) return;
      const selected = [...document.querySelectorAll("#portal-ingredient-list input:checked")].map((input) => input.value);
      const query = search.value.trim().toLocaleLowerCase("id");
      document.querySelectorAll(".portal-ingredient").forEach((row) => { row.hidden = !row.textContent.toLocaleLowerCase("id").includes(query); });
      const matches = selected.length ? recipes.filter((recipe) => selected.some((item) => (recipe.mainIngredients || []).some((value) => value.toLowerCase().includes(item.toLowerCase())))) : [];
      resultCount.textContent = selected.length ? `${matches.length} resep cocok` : "";
      results.innerHTML = matches.map(card).join("");
      empty.hidden = selected.length > 0;
    };
    const setActivePromo = (i) => {
      promoTrack.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      document.querySelectorAll("[data-promo-card]").forEach((el, index) => el.classList.toggle("is-active", i === index));
      document.querySelectorAll("[data-portal-promo]").forEach((dot, index) => dot.classList.toggle("is-active", i === index));
    };
    let promoIndex = 1;
    setInterval(() => {
      const r = promoTrack.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      promoIndex = (promoIndex + 1) % promoTrack.children.length;
      setActivePromo(promoIndex);
    }, 4000);
    document.addEventListener("click", (event) => {
      const carousel = event.target.closest("[data-portal-scroll]");
      if (carousel) {
        const track = document.getElementById(carousel.dataset.portalScroll);
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          track.scrollBy({ left: 280, behavior: "smooth" });
        }
        return;
      }
      const promoDot = event.target.closest("[data-portal-promo]");
      if (promoDot) { setActivePromo(Number(promoDot.dataset.portalPromo)); return; }
    });

    /* Hasil pencarian global (?cari=...) selalu dirender di halaman ini,
       sehingga pencarian dari halaman mana pun berakhir di tempat yang sama. */
    const searchQuery = (new URLSearchParams(location.search).get("cari") || "").trim();
    if (searchQuery) {
      const matches = typeof searchRecipes === "function" ? searchRecipes(searchQuery) : [];
      const feed = document.querySelector(".home-feed");
      if (feed) {
        const section = document.createElement("section");
        section.className = "home-block container search-results";
        section.setAttribute("aria-labelledby", "searchResultsHead");
        section.innerHTML = `
          <div class="portal-section-head">
            <h2 id="searchResultsHead">Hasil pencarian “${escapeHtml(searchQuery)}”</h2>
            <a href="beranda.html">Hapus pencarian</a>
          </div>
          <p class="search-results__count">${matches.length} resep ditemukan</p>
          ${
            matches.length
              ? `<div class="portal-recipe-grid search-results__grid">${matches.map(card).join("")}</div>`
              : `<div class="portal-empty"><span>✳</span><h3>Resep tidak ditemukan</h3><p>Coba kata kunci lain, misalnya nama masakan, bahan, atau daerah.</p></div>`
          }
        `;
        feed.insertBefore(section, feed.firstElementChild);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".portal-home-extra")) setupRecipePortal();
  }, { once: true });
})();
