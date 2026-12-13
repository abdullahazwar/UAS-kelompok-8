# Dapur Nusantara

Dapur Nusantara adalah website katalog resep masakan Indonesia yang dibuat untuk tugas akhir mata kuliah Desain Web. Website ini membantu pengunjung mencari ide masakan dan melihat bahan serta langkah memasaknya. Project dibuat dengan HTML, CSS, dan JavaScript, tanpa backend.

## Fitur Website

- Beranda dengan feed resep terbaru, resep terpopuler, inspirasi hari ini, dan bahan pilihan.
- Melihat 12 resep masakan dari berbagai daerah di Indonesia.
- Mencari resep dan memakai filter kategori, daerah, tingkat kesulitan, waktu memasak, dan bahan.
- Membuka detail resep untuk melihat bahan, takaran, porsi, informasi gizi, dan cara memasak.
- Mengikuti langkah memasak satu per satu dengan panduan mode memasak, pengatur ukuran teks, dan timer.
- Halaman Bahan Makanan, Kuliner, Nutrisi, dan Tips sebagai konten pendukung.

## Teknologi

- HTML5
- CSS3
- JavaScript murni (Vanilla JavaScript)

## Menjalankan Website

1. Buka folder project ini di Visual Studio Code atau editor lain.
2. Buka `frontend/beranda.html` menggunakan ekstensi Live Server, atau buka file tersebut langsung di browser.
3. Gunakan menu navigasi untuk membuka halaman Beranda, Bahan Makanan, Kuliner, Nutrisi, dan Tips.

Project ini tidak memerlukan instalasi package atau database.

## Struktur Folder

```text
UAS-kelompok-8/
├── README.md
└── frontend/
    ├── beranda.html
    ├── bahan.html
    ├── kuliner.html
    ├── nutrisi.html
    ├── tips.html
    ├── style/
    │   ├── style.css      # gaya dasar bersama (tema, navbar, footer, modal)
    │   ├── beranda.css    # tata letak halaman beranda
    │   ├── bahan.css
    │   ├── kuliner.css
    │   ├── nutrisi.css
    │   ├── tips.css
    │   ├── portal.css     # gaya bersama halaman konten
    │   ├── resep-data.js  # data resep bersama
    │   ├── index.js       # inti aplikasi: katalog, modal resep, mode memasak
    │   ├── menu.js        # navigasi, pencarian header, chat, kembali ke atas
    │   ├── beranda.js     # feed halaman beranda
    │   ├── portal.js      # konten halaman bahan/kuliner/nutrisi/tips
    │   └── tips.js
    └── assets/
        ├── ingredients/
        ├── logo/
        └── recipes/
```

## Kontributor

| No. | Nama | NIM |
| --- | --- | --- |
| 1 | Alexander Farouq Noufal Abdillah | 2025606601005 |
| 2 | Cici Fitri Anggraini | 2025606601026 |
| 3 | Fadhil Husein | 2025606601045 |
| 4 | Zainal Abidin Basri | 2025606601018 |
| 5 | Abdullah Azwar Anas | 2025606601032 |
