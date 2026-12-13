/* Shared navigation, global search suggestions, and scroll-stable header behavior. */
(() => {
  const initMenu = () => {
    const header = document.querySelector(".site-header");
    const nav = document.getElementById("navLinks");
    const navToggle = document.getElementById("navToggle");
    const menuToggle = document.getElementById("portal-menu-toggle");
    const megaMenu = document.getElementById("portal-mega-menu");
    const searchWrap = document.getElementById("headerSearch");
    const searchToggle = document.getElementById("headerSearchToggle");
    const searchForm = document.getElementById("headerSearchForm");
    const searchInput = searchForm ? searchForm.querySelector("input") : null;

    const escapeHtml = (value) =>
      String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    const normalize = (value) => String(value ?? "").toLocaleLowerCase("id").trim();
    const recipes = Array.isArray(window.DAPUR_RECIPES) ? window.DAPUR_RECIPES : [];

    const page = location.pathname.split("/").pop() || "index.html";
    nav?.querySelectorAll("a.nav-link").forEach((link) => {
      const current = new URL(link.href, location.href).pathname.split("/").pop() === page;
      link.classList.toggle("active", current);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (page === "beranda.html" || page === "index.html") {
      menuToggle?.classList.add("active");
      menuToggle?.setAttribute("aria-current", "page");
    }

    /* ---- Global search suggestions (same behavior on every page) ---- */
    const highlight = (text, query) => {
      const source = String(text ?? "");
      const q = normalize(query);
      if (!q) return escapeHtml(source);
      const index = normalize(source).indexOf(q);
      if (index < 0) return escapeHtml(source);
      return (
        escapeHtml(source.slice(0, index)) +
        `<mark>${escapeHtml(source.slice(index, index + q.length))}</mark>` +
        escapeHtml(source.slice(index + q.length))
      );
    };

    const iconFor = (type) => {
      if (type === "Resep") return "◍";
      if (type === "Bahan") return "❖";
      if (type === "Daerah") return "◈";
      if (type === "Kategori") return "▤";
      if (type === "Rasa") return "✿";
      return "★";
    };

    const keywordPool = (() => {
      const seen = new Map();
      const add = (value, type, detail) => {
        const label = String(value ?? "").trim();
        const key = normalize(label);
        if (!key || seen.has(key)) return;
        seen.set(key, { type, label, detail });
      };
      recipes.forEach((recipe) => {
        (recipe.mainIngredients || []).forEach((name) =>
          add(name, "Bahan", "Cari resep dengan bahan ini")
        );
        add(recipe.regionLabel || recipe.region, "Daerah", "Cari resep dari daerah ini");
        add(recipe.category, "Kategori", "Cari resep kategori ini");
        add(recipe.flavor, "Rasa", "Cari resep dengan rasa ini");
      });
      return [...seen.values()];
    })();

    const buildSuggestions = (rawQuery) => {
      const query = normalize(rawQuery);
      if (!query) return [];
      const items = [];
      const seen = new Set();
      const push = (item) => {
        const key = normalize(item.label);
        if (!key || seen.has(key)) return;
        seen.add(key);
        items.push(item);
      };

      const searchRecipes = window.DapurApp?.searchRecipes;
      const recipeMatches =
        typeof searchRecipes === "function" ? searchRecipes(rawQuery) : [];

      /* 1. Resep yang cocok dengan judul, bahan, daerah, atau langkah. */
      recipeMatches.slice(0, 5).forEach((recipe) => {
        push({
          type: "Resep",
          label: recipe.title,
          detail: `${recipe.regionLabel || recipe.region} · ${recipe.category}`,
          href: `beranda.html?resep=${encodeURIComponent(recipe.id)}`,
          recipeId: recipe.id,
        });
      });

      /* 2. Kata kunci lain (bahan/daerah/kategori/rasa) yang cocok. */
      keywordPool
        .filter((item) => normalize(item.label).includes(query))
        .slice(0, 5)
        .forEach((item) => {
          push({
            ...item,
            href: `beranda.html?cari=${encodeURIComponent(item.label)}`,
          });
        });

      /* 3. Jamin minimal 3 saran dengan rekomendasi populer bila perlu. */
      if (query.length >= 2 && items.length < 3) {
        const popular = [...recipes].sort((a, b) => (b.rating || 0) - (a.rating || 0));
        for (const recipe of popular) {
          if (items.length >= 3) break;
          push({
            type: "Rekomendasi",
            label: recipe.title,
            detail: `${recipe.regionLabel || recipe.region} · ${recipe.category}`,
            href: `beranda.html?resep=${encodeURIComponent(recipe.id)}`,
            recipeId: recipe.id,
          });
        }
      }

      return items.slice(0, 7);
    };

    let suggestEl = null;
    let suggestItems = [];
    let activeIndex = -1;

    const hideSuggest = () => {
      if (suggestEl) suggestEl.hidden = true;
      suggestItems = [];
      activeIndex = -1;
      searchInput?.setAttribute("aria-expanded", "false");
      searchInput?.removeAttribute("aria-activedescendant");
    };

    const closeSearch = () => {
      searchWrap?.classList.remove("is-open");
      searchToggle?.setAttribute("aria-expanded", "false");
      hideSuggest();
    };

    const selectSuggest = (item) => {
      if (!item) return;
      const canOpenInline =
        item.recipeId &&
        document.getElementById("recipeModalBackdrop") &&
        typeof window.DapurApp?.openRecipeModal === "function";
      hideSuggest();
      if (canOpenInline) {
        closeSearch();
        window.DapurApp.openRecipeModal(item.recipeId);
        return;
      }
      window.location.href = item.href;
    };

    const setActive = (index) => {
      if (!suggestEl) return;
      const options = suggestEl.querySelectorAll("[data-suggest-index]");
      if (!options.length) return;
      activeIndex = ((index % options.length) + options.length) % options.length;
      options.forEach((option, i) => {
        const isActive = i === activeIndex;
        option.classList.toggle("is-active", isActive);
        option.setAttribute("aria-selected", String(isActive));
      });
      searchInput?.setAttribute("aria-activedescendant", `headerSearchOption${activeIndex}`);
      options[activeIndex].scrollIntoView({ block: "nearest" });
    };

    const renderSuggest = (query) => {
      if (!suggestEl || !searchInput) return;
      suggestItems = buildSuggestions(query);
      activeIndex = -1;
      if (!query.trim() || !suggestItems.length) {
        hideSuggest();
        return;
      }
      suggestEl.innerHTML = suggestItems
        .map(
          (item, index) => `
            <button type="button" class="header-search-suggest__item" role="option" id="headerSearchOption${index}" data-suggest-index="${index}" aria-selected="false">
              <span class="header-search-suggest__icon" aria-hidden="true">${iconFor(item.type)}</span>
              <span class="header-search-suggest__text">
                <span class="header-search-suggest__label">${highlight(item.label, query.trim())}</span>
                <span class="header-search-suggest__detail">${escapeHtml(item.type)}${item.detail ? ` · ${escapeHtml(item.detail)}` : ""}</span>
              </span>
            </button>`
        )
        .join("");
      suggestEl.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");
      searchWrap?.classList.add("is-open");
      searchToggle?.setAttribute("aria-expanded", "true");
    };

    if (searchWrap && searchForm && searchInput) {
      suggestEl = document.createElement("div");
      suggestEl.className = "header-search-suggest";
      suggestEl.id = "headerSearchSuggest";
      suggestEl.setAttribute("role", "listbox");
      suggestEl.setAttribute("aria-label", "Saran pencarian");
      suggestEl.hidden = true;
      searchWrap.appendChild(suggestEl);

      searchInput.setAttribute("autocomplete", "off");
      searchInput.setAttribute("aria-autocomplete", "list");
      searchInput.setAttribute("aria-controls", suggestEl.id);
      searchInput.setAttribute("aria-expanded", "false");

      const initialQuery = new URLSearchParams(location.search).get("cari");
      if (initialQuery) searchInput.value = initialQuery;

      searchInput.addEventListener("input", () => renderSuggest(searchInput.value));
      searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) renderSuggest(searchInput.value);
      });
      searchInput.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          if (suggestEl.hidden || !suggestItems.length) return;
          event.preventDefault();
          setActive(activeIndex + (event.key === "ArrowDown" ? 1 : -1));
        } else if (event.key === "Escape") {
          hideSuggest();
        }
      });
      /* Keep focus on the input so the suggestion click is not lost to blur. */
      suggestEl.addEventListener("mousedown", (event) => event.preventDefault());
      suggestEl.addEventListener("click", (event) => {
        const option = event.target.closest("[data-suggest-index]");
        if (!option) return;
        selectSuggest(suggestItems[Number(option.dataset.suggestIndex)]);
      });
      searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const rawQuery = searchInput.value.trim();
        if (!rawQuery) {
          searchInput.focus();
          return;
        }
        if (activeIndex >= 0 && suggestItems[activeIndex]) {
          selectSuggest(suggestItems[activeIndex]);
          return;
        }
        /* Selalu menuju halaman hasil yang sama, dari halaman mana pun. */
        window.location.href = `beranda.html?cari=${encodeURIComponent(rawQuery)}`;
      });
    }

    navToggle?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    menuToggle?.addEventListener("click", () => {
      megaMenu.hidden = !megaMenu.hidden;
      menuToggle.setAttribute("aria-expanded", String(!megaMenu.hidden));
    });
    searchToggle?.addEventListener("click", () => {
      const open = searchWrap.classList.toggle("is-open");
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open) {
        requestAnimationFrame(() => {
          searchInput?.focus();
          if (searchInput?.value.trim()) renderSuggest(searchInput.value);
        });
      } else {
        hideSuggest();
        searchInput?.blur();
      }
    });

    document.addEventListener("click", (event) => {
      if (megaMenu && !event.target.closest(".nav-recipes")) {
        megaMenu.hidden = true;
        menuToggle?.setAttribute("aria-expanded", "false");
      }
      if (searchWrap && !searchWrap.contains(event.target)) {
        closeSearch();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (megaMenu) megaMenu.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
      closeSearch();
      nav?.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });

    if (header) {
      let compact = false;
      let ticking = false;
      const update = () => {
        const y = window.scrollY;
        if (!compact && y > 80) compact = true;
        else if (compact && y < 40) compact = false;
        header.classList.toggle("is-compact", compact);
        ticking = false;
      };
      window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      }, { passive: true });
      update();
    }

    document.getElementById("portal-chat-close")?.addEventListener("click", () => {
      document.getElementById("portal-chat-greeting").hidden = true;
    });
    document.getElementById("portal-chat-button")?.addEventListener("click", () => {
      const greeting = document.getElementById("portal-chat-greeting");
      greeting.hidden = !greeting.hidden;
    });
    const backTop = document.getElementById("portal-back-top");
    if (backTop) {
      window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 300), { passive: true });
      backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMenu, { once: true });
  else initMenu();
})();
