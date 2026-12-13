/* ==========================================================================
   Dapur Nusantara — Aplikasi Katalog Resep Masakan Nusantara
   Pure Vanilla JS: Katalog, Filter Bahan & Waktu, Mode Step-by-Step
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Dataset resep bersama (dipisah ke resep-data.js)
     ------------------------------------------------------------------------ */
  const DEFAULT_RECIPES = window.DAPUR_RECIPES || [];

  /* ------------------------------------------------------------------------
     State & Persistence Helpers
     ------------------------------------------------------------------------ */
  const state = {
    recipes: [],
    filters: {
      search: "",
      category: "Semua",
      ingredients: [],
      ingredientMatchMode: "any", // 'any' | 'all'
      cookTime: "all", // 'all' | '<=20' | '<=30' | '31-60' | '>60'
      region: "Semua",
      difficulty: "Semua",
      sort: "popular",
    },
    activeModalRecipeId: null,
    modalCheckedIngredients: new Set(),
    cooking: {
      recipeId: null,
      stepIndex: 0,
      fontSize: "normal", // 'normal' | 'large' | 'xlarge'
      timerSeconds: 0,
      timerRunning: false,
      timerInterval: null,
      completed: false,
    },
  };

  function loadInitialState() {
    state.recipes = [...DEFAULT_RECIPES];
  }

  /* ------------------------------------------------------------------------
     Security & Formatting Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatAmount(num) {
    if (!Number.isFinite(num) || num <= 0) return "";
    const rounded = Math.round(num * 4) / 4;
    const whole = Math.floor(rounded);
    const frac = rounded - whole;
    const fracMap = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
    const fracStr = fracMap[frac] || "";
    if (whole === 0 && fracStr) return fracStr;
    if (fracStr) return `${whole}${fracStr}`;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, "");
  }

  function formatClock(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function createFallbackSvg(title) {
    const clean = String(title || "Dapur Nusantara").slice(0, 28);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#111111"/>
      <circle cx="400" cy="250" r="110" fill="#E63946" opacity="0.35"/>
      <circle cx="400" cy="250" r="76" fill="#FFB703" opacity="0.4"/>
      <text x="400" y="262" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI, sans-serif" font-size="36" font-weight="800">Nusantara</text>
      <text x="400" y="425" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="600">${clean.replace(/[<>&"']/g, "")}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function playTimerChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch (_err) {
      // Ignore audio blocks
    }
  }


  /* ------------------------------------------------------------------------
     Global Search (dipakai header di semua halaman, tidak terikat halaman aktif)
     ------------------------------------------------------------------------ */
  function normalizeSearch(value) {
    return String(value ?? "").toLocaleLowerCase("id").trim();
  }

  function recipeSearchText(recipe) {
    const ingredients = (recipe.ingredients || []).map((item) => item.name).join(" ");
    const steps = (recipe.steps || []).map((step) => `${step.title} ${step.text}`).join(" ");
    return normalizeSearch(
      [
        recipe.title,
        recipe.region,
        recipe.regionLabel,
        recipe.category,
        recipe.flavor,
        recipe.difficulty,
        recipe.summary,
        (recipe.mainIngredients || []).join(" "),
        ingredients,
        steps,
      ].join(" ")
    );
  }

  function searchRecipes(query) {
    const q = normalizeSearch(query);
    if (!q) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    const matches = [];

    state.recipes.forEach((recipe) => {
      const haystack = recipeSearchText(recipe);
      if (!terms.every((term) => haystack.includes(term))) return;

      const title = normalizeSearch(recipe.title);
      const region = normalizeSearch(`${recipe.region || ""} ${recipe.regionLabel || ""}`);
      const category = normalizeSearch(recipe.category);
      const mains = normalizeSearch((recipe.mainIngredients || []).join(" "));
      const flavor = normalizeSearch(recipe.flavor);
      const difficulty = normalizeSearch(recipe.difficulty);

      let score = 0;
      if (title === q) score += 120;
      else if (title.startsWith(q)) score += 80;
      else if (title.includes(q)) score += 55;
      if (region.includes(q)) score += 30;
      if (mains.includes(q)) score += 32;
      if (category.includes(q)) score += 24;
      if (flavor.includes(q)) score += 14;
      if (difficulty.includes(q)) score += 10;
      if (score === 0) score = 5;

      matches.push({ recipe, score });
    });

    return matches
      .sort((a, b) => b.score - a.score || (b.recipe.rating || 0) - (a.recipe.rating || 0))
      .map((item) => item.recipe);
  }

  /* ------------------------------------------------------------------------
     Catalog Filtering, Sorting & Card Rendering (beranda.html)
     ------------------------------------------------------------------------ */
  function setupCatalogPage() {
    const grid = document.getElementById("recipeGrid");
    if (!grid) return;

    const searchInput = document.getElementById("recipeSearchInput");
    const searchForm = document.getElementById("heroSearchForm");
    const searchClear = document.getElementById("searchClearBtn");
    const regionSelect = document.getElementById("regionFilter");
    const difficultySelect = document.getElementById("difficultyFilter");
    const sortSelect = document.getElementById("sortFilter");
    const filterPanel = document.getElementById("filterPanel");
    const filterToggleBtn = document.getElementById("filterToggleBtn");
    const resetAllBtn = document.getElementById("resetAllFiltersBtn");
    const emptyResetBtn = document.getElementById("emptyResetBtn");

    let searchTimer = null;
    searchInput?.addEventListener("input", () => {
      if (searchClear) searchClear.hidden = searchInput.value.trim().length === 0;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.filters.search = searchInput.value.trim();
        renderCatalog();
      }, 150);
    });

    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.filters.search = (searchInput?.value || "").trim();
      // Jika sedang di tampilan portal (Bahan/Tips/Kuliner), kembalikan ke feed beranda dulu.
      document.querySelectorAll("[data-home-section]").forEach((section) => { section.hidden = false; });
      document.querySelectorAll(".portal-view").forEach((section) => { section.hidden = true; });
      renderCatalog();
      document.getElementById("katalogResep")?.scrollIntoView({ behavior: "smooth" });
    });

    searchClear?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchClear.hidden = true;
      state.filters.search = "";
      renderCatalog();
    });

    document.querySelectorAll("[data-quick-query]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.quickQuery || "";
        if (searchInput) searchInput.value = q;
        if (searchClear) searchClear.hidden = q.length === 0;
        state.filters.search = q;
        renderCatalog();
        document.getElementById("katalogResep")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.category = btn.dataset.category || "Semua";
        document.querySelectorAll("[data-category]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog();
      });
    });

    document.querySelectorAll("[data-ingredient]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ing = btn.dataset.ingredient;
        if (!ing) return;
        const idx = state.filters.ingredients.indexOf(ing);
        if (idx >= 0) {
          state.filters.ingredients.splice(idx, 1);
          btn.classList.remove("active");
        } else {
          state.filters.ingredients.push(ing);
          btn.classList.add("active");
        }
        renderCatalog();
      });
    });

    document.querySelectorAll("[data-match-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.ingredientMatchMode = btn.dataset.matchMode || "any";
        document.querySelectorAll("[data-match-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog();
      });
    });

    document.querySelectorAll("[data-cook-time]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.cookTime = btn.dataset.cookTime || "all";
        document.querySelectorAll("[data-cook-time]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog();
      });
    });

    regionSelect?.addEventListener("change", () => {
      state.filters.region = regionSelect.value;
      renderCatalog();
    });

    difficultySelect?.addEventListener("change", () => {
      state.filters.difficulty = difficultySelect.value;
      renderCatalog();
    });

    sortSelect?.addEventListener("change", () => {
      state.filters.sort = sortSelect.value;
      renderCatalog();
    });

    filterToggleBtn?.addEventListener("click", () => {
      const collapsed = filterPanel?.classList.toggle("collapsed");
      filterToggleBtn.setAttribute("aria-expanded", String(!collapsed));
      filterToggleBtn.textContent = collapsed ? "Pilih Filter" : "Sembunyikan Filter";
    });

    const resetFilters = () => {
      state.filters = {
        search: "",
        category: "Semua",
        ingredients: [],
        ingredientMatchMode: "any",
        cookTime: "all",
        region: "Semua",
        difficulty: "Semua",
        sort: "popular",
      };
      if (searchInput) searchInput.value = "";
      if (searchClear) searchClear.hidden = true;
      if (regionSelect) regionSelect.value = "Semua";
      if (difficultySelect) difficultySelect.value = "Semua";
      if (sortSelect) sortSelect.value = "popular";
      document.querySelectorAll("[data-category]").forEach((b) => b.classList.toggle("active", b.dataset.category === "Semua"));
      document.querySelectorAll("[data-ingredient]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll("[data-match-mode]").forEach((b) => b.classList.toggle("active", b.dataset.matchMode === "any"));
      document.querySelectorAll("[data-cook-time]").forEach((b) => b.classList.toggle("active", b.dataset.cookTime === "all"));
      renderCatalog();
    };

    resetAllBtn?.addEventListener("click", resetFilters);
    emptyResetBtn?.addEventListener("click", resetFilters);

    setupHeroShowcaseSlider();

    // Pencarian dari header halaman lain: beranda.html?q=...
    const initialQuery = (new URLSearchParams(window.location.search).get("q") || "").trim().slice(0, 80);
    if (initialQuery && searchInput) {
      searchInput.value = initialQuery;
      if (searchClear) searchClear.hidden = false;
      state.filters.search = initialQuery;
    }
    renderCatalog();
    if (initialQuery) document.getElementById("katalogResep")?.scrollIntoView();
  }

  function setupHeroShowcaseSlider() {
    const mediaBox = document.getElementById("heroShowcaseMedia");
    const currentImg = document.getElementById("heroSlideCurrent");
    const nextImg = document.getElementById("heroSlideNext");
    const titleEl = document.getElementById("heroShowcaseTitle");
    const metaEl = document.getElementById("heroShowcaseMeta");
    const ctaBtn = document.getElementById("heroShowcaseBtn");
    const showcaseCard = mediaBox?.closest(".hero-showcase");

    if (!mediaBox || !currentImg || !nextImg || !titleEl || !metaEl || !ctaBtn) return;

    const EXCLUDED_HERO_IDS = new Set([
      "soto-ayam-lamongan",
      "gado-gado-siram",
      "tempe-orek-kecap",
      "mie-goreng-aceh",
    ]);
    const slides = state.recipes.filter((recipe) => !EXCLUDED_HERO_IDS.has(recipe.id));
    if (slides.length === 0) return;

    let activeIndex = 0;
    let isTransitioning = false;
    let isPaused = false;
    let slideTimeout = null;

    const applyImageFallback = (imgEl, recipeTitle) => {
      imgEl.onerror = () => {
        imgEl.src = createFallbackSvg(recipeTitle);
      };
    };

    const syncCaption = (recipe) => {
      titleEl.textContent = recipe.title;
      metaEl.textContent = `${recipe.regionLabel || recipe.region} · ${recipe.cookTime} mnt · ★ ${recipe.rating.toFixed(1)}`;
    };

    currentImg.src = slides[0].image;
    currentImg.alt = slides[0].title;
    applyImageFallback(currentImg, slides[0].title);
    syncCaption(slides[0]);

    ctaBtn.addEventListener("click", () => {
      const activeRecipe = slides[activeIndex];
      if (activeRecipe) openRecipeModal(activeRecipe.id);
    });

    showcaseCard?.addEventListener("mouseenter", () => {
      isPaused = true;
    });
    showcaseCard?.addEventListener("mouseleave", () => {
      isPaused = false;
    });

   return;

    setInterval(() => {
      if (isPaused || isTransitioning || state.activeModalRecipeId || state.cooking.recipeId) return;

      const nextIndex = (activeIndex + 1) % slides.length;
      const nextRecipe = slides[nextIndex];

      isTransitioning = true;
      nextImg.src = nextRecipe.image;
      nextImg.alt = nextRecipe.title;
      applyImageFallback(nextImg, nextRecipe.title);

      void mediaBox.offsetWidth;
      mediaBox.classList.add("is-sliding");
      syncCaption(nextRecipe);
      activeIndex = nextIndex;

      clearTimeout(slideTimeout);
      slideTimeout = setTimeout(() => {
        currentImg.src = nextRecipe.image;
        currentImg.alt = nextRecipe.title;
        applyImageFallback(currentImg, nextRecipe.title);
        mediaBox.classList.remove("is-sliding");
        isTransitioning = false;
      }, 620);
    }, 3300);
  }

  function getFilteredRecipes() {
    const f = state.filters;
    const query = f.search.toLowerCase();

    const filtered = state.recipes.filter((recipe) => {
      if (f.category !== "Semua" && recipe.category !== f.category) return false;
      if (f.region !== "Semua" && recipe.region !== f.region) return false;
      if (f.difficulty !== "Semua" && recipe.difficulty !== f.difficulty) return false;

      if (f.cookTime === "<=20" && recipe.cookTime > 20) return false;
      if (f.cookTime === "<=30" && recipe.cookTime > 30) return false;
      if (f.cookTime === "31-60" && (recipe.cookTime < 31 || recipe.cookTime > 60)) return false;
      if (f.cookTime === ">60" && recipe.cookTime <= 60) return false;

      if (f.ingredients.length > 0) {
        const tags = recipe.mainIngredients || [];
        const matched =
          f.ingredientMatchMode === "all"
            ? f.ingredients.every((ing) => tags.includes(ing))
            : f.ingredients.some((ing) => tags.includes(ing));
        if (!matched) return false;
      }

      if (query) {
        const haystack = [
          recipe.title,
          recipe.region,
          recipe.regionLabel,
          recipe.category,
          recipe.flavor,
          recipe.summary,
          ...(recipe.mainIngredients || []),
          ...recipe.ingredients.map((i) => i.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      switch (f.sort) {
        case "fastest":
          return a.cookTime - b.cookTime;
        case "rating":
          return b.rating - a.rating;
        case "calories":
          return a.calories - b.calories;
        default:
          return b.popularity - a.popularity;
      }
    });

    return filtered;
  }

  function renderActiveFilterChips() {
    const bar = document.getElementById("activeFiltersBar");
    if (!bar) return;
    const f = state.filters;
    const chips = [];
    if (f.search) chips.push(`Cari: "${f.search}"`);
    if (f.category !== "Semua") chips.push(f.category);
    if (f.region !== "Semua") chips.push(f.region);
    if (f.difficulty !== "Semua") chips.push(`Level: ${f.difficulty}`);
    if (f.cookTime !== "all") chips.push(`Waktu: ${f.cookTime} mnt`);
    f.ingredients.forEach((ing) => chips.push(ing));

    bar.innerHTML = chips.map((label) => `<span class="active-tag">${escapeHtml(label)}</span>`).join("");
  }

  function renderCatalog() {
    const grid = document.getElementById("recipeGrid");
    const emptyState = document.getElementById("emptyState");
    const countEl = document.getElementById("resultsCountText");
    if (!grid) return;

    const list = getFilteredRecipes();
    if (countEl) {
      countEl.textContent = `Menampilkan ${list.length} dari ${state.recipes.length} Resep Nusantara`;
    }
    renderActiveFilterChips();

    if (list.length === 0) {
      grid.innerHTML = "";
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    grid.innerHTML = list.map((recipe) => buildRecipeCardHtml(recipe)).join("");

    grid.querySelectorAll("img[data-recipe-img]").forEach((img) => {
      img.addEventListener("error", () => {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = "1";
          img.src = createFallbackSvg(img.alt);
        }
      });
    });

    grid.querySelectorAll("[data-open-recipe]").forEach((el) => {
      el.addEventListener("click", () => openRecipeModal(el.dataset.openRecipe));
    });
  }

  function buildRecipeCardHtml(recipe) {
    return `
      <article class="recipe-card" data-recipe-id="${escapeHtml(recipe.id)}">
        <div class="recipe-card-media" data-open-recipe="${escapeHtml(recipe.id)}">
          <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" loading="lazy" data-recipe-img="1" />
          <div class="recipe-card-scrim"></div>
          <div class="card-badges-top">
            <span class="region-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
              ${escapeHtml(recipe.regionLabel || recipe.region)}
            </span>
          </div>
          <div class="card-badges-bottom">
            <span class="media-pill">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              ${escapeHtml(recipe.cookTime)} mnt
            </span>
            <span class="media-pill">${escapeHtml(recipe.calories)} kkal</span>
          </div>
        </div>
        <div class="recipe-card-body">
          <div class="card-tags-row">
            <span class="card-pill card-pill--accent">${escapeHtml(recipe.category)}</span>
            <span class="card-pill">${escapeHtml(recipe.flavor)}</span>
          </div>
          <h3 class="recipe-card-title" data-open-recipe="${escapeHtml(recipe.id)}">${escapeHtml(recipe.title)}</h3>
          <p class="recipe-card-desc">${escapeHtml(recipe.summary)}</p>
          <div class="recipe-meta-strip">
            <span class="meta-item">★ ${escapeHtml(recipe.rating.toFixed(1))}</span>
            <span class="meta-item">${escapeHtml(recipe.difficulty)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm btn-block" data-open-recipe="${escapeHtml(recipe.id)}">
              Lihat Resep
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Recipe Detail Modal
     ------------------------------------------------------------------------ */
  function setupRecipeModal() {
    const backdrop = document.getElementById("recipeModalBackdrop");
    const closeBtn = document.getElementById("closeRecipeModalBtn");
    if (!backdrop) return;

    closeBtn?.addEventListener("click", closeRecipeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeRecipeModal();
    });

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-recipe]");
      if (!trigger || trigger.closest("#recipeGrid")) return;
      openRecipeModal(trigger.dataset.openRecipe);
    });

    document.getElementById("modalStartCookBtn")?.addEventListener("click", () => {
      if (state.activeModalRecipeId) {
        const targetId = state.activeModalRecipeId;
        closeRecipeModal();
        openCookingMode(targetId);
      }
    });
  }

  function openRecipeModal(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    const backdrop = document.getElementById("recipeModalBackdrop");
    if (!recipe || !backdrop) return;

    state.activeModalRecipeId = recipe.id;
    state.modalCheckedIngredients = new Set();

    const img = document.getElementById("modalRecipeImg");
    if (img) {
      img.src = recipe.image;
      img.alt = recipe.title;
      img.onerror = () => {
        img.src = createFallbackSvg(recipe.title);
      };
    }

    document.getElementById("modalRecipeTags").innerHTML = `
      <span class="card-pill card-pill--accent">${escapeHtml(recipe.regionLabel || recipe.region)}</span>
      <span class="card-pill">${escapeHtml(recipe.category)}</span>
      <span class="card-pill">${escapeHtml(recipe.cookTime)} mnt · ${escapeHtml(recipe.difficulty)}</span>
    `;
    document.getElementById("modalRecipeTitle").textContent = recipe.title;
    document.getElementById("modalRecipeSummary").textContent = recipe.summary;

    document.getElementById("modalNutritionGrid").innerHTML = `
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.calories)}</span><span class="nutrition-lbl">kkal*</span></div>
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.nutrition.protein)}</span><span class="nutrition-lbl">Protein*</span></div>
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.nutrition.carbs)}</span><span class="nutrition-lbl">Karbo*</span></div>
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.nutrition.fat)}</span><span class="nutrition-lbl">Lemak*</span></div>
      <p class="nutrition-note">*Perkiraan untuk 1 porsi.</p>
    `;

    renderModalIngredients();
    renderModalSteps(recipe);

    backdrop.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function renderModalIngredients() {
    const recipe = state.recipes.find((r) => r.id === state.activeModalRecipeId);
    const listEl = document.getElementById("modalIngredientsList");
    if (!recipe || !listEl) return;

    listEl.innerHTML = recipe.ingredients
      .map((ing, idx) => {
        const amountText = formatAmount(ing.amount);
        const checked = state.modalCheckedIngredients.has(idx);
        return `
          <li class="ingredient-item ${checked ? "has-item" : ""}">
            <label class="ingredient-check-label">
              <input type="checkbox" data-modal-ing-check="${idx}" ${checked ? "checked" : ""} />
              <span class="ingredient-name-text">
                <span class="ingredient-amount">${escapeHtml(amountText)} ${escapeHtml(ing.unit)}</span>
                ${escapeHtml(ing.name)}
              </span>
            </label>
          </li>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-modal-ing-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.modalIngCheck);
        if (cb.checked) state.modalCheckedIngredients.add(idx);
        else state.modalCheckedIngredients.delete(idx);
        renderModalIngredients();
      });
    });
  }

  function renderModalSteps(recipe) {
    const stepsEl = document.getElementById("modalStepsPreview");
    if (!stepsEl) return;
    stepsEl.innerHTML = recipe.steps
      .map(
        (step, idx) => `
        <li class="step-preview-item">
          <span class="step-num-badge">${idx + 1}</span>
          <div>
            <div class="step-preview-title">
              <span>${escapeHtml(step.title)}</span>
              ${step.durationMinutes ? `<span class="step-time-pill">⏱ ${escapeHtml(step.durationMinutes)} mnt</span>` : ""}
            </div>
            <p class="step-preview-text">${escapeHtml(step.text)}</p>
          </div>
        </li>
      `
      )
      .join("");
  }

  function closeRecipeModal() {
    const backdrop = document.getElementById("recipeModalBackdrop");
    if (!backdrop) return;
    backdrop.hidden = true;
    state.activeModalRecipeId = null;
    if (!state.cooking.recipeId) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* ------------------------------------------------------------------------
     Step-by-Step Cooking Mode Reader + Interactive Timer
     ------------------------------------------------------------------------ */
  function setupCookingMode() {
    const overlay = document.getElementById("cookingModeOverlay");
    if (!overlay) return;

    document.getElementById("cookExitBtn")?.addEventListener("click", closeCookingMode);
    document.getElementById("cookPrevBtn")?.addEventListener("click", () => moveCookingStep(-1));
    document.getElementById("cookNextBtn")?.addEventListener("click", () => moveCookingStep(1));

    document.getElementById("cookFontDecreaseBtn")?.addEventListener("click", () => {
      const order = ["normal", "large", "xlarge"];
      const idx = order.indexOf(state.cooking.fontSize);
      if (idx > 0) {
        state.cooking.fontSize = order[idx - 1];
        applyCookingFontSize();
      }
    });

    document.getElementById("cookFontIncreaseBtn")?.addEventListener("click", () => {
      const order = ["normal", "large", "xlarge"];
      const idx = order.indexOf(state.cooking.fontSize);
      if (idx < order.length - 1) {
        state.cooking.fontSize = order[idx + 1];
        applyCookingFontSize();
      }
    });

    document.getElementById("cookTimerToggleBtn")?.addEventListener("click", toggleCookingTimer);
    document.getElementById("cookTimerResetBtn")?.addEventListener("click", resetCookingTimer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.cooking.recipeId) {
          closeCookingMode();
          return;
        }
        if (state.activeModalRecipeId) {
          closeRecipeModal();
          return;
        }
      }

      if (!state.cooking.recipeId) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        moveCookingStep(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveCookingStep(-1);
      } else if (e.code === "Space") {
        e.preventDefault();
        toggleCookingTimer();
      }
    });
  }

  function openCookingMode(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    const overlay = document.getElementById("cookingModeOverlay");
    if (!recipe || !overlay) return;

    stopCookingTimerInterval();
    state.cooking.recipeId = recipe.id;
    state.cooking.stepIndex = 0;
    state.cooking.completed = false;

    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    renderCookingStep();
  }

  function closeCookingMode() {
    const overlay = document.getElementById("cookingModeOverlay");
    stopCookingTimerInterval();
    state.cooking.recipeId = null;
    state.cooking.completed = false;
    if (overlay) overlay.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  function stopCookingTimerInterval() {
    if (state.cooking.timerInterval) {
      clearInterval(state.cooking.timerInterval);
      state.cooking.timerInterval = null;
    }
    state.cooking.timerRunning = false;
  }

  function moveCookingStep(delta) {
    const recipe = state.recipes.find((r) => r.id === state.cooking.recipeId);
    if (!recipe) return;

    if (state.cooking.completed) {
      if (delta < 0) {
        state.cooking.completed = false;
        state.cooking.stepIndex = recipe.steps.length - 1;
        renderCookingStep();
      } else {
        closeCookingMode();
      }
      return;
    }

    const nextIdx = state.cooking.stepIndex + delta;
    if (nextIdx < 0) return;
    if (nextIdx >= recipe.steps.length) {
      stopCookingTimerInterval();
      state.cooking.completed = true;
      renderCookingCompletion(recipe);
      return;
    }

    state.cooking.stepIndex = nextIdx;
    renderCookingStep();
  }

  function applyCookingFontSize() {
    const card = document.getElementById("cookCard");
    if (card) card.setAttribute("data-font", state.cooking.fontSize);
  }

  function renderCookingStep() {
    const recipe = state.recipes.find((r) => r.id === state.cooking.recipeId);
    if (!recipe) return;

    stopCookingTimerInterval();
    const step = recipe.steps[state.cooking.stepIndex];
    const total = recipe.steps.length;
    const currentNum = state.cooking.stepIndex + 1;

    document.getElementById("cookRecipeName").textContent = recipe.title;
    const cookBar = document.getElementById("cookProgressBar");
    if (cookBar) cookBar.value = Math.round((currentNum / total) * 100);
    document.getElementById("cookStepBadge").textContent = `Langkah ${currentNum} dari ${total}`;
    document.getElementById("cookStepDurationBadge").textContent = step.durationMinutes
      ? `Estimasi ${step.durationMinutes} menit`
      : "Tanpa batas waktu";
    document.getElementById("cookStepHeading").textContent = step.title;
    document.getElementById("cookStepText").textContent = step.text;

    const ingBox = document.getElementById("cookStepIngredients");
    const used = step.ingredientsUsed || [];
    ingBox.innerHTML = used.length
      ? used.map((item) => `<li class="cook-step-ing-pill">${escapeHtml(item)}</li>`).join("")
      : `<li class="cook-step-ing-pill">Siapkan alat masak bersih</li>`;

    const tipBox = document.getElementById("cookTipBox");
    if (step.tip) {
      tipBox.hidden = false;
      tipBox.innerHTML = `<strong>Tips Dapur:</strong> ${escapeHtml(step.tip)}`;
    } else {
      tipBox.hidden = true;
    }

    state.cooking.timerSeconds = (step.durationMinutes || 5) * 60;
    updateCookingTimerUI();

    const prevBtn = document.getElementById("cookPrevBtn");
    const nextBtn = document.getElementById("cookNextBtn");
    if (prevBtn) prevBtn.disabled = state.cooking.stepIndex === 0;
    if (nextBtn) {
      nextBtn.textContent = currentNum === total ? "Selesai Memasak ✓" : "Berikutnya →";
    }

    document.getElementById("cookToolsGrid").hidden = false;
    applyCookingFontSize();
  }

  function renderCookingCompletion(recipe) {
    const cookBar = document.getElementById("cookProgressBar");
    if (cookBar) cookBar.value = 100;
    document.getElementById("cookStepBadge").textContent = "Masakan Selesai!";
    document.getElementById("cookStepDurationBadge").textContent = `${recipe.steps.length} langkah tuntas`;
    document.getElementById("cookStepHeading").textContent = `Selamat menikmati ${recipe.title}!`;
    document.getElementById("cookStepText").textContent =
      "Semua langkah memasak telah Anda selesaikan. Sajikan selagi hangat bersama keluarga tercinta, atau simpan resep ini untuk dimasak ulang nanti.";
    document.getElementById("cookToolsGrid").hidden = true;
    document.getElementById("cookTipBox").hidden = true;

    const prevBtn = document.getElementById("cookPrevBtn");
    const nextBtn = document.getElementById("cookNextBtn");
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.textContent = "Tutup Mode Memasak";
  }

  function updateCookingTimerUI() {
    const display = document.getElementById("cookTimerDisplay");
    const toggleBtn = document.getElementById("cookTimerToggleBtn");
    if (display) display.textContent = formatClock(state.cooking.timerSeconds);
    if (toggleBtn) toggleBtn.textContent = state.cooking.timerRunning ? "Jeda Timer" : "Mulai Timer";
  }

  function toggleCookingTimer() {
    if (state.cooking.completed) return;
    if (state.cooking.timerRunning) {
      stopCookingTimerInterval();
      updateCookingTimerUI();
      return;
    }

    if (state.cooking.timerSeconds <= 0) {
      resetCookingTimer();
    }

    state.cooking.timerRunning = true;
    updateCookingTimerUI();
    state.cooking.timerInterval = setInterval(() => {
      if (state.cooking.timerSeconds > 0) {
        state.cooking.timerSeconds -= 1;
        updateCookingTimerUI();
      }
      if (state.cooking.timerSeconds <= 0) {
        stopCookingTimerInterval();
        updateCookingTimerUI();
        playTimerChime();
        showToast("Waktu langkah memasak selesai!");
      }
    }, 1000);
  }

  function resetCookingTimer() {
    const recipe = state.recipes.find((r) => r.id === state.cooking.recipeId);
    if (!recipe) return;
    stopCookingTimerInterval();
    const step = recipe.steps[state.cooking.stepIndex];
    state.cooking.timerSeconds = (step?.durationMinutes || 5) * 60;
    updateCookingTimerUI();
  }


  /* ------------------------------------------------------------------------
     Public API & Bootstrap
     ------------------------------------------------------------------------ */
  window.DapurApp = {
    state,
    escapeHtml,
    formatAmount,
    showToast,
    searchRecipes,
    openRecipeModal,
    closeRecipeModal,
    openCookingMode,
  };

  document.addEventListener("DOMContentLoaded", () => {
    loadInitialState();
    setupCatalogPage();
    setupRecipeModal();
    setupCookingMode();

    const params = new URLSearchParams(window.location.search);
    const resepId = params.get("resep");
    if (resepId) openRecipeModal(resepId);
  });
})();
