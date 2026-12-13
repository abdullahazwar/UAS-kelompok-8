(() => {
  const search = document.querySelector("#headerSearchForm input");
  const form = document.getElementById("headerSearchForm");
  const grid = document.getElementById("tipsArticleGrid");
  const cards = [...(grid?.querySelectorAll(".tips-article-card") || [])];
  const count = document.getElementById("tipsResultCount");
  const empty = document.getElementById("tipsEmpty");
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

  const filter = () => {
    const query = search.value.trim().toLocaleLowerCase("id");
    let visible = 0;
    cards.forEach((card) => {
      const matchesQuery = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("id").includes(query);
      card.hidden = !matchesQuery;
      if (!card.hidden) visible += 1;
    });
    count.textContent = `${visible} artikel`;
    empty.hidden = visible > 0;
    clearSearch.hidden = !search.value;
  };

  search?.addEventListener("input", filter);
  form?.addEventListener("submit", (event) => { event.preventDefault(); filter(); });
  document.getElementById("tipsScrollPrev")?.addEventListener("click", () => scrollByCard(-1));
  document.getElementById("tipsScrollNext")?.addEventListener("click", () => scrollByCard(1));

  filter();
})();
