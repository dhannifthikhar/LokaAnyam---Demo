# Loka Anyam

Loka Anyam adalah katalog web untuk menjelajahi tas, pouch, hampers, dan produk kriya anyaman Nusantara. Pengunjung dapat melihat detail bahan dan produk, mencari serta memfilter koleksi, memilih harga untuk pasar Indonesia atau luar Indonesia, lalu menghubungi pengelola melalui WhatsApp.

## Fitur

- Katalog produk dengan gambar, deskripsi, bahan, asal koleksi, motif, dimensi, berat, harga, dan status ketersediaan.
- Pencarian produk dan filter berdasarkan kategori, bahan, status, serta kebutuhan.
- Pilihan pasar Indonesia (IDR) atau luar Indonesia (USD), termasuk negara tujuan pengiriman. Harga USD dikelola terpisah dari harga IDR; harga yang belum tersedia ditampilkan sebagai perlu dikonfirmasi.
- Dialog untuk melihat detail produk.
- Tombol WhatsApp yang menyiapkan draf pesan berdasarkan produk, status, harga, pasar, dan negara tujuan. Tersedia pula alur konsultasi pesanan acara/instansi.
- Katalog cadangan dari berkas lokal jika API produk tidak dapat dimuat, disertai pemberitahuan bahwa data mungkin belum terbaru.
- Preferensi pasar dan negara disimpan di `localStorage` browser.
- Tampilan responsif dan dukungan aksesibilitas seperti label kontrol, teks alternatif gambar, status pembaruan hasil, serta tautan lewati ke konten utama.

Situs ini merupakan katalog dan pengarah konsultasi, bukan sistem checkout, pembayaran, inventori real-time, atau konversi mata uang otomatis. Stok, harga akhir, dan pengiriman tetap dikonfirmasi oleh pengelola.

## Teknologi

- Node.js (versi 18 atau lebih baru), menggunakan modul bawaan untuk server HTTP.
- HTML, CSS, dan JavaScript ES modules tanpa framework maupun dependensi npm eksternal.
- Data katalog dalam JSON.
- Pengujian menggunakan test runner bawaan Node.js.

## Menjalankan secara lokal

Pastikan Node.js versi 18 atau lebih baru sudah terpasang, kemudian dari direktori proyek jalankan:

```powershell
npm start
```

Server berjalan di <http://localhost:4173>. Untuk menggunakan port lain:

```powershell
$env:PORT = "5000"
npm start
```

Server hanya mendengarkan pada `127.0.0.1` (loopback lokal).

### Mengatur nomor WhatsApp

Secara default, tautan WhatsApp dibuka tanpa nomor tujuan tertentu dan berisi draf pesan. Untuk mengarahkannya ke nomor pengelola, atur `WHATSAPP_PHONE` sebelum menjalankan server. Gunakan kode negara dan nomor telepon berupa angka, tanpa tanda `+`, spasi, atau tanda baca:

```powershell
$env:WHATSAPP_PHONE = "6281234567890"
npm start
```

Server menghapus karakter selain angka dari nilai tersebut. Variabel ini hanya berlaku pada proses terminal saat server dijalankan.

## API katalog

### `GET /api/products`

Mengembalikan objek JSON dengan properti:

- `products`: daftar produk dari `data/products.json`.
- `updatedAt`: waktu pembaruan katalog.
- `whatsappPhone`: nomor tujuan WhatsApp yang telah dinormalisasi, atau string kosong jika belum dikonfigurasi.

Jika permintaan API gagal, aplikasi mencoba memuat `/data/products.json` sebagai sumber cadangan. Data produk diperbarui dengan mengedit berkas JSON tersebut; server membaca ulang berkas saat API diminta.

### Data produk

Setiap produk memuat identitas (`id`, `name`), kategori (`category`, `categoryId`), `materials`, `origin`, `motif`, `status`, `segments`, `description`, `dimensions`, `weight`, `estimatedProduction`, `prices`, `image`, `imageAlt`, dan `featured`.

Nilai `status` yang digunakan:

- `available`: siap kirim.
- `preorder`: dapat ditanyakan untuk pre-order.
- `soldout`: stok habis; pengunjung dapat menanyakan restock.

Harga di `prices` menggunakan kunci `IDR` dan `USD`. Nilai `null` berarti harga untuk mata uang tersebut belum tersedia dan perlu dikonfirmasi.

## Pengujian

Jalankan pengujian katalog dari direktori proyek:

```powershell
npm test
```

## Struktur proyek

```text
.
├── data/
│   └── products.json       # Data katalog
├── public/
│   ├── assets/              # Ilustrasi produk SVG
│   ├── js/
│   │   ├── api.js           # Pengambilan katalog dan fallback
│   │   ├── app.js           # State, interaksi, dan rendering halaman
│   │   ├── catalog.js       # Pencarian, filter, format harga, dan tampilan produk
│   │   └── whatsapp.js      # Penyusunan draf pesan WhatsApp
│   ├── index.html           # Struktur halaman
│   └── styles.css           # Gaya responsif
├── tests/
│   └── catalog.test.mjs     # Pengujian fungsi katalog dan pesan
├── server.mjs               # Server HTTP dan endpoint katalog
├── desain.md                # Acuan desain UI/UX
├── rancangan.md             # Rancangan kebutuhan produk
└── package.json             # Skrip proyek dan versi Node.js
```

Halaman menggunakan Google Fonts untuk keluarga font DM Sans dan Lora; jika akses ke Google Fonts tidak tersedia, font pengganti dari browser akan digunakan.
