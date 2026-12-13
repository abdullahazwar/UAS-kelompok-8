/* Kontrol geser artikel + modal penjelasan tips.
   Pencarian header ditangani menu.js secara global di semua halaman. */
(() => {
  const grid = document.getElementById("tipsArticleGrid");
  const count = document.getElementById("tipsResultCount");
  const cards = [...(grid?.querySelectorAll(".tips-article-card") || [])];

  /* Penjelasan per kartu, urutannya sama dengan kartu di tips.html. */
  const details = [
    {
      intro: "Garam yang terlanjur banyak tidak bisa “dihapus”, tapi rasanya bisa diseimbangkan lagi. Perbaiki bertahap sambil terus mencicipi.",
      steps: [
        "Tambah cairan tawar: tuang air atau kaldu tanpa garam secukupnya, lalu didihkan sebentar.",
        "Tambah bahan tawar: masukkan lebih banyak sayur, kentang, atau protein yang belum dibumbui agar rasa asinnya terbagi.",
        "Seimbangkan rasa: tambahkan perasan jeruk nipis, sejumput gula, atau tomat. Asam dan manis membantu persepsi rasa asin terasa lebih ringan.",
      ],
    },
    {
      intro: "Santan pecah biasanya karena kuah mendidih terlalu kuat terlalu lama, atau bahan asam masuk terlalu awal. Lemak dan airnya terpisah sehingga tampak berminyak dan tidak menyatu.",
      steps: [
        "Kecilkan api: santan cukup mendidih halus, jangan sampai bergolak besar.",
        "Aduk perlahan dasar wajan terus-menerus agar santan tidak menggumpal dan tidak pecah.",
        "Penyelamatan: matikan api, tuang 2–3 sendok makan air hangat, lalu aduk di atas api kecil sampai kuah kembali menyatu. Masukkan santan kental paling terakhir dan bahan asam seperti tomat setelahnya.",
      ],
    },
    {
      intro: "Cara mengentalkan tergantung jenis kuahnya. Pilih satu cara, lalu tuang bertahap sambil diaduk — kuah yang terlalu kental lebih sulit diperbaiki.",
      steps: [
        "Reduksi: didihkan dengan api kecil tanpa tutup sampai volume menyusut dan rasa lebih pekat. Cocok untuk sup, soto, dan semur.",
        "Larutan maizena: campur 1 sendok teh maizena dengan 1 sendok makan air dingin untuk tiap 250 ml kuah, tuang sedikit demi sedikit sambil diaduk sampai kekentalan pas.",
        "Untuk kuah santan, hindari maizena berlebihan karena teksturnya bisa lengket. Cukup didihkan sebentar dengan api kecil sambil terus diaduk.",
      ],
    },
    {
      intro: "Aroma tumisan datang dari bumbu yang ditumis sampai harum di minyak panas, bukan sampai gosong. Urutan memasukkan bahan menentukan hasilnya.",
      steps: [
        "Panaskan wajan dan minyak secukupnya, lalu masukkan bumbu aromatik yang keras lebih dulu: bawang merah, bawang putih, cabai, dan terasi.",
        "Tumis dengan api sedang sambil diaduk sampai harum dan minyaknya keluar (pecah minyak).",
        "Rempah kering seperti ketumbar dan kunyit bubuk masuk setelah bumbu harum. Bahan berair — tomat, santan, atau kaldu — masukkan terakhir.",
      ],
    },
    {
      intro: "Telur dan ikan lengket biasanya karena wajan belum benar-benar panas, atau bahan terlalu sering digeser sebelum permukaannya terbentuk kerak.",
      steps: [
        "Panaskan wajan dulu, baru tuang minyak dan tunggu sampai minyak panas sebelum bahan masuk.",
        "Keringkan permukaan ikan dengan tisu dapur; untuk ikan, baluran tepung tipis juga membantu.",
        "Jangan geser bahan sampai bagian bawahnya matang dan lepas sendiri dari wajan. Jangan masukkan terlalu banyak bahan sekaligus karena suhunya turun dan mudah lengket.",
      ],
    },
    {
      intro: "Sendok makan dan sendok teh tidak punya takaran gram yang pasti karena sendok tiap rumah berbeda. Angka di bawah adalah perkiraan umum — untuk hasil yang presisi, timbangan dapur paling akurat.",
      steps: [
        "1 sendok teh ≈ 5 ml. 1 sendok makan ≈ 15 ml.",
        "Per 1 sendok makan: tepung terigu ≈ 8–10 gram, gula pasir ≈ 12–15 gram, garam ≈ 18 gram.",
        "1 gelas belimbing ≈ 240 ml. Ratakan sendok (tidak munjung) bila memakai patokan ini.",
      ],
    },
    {
      intro: "Pengganti santan bekerja paling baik bila gurihnya mendekati santan. Sesuaikan pilihan dengan masakannya — untuk rendang dan opor, alternatif cair tidak akan memberi hasil yang persis sama.",
      steps: [
        "Susu evaporasi: paling mirip untuk kuah dan gulai rumahan, bisa ditambah sedikit air sesuai kekentalan yang diinginkan.",
        "Susu cair + mentega: campur 1 gelas susu dengan 1 sendok makan mentega cair untuk sensasi gurih pada sup dan kuah bening.",
        "Santan bubuk atau kelapa parut segar yang diperas sendiri: pilihan paling aman untuk masakan bersantan kental.",
      ],
    },
    {
      intro: "Cabai cepat layu dan busuk karena lembap dan bercampur cabai yang sudah rusak. Kuncinya: kering dan bersih sejak masuk kulkas.",
      steps: [
        "Jangan cuci cabai sebelum disimpan. Cabai basah lebih cepat berjamur.",
        "Buang cabai yang sudah lunak atau berbercak hitam, lalu keringkan permukaan cabai yang sehat dengan tisu dapur.",
        "Simpan dalam wadah kedap udara beralas tisu kering di kulkas, ganti tisu bila sudah lembap. Cabai utuh bertahan lebih lama daripada cabai yang sudah dipotong.",
      ],
    },
    {
      intro: "Wajan lengket bukan hanya soal bawaan bahan — wajannya sendiri perlu bersih, kering, dan terlapisi minyak tipis agar permukaannya tetap licin.",
      steps: [
        "Cuci dengan air hangat dan sikat lembut setelah selesai dipakai. Hindari rendam lama yang membuat kotoran mengeras.",
        "Keringkan sepenuhnya di atas api kecil, jangan dibiarkan mengering sendiri.",
        "Sebelum disimpan, olesi lapisan minyak yang sangat tipis ke seluruh permukaan (terutama wajan besi cor dan baja karbon). Simpan di tempat kering.",
      ],
    },
  ];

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

  /* Modal penjelasan: klik / Enter / Space pada kartu membuka tips-nya. */
  const backdrop = document.getElementById("tipsModalBackdrop");
  const closeBtn = document.getElementById("tipsModalClose");
  const modalImg = document.getElementById("tipsModalImage");
  const modalTitle = document.getElementById("tipsModalTitle");
  const modalIntro = document.getElementById("tipsModalIntro");
  const modalSteps = document.getElementById("tipsModalSteps");
  let lastCard = null;

  const openTip = (card, index) => {
    const detail = details[index];
    if (!backdrop || !detail) return;
    lastCard = card;
    modalImg.src = card.querySelector("img")?.src || "";
    modalImg.alt = card.querySelector("img")?.alt || "";
    modalTitle.textContent = card.querySelector("h3")?.textContent.trim() || "";
    modalIntro.textContent = detail.intro;
    modalSteps.replaceChildren(...detail.steps.map((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      return li;
    }));
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeTip = () => {
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    lastCard?.focus();
  };

  cards.forEach((card, index) => {
    const title = card.querySelector("h3")?.textContent.trim();
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    if (title) card.setAttribute("aria-label", `Baca penjelasan: ${title}`);
    card.addEventListener("click", () => openTip(card, index));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openTip(card, index);
      }
    });
  });

  closeBtn?.addEventListener("click", closeTip);
  backdrop?.addEventListener("click", (event) => { if (event.target === backdrop) closeTip(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop && !backdrop.hidden) closeTip();
  });
})();
