/* ==========================================================================
   Dapur Nusantara — Aplikasi Katalog Resep Masakan Nusantara
   Pure Vanilla JS: Katalog, Filter Bahan & Waktu, Mode Step-by-Step
   ========================================================================== */

(function () {
  "use strict";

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
      difficulty: "Ahli",
      rating: 4.9,
      popularity: 985,
      calories: 468,
      nutrition: { protein: "32g", carbs: "9g", fat: "34g" },
      image: "./assets/recipes/rendang.png",
      summary:
        "Daging sapi dimasak lama dengan santan dan bumbu rendang sampai empuk.",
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
      difficulty: "Mudah",
      rating: 4.8,
      popularity: 940,
      calories: 365,
      nutrition: { protein: "29g", carbs: "28g", fat: "14g" },
      image: "./assets/recipes/soto-lamongan.png",
      summary:
        "Soto ayam kuah kuning dengan soun, telur rebus, ayam suwir, dan koya.",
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
      difficulty: "Mudah",
      rating: 4.9,
      popularity: 970,
      calories: 430,
      nutrition: { protein: "18g", carbs: "54g", fat: "15g" },
      image: "./assets/recipes/nasi-goreng.png",
      summary:
        "Nasi goreng berbumbu bawang dan terasi, disajikan dengan telur mata sapi dan kerupuk udang.",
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
      difficulty: "Sedang",
      rating: 4.8,
      popularity: 865,
      calories: 310,
      nutrition: { protein: "27g", carbs: "7g", fat: "19g" },
      image: "./assets/recipes/sate-lilit.png",
      summary:
        "Ikan tenggiri berbumbu dan kelapa dililitkan pada batang serai, lalu dipanggang.",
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
      difficulty: "Mudah",
      rating: 4.7,
      popularity: 890,
      calories: 385,
      nutrition: { protein: "16g", carbs: "36g", fat: "21g" },
      image: "./assets/recipes/gado-gado.png",
      summary:
        "Sayuran rebus, tahu, tempe, dan telur disajikan dengan saus kacang.",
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
      difficulty: "Sedang",
      rating: 4.9,
      popularity: 920,
      calories: 410,
      nutrition: { protein: "30g", carbs: "14g", fat: "26g" },
      image: "./assets/recipes/rawon.png",
      summary:
        "Rawon berisi daging sapi dengan kuah kluwek, taoge, dan telur asin.",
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
      difficulty: "Sedang",
      rating: 4.8,
      popularity: 840,
      calories: 445,
      nutrition: { protein: "34g", carbs: "11g", fat: "29g" },
      image: "./assets/recipes/ayam-betutu.png",
      summary:
        "Ayam betutu dimasak dengan bumbu Bali dan disajikan dengan kacang tanah goreng.",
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
      difficulty: "Sedang",
      rating: 4.8,
      popularity: 810,
      calories: 435,
      nutrition: { protein: "31g", carbs: "18g", fat: "27g" },
      image: "./assets/recipes/coto-makassar.png",
      summary:
        "Coto Makassar berisi daging sapi dengan kuah bumbu kacang, disajikan bersama buras atau ketupat.",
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
      difficulty: "Mudah",
      rating: 4.7,
      popularity: 880,
      calories: 145,
      nutrition: { protein: "6g", carbs: "24g", fat: "3g" },
      image: "./assets/recipes/sayur-asem.png",
      summary:
        "Sayur asem berisi jagung, labu siam, kacang panjang, dan melinjo dalam kuah asam.",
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
      difficulty: "Mudah",
      rating: 4.8,
      popularity: 905,
      calories: 260,
      nutrition: { protein: "15g", carbs: "21g", fat: "13g" },
      image: "./assets/recipes/tempe-orek.png",
      summary:
        "Tempe dimasak dengan kecap, cabai, dan daun salam.",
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
      difficulty: "Sedang",
      rating: 4.9,
      popularity: 875,
      calories: 495,
      nutrition: { protein: "24g", carbs: "58g", fat: "18g" },
      image: "./assets/recipes/mie-aceh.png",
      summary:
        "Mi kuning dimasak dengan daging sapi, tomat, kol, dan bumbu kari Aceh.",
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
      difficulty: "Mudah",
      rating: 4.9,
      popularity: 930,
      calories: 195,
      nutrition: { protein: "3g", carbs: "34g", fat: "5g" },
      image: "./assets/recipes/klepon.png",
      summary:
        "Klepon pandan berisi gula merah dan dilapisi kelapa parut.",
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
        Tim: [
          { title: "Kelompok 8 di balik Dapur Nusantara", category: "Tim Kelompok", text: "Berkolaborasi merancang katalog resep dan fitur memasak interaktif.", image: "nasi-goreng.png" },
          { title: "Dari antarmuka sampai filter resep", category: "Tim Kelompok", text: "Setiap anggota membawa bagian penting proyek ini.", image: "gado-gado.png" },
        ],
        Kontak: [
          { title: "Punya usulan resep?", category: "Kontak", text: "Kirim saran masakan daerah untuk ditambahkan ke katalog.", image: "rendang.png" },
          { title: "Kami senang mendengar darimu", category: "Kontak", text: "Saran fitur dan perbaikan takaran selalu diterima.", image: "soto-lamongan.png" },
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
      const openTarget = event.target.closest("[data-open-recipe]");
      if (openTarget && !openTarget.closest("#recipeGrid")) {
        openRecipeModal(openTarget.dataset.openRecipe);
        return;
      }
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
    document.getElementById("portal-chat-close")?.addEventListener("click", () => { document.getElementById("portal-chat-greeting").hidden = true; });
    document.getElementById("portal-chat-button")?.addEventListener("click", () => { document.getElementById("portal-chat-greeting").hidden = !document.getElementById("portal-chat-greeting").hidden; });
    const backTop = document.getElementById("portal-back-top");
    if (backTop) {
      window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 300), { passive: true });
      backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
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
      showToast(`Formulir demo berhasil dicoba. Terima kasih, ${name}.`);
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    loadInitialState();
    setupStandalonePortalPages();
    if (document.querySelector(".portal-home-extra")) setupRecipePortal();
    setupCatalogPage();
    setupRecipeModal();
    setupCookingMode();
    setupContactPage();
  });
})();
