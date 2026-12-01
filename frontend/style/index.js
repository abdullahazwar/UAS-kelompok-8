/* ==========================================================================
   Dapur Nusantara — Aplikasi Katalog Resep Masakan Nusantara
   Pure Vanilla JS: Katalog, Filter Bahan & Waktu, Mode Step-by-Step, Daftar Belanja
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    SHOPPING: "dapurNusantara_shoppingList",
    BOOKMARKS: "dapurNusantara_bookmarks",
    CUSTOM_RECIPES: "dapurNusantara_customRecipes",
  };

  /* ------------------------------------------------------------------------
     Dataset 12 Resep Autentik Nusantara
     ------------------------------------------------------------------------ */
  const DEFAULT_RECIPES = [
    {
      id: "rendang-minang",
      title: "Rendang Daging Sapi Minang",
      region: "Sumatera",
      regionLabel: "Sumatera Barat",
      category: "Ayam & Daging",
      flavor: "Gurih Rempah",
      cookTime: 120,
      prepTime: 25,
      servings: 6,
      difficulty: "Ahli",
      rating: 4.9,
      popularity: 985,
      calories: 468,
      nutrition: { protein: "32g", carbs: "9g", fat: "34g" },
      image: "./assets/recipes/rendang.png",
      summary:
        "Potongan daging sapi empuk yang dimasak perlahan bersama santan kental dan racikan rempah Minang hingga berkaramel harum.",
      mainIngredients: ["Daging Sapi", "Santan", "Cabai"],
      ingredients: [
        { name: "Daging sapi has dalam / sandung lamur", amount: 750, unit: "gram", category: "Protein" },
        { name: "Santan kental dari kelapa tua", amount: 1000, unit: "ml", category: "Bahan Pokok" },
        { name: "Cabai merah keriting", amount: 12, unit: "buah", category: "Sayur & Rempah" },
        { name: "Bawang merah", amount: 10, unit: "siung", category: "Bumbu Dapur" },
        { name: "Bawang putih", amount: 6, unit: "siung", category: "Bumbu Dapur" },
        { name: "Lengkuas memarkan", amount: 4, unit: "cm", category: "Sayur & Rempah" },
        { name: "Serai memarkan", amount: 2, unit: "batang", category: "Sayur & Rempah" },
        { name: "Daun kunyit & daun jeruk", amount: 4, unit: "lembar", category: "Sayur & Rempah" },
        { name: "Garam & gula aren sisir", amount: 1.5, unit: "sdt", category: "Bumbu Dapur" },
      ],
      steps: [
        {
          title: "Haluskan Bumbu Dasar Minang",
          text: "Haluskan cabai merah keriting, bawang merah, bawang putih, jahe, dan kemiri hingga menjadi pasta bumbu merah yang merata.",
          durationMinutes: 8,
          tip: "Tambahkan sedikit minyak goreng saat memblender agar bumbu mudah halus tanpa perlu terlalu banyak air.",
          ingredientsUsed: ["Cabai merah keriting", "Bawang merah", "Bawang putih"],
        },
        {
          title: "Didihkan Santan & Rempah Daun",
          text: "Tuang santan kental ke wajan lebar, masukkan serai, lengkuas, daun kunyit, daun jeruk, dan bumbu halus. Masak sambil terus diaduk agar santan tidak pecah.",
          durationMinutes: 15,
          tip: "Gunakan api sedang sambil menimba-nimba santan hingga mendidih rata sebelum daging dimasukkan.",
          ingredientsUsed: ["Santan kental dari kelapa tua", "Serai memarkan", "Lengkuas memarkan", "Daun kunyit & daun jeruk"],
        },
        {
          title: "Ungkep Daging Hingga Kalio",
          text: "Masukkan potongan daging sapi, aduk rata. Kecilkan api dan masak perlahan hingga santan menyusut, berminyak, dan berubah menjadi kalio cokelat keemasan.",
          durationMinutes: 55,
          tip: "Potong daging melawan arah serat sekitar 4x4 cm agar tidak mudah hancur saat proses pengadukan lama.",
          ingredientsUsed: ["Daging sapi has dalam / sandung lamur", "Garam & gula aren sisir"],
        },
        {
          title: "Sangrai Hingga Rendang Gelap Harum",
          text: "Kecilkan api ke paling rendah, aduk perlahan dari bagian dasar wajan agar bumbu dan dedak kelapa tidak gosong hingga berwarna cokelat gelap pekat.",
          durationMinutes: 42,
          tip: "Matikan api saat bumbu sudah kering berminyak dan menempel sempurna di permukaan daging.",
          ingredientsUsed: ["Daging sapi has dalam / sandung lamur"],
        },
      ],
    },
    {
      id: "soto-ayam-lamongan",
      title: "Soto Ayam Lamongan Koya Gurih",
      region: "Jawa",
      regionLabel: "Jawa Timur",
      category: "Sup & Soto",
      flavor: "Gurih Segar",
      cookTime: 40,
      prepTime: 15,
      servings: 4,
      difficulty: "Mudah",
      rating: 4.8,
      popularity: 940,
      calories: 365,
      nutrition: { protein: "29g", carbs: "28g", fat: "14g" },
      image: "./assets/recipes/soto-lamongan.png",
      summary:
        "Kuah kaldu kunyit bening kaya rempah disajikan bersama suwiran ayam, soun, telur rebus, dan taburan koya kerupuk udang yang gurih.",
      mainIngredients: ["Ayam", "Telur", "Sayuran"],
      ingredients: [
        { name: "Dada & paha ayam kampung", amount: 500, unit: "gram", category: "Protein" },
        { name: "Telur ayam rebus belah dua", amount: 4, unit: "butir", category: "Protein" },
        { name: "Soun kering seduh air panas", amount: 100, unit: "gram", category: "Bahan Pokok" },
        { name: "Kobis / kol iris tipis", amount: 120, unit: "gram", category: "Sayur & Rempah" },
        { name: "Kunyit bakar & jahe", amount: 4, unit: "cm", category: "Sayur & Rempah" },
        { name: "Bawang putih & kemiri sangrai", amount: 6, unit: "siung", category: "Bumbu Dapur" },
        { name: "Serai, daun salam & daun jeruk", amount: 4, unit: "lembar", category: "Sayur & Rempah" },
        { name: "Kerupuk udang goreng (untuk koya)", amount: 60, unit: "gram", category: "Bahan Pokok" },
      ],
      steps: [
        {
          title: "Rebus Kaldu Ayam Gurih",
          text: "Rebus ayam dalam 1,5 liter air dengan api sedang hingga mendidih. Buang buih kotoran di permukaan agar kuah soto tetap bening dan segar.",
          durationMinutes: 15,
          tip: "Membakar kunyit sebelum dihaluskan menghilangkan bau langu sekaligus memperkaya warna kuning keemasan.",
          ingredientsUsed: ["Dada & paha ayam kampung"],
        },
        {
          title: "Tumis Bumbu Kuning Harum",
          text: "Haluskan kunyit bakar, bawang putih, kemiri sangrai, dan ketumbar. Tumis bersama serai, daun salam, dan daun jeruk hingga harum matang, lalu tuang ke panci kaldu.",
          durationMinutes: 10,
          tip: "Pastikan bumbu ditumis sampai benar-benar tanak dan harum sebelum masuk ke kuah rebusan.",
          ingredientsUsed: ["Kunyit bakar & jahe", "Bawang putih & kemiri sangrai", "Serai, daun salam & daun jeruk"],
        },
        {
          title: "Haluskan Bubuk Koya & Suwir Ayam",
          text: "Angkat ayam dari kuah, goreng sebentar bagian luarnya lalu suwir-suwir. Haluskan kerupuk udang bersama bawang putih goreng menjadi bubuk koya.",
          durationMinutes: 10,
          tip: "Simpan bubuk koya di toples kedap udara agar tetap renyah saat ditaburkan di atas kuah panas.",
          ingredientsUsed: ["Kerupuk udang goreng (untuk koya)", "Dada & paha ayam kampung"],
        },
        {
          title: "Tata Mangkuk & Sajikan Hangat",
          text: "Susun soun, irisan kol, suwiran ayam, dan telur rebus di mangkuk. Siram kuah soto mendidih, taburi bubuk koya dan seledri, sajikan bersama jeruk nipis.",
          durationMinutes: 5,
          tip: "Tambahkan perasan jeruk nipis sesaat sebelum disantap agar kesegarannya maksimal.",
          ingredientsUsed: ["Soun kering seduh air panas", "Kobis / kol iris tipis", "Telur ayam rebus belah dua"],
        },
      ],
    },
    {
      id: "nasi-goreng-kampung",
      title: "Nasi Goreng Kampung Terasi",
      region: "Jawa",
      regionLabel: "Nusantara Klasik",
      category: "Nasi & Mie",
      flavor: "Pedas Gurih",
      cookTime: 18,
      prepTime: 10,
      servings: 2,
      difficulty: "Mudah",
      rating: 4.9,
      popularity: 970,
      calories: 430,
      nutrition: { protein: "18g", carbs: "54g", fat: "15g" },
      image: "./assets/recipes/nasi-goreng.png",
      summary:
        "Nasi goreng rumahan beraroma smokey dengan bumbu ulek bawang-terasi bakar, telur mata sapi, dan kerupuk udang renyah.",
      mainIngredients: ["Beras & Mie", "Telur", "Cabai"],
      ingredients: [
        { name: "Nasi putih pera dingin", amount: 400, unit: "gram", category: "Bahan Pokok" },
        { name: "Telur ayam", amount: 3, unit: "butir", category: "Protein" },
        { name: "Cabai merah & rawit", amount: 6, unit: "buah", category: "Sayur & Rempah" },
        { name: "Bawang merah & bawang putih", amount: 7, unit: "siung", category: "Bumbu Dapur" },
        { name: "Terasi udang bakar", amount: 1, unit: "sdt", category: "Bumbu Dapur" },
        { name: "Kecap manis", amount: 2, unit: "sdm", category: "Bumbu Dapur" },
        { name: "Daun bawang & mentimun", amount: 2, unit: "buah", category: "Sayur & Rempah" },
      ],
      steps: [
        {
          title: "Ulek Kasar Bumbu Kampung",
          text: "Ulek bawang merah, bawang putih, cabai merah, cabai rawit, dan terasi bakar hingga bertekstur agak kasar agar terasa autentik.",
          durationMinutes: 5,
          tip: "Bakar terasi di atas teflon kering selama 30 detik agar aromanya harum maksimal dan tidak amis.",
          ingredientsUsed: ["Cabai merah & rawit", "Bawang merah & bawang putih", "Terasi udang bakar"],
        },
        {
          title: "Tumis Bumbu & Orak-Arik Telur",
          text: "Panaskan minyak di wajan dengan api besar, tumis bumbu ulek sampai harum. Sisihkan ke pinggir wajan, masukkan 1 butir telur dan orak-arik cepat.",
          durationMinutes: 4,
          tip: "Gunakan wajan yang benar-benar panas untuk menghasilkan aroma wok hei khas nasi goreng kaki lima.",
          ingredientsUsed: ["Telur ayam"],
        },
        {
          title: "Aduk Nasi & Karamelisasi Kecap",
          text: "Masukkan nasi putih dingin, aduk cepat hingga terurai. Tuang kecap manis di pinggiran wajan panas lalu aduk rata bersama irisan daun bawang.",
          durationMinutes: 6,
          tip: "Nasi semalam atau nasi dingin bertekstur pera membuat hasil nasi goreng tidak menggumpal.",
          ingredientsUsed: ["Nasi putih pera dingin", "Kecap manis", "Daun bawang & mentimun"],
        },
        {
          title: "Goreng Telur Mata Sapi & Sajikan",
          text: "Angkat nasi goreng ke piring saji, lengkapi dengan telur mata sapi setengah matang, irisan mentimun, tomat, dan kerupuk.",
          durationMinutes: 3,
          tip: "Taburi bawang merah goreng sesaat sebelum disajikan.",
          ingredientsUsed: ["Telur ayam", "Daun bawang & mentimun"],
        },
      ],
    },
    {
      id: "sate-lilit-bali",
      title: "Sate Lilit Ikan Khas Bali",
      region: "Bali",
      regionLabel: "Bali",
      category: "Ikan & Seafood",
      flavor: "Gurih Harum",
      cookTime: 30,
      prepTime: 15,
      servings: 4,
      difficulty: "Sedang",
      rating: 4.8,
      popularity: 865,
      calories: 310,
      nutrition: { protein: "27g", carbs: "7g", fat: "19g" },
      image: "./assets/recipes/sate-lilit.png",
      summary:
        "Daging ikan tenggiri giling berpadu kelapa parut dan bumbu base genep Bali, dililit pada batang serai harum lalu dipanggang hingga keemasan.",
      mainIngredients: ["Ikan", "Santan", "Cabai"],
      ingredients: [
        { name: "Fillet ikan tenggiri giling dingin", amount: 450, unit: "gram", category: "Protein" },
        { name: "Kelapa muda parut kasar", amount: 100, unit: "gram", category: "Bahan Pokok" },
        { name: "Santan kental", amount: 60, unit: "ml", category: "Bahan Pokok" },
        { name: "Batang serai segar (untuk tusuk)", amount: 14, unit: "batang", category: "Sayur & Rempah" },
        { name: "Bumbu base genep (bawang, kunyit, kencur, lengkuas)", amount: 4, unit: "sdm", category: "Bumbu Dapur" },
        { name: "Daun jeruk iris sangat tipis", amount: 5, unit: "lembar", category: "Sayur & Rempah" },
        { name: "Gula merah sisir & garam", amount: 1.5, unit: "sdt", category: "Bumbu Dapur" },
      ],
      steps: [
        {
          title: "Tumis Bumbu Base Genep Bali",
          text: "Tumis bumbu base genep yang terdiri dari bawang merah, bawang putih, kunyit, kencur, lengkuas, dan cabai merah hingga matang harum, lalu dinginkan.",
          durationMinutes: 8,
          tip: "Pastikan bumbu tumis sudah dingin sebelum dicampur ke ikan agar adonan sate tetap kenyal.",
          ingredientsUsed: ["Bumbu base genep (bawang, kunyit, kencur, lengkuas)"],
        },
        {
          title: "Uleni Adonan Ikan & Kelapa",
          text: "Campur ikan tenggiri giling dingin dengan tumisan bumbu, kelapa parut, santan kental, irisan daun jeruk, gula merah, dan garam hingga kalis menyatu.",
          durationMinutes: 7,
          tip: "Gunakan ikan dalam keadaan dingin dari kulkas supaya tekstur adonan padat dan mudah menempel di batang serai.",
          ingredientsUsed: ["Fillet ikan tenggiri giling dingin", "Kelapa muda parut kasar", "Santan kental", "Daun jeruk iris sangat tipis"],
        },
        {
          title: "Lilitkan pada Batang Serai",
          text: "Basahi tangan dengan sedikit minyak, ambil 1,5 sdm adonan lalu lilit dan kepalkan memanjang pada ujung batang serai yang sudah dimemarkan.",
          durationMinutes: 8,
          tip: "Rapatkan pangkal dan ujung lilitan agar sate tidak melorot saat dibolak-balik di panggangan.",
          ingredientsUsed: ["Batang serai segar (untuk tusuk)"],
        },
        {
          title: "Panggang Hingga Harum Kecokelatan",
          text: "Panggang sate lilit di atas bara atau wajan pemanggang bergaris sambil dibalik perlahan hingga matang merata dan beraroma serai bakar.",
          durationMinutes: 7,
          tip: "Sajikan langsung bersama sambal matah segar dan nasi hangat.",
          ingredientsUsed: ["Gula merah sisir & garam"],
        },
      ],
    },
    {
      id: "gado-gado-siram",
      title: "Gado-Gado Siram Bumbu Kacang",
      region: "Jawa",
      regionLabel: "DKI Jakarta",
      category: "Sayur & Lauk",
      flavor: "Gurih Manis",
      cookTime: 25,
      prepTime: 15,
      servings: 4,
      difficulty: "Mudah",
      rating: 4.7,
      popularity: 890,
      calories: 385,
      nutrition: { protein: "16g", carbs: "36g", fat: "21g" },
      image: "./assets/recipes/gado-gado.png",
      summary:
        "Salad sayuran rebus renyah dengan tahu, tempe goreng, dan telur rebus disiram saus kacang medok lembut bergula aren.",
      mainIngredients: ["Sayuran", "Tahu & Tempe", "Telur"],
      ingredients: [
        { name: "Kacang tanah kupas goreng", amount: 200, unit: "gram", category: "Bahan Pokok" },
        { name: "Tahu putih & tempe goreng potong dadu", amount: 250, unit: "gram", category: "Protein" },
        { name: "Telur ayam rebus", amount: 4, unit: "butir", category: "Protein" },
        { name: "Kangkung, kacang panjang & taoge", amount: 300, unit: "gram", category: "Sayur & Rempah" },
        { name: "Kentang rebus & lontong", amount: 250, unit: "gram", category: "Bahan Pokok" },
        { name: "Santan encer", amount: 250, unit: "ml", category: "Bahan Pokok" },
        { name: "Gula aren, cabai merah & asam jawa", amount: 3, unit: "sdm", category: "Bumbu Dapur" },
      ],
      steps: [
        {
          title: "Blanch Sayuran Tetap Renyah",
          text: "Rebus kacang panjang, kangkung, dan taoge secara terpisah dalam air mendidih berdurasi singkat, lalu segera tiriskan ke air es agar warnanya cerah.",
          durationMinutes: 8,
          tip: "Jangan merebus sayuran terlalu lama agar tekstur gado-gado tetap renyah dan nutrisinya terjaga.",
          ingredientsUsed: ["Kangkung, kacang panjang & taoge"],
        },
        {
          title: "Haluskan & Masak Saus Kacang",
          text: "Haluskan kacang tanah goreng bersama cabai merah, bawang putih, dan terasi. Masak di wajan dengan santan encer, gula aren, dan air asam jawa hingga mengental mengilap.",
          durationMinutes: 10,
          tip: "Masak saus dengan api kecil sambil diaduk agar minyak kacang keluar alami dan saus tidak gosong.",
          ingredientsUsed: ["Kacang tanah kupas goreng", "Santan encer", "Gula aren, cabai merah & asam jawa"],
        },
        {
          title: "Goreng Tahu & Tempe Renyah",
          text: "Goreng tahu dan tempe berbumbu garam-ketumbar hingga kuning keemasan, tiriskan lalu potong dadu ukuran sekali suap.",
          durationMinutes: 5,
          tip: "Potong tahu dan tempe saat hangat agar bagian luar tetap garing.",
          ingredientsUsed: ["Tahu putih & tempe goreng potong dadu"],
        },
        {
          title: "Tata Piring & Siram Bumbu",
          text: "Tata lontong, kentang rebus, sayuran, tahu, tempe, dan belahan telur rebus di piring. Siram saus kacang hangat dan lengkapi dengan emping serta bawang goreng.",
          durationMinutes: 2,
          tip: "Sajikan saus terpisah jika ingin dinikmati bertahap agar sayuran tidak cepat berair.",
          ingredientsUsed: ["Telur ayam rebus", "Kentang rebus & lontong"],
        },
      ],
    },
    {
      id: "rawon-surabaya",
      title: "Rawon Daging Kluwek Surabaya",
      region: "Jawa",
      regionLabel: "Jawa Timur",
      category: "Sup & Soto",
      flavor: "Gurih Rempah",
      cookTime: 60,
      prepTime: 20,
      servings: 5,
      difficulty: "Sedang",
      rating: 4.9,
      popularity: 920,
      calories: 410,
      nutrition: { protein: "30g", carbs: "14g", fat: "26g" },
      image: "./assets/recipes/rawon.png",
      summary:
        "Sup daging sapi khas Jawa Timur berkuah hitam pekat dari buah kluwek pilihan, disajikan bersama taoge pendek segar dan telur asin.",
      mainIngredients: ["Daging Sapi", "Telur", "Sayuran"],
      ingredients: [
        { name: "Daging sandung lamur / brisket sapi", amount: 600, unit: "gram", category: "Protein" },
        { name: "Isi buah kluwek tua (rendam air hangat)", amount: 5, unit: "buah", category: "Bumbu Dapur" },
        { name: "Bawang merah & bawang putih", amount: 12, unit: "siung", category: "Bumbu Dapur" },
        { name: "Kunyit, kencur & ketumbar sangrai", amount: 3, unit: "sdt", category: "Bumbu Dapur" },
        { name: "Daun jeruk, serai & lengkuas", amount: 5, unit: "buah", category: "Sayur & Rempah" },
        { name: "Taoge pendek segar & daun bawang", amount: 100, unit: "gram", category: "Sayur & Rempah" },
        { name: "Telur asin rebus belah dua", amount: 3, unit: "butir", category: "Protein" },
      ],
      steps: [
        {
          title: "Pilih & Rendam Isi Kluwek",
          text: "Pecahkan cangkang kluwek, cicipi sedikit isinya untuk memastikan tidak pahit, lalu rendam daging kluwek dalam air panas selama 10 menit hingga lunak.",
          durationMinutes: 10,
          tip: "Pilih kluwek yang berat dan tidak berbunyi saat dikocok agar kuah rawon gurih dan tidak getir.",
          ingredientsUsed: ["Isi buah kluwek tua (rendam air hangat)"],
        },
        {
          title: "Rebus Daging Hingga Empuk",
          text: "Rebus daging sapi dalam 1,8 liter air sampai setengah empuk, angkat dan potong dadu, lalu saring kaldu dagingnya.",
          durationMinutes: 25,
          tip: "Simpan air rebusan daging pertama setelah buih dibuang karena penuh sari kaldu alami.",
          ingredientsUsed: ["Daging sandung lamur / brisket sapi"],
        },
        {
          title: "Tumis Pasta Kluwek & Rempah",
          text: "Haluskan kluwek bersama bawang merah, bawang putih, kunyit, dan ketumbar. Tumis dengan daun jeruk, serai, serta lengkuas sampai harum berminyak.",
          durationMinutes: 10,
          tip: "Tumis bumbu kluwek sampai aromanya keluar wangi kacang dan tidak bau mentah.",
          ingredientsUsed: ["Bawang merah & bawang putih", "Kunyit, kencur & ketumbar sangrai", "Daun jeruk, serai & lengkuas"],
        },
        {
          title: "Masak Kuah Rawon & Sajikan",
          text: "Masukkan tumisan kluwek dan potongan daging ke dalam panci kaldu. Didihkan perlahan 15 menit hingga bumbu meresap, sajikan dengan taoge pendek dan telur asin.",
          durationMinutes: 15,
          tip: "Rawon terasa semakin sedap keesokan harinya setelah bumbu kluwek beristirahat dalam kuah.",
          ingredientsUsed: ["Taoge pendek segar & daun bawang", "Telur asin rebus belah dua"],
        },
      ],
    },
    {
      id: "ayam-betutu-bali",
      title: "Ayam Betutu Kuah Rempah Bali",
      region: "Bali",
      regionLabel: "Bali",
      category: "Ayam & Daging",
      flavor: "Pedas Rempah",
      cookTime: 55,
      prepTime: 20,
      servings: 4,
      difficulty: "Sedang",
      rating: 4.8,
      popularity: 840,
      calories: 445,
      nutrition: { protein: "34g", carbs: "11g", fat: "29g" },
      image: "./assets/recipes/ayam-betutu.png",
      summary:
        "Ayam kampung ungkep dengan bumbu rajang khas Bali melimpah yang meresap sampai ke tulang, lengkap dengan kacang tanah goreng.",
      mainIngredients: ["Ayam", "Cabai", "Sayuran"],
      ingredients: [
        { name: "Ayam kampung potong 4 bagian", amount: 800, unit: "gram", category: "Protein" },
        { name: "Bawang merah & bawang putih rajang", amount: 14, unit: "siung", category: "Bumbu Dapur" },
        { name: "Cabai rawit & cabai merah rajang", amount: 12, unit: "buah", category: "Sayur & Rempah" },
        { name: "Kunyit, kencur, jahe & lengkuas", amount: 6, unit: "cm", category: "Sayur & Rempah" },
        { name: "Serai memarkan & daun salam", amount: 4, unit: "batang", category: "Sayur & Rempah" },
        { name: "Terasi udang & garam", amount: 1.5, unit: "sdt", category: "Bumbu Dapur" },
        { name: "Kangkung rebus & kacang goreng", amount: 150, unit: "gram", category: "Sayur & Rempah" },
      ],
      steps: [
        {
          title: "Rajang Halus Bumbu Betutu",
          text: "Cincang halus bawang merah, bawang putih, cabai, kunyit, kencur, jahe, dan lengkuas. Remas bersama terasi bakar dan minyak kelapa hingga beraroma kuat.",
          durationMinutes: 12,
          tip: "Bumbu rajang kasar memberi tekstur autentik dan aroma segar berbeda dari bumbu blender.",
          ingredientsUsed: ["Bawang merah & bawang putih rajang", "Cabai rawit & cabai merah rajang", "Kunyit, kencur, jahe & lengkuas"],
        },
        {
          title: "Balur & Diamkan Ayam",
          text: "Lumuri potongan ayam kampung dengan seluruh bumbu rajang dan perasan jeruk limau, pijat ringan agar meresap, diamkan 15 menit.",
          durationMinutes: 10,
          tip: "Menggunakan ayam kampung ukuran sedang membuat daging gurih tanpa mudah hancur saat diungkep.",
          ingredientsUsed: ["Ayam kampung potong 4 bagian", "Terasi udang & garam"],
        },
        {
          title: "Ungkep Perlahan dengan Kuah Rempah",
          text: "Susun ayam di panci bertutup bersama serai, daun salam, dan 400 ml air. Masak api kecil selama 30 menit hingga ayam empuk dan kuah menyusut kental.",
          durationMinutes: 28,
          tip: "Tutup panci rapat agar uap rempah berputar dan melembutkan serat ayam.",
          ingredientsUsed: ["Serai memarkan & daun salam"],
        },
        {
          title: "Sajikan dengan Plecing Kangkung",
          text: "Tata ayam betutu berkuah rempah di atas daun pisang, taburi kacang tanah goreng, dan dampingi dengan plecing kangkung segar.",
          durationMinutes: 5,
          tip: "Siram sisa kuah rempah di atas nasi putih hangat untuk sensasi pedas gurih maksimal.",
          ingredientsUsed: ["Kangkung rebus & kacang goreng"],
        },
      ],
    },
    {
      id: "coto-makassar",
      title: "Coto Makassar Kuah Kacang",
      region: "Sulawesi",
      regionLabel: "Sulawesi Selatan",
      category: "Sup & Soto",
      flavor: "Gurih Kaya",
      cookTime: 50,
      prepTime: 20,
      servings: 5,
      difficulty: "Sedang",
      rating: 4.8,
      popularity: 810,
      calories: 435,
      nutrition: { protein: "31g", carbs: "18g", fat: "27g" },
      image: "./assets/recipes/coto-makassar.png",
      summary:
        "Kuah kaldu sapi kental berpadu kacang tanah sangrai halus, serai, dan jintan aromatik yang nikmat disantap dengan buras atau ketupat.",
      mainIngredients: ["Daging Sapi"],
      ingredients: [
        { name: "Daging sapi has luar", amount: 500, unit: "gram", category: "Protein" },
        { name: "Kacang tanah sangrai kupas", amount: 150, unit: "gram", category: "Bahan Pokok" },
        { name: "Air tajin / air cucian beras bersih", amount: 1200, unit: "ml", category: "Bahan Pokok" },
        { name: "Serai memarkan (bagian putih)", amount: 4, unit: "batang", category: "Sayur & Rempah" },
        { name: "Lengkuas, bawang putih & kemiri", amount: 8, unit: "buah", category: "Bumbu Dapur" },
        { name: "Ketumbar & jintan sangrai", amount: 2, unit: "sdt", category: "Bumbu Dapur" },
        { name: "Ketupat / buras potong dadu", amount: 3, unit: "buah", category: "Bahan Pokok" },
      ],
      steps: [
        {
          title: "Rebus Daging dengan Air Cucian Beras",
          text: "Rebus daging sapi dalam air cucian beras ketiga bersama serai dan daun salam hingga empuk dan kuah tampak keruh gurih alami.",
          durationMinutes: 25,
          tip: "Air tajin membantu mengempukkan daging sekaligus memberi rasa kuah tradisional yang khas.",
          ingredientsUsed: ["Daging sapi has luar", "Air tajin / air cucian beras bersih", "Serai memarkan (bagian putih)"],
        },
        {
          title: "Haluskan Kacang & Bumbu Rempah",
          text: "Blender halus kacang tanah sangrai dengan sedikit air kaldu. Haluskan terpisah bawang putih, kemiri, lengkuas, ketumbar, dan jintan lalu tumis harum.",
          durationMinutes: 10,
          tip: "Sangrai kacang dengan api kecil agar matang merata tanpa gosong dan tidak pahit.",
          ingredientsUsed: ["Kacang tanah sangrai kupas", "Lengkuas, bawang putih & kemiri", "Ketumbar & jintan sangrai"],
        },
        {
          title: "Satukan Kuah Kacang & Potongan Daging",
          text: "Potong dadu daging sapi rebus. Masukkan tumisan bumbu dan pasta kacang ke dalam panci kaldu, aduk hingga mengental lembut.",
          durationMinutes: 10,
          tip: "Aduk perlahan dasar panci setelah kacang masuk agar endapan kacang tidak lengket.",
          ingredientsUsed: ["Daging sapi has luar"],
        },
        {
          title: "Sajikan Bersama Ketupat & Jeruk Nipis",
          text: "Tuang coto ke mangkuk saji, taburi daun bawang, seledri, dan bawang goreng. Sajikan panas dengan ketupat serta sambal tauco.",
          durationMinutes: 5,
          tip: "Tambahkan perasan jeruk nipis untuk menyeimbangkan kekayaan kuah kacang.",
          ingredientsUsed: ["Ketupat / buras potong dadu"],
        },
      ],
    },
    {
      id: "sayur-asem-jakarta",
      title: "Sayur Asem Jakarta Segar",
      region: "Jawa",
      regionLabel: "Betawi / Jakarta",
      category: "Sayur & Lauk",
      flavor: "Asam Segar",
      cookTime: 20,
      prepTime: 10,
      servings: 4,
      difficulty: "Mudah",
      rating: 4.7,
      popularity: 880,
      calories: 145,
      nutrition: { protein: "6g", carbs: "24g", fat: "3g" },
      image: "./assets/recipes/sayur-asem.png",
      summary:
        "Sayur berkuah bening asam manis segar berisi jagung manis, labu siam, kacang panjang, dan melinjo yang ringan untuk menu harian keluarga.",
      mainIngredients: ["Sayuran", "Cabai"],
      ingredients: [
        { name: "Jagung manis potong 4 bagian", amount: 2, unit: "buah", category: "Sayur & Rempah" },
        { name: "Labu siam potong dadu", amount: 1, unit: "buah", category: "Sayur & Rempah" },
        { name: "Kacang panjang & daun melinjo", amount: 150, unit: "gram", category: "Sayur & Rempah" },
        { name: "Asam jawa muda / asam jawa", amount: 3, unit: "sdm", category: "Bumbu Dapur" },
        { name: "Cabai merah & bawang merah", amount: 8, unit: "buah", category: "Bumbu Dapur" },
        { name: "Terasi bakar & kemiri", amount: 2, unit: "sdt", category: "Bumbu Dapur" },
        { name: "Lengkuas & daun salam", amount: 3, unit: "lembar", category: "Sayur & Rempah" },
      ],
      steps: [
        {
          title: "Didihkan Air dengan Sayuran Keras",
          text: "Didihkan 1,5 liter air bersama jagung manis, buah melinjo, lengkuas, daun salam, dan asam jawa selama 7 menit.",
          durationMinutes: 8,
          tip: "Masukkan jagung dan melinjo terlebih dahulu karena membutuhkan waktu lebih lama untuk empuk.",
          ingredientsUsed: ["Jagung manis potong 4 bagian", "Asam jawa muda / asam jawa", "Lengkuas & daun salam"],
        },
        {
          title: "Masukkan Bumbu Ulek Segar",
          text: "Ulek cabai merah, bawang merah, kemiri, dan terasi bakar, lalu masukkan langsung ke dalam kuah mendidih bersama gula aren dan garam.",
          durationMinutes: 4,
          tip: "Tambahkan sedikit gula merah untuk menyeimbangkan rasa asam agar kuah lebih segar.",
          ingredientsUsed: ["Cabai merah & bawang merah", "Terasi bakar & kemiri"],
        },
        {
          title: "Rebus Labu Siam & Sayur Hijau",
          text: "Masukkan labu siam hingga setengah empuk, lalu tambahkan kacang panjang dan daun melinjo selama 3 menit terakhir sebelum api dimatikan.",
          durationMinutes: 8,
          tip: "Matikan api saat kacang panjang masih berwarna hijau cerah dan sedikit renyah.",
          ingredientsUsed: ["Labu siam potong dadu", "Kacang panjang & daun melinjo"],
        },
      ],
    },
    {
      id: "tempe-orek-kecap",
      title: "Tempe Orek Kecap Pedas Manis",
      region: "Jawa",
      regionLabel: "Jawa Tengah",
      category: "Sayur & Lauk",
      flavor: "Manis Pedas",
      cookTime: 20,
      prepTime: 10,
      servings: 4,
      difficulty: "Mudah",
      rating: 4.8,
      popularity: 905,
      calories: 260,
      nutrition: { protein: "15g", carbs: "21g", fat: "13g" },
      image: "./assets/recipes/tempe-orek.png",
      summary:
        "Stik tempe goreng renyah berbalut karamel kecap manis, irisan cabai merah, daun salam, dan kacang tanah sangrai yang tahan disimpan.",
      mainIngredients: ["Tahu & Tempe", "Cabai"],
      ingredients: [
        { name: "Tempe papan iris korek api", amount: 400, unit: "gram", category: "Protein" },
        { name: "Cabai merah & cabai hijau iris serong", amount: 5, unit: "buah", category: "Sayur & Rempah" },
        { name: "Bawang merah & bawang putih iris", amount: 8, unit: "siung", category: "Bumbu Dapur" },
        { name: "Kecap manis", amount: 4, unit: "sdm", category: "Bumbu Dapur" },
        { name: "Gula merah sisir & air asam jawa", amount: 2, unit: "sdm", category: "Bumbu Dapur" },
        { name: "Daun salam & lengkuas", amount: 3, unit: "lembar", category: "Sayur & Rempah" },
        { name: "Kacang tanah goreng (opsional)", amount: 60, unit: "gram", category: "Bahan Pokok" },
      ],
      steps: [
        {
          title: "Goreng Tempe Hingga Kering Keemasan",
          text: "Goreng irisan tempe dalam minyak panas sedang sampai berubah kuning kecokelatan dan bertekstur garing, angkat dan tiriskan.",
          durationMinutes: 8,
          tip: "Iris tempe seragam tipis agar matang garing merata dan tidak mudah melempem.",
          ingredientsUsed: ["Tempe papan iris korek api"],
        },
        {
          title: "Tumis Bumbu Iris & Karamel Kecap",
          text: "Tumis bawang merah, bawang putih, cabai iris, daun salam, dan lengkuas hingga wangi. Masukkan gula merah, air asam jawa, dan kecap manis sampai berbuih kental.",
          durationMinutes: 6,
          tip: "Tunggu larutan gula dan kecap berbuih kental berambut sebelum tempe masuk.",
          ingredientsUsed: ["Cabai merah & cabai hijau iris serong", "Bawang merah & bawang putih iris", "Kecap manis", "Gula merah sisir & air asam jawa", "Daun salam & lengkuas"],
        },
        {
          title: "Aduk Cepat & Dinginkan",
          text: "Matikan atau kecilkan api, masukkan tempe goreng dan kacang goreng. Aduk cepat hingga karamel melapisi setiap potong tempe secara merata.",
          durationMinutes: 6,
          tip: "Biarkan tempe orek dingin sempurna sebelum dimasukkan ke wadah kedap udara agar tetap renyah.",
          ingredientsUsed: ["Tempe papan iris korek api", "Kacang tanah goreng (opsional)"],
        },
      ],
    },
    {
      id: "mie-goreng-aceh",
      title: "Mie Goreng Aceh Daging Rempah",
      region: "Sumatera",
      regionLabel: "Aceh",
      category: "Nasi & Mie",
      flavor: "Pedas Rempah",
      cookTime: 28,
      prepTime: 12,
      servings: 3,
      difficulty: "Sedang",
      rating: 4.9,
      popularity: 875,
      calories: 495,
      nutrition: { protein: "24g", carbs: "58g", fat: "18g" },
      image: "./assets/recipes/mie-aceh.png",
      summary:
        "Mie kuning tebal dimasak nyemek bersama irisan daging sapi, tomat, kol, serta bumbu kari rempah Aceh yang pedas menggugah selera.",
      mainIngredients: ["Beras & Mie", "Daging Sapi", "Cabai", "Sayuran"],
      ingredients: [
        { name: "Mie kuning basah tebal", amount: 350, unit: "gram", category: "Bahan Pokok" },
        { name: "Daging sapi has dalam iris tipis", amount: 180, unit: "gram", category: "Protein" },
        { name: "Kol iris & taoge segar", amount: 150, unit: "gram", category: "Sayur & Rempah" },
        { name: "Tomat merah potong baji", amount: 2, unit: "buah", category: "Sayur & Rempah" },
        { name: "Bumbu kari Aceh (kapulaga, jintan, adas, kunyit)", amount: 2, unit: "sdt", category: "Bumbu Dapur" },
        { name: "Cabai merah kering & bawang putih", amount: 8, unit: "buah", category: "Bumbu Dapur" },
        { name: "Kecap manis & kecap asin", amount: 3, unit: "sdm", category: "Bumbu Dapur" },
      ],
      steps: [
        {
          title: "Tumis Bumbu Kari & Daging Sapi",
          text: "Haluskan cabai merah, bawang merah, bawang putih, dan bubuk kari Aceh. Tumis hingga harum berminyak, lalu masukkan irisan daging sapi hingga berubah warna.",
          durationMinutes: 10,
          tip: "Tambahkan 100 ml air kaldu supaya bumbu rempah tidak cepat kering dan daging cepat empuk.",
          ingredientsUsed: ["Daging sapi has dalam iris tipis", "Bumbu kari Aceh (kapulaga, jintan, adas, kunyit)", "Cabai merah kering & bawang putih"],
        },
        {
          title: "Masukkan Sayuran & Kecap",
          text: "Tambahkan potongan tomat, kol, kecap manis, dan kecap asin. Aduk hingga tomat agak melumat membentuk saus nyemek yang kaya rasa.",
          durationMinutes: 8,
          tip: "Tomat segar memberi asam alami yang menyeimbangkan pekatnya rempah kari.",
          ingredientsUsed: ["Tomat merah potong baji", "Kol iris & taoge segar", "Kecap manis & kecap asin"],
        },
        {
          title: "Aduk Mie Kuning & Taoge",
          text: "Masukkan mie kuning basah dan taoge di menit terakhir. Aduk cepat dengan api besar hingga kuah rempah menyelimuti mie.",
          durationMinutes: 10,
          tip: "Sajikan bersama emping melinjo dan acar bawang merah agar makin otentik.",
          ingredientsUsed: ["Mie kuning basah tebal", "Kol iris & taoge segar"],
        },
      ],
    },
    {
      id: "klepon-pandan-gula-merah",
      title: "Klepon Pandan Gula Merah",
      region: "Jawa",
      regionLabel: "Jajanan Pasar",
      category: "Jajanan",
      flavor: "Manis Legit",
      cookTime: 25,
      prepTime: 15,
      servings: 6,
      difficulty: "Mudah",
      rating: 4.9,
      popularity: 930,
      calories: 195,
      nutrition: { protein: "3g", carbs: "34g", fat: "5g" },
      image: "./assets/recipes/klepon.png",
      summary:
        "Bola ketan kenyal beraroma pandan alami berisi gula merah cair lumer di mulut, berbalut kelapa parut kukus yang gurih.",
      mainIngredients: ["Beras & Mie"],
      ingredients: [
        { name: "Tepung ketan putih", amount: 250, unit: "gram", category: "Bahan Pokok" },
        { name: "Tepung beras", amount: 30, unit: "gram", category: "Bahan Pokok" },
        { name: "Air perasan daun pandan & suji hangat", amount: 180, unit: "ml", category: "Sayur & Rempah" },
        { name: "Gula merah / gula aren sisir halus", amount: 120, unit: "gram", category: "Bumbu Dapur" },
        { name: "Kelapa setengah tua parut memanjang", amount: 150, unit: "gram", category: "Bahan Pokok" },
        { name: "Garam halus", amount: 0.5, unit: "sdt", category: "Bumbu Dapur" },
      ],
      steps: [
        {
          title: "Kukus Kelapa Parut Gurih",
          text: "Campur kelapa parut dengan sedikit garam dan selembar daun pandan, lalu kukus selama 10 menit agar gurih dan tidak mudah basi.",
          durationMinutes: 10,
          tip: "Pilih kelapa agak muda kupas kulit arinya supaya balutan klepon putih bersih dan lembut.",
          ingredientsUsed: ["Kelapa setengah tua parut memanjang", "Garam halus"],
        },
        {
          title: "Uleni Adonan Ketan Pandan",
          text: "Campur tepung ketan, tepung beras, dan garam. Tuang air pandan hangat sedikit demi sedikit sambil diuleni hingga kalis dan mudah dipulung.",
          durationMinutes: 6,
          tip: "Jika adonan terasa retak saat dipipihkan, tambahkan 1 sdm air hangat.",
          ingredientsUsed: ["Tepung ketan putih", "Tepung beras", "Air perasan daun pandan & suji hangat"],
        },
        {
          title: "Isi Gula Merah & Bulatkan Rapat",
          text: "Ambil adonan seukuran kelereng besar, pipihkan, isi dengan gula merah sisir di tengahnya, lalu tutup dan bulatkan rapat tanpa celah.",
          durationMinutes: 5,
          tip: "Sisir gula merah sangat halus agar mencair sempurna dan tidak menembus kulit ketan.",
          ingredientsUsed: ["Gula merah / gula aren sisir halus"],
        },
        {
          title: "Rebus Mengapung & Gulingkan di Kelapa",
          text: "Rebus bola klepon dalam air mendidih hingga mengapung ke permukaan (tunggu 1 menit lagi), tiriskan lalu gulingkan di kelapa parut kukus.",
          durationMinutes: 4,
          tip: "Sajikan di atas daun pisang; nikmati hangat agar gula merah lumer sempurna.",
          ingredientsUsed: ["Kelapa setengah tua parut memanjang"],
        },
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     State & Persistence Helpers
     ------------------------------------------------------------------------ */
  const state = {
    recipes: [],
    bookmarks: [],
    shoppingList: [],
    filters: {
      search: "",
      category: "Semua",
      ingredients: [],
      ingredientMatchMode: "any", // 'any' | 'all'
      cookTime: "all", // 'all' | '<=20' | '<=30' | '31-60' | '>60'
      region: "Semua",
      difficulty: "Semua",
      savedOnly: false,
      sort: "popular",
    },
    activeModalRecipeId: null,
    activeModalServings: 4,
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
    shoppingViewMode: "category", // 'category' | 'recipe'
  };

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore quota errors gracefully
    }
  }

  function loadInitialState() {
    const customRecipes = safeReadStorage(STORAGE_KEYS.CUSTOM_RECIPES, []);
    state.recipes = [...(Array.isArray(customRecipes) ? customRecipes : []), ...DEFAULT_RECIPES];
    const savedBookmarks = safeReadStorage(STORAGE_KEYS.BOOKMARKS, []);
    state.bookmarks = Array.isArray(savedBookmarks) ? savedBookmarks : [];
    const savedShopping = safeReadStorage(STORAGE_KEYS.SHOPPING, []);
    state.shoppingList = Array.isArray(savedShopping) ? savedShopping : [];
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
      <rect width="800" height="600" fill="#2D336B"/>
      <circle cx="400" cy="250" r="110" fill="#7886C7" opacity="0.35"/>
      <circle cx="400" cy="250" r="76" fill="#A9B5DF" opacity="0.45"/>
      <text x="400" y="262" text-anchor="middle" fill="#FFF2F2" font-family="Georgia, serif" font-size="36" font-weight="bold">Nusantara</text>
      <text x="400" y="425" text-anchor="middle" fill="#FFF2F2" font-family="sans-serif" font-size="24" font-weight="600">${clean.replace(/[<>&"']/g, "")}</text>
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
     Shared Navigation & Badges
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const toggleBtn = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const openShoppingBtn = document.getElementById("openShoppingBtn");
    if (openShoppingBtn) {
      openShoppingBtn.addEventListener("click", openShoppingDrawer);
    }

    const navSavedBtn = document.getElementById("navSavedBtn");
    if (navSavedBtn) {
      navSavedBtn.addEventListener("click", () => {
        if (document.getElementById("recipeGrid")) {
          state.filters.savedOnly = !state.filters.savedOnly;
          syncBookmarkFilterUI();
          renderCatalog();
          document.getElementById("katalogResep")?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = "member.html";
        }
      });
    }

    updateHeaderCounters();
  }

  function updateHeaderCounters() {
    const shopBadge = document.getElementById("shoppingCountBadge");
    if (shopBadge) {
      const uncheckedCount = state.shoppingList.filter((i) => !i.checked).length;
      shopBadge.textContent = String(uncheckedCount);
    }
    const savedBadge = document.getElementById("savedCountBadge");
    if (savedBadge) {
      savedBadge.textContent = String(state.bookmarks.length);
    }
  }

  /* ------------------------------------------------------------------------
     Bookmarks
     ------------------------------------------------------------------------ */
  function isBookmarked(recipeId) {
    return state.bookmarks.includes(recipeId);
  }

  function toggleBookmark(recipeId) {
    const idx = state.bookmarks.indexOf(recipeId);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      showToast("Resep dihapus dari daftar tersimpan.");
    } else {
      state.bookmarks.push(recipeId);
      showToast("Resep disimpan ke daftar favorit Anda.");
    }
    safeWriteStorage(STORAGE_KEYS.BOOKMARKS, state.bookmarks);
    updateHeaderCounters();
    if (document.getElementById("recipeGrid")) {
      renderCatalog();
    }
    if (state.activeModalRecipeId === recipeId) {
      updateModalBookmarkButton(recipeId);
    }
    if (document.getElementById("savedRecipesGrid")) {
      renderMemberSavedRecipes();
    }
  }

  /* ------------------------------------------------------------------------
     Shopping List Manager (Shared Across All Pages)
     ------------------------------------------------------------------------ */
  function addIngredientsToShoppingList(items, recipeTitle) {
    let addedCount = 0;
    items.forEach((item) => {
      const normalizedKey = `${item.name.trim().toLowerCase()}__${(item.unit || "").trim().toLowerCase()}`;
      const existing = state.shoppingList.find((entry) => entry.key === normalizedKey);
      const numericAmount = Number(item.amount) || 1;
      if (existing) {
        existing.amount = Math.round((existing.amount + numericAmount) * 4) / 4;
        if (recipeTitle && !existing.recipes.includes(recipeTitle)) {
          existing.recipes.push(recipeTitle);
        }
        existing.checked = false;
      } else {
        state.shoppingList.push({
          id: `shop_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          key: normalizedKey,
          name: item.name.trim(),
          amount: numericAmount,
          unit: (item.unit || "buah").trim(),
          category: item.category || "Bahan Pokok",
          recipes: recipeTitle ? [recipeTitle] : ["Tambahan Manual"],
          checked: false,
        });
      }
      addedCount += 1;
    });
    safeWriteStorage(STORAGE_KEYS.SHOPPING, state.shoppingList);
    updateHeaderCounters();
    renderShoppingDrawer();
    return addedCount;
  }

  function bindShoppingDrawerEvents() {
    const backdrop = document.getElementById("shoppingDrawerBackdrop");
    const closeBtn = document.getElementById("closeShoppingBtn");
    const manualForm = document.getElementById("manualShoppingForm");
    const clearCheckedBtn = document.getElementById("clearCheckedBtn");
    const clearAllBtn = document.getElementById("clearAllShoppingBtn");
    const copyBtn = document.getElementById("copyShoppingBtn");
    const printBtn = document.getElementById("printShoppingBtn");
    const viewTabBtns = document.querySelectorAll("[data-shop-view]");

    if (!backdrop) return;

    closeBtn?.addEventListener("click", closeShoppingDrawer);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeShoppingDrawer();
    });

    viewTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.shoppingViewMode = btn.dataset.shopView || "category";
        viewTabBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderShoppingDrawer();
      });
    });

    manualForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("manualItemName");
      const qtyInput = document.getElementById("manualItemQty");
      const rawName = (nameInput?.value || "").trim();
      if (!rawName || rawName.length > 80) {
        showToast("Masukkan nama bahan yang valid (1–80 karakter).");
        nameInput?.focus();
        return;
      }
      const qtyVal = parseFloat(qtyInput?.value || "1");
      const amount = Number.isFinite(qtyVal) && qtyVal > 0 ? qtyVal : 1;
      addIngredientsToShoppingList(
        [{ name: rawName, amount, unit: "buah", category: "Tambahan Manual" }],
        "Tambahan Manual"
      );
      if (nameInput) nameInput.value = "";
      if (qtyInput) qtyInput.value = "1";
      showToast(`"${rawName}" ditambahkan ke daftar belanja.`);
    });

    clearCheckedBtn?.addEventListener("click", () => {
      const before = state.shoppingList.length;
      state.shoppingList = state.shoppingList.filter((item) => !item.checked);
      if (state.shoppingList.length === before) {
        showToast("Belum ada bahan tercentang untuk dihapus.");
        return;
      }
      safeWriteStorage(STORAGE_KEYS.SHOPPING, state.shoppingList);
      updateHeaderCounters();
      renderShoppingDrawer();
      showToast("Bahan yang sudah dibeli berhasil dibersihkan.");
    });

    clearAllBtn?.addEventListener("click", () => {
      if (state.shoppingList.length === 0) return;
      state.shoppingList = [];
      safeWriteStorage(STORAGE_KEYS.SHOPPING, state.shoppingList);
      updateHeaderCounters();
      renderShoppingDrawer();
      showToast("Semua daftar belanja dikosongkan.");
    });

    copyBtn?.addEventListener("click", async () => {
      if (state.shoppingList.length === 0) {
        showToast("Daftar belanja masih kosong.");
        return;
      }
      const lines = ["Daftar Belanja Dapur Nusantara:", ""];
      state.shoppingList.forEach((item) => {
        const mark = item.checked ? "[x]" : "[ ]";
        lines.push(`${mark} ${item.name} — ${formatAmount(item.amount)} ${item.unit}`);
      });
      const text = lines.join("\n");
      try {
        await navigator.clipboard.writeText(text);
        showToast("Daftar belanja disalin ke clipboard.");
      } catch (_err) {
        showToast("Clipboard diblokir browser; gunakan tombol Cetak.");
      }
    });

    printBtn?.addEventListener("click", () => {
      if (state.shoppingList.length === 0) {
        showToast("Daftar belanja masih kosong untuk dicetak.");
        return;
      }
      window.print();
    });

    renderShoppingDrawer();
  }

  function openShoppingDrawer() {
    const backdrop = document.getElementById("shoppingDrawerBackdrop");
    if (!backdrop) return;
    backdrop.hidden = false;
    document.body.classList.add("no-scroll");
    renderShoppingDrawer();
  }

  function closeShoppingDrawer() {
    const backdrop = document.getElementById("shoppingDrawerBackdrop");
    if (!backdrop) return;
    backdrop.hidden = true;
    if (!state.activeModalRecipeId && !state.cooking.recipeId) {
      document.body.classList.remove("no-scroll");
    }
  }

  function renderShoppingDrawer() {
    const body = document.getElementById("shoppingDrawerBody");
    const progressText = document.getElementById("shoppingProgressText");
    const progressBar = document.getElementById("shoppingProgressBar");
    if (!body) return;

    const total = state.shoppingList.length;
    const checked = state.shoppingList.filter((i) => i.checked).length;
    if (progressText) {
      progressText.textContent = `${checked} dari ${total} bahan dibeli`;
    }
    if (progressBar) {
      progressBar.value = total > 0 ? Math.round((checked / total) * 100) : 0;
    }

    if (total === 0) {
      body.innerHTML = `
        <div class="empty-state empty-state--compact">
          <h3>Daftar Belanja Kosong</h3>
          <p>Klik "+ Belanja" pada kartu resep atau tambahkan bahan secara manual di atas.</p>
        </div>
      `;
      return;
    }

    const groups = new Map();
    state.shoppingList.forEach((item) => {
      const groupKeys =
        state.shoppingViewMode === "recipe"
          ? item.recipes.length
            ? item.recipes
            : ["Lainnya"]
          : [item.category || "Bahan Pokok"];

      groupKeys.forEach((gKey) => {
        if (!groups.has(gKey)) groups.set(gKey, []);
        groups.get(gKey).push(item);
      });
    });

    const html = Array.from(groups.entries())
      .map(([groupTitle, items]) => {
        const rows = items
          .map(
            (item) => `
            <li class="shop-item ${item.checked ? "checked" : ""}">
              <label class="shop-item-label">
                <input type="checkbox" data-toggle-shop="${escapeHtml(item.id)}" ${item.checked ? "checked" : ""} />
                <span>
                  <span class="shop-item-name">${escapeHtml(item.name)}</span>
                  <span class="shop-item-sub">${escapeHtml(formatAmount(item.amount))} ${escapeHtml(item.unit)} · ${escapeHtml(item.recipes.join(", "))}</span>
                </span>
              </label>
              <button type="button" class="shop-remove-btn" data-remove-shop="${escapeHtml(item.id)}" aria-label="Hapus ${escapeHtml(item.name)}">×</button>
            </li>
          `
          )
          .join("");
        return `
          <div class="shop-group">
            <div class="shop-group-title">${escapeHtml(groupTitle)} (${items.length})</div>
            <ul class="shop-list">${rows}</ul>
          </div>
        `;
      })
      .join("");

    body.innerHTML = html;

    body.querySelectorAll("[data-toggle-shop]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const target = state.shoppingList.find((i) => i.id === cb.dataset.toggleShop);
        if (target) {
          target.checked = cb.checked;
          safeWriteStorage(STORAGE_KEYS.SHOPPING, state.shoppingList);
          updateHeaderCounters();
          renderShoppingDrawer();
        }
      });
    });

    body.querySelectorAll("[data-remove-shop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.shoppingList = state.shoppingList.filter((i) => i.id !== btn.dataset.removeShop);
        safeWriteStorage(STORAGE_KEYS.SHOPPING, state.shoppingList);
        updateHeaderCounters();
        renderShoppingDrawer();
      });
    });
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
    const savedOnlyBtn = document.getElementById("savedOnlyFilterBtn");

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

    savedOnlyBtn?.addEventListener("click", () => {
      state.filters.savedOnly = !state.filters.savedOnly;
      syncBookmarkFilterUI();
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
        savedOnly: false,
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
      syncBookmarkFilterUI();
      renderCatalog();
    };

    resetAllBtn?.addEventListener("click", resetFilters);
    emptyResetBtn?.addEventListener("click", resetFilters);

    document.getElementById("heroShowcaseBtn")?.addEventListener("click", () => {
      openRecipeModal("rendang-minang");
    });

    renderCatalog();
  }

  function syncBookmarkFilterUI() {
    const btn = document.getElementById("savedOnlyFilterBtn");
    if (btn) {
      btn.classList.toggle("active", state.filters.savedOnly);
      btn.setAttribute("aria-pressed", String(state.filters.savedOnly));
    }
  }

  function getFilteredRecipes() {
    const f = state.filters;
    const query = f.search.toLowerCase();

    const filtered = state.recipes.filter((recipe) => {
      if (f.category !== "Semua" && recipe.category !== f.category) return false;
      if (f.region !== "Semua" && recipe.region !== f.region) return false;
      if (f.difficulty !== "Semua" && recipe.difficulty !== f.difficulty) return false;
      if (f.savedOnly && !isBookmarked(recipe.id)) return false;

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
        case "saved":
          return Number(isBookmarked(b.id)) - Number(isBookmarked(a.id)) || b.popularity - a.popularity;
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
    if (f.savedOnly) chips.push("Hanya Tersimpan");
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

    grid.querySelectorAll("[data-bookmark-recipe]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleBookmark(btn.dataset.bookmarkRecipe);
      });
    });

    grid.querySelectorAll("[data-quick-shop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const recipe = state.recipes.find((r) => r.id === btn.dataset.quickShop);
        if (!recipe) return;
        const added = addIngredientsToShoppingList(recipe.ingredients, recipe.title);
        showToast(`${added} bahan "${recipe.title}" masuk ke Daftar Belanja.`);
      });
    });
  }

  function buildRecipeCardHtml(recipe) {
    const saved = isBookmarked(recipe.id);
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
            <button
              type="button"
              class="bookmark-btn ${saved ? "saved" : ""}"
              data-bookmark-recipe="${escapeHtml(recipe.id)}"
              aria-label="${saved ? "Hapus dari tersimpan" : "Simpan resep"} ${escapeHtml(recipe.title)}"
              aria-pressed="${saved}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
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
            <span class="meta-item">${escapeHtml(recipe.servings)} Porsi</span>
            <span class="meta-item">${escapeHtml(recipe.difficulty)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-recipe="${escapeHtml(recipe.id)}">
              Lihat Resep
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-quick-shop="${escapeHtml(recipe.id)}" title="Tambah semua bahan ke Daftar Belanja">
              + Belanja
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Recipe Detail Modal + Servings Scaler
     ------------------------------------------------------------------------ */
  function setupRecipeModal() {
    const backdrop = document.getElementById("recipeModalBackdrop");
    const closeBtn = document.getElementById("closeRecipeModalBtn");
    if (!backdrop) return;

    closeBtn?.addEventListener("click", closeRecipeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeRecipeModal();
    });

    document.getElementById("servingsMinusBtn")?.addEventListener("click", () => {
      if (state.activeModalServings > 1) {
        state.activeModalServings -= 1;
        renderModalIngredients();
      }
    });

    document.getElementById("servingsPlusBtn")?.addEventListener("click", () => {
      if (state.activeModalServings < 20) {
        state.activeModalServings += 1;
        renderModalIngredients();
      }
    });

    document.getElementById("modalAddShoppingBtn")?.addEventListener("click", () => {
      const recipe = state.recipes.find((r) => r.id === state.activeModalRecipeId);
      if (!recipe) return;
      const factor = state.activeModalServings / recipe.servings;
      const missingIngredients = recipe.ingredients
        .map((ing, idx) => ({ ing, idx }))
        .filter(({ idx }) => !state.modalCheckedIngredients.has(idx))
        .map(({ ing }) => ({
          ...ing,
          amount: Math.max(0.25, Math.round(ing.amount * factor * 4) / 4),
        }));

      const toAdd =
        missingIngredients.length > 0
          ? missingIngredients
          : recipe.ingredients.map((ing) => ({
              ...ing,
              amount: Math.max(0.25, Math.round(ing.amount * factor * 4) / 4),
            }));

      const added = addIngredientsToShoppingList(toAdd, recipe.title);
      showToast(`${added} bahan (${state.activeModalServings} porsi) masuk ke Daftar Belanja.`);
    });

    document.getElementById("modalStartCookBtn")?.addEventListener("click", () => {
      if (state.activeModalRecipeId) {
        const targetId = state.activeModalRecipeId;
        closeRecipeModal();
        openCookingMode(targetId);
      }
    });

    document.getElementById("modalBookmarkBtn")?.addEventListener("click", () => {
      if (state.activeModalRecipeId) {
        toggleBookmark(state.activeModalRecipeId);
      }
    });
  }

  function openRecipeModal(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    const backdrop = document.getElementById("recipeModalBackdrop");
    if (!recipe || !backdrop) return;

    state.activeModalRecipeId = recipe.id;
    state.activeModalServings = recipe.servings;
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
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.calories)}</span><span class="nutrition-lbl">kkal</span></div>
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.nutrition.protein)}</span><span class="nutrition-lbl">Protein</span></div>
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.nutrition.carbs)}</span><span class="nutrition-lbl">Karbo</span></div>
      <div class="nutrition-box"><span class="nutrition-val">${escapeHtml(recipe.nutrition.fat)}</span><span class="nutrition-lbl">Lemak</span></div>
    `;

    updateModalBookmarkButton(recipe.id);
    renderModalIngredients();
    renderModalSteps(recipe);

    backdrop.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function updateModalBookmarkButton(recipeId) {
    const btn = document.getElementById("modalBookmarkBtn");
    if (!btn) return;
    const saved = isBookmarked(recipeId);
    btn.textContent = saved ? "Tersimpan ✓" : "Simpan Resep";
    btn.setAttribute("aria-pressed", String(saved));
  }

  function renderModalIngredients() {
    const recipe = state.recipes.find((r) => r.id === state.activeModalRecipeId);
    const listEl = document.getElementById("modalIngredientsList");
    const servingsEl = document.getElementById("modalServingsValue");
    if (!recipe || !listEl) return;

    if (servingsEl) servingsEl.textContent = `${state.activeModalServings} Porsi`;
    const factor = state.activeModalServings / recipe.servings;

    listEl.innerHTML = recipe.ingredients
      .map((ing, idx) => {
        const scaled = formatAmount(ing.amount * factor);
        const checked = state.modalCheckedIngredients.has(idx);
        return `
          <li class="ingredient-item ${checked ? "has-item" : ""}">
            <label class="ingredient-check-label">
              <input type="checkbox" data-modal-ing-check="${idx}" ${checked ? "checked" : ""} />
              <span class="ingredient-name-text">
                <span class="ingredient-amount">${escapeHtml(scaled)} ${escapeHtml(ing.unit)}</span>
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
        const shopBackdrop = document.getElementById("shoppingDrawerBackdrop");
        if (shopBackdrop && !shopBackdrop.hidden) {
          closeShoppingDrawer();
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
     Member Page (Bookmarks + Custom Recipe Submission)
     ------------------------------------------------------------------------ */
  function setupMemberPage() {
    const savedGrid = document.getElementById("savedRecipesGrid");
    const form = document.getElementById("customRecipeForm");
    if (savedGrid) renderMemberSavedRecipes();

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("customTitle").value.trim();
      const region = document.getElementById("customRegion").value;
      const category = document.getElementById("customCategory").value;
      const cookTime = Number(document.getElementById("customCookTime").value) || 30;
      const servings = Number(document.getElementById("customServings").value) || 4;
      const summary = document.getElementById("customSummary").value.trim();
      const rawIng = document.getElementById("customIngredients").value.trim();
      const rawSteps = document.getElementById("customSteps").value.trim();

      if (title.length < 3 || !rawIng || !rawSteps) {
        showToast("Lengkapi judul resep, daftar bahan, dan langkah memasak.");
        return;
      }

      const ingredients = rawIng
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => ({ name: line, amount: 1, unit: "secukupnya", category: "Bahan Resep" }));

      const steps = rawSteps
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, i) => ({
          title: `Langkah ${i + 1}`,
          text: line,
          durationMinutes: Math.max(3, Math.round(cookTime / 3)),
          tip: "",
          ingredientsUsed: [],
        }));

      const newRecipe = {
        id: `custom-${Date.now()}`,
        title,
        region,
        regionLabel: `${region} · Komunitas`,
        category,
        flavor: "Kreasi Komunitas",
        cookTime,
        prepTime: 10,
        servings,
        difficulty: "Sedang",
        rating: 5.0,
        popularity: 750,
        calories: 320,
        nutrition: { protein: "18g", carbs: "32g", fat: "12g" },
        image: "./assets/recipes/nasi-goreng.png",
        summary: summary || "Resep kreasi keluarga Nusantara kiriman anggota komunitas Dapur Nusantara.",
        mainIngredients: ["Sayuran"],
        ingredients,
        steps,
      };

      const existingCustom = safeReadStorage(STORAGE_KEYS.CUSTOM_RECIPES, []);
      const updatedCustom = [newRecipe, ...(Array.isArray(existingCustom) ? existingCustom : [])];
      safeWriteStorage(STORAGE_KEYS.CUSTOM_RECIPES, updatedCustom);
      state.recipes.unshift(newRecipe);
      form.reset();
      showToast(`Resep "${title}" berhasil diterbitkan ke katalog!`);
    });
  }

  function renderMemberSavedRecipes() {
    const savedGrid = document.getElementById("savedRecipesGrid");
    if (!savedGrid) return;
    const savedRecipes = state.recipes.filter((r) => isBookmarked(r.id));
    if (savedRecipes.length === 0) {
      savedGrid.innerHTML = `
        <div class="info-card info-card--full">
          <h3>Belum Ada Resep Tersimpan</h3>
          <p>Jelajahi katalog beranda dan klik ikon simpan pada resep favorit Anda agar muncul di sini.</p>
          <a href="beranda.html" class="btn btn-primary btn-sm btn-mt-sm">Jelajahi Katalog Resep</a>
        </div>
      `;
      return;
    }

    savedGrid.innerHTML = savedRecipes.map((r) => buildRecipeCardHtml(r)).join("");
    savedGrid.querySelectorAll("[data-bookmark-recipe]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.bookmarkRecipe));
    });
    savedGrid.querySelectorAll("[data-quick-shop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const recipe = state.recipes.find((r) => r.id === btn.dataset.quickShop);
        if (!recipe) return;
        const added = addIngredientsToShoppingList(recipe.ingredients, recipe.title);
        showToast(`${added} bahan "${recipe.title}" masuk ke Daftar Belanja.`);
      });
    });
    savedGrid.querySelectorAll("[data-open-recipe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "beranda.html";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Page
     ------------------------------------------------------------------------ */
  function setupContactPage() {
    const contactForm = document.getElementById("contactForm");
    contactForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim();
      const email = document.getElementById("contactEmail")?.value.trim();
      const msg = document.getElementById("contactMessage")?.value.trim();
      if (!name || !email || !msg) {
        showToast("Mohon lengkapi nama, email, dan pesan Anda.");
        return;
      }
      contactForm.reset();
      showToast(`Terima kasih ${name}! Permintaan resep atau masukan Anda telah kami catat.`);
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    loadInitialState();
    setupNavigation();
    bindShoppingDrawerEvents();
    setupCatalogPage();
    setupRecipeModal();
    setupCookingMode();
    setupMemberPage();
    setupContactPage();
  });
})();
