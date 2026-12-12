/* Shared navigation, search, and scroll-stable header behavior. */
(() => {
  const initMenu = () => {
    const header = document.querySelector(".site-header");
    const nav = document.getElementById("navLinks");
    const navToggle = document.getElementById("navToggle");
    const menuToggle = document.getElementById("portal-menu-toggle");
    const megaMenu = document.getElementById("portal-mega-menu");
    const searchWrap = document.getElementById("headerSearch");
    const searchToggle = document.getElementById("headerSearchToggle");
    const searchInput = document.querySelector("#headerSearchForm input");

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
      if (open) requestAnimationFrame(() => searchInput?.focus());
      else searchInput?.blur();
    });

    document.addEventListener("click", (event) => {
      if (megaMenu && !event.target.closest(".nav-recipes")) {
        megaMenu.hidden = true;
        menuToggle?.setAttribute("aria-expanded", "false");
      }
      if (searchWrap && !searchWrap.contains(event.target)) {
        searchWrap.classList.remove("is-open");
        searchToggle?.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (megaMenu) megaMenu.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
      searchWrap?.classList.remove("is-open");
      searchToggle?.setAttribute("aria-expanded", "false");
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
