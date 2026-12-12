# Dapur Nusantara

Dapur Nusantara adalah website katalog resep masakan Indonesia yang dibuat untuk tugas akhir mata kuliah Desain Web. Website ini membantu pengunjung mencari ide masakan dan melihat bahan serta langkah memasaknya. Project dibuat dengan HTML, CSS, dan JavaScript, tanpa backend.

## Fitur Website

- Melihat 12 resep masakan dari berbagai daerah di Indonesia.
- Mencari resep dan memakai filter kategori, daerah, tingkat kesulitan, waktu memasak, dan bahan.
- Membuka detail resep untuk melihat bahan, takaran, porsi, informasi gizi, dan cara memasak.
- Mengikuti langkah memasak satu per satu dan memakai timer.
- Menyimpan resep favorit di halaman Member.
- Membuat daftar belanja dari bahan resep atau menambah barang sendiri. Daftar bisa disalin atau dicetak.
- Menambahkan resep sendiri melalui halaman Member.
- Mengirim permintaan resep melalui halaman Kontak. Formulir ini hanya memberi respons di browser dan tidak mengirim pesan ke server.

Bookmark, daftar belanja, dan resep yang ditambahkan pengguna disimpan di `localStorage` browser. Data tersebut tersedia dibrowser dan perangkat yang sama.

## Teknologi

- HTML5
- CSS3
- JavaScript murni (Vanilla JavaScript)

## Menjalankan Website

1. Buka folder project ini di Visual Studio Code atau editor lain.
2. Buka `frontend/beranda.html` menggunakan ekstensi Live Server, atau buka file tersebut langsung di browser.
3. Gunakan menu navigasi untuk membuka halaman Beranda, Tentang, Member, Peserta, dan Kontak.

Project ini tidak memerlukan instalasi package atau database.

## Struktur Folder

```text
UAS-kelompok-8/
├── README.md
└── frontend/
    ├── beranda.html
    ├── index.html
    ├── tentang.html
    ├── member.html
    ├── peserta.html
    ├── contact.html
    ├── style/
    │   ├── style.css      # gaya dasar bersama (tema, navbar, footer)
    │   ├── beranda.css
    │   ├── tentang.css
    │   ├── peserta.css
    │   ├── contact.css
    │   └── index.js
    └── assets/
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

