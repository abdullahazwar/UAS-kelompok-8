/* Kontrol geser artikel di halaman tips.
   Pencarian header ditangani menu.js secara global di semua halaman. */
(() => {
  const grid = document.getElementById("tipsArticleGrid");
  const count = document.getElementById("tipsResultCount");
  const cards = [...(grid?.querySelectorAll(".tips-article-card") || [])];

  const scrollByCard = (direction) => {
    const card = grid?.querySelector(".tips-article-card:not([hidden])");
    if (!card) return;
    grid.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
    const button = document.getElementById(direction < 0 ? "tipsScrollPrev" : "tipsScrollNext");
    const animation = direction < 0 ? "is-animating-left" : "is-animating-right";
    button?.classList.remove("is-animating-left", "is-animating-right");
    void button?.offsetWidth;
    button?.classList.add(animation);
    button?.addEventListener("animationend", () => button.classList.remove(animation), { once: true });
  };

  document.getElementById("tipsScrollPrev")?.addEventListener("click", () => scrollByCard(-1));
  document.getElementById("tipsScrollNext")?.addEventListener("click", () => scrollByCard(1));

  if (count) count.textContent = `${cards.length} artikel`;
})();
