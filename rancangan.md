# Rancangan Produk — Loka Anyam

## 1. Ringkasan Produk

**Loka Anyam** adalah katalog digital suvenir dan kerajinan anyaman Nusantara yang menghubungkan produk buatan perajin lokal dengan pelanggan individu, instansi, kolektor, dan pembeli luar Indonesia. Produk menggabungkan material dan teknik anyaman tradisional dengan bentuk yang rapi, fungsional, serta relevan untuk penggunaan masa kini.

Dokumen ini menjadi acuan kebutuhan produk, konten katalog, alur data, serta perilaku fungsional untuk tahap pengembangan mini portofolio. Dokumen ini bukan spesifikasi visual final; arahan visual dilanjutkan pada `desain.md`.

### 1.1 Identitas dan karakter

- **Nama brand:** Loka Anyam
- **Karakter:** minimalis, modern, hangat, berakar pada budaya lokal Nusantara.
- **Fokus:** suvenir, aksesori, dan produk kerajinan tangan berbasis anyaman.
- **Material inspirasi:** lontar, purun, pandan, ketak, pelepah pisang, serta kombinasi serat alam, kulit, dan wastra.
- **Arah kurasi:** menampilkan asal, material, teknik, dan nilai kriya secara jelas; kualitas penyajian terinspirasi ekosistem kurasi kerajinan lokal seperti KKI BI dan Dekranas, tanpa menyiratkan afiliasi resmi.

### 1.2 Nilai yang ditawarkan

1. Memudahkan pelanggan menemukan produk berdasarkan jenis, bahan, asal, kebutuhan, dan ketersediaan.
2. Menyampaikan karakter dan cerita produk secara konsisten, bukan hanya menampilkan foto.
3. Memperjelas harga, stok, opsi pre-order, dan jalur pertanyaan/pemesanan.
4. Mendukung transaksi lokal dalam IDR dan permintaan dari luar Indonesia dalam USD.
5. Mengurangi pekerjaan admin dalam mengirim foto dan menjelaskan produk yang sama berulang kali.

## 2. Tujuan, Batasan, dan Keberhasilan

### 2.1 Tujuan versi awal

- Menyajikan katalog produk yang mudah dicari dan dipahami.
- Memperlihatkan status ketersediaan dengan istilah yang tegas.
- Menampilkan harga sesuai pasar/tujuan pengiriman yang dipilih.
- Mengarahkan calon pembeli ke WhatsApp dengan draf pesan yang sudah berisi konteks produk.
- Mengakomodasi permintaan suvenir instansi, jumlah banyak, dan kustom melalui konsultasi.

### 2.2 Bukan cakupan versi awal

- Pembayaran langsung, keranjang belanja, dan checkout mandiri.
- Penghitungan ongkos kirim atau bea masuk secara otomatis.
- Sinkronisasi stok dengan sistem gudang pihak ketiga.
- Konversi mata uang real-time sebagai pengganti harga USD yang ditetapkan.
- Klaim sertifikasi, ekspor, atau afiliasi yang belum diverifikasi.

### 2.3 Indikator keberhasilan

- Pengunjung dapat menemukan produk melalui pencarian dan filter tanpa meminta admin mengirim katalog foto satu per satu.
- Pengunjung dapat membedakan barang siap dipesan, habis, dan pre-order.
- Draf WhatsApp menyertakan produk dan konteks dasar sehingga admin tidak perlu menanyakan ulang produk yang dimaksud.
- Harga yang tampil konsisten dengan pasar/tujuan yang dipilih.

## 3. Target Pelanggan dan Kebutuhannya

| Segmen | Kebutuhan utama | Informasi yang perlu terlihat | Arah tindakan |
|---|---|---|---|
| Instansi pemerintahan dan organisasi | Suvenir resmi, hampers, kunjungan, acara, pengadaan banyak, dan kemungkinan kustom | Kapasitas jumlah, status stok/pre-order, opsi personalisasi, kisaran harga, dan cara konsultasi | Hubungi admin untuk penawaran dan konfirmasi jumlah/jadwal |
| Wisatawan domestik | Buah tangan praktis dengan karakter daerah | Ukuran, fungsi, bahan, asal/motif, harga IDR, dan ketersediaan | Pesan atau tanyakan pilihan produk |
| Pelanggan usia 25–45+ | Produk anyaman modern yang fungsional dan tahan digunakan | Dimensi, bahan, cara perawatan, fungsi, dan stok | Pilih produk siap tersedia atau pre-order |
| Kolektor dan pembeli luar Indonesia | Kriya bernilai seni, asal dan teknik yang jelas, standar mutu yang meyakinkan, serta informasi harga lintas negara | Cerita produk, perajin/daerah bila disetujui untuk dipublikasikan, bahan, teknik, harga USD, dan konfirmasi pengiriman | Konsultasi pembelian dan tujuan pengiriman melalui WhatsApp |

## 4. Kategori dan Taksonomi Katalog

Kategori harus menjelaskan bentuk produk; filter tambahan menjelaskan bahan, ketersediaan, dan kecocokan kebutuhan. Satu produk dapat memiliki satu kategori utama dan beberapa label/atribut.

| Kategori | Contoh isi | Segmen/kebutuhan yang dilayani |
|---|---|---|
| **Tas Anyaman** | Tas tangan, tas bahu, tas belanja, tas kecil untuk perjalanan | Wisatawan dan pelanggan harian |
| **Dompet & Pouch Anyaman** | Dompet kartu, dompet koin, pouch kosmetik, pouch serbaguna | Buah tangan praktis dan hadiah personal |
| **Suvenir & Hampers Instansi** | Paket suvenir, set hadiah, kemasan anyaman, produk dengan opsi identitas acara | Instansi, organisasi, acara, dan pengadaan jumlah banyak |
| **Aksesori & Suvenir Anyaman** | Aksesori kecil, gantungan, dekorasi, atau produk suvenir lain berbasis anyaman | Wisatawan dan pembeli hadiah |
| **Edisi Khusus & Kolektor** | Karya terbatas, eksplorasi teknik/material, kolaborasi kriya atau wastra | Kolektor dan pasar ekspor |

### 4.1 Atribut kurasi

- **Bahan anyaman:** lontar, purun, pandan, ketak, pelepah pisang, kombinasi, atau bahan lain yang benar-benar digunakan.
- **Asal/motif:** daerah asal, inspirasi motif, atau nama motif yang telah dikonfirmasi.
- **Aksen:** wastra, kulit, serat lain, atau elemen tambahan yang relevan.
- **Kebutuhan:** harian, buah tangan, hadiah, acara/instansi, koleksi.
- **Jenis produksi:** siap tersedia, dibuat setelah pemesanan, atau edisi terbatas.

## 5. Informasi Produk dan Sumber Data

### 5.1 Field minimum produk

| Field | Makna dan aturan |
|---|---|
| ID produk | Pengenal unik dan stabil untuk referensi internal/API |
| Nama produk | Nama yang mudah dikenali pelanggan; dipakai juga dalam draf WhatsApp |
| Slug/tautan produk | Identitas untuk membuka halaman atau detail produk |
| Kategori utama | Salah satu kategori katalog yang telah ditetapkan |
| Ringkasan dan deskripsi | Fungsi, karakter, detail pembuatan, dan konteks produk |
| Bahan anyaman | Satu atau beberapa material aktual; hindari menyebut material yang belum diverifikasi |
| Asal/motif | Daerah, teknik, atau motif; boleh ditandai belum tersedia bila belum dipastikan |
| Foto | Foto utama dan foto tambahan, dengan teks alternatif yang menjelaskan objek |
| Dimensi/berat | Ukuran produk dan berat bila tersedia; penting bagi pembeli dan pengiriman |
| Aksen/komposisi | Wastra, kulit, atau material tambahan bila relevan |
| Kebutuhan/label segmen | Label seperti harian, buah tangan, instansi, hampers, dan kolektor |
| Status ketersediaan | `Tersedia`, `Stok Habis`, atau `Pre-Order` |
| Jumlah stok | Nilai internal opsional; tidak harus ditampilkan sebagai angka publik |
| Estimasi pre-order | Rentang waktu produksi bila statusnya `Pre-Order` dan estimasi sudah dikonfirmasi |
| Harga IDR | Harga yang ditetapkan untuk pasar Indonesia |
| Harga USD | Harga yang ditetapkan untuk pembeli/tujuan luar Indonesia; dapat belum tersedia dan perlu konfirmasi |
| Status publikasi | Aktif atau tidak ditampilkan dalam katalog |
| Waktu pembaruan | Penanda kapan informasi produk terakhir diperbarui |

Contoh representasi isi produk:

| Nama | Kategori | Bahan | Asal/motif | Ketersediaan | Harga Indonesia | Harga luar Indonesia |
|---|---|---|---|---|---:|---:|
| Tas Anyam Lontar Nusa | Tas Anyaman | Lontar, aksen wastra | Motif daerah sesuai kurasi | Tersedia | Rp 450.000 | USD 38 |

Angka di atas hanya contoh format katalog, bukan penetapan harga atau klaim asal produk sebenarnya.

### 5.2 Alur pengambilan data dari API

1. Halaman katalog meminta daftar produk aktif dari API saat dibuka.
2. Permintaan dapat membawa kata kunci, kategori, bahan, status, kebutuhan, pasar/mata uang, dan parameter halaman bila katalog dipaginasi.
3. API mengembalikan daftar produk dan metadata yang diperlukan untuk menampilkan hasil, misalnya jumlah hasil dan informasi halaman.
4. Aplikasi memvalidasi field penting sebelum merender kartu. Produk tanpa nama, kategori, atau status yang sah tidak boleh ditampilkan seolah-olah datanya lengkap; catat sebagai masalah data untuk diperbaiki.
5. Pilihan pasar memengaruhi harga yang ditampilkan tetapi tidak mengubah harga sumber. Produk yang tidak memiliki harga USD harus menunjukkan harga belum tersedia/perlu konfirmasi, bukan menampilkan harga IDR dengan simbol USD.
6. Ketika pencarian atau filter berubah, katalog mengambil hasil yang sesuai dan kembali ke halaman hasil pertama.
7. Jika permintaan gagal, tampilkan state error yang dapat dipulihkan dan pertahankan kriteria pencarian/filter yang sudah dipilih.
8. Saat detail dibuka atau pesan WhatsApp disiapkan, gunakan ID/nama produk dan nilai harga/status yang terakhir diketahui. Ketersediaan tetap dikonfirmasi admin karena katalog belum menjadi sistem inventori transaksi.

API sebaiknya menyediakan data yang konsisten untuk katalog dan detail produk. Perubahan status atau harga di sumber data perlu tercermin setelah pemuatan ulang; informasi waktu pembaruan membantu admin mengelola kepercayaan terhadap data.

## 6. State Tampilan Katalog

### 6.1 Loading

- Tampilkan indikator pemuatan pada area katalog, dengan placeholder kartu atau indikator ringkas yang tidak menyerupai produk final.
- Pertahankan teks pencarian, filter aktif, dan pilihan pasar selama pemuatan ulang akibat perubahan kriteria.
- Hindari menampilkan “hasil kosong” sebelum permintaan selesai.
- Untuk permintaan lanjutan, gunakan indikator pada area hasil tanpa menghilangkan kontrol katalog.
- Jika pemuatan berlangsung lama, beri keterangan singkat bahwa katalog sedang dimuat; jangan membuat klaim bahwa produk tidak tersedia.

### 6.2 Error

Error terjadi bila API tidak dapat dijangkau, respons tidak valid, atau data gagal diproses.

- Tampilkan pesan yang mudah dipahami, misalnya: “Katalog belum dapat dimuat. Silakan coba lagi.”
- Sediakan tindakan **Coba Lagi** yang mengulang permintaan dengan kriteria yang sama.
- Jangan mengubah error menjadi daftar kosong atau menampilkan data lama sebagai data terbaru tanpa penanda.
- Jika aplikasi memiliki data katalog terakhir yang tersimpan dan layak digunakan, tampilkan sebagai **data tersimpan, mungkin belum terbaru**, serta sediakan opsi untuk mencoba memuat ulang. Jika tidak ada fallback yang aman, tampilkan error tanpa data pengganti.
- Pertahankan filter dan pencarian agar pelanggan tidak perlu mengisi ulang setelah mencoba lagi.
- Bila hanya sebagian informasi produk yang bermasalah, jangan membuat harga atau status stok palsu; tandai informasi yang perlu konfirmasi dan arahkan ke admin bila tindakan pemesanan masih dimungkinkan.

### 6.3 Hasil kosong / Empty State

Bedakan katalog yang memang belum memiliki produk aktif dari pencarian/filter yang tidak menemukan kecocokan.

- **Tidak ada produk aktif:** jelaskan bahwa katalog sedang diperbarui, lalu sediakan jalur untuk menghubungi admin.
- **Tidak ada hasil pencarian/filter:** tampilkan kalimat seperti “Belum ada produk yang cocok dengan pencarian atau filter ini.”
- Sediakan tindakan **Hapus filter** dan/atau **Ubah kata kunci**.
- Jangan menyebut hasil kosong sebagai error.
- Jangan menghilangkan pilihan pasar atau kriteria secara diam-diam.
- Bila relevan, arahkan pengunjung ke kategori terkait atau ajak admin membantu mencari produk untuk kebutuhan khusus/instansi.

### 6.4 Hasil berhasil

- Tampilkan jumlah hasil bila informasi tersebut tersedia.
- Setiap kartu menunjukkan nama, foto, kategori, ringkasan material, harga sesuai pasar, dan badge ketersediaan.
- Detail seperti asal/motif, dimensi, cerita produk, dan catatan pemesanan tersedia pada tampilan detail.
- Status stok dan harga pada kartu, detail, dan draf WhatsApp harus berasal dari data produk yang sama.

## 7. Pencarian dan Filter

### 7.1 Pencarian kata kunci

Pencarian mencocokkan kata kunci terhadap nama produk, kategori, bahan, asal/motif, ringkasan, dan label kebutuhan. Pencocokan tidak bergantung pada kapitalisasi dan sebaiknya toleran terhadap spasi berlebih. Contoh kata kunci: “pouch pandan”, “tas oleh-oleh”, “hampers instansi”, atau “koleksi ketak”.

### 7.2 Filter

| Filter | Pilihan/contoh | Tujuan |
|---|---|---|
| Jenis suvenir | Tas, dompet & pouch, suvenir/hampers, aksesori, edisi khusus | Menemukan bentuk produk dengan cepat |
| Bahan anyaman | Lontar, purun, pandan, ketak, pelepah pisang, kombinasi, bahan lain | Mendukung pencarian berdasarkan material |
| Ketersediaan | Tersedia, Stok Habis, Pre-Order | Memastikan kecocokan waktu pemesanan |
| Kebutuhan/segmen | Harian, buah tangan, hadiah, instansi/acara, kolektor | Menemukan pilihan sesuai konteks pembelian |
| Asal/motif | Daerah atau motif yang telah diverifikasi | Mendukung eksplorasi budaya dan koleksi |
| Rentang harga | Rentang dalam mata uang pasar yang sedang dipilih | Membandingkan produk dengan satuan yang konsisten |

### 7.3 Perilaku gabungan

- Kata kunci dan beberapa filter dapat digunakan bersamaan.
- Perubahan filter memperbarui hasil; tombol hapus filter mengembalikan katalog ke kondisi awal tanpa mengubah tujuan/pilihan pasar.
- Produk `Stok Habis` tetap dapat ditemukan bila pelanggan memilih filter tersebut, tetapi tidak boleh diberi kesan siap dibeli.
- Produk `Pre-Order` harus memperlihatkan estimasi waktu bila tersedia.
- Untuk pengadaan instansi atau kustom, filter tidak menjanjikan bahwa jumlah besar tersedia; kebutuhan jumlah dan jadwal tetap dikonfirmasi admin.
- Bila filter harga digunakan, batas harga memakai mata uang yang sedang tampil dan tidak mencampur nilai IDR dengan USD.

## 8. Keputusan Bisnis A — Status Ketersediaan

Gunakan tiga status publik yang konsisten:

| Status | Arti | Perlakuan katalog | Tindakan WhatsApp |
|---|---|---|---|
| **Tersedia** | Produk dapat ditanyakan/dipesan sebagai stok siap tersedia; konfirmasi akhir tetap oleh admin | Badge jelas dan produk dapat tampil sebagai pilihan siap pesan | CTA “Pesan via WhatsApp”; draf meminta konfirmasi stok dan pengiriman |
| **Stok Habis** | Tidak ada stok siap tersedia saat ini | Tetap boleh tampil untuk referensi bila produknya masih aktif; tampilkan badge “Stok Habis” | CTA berubah menjadi “Tanyakan restock” atau “Tanya alternatif”; jangan menyiratkan produk siap dikirim |
| **Pre-Order** | Produk dapat dibuat/dipesan setelah pemesanan, sesuai kapasitas perajin | Tampilkan badge “Pre-Order” dan estimasi hanya jika sudah dikonfirmasi | CTA “Tanyakan pre-order”; draf meminta konfirmasi jadwal, jumlah, dan ketersediaan produksi |

### 8.1 Aturan operasional

- Status harus dikelola sebagai data produk, bukan ditebak dari keberadaan foto atau harga.
- `Stok Habis` berbeda dari `Pre-Order`: yang pertama berarti stok siap tersedia habis; yang kedua berarti pemesanan produksi mungkin dilakukan.
- Jangan menampilkan jumlah stok pasti kepada publik kecuali jumlah tersebut terjaga akurasinya.
- Admin memperbarui status saat stok atau kapasitas produksi berubah.
- Semua status tetap memerlukan konfirmasi akhir admin sebelum pembayaran/pengiriman.

## 9. Keputusan Bisnis B — Harga IDR/USD Berdasarkan Tujuan

### 9.1 Aturan pasar

- **Indonesia:** IDR menjadi mata uang utama dan harga yang pertama ditampilkan.
- **Tujuan di luar Indonesia:** USD digunakan untuk harga yang ditampilkan, jika harga USD produk telah ditetapkan.
- Pengunjung memilih tujuan/pasar pengiriman melalui pilihan yang jelas. Jika belum memilih, default adalah Indonesia/IDR dan pilihan dapat diubah.
- Jangan menentukan tujuan hanya dari lokasi jaringan secara diam-diam; pelanggan harus dapat melihat dan mengubah pilihan pasar.
- Harga IDR dan USD adalah harga yang dikelola untuk masing-masing pasar. USD tidak diasumsikan sebagai hasil konversi otomatis IDR.
- Jika harga USD belum ditetapkan, tampilkan “Hubungi kami untuk harga” atau “Harga dikonfirmasi admin”; jangan mengarang nilai atau menampilkan nominal IDR bersimbol USD.
- Ongkos kirim internasional, bea masuk, pajak, dan ketersediaan pengiriman dikonfirmasi terpisah bersama admin.

### 9.2 Alasan bisnis

- Harga IDR memudahkan wisatawan domestik dan pelanggan lokal memahami biaya dalam konteks pasar Indonesia.
- Harga USD memberi titik acuan yang lebih mudah dipahami kolektor dan pembeli luar Indonesia.
- Harga pasar yang dikelola secara eksplisit membantu mempertimbangkan biaya penanganan, pengemasan, dan layanan lintas negara tanpa bergantung pada kurs yang berubah-ubah.
- Kedua mata uang mendukung segmen lokal dan ekspor tanpa memaksa seluruh pelanggan memakai satu mata uang.

### 9.3 Dampak fungsional

- Pilihan tujuan mengendalikan label mata uang, format harga, filter rentang harga, dan isi draf WhatsApp.
- Saat tujuan berubah, katalog memperbarui harga yang relevan; pilihan kategori, kata kunci, dan filter lain tetap dipertahankan.
- Jika produk tidak memiliki harga untuk pasar terpilih, tampilkan status harga yang belum tersedia dan arahkan pelanggan untuk meminta konfirmasi.
- Simpan pilihan tujuan selama sesi agar perubahan pencarian tidak mengembalikan mata uang ke default secara tak terduga.
- Pesan WhatsApp menyebut tujuan pengiriman dan mata uang yang sedang dilihat, bukan mengasumsikan alamat dari lokasi pengunjung.

## 10. Alur Tombol Pesan WhatsApp

1. Pelanggan membuka kartu atau detail produk dan meninjau nama, harga sesuai pasar, serta status ketersediaan.
2. Pelanggan memilih tindakan sesuai status: pesan, tanyakan restock, atau tanyakan pre-order.
3. Aplikasi menyiapkan tautan WhatsApp ke nomor resmi admin dengan teks draf yang sudah terisi. Teks di-encode dengan aman sebagai parameter pesan agar nama dan karakter produk terbaca utuh.
4. WhatsApp terbuka dengan draf, tetapi pelanggan tetap meninjau dan mengirim pesan sendiri.
5. Admin menerima identitas produk dan konteks awal, lalu mengonfirmasi stok, jumlah, harga final, jadwal, ongkir, dan detail khusus.

### 10.1 Isi minimum draf pesan

- Sapaan singkat.
- Nama produk.
- Kategori atau ID/tautan produk bila tersedia, agar produk tidak tertukar.
- Status yang terlihat saat pelanggan memulai pesan.
- Mata uang/harga yang sedang ditampilkan atau keterangan harga perlu dikonfirmasi.
- Tujuan pengiriman atau pilihan pasar; untuk alur awal dapat menyebut negara/tujuan yang dipilih atau meminta pelanggan mengisinya.
- Pertanyaan yang sesuai status, misalnya konfirmasi stok, permintaan restock, atau jadwal pre-order.
- Untuk instansi: ruang untuk mengisi jumlah, tanggal acara, dan kebutuhan personalisasi.

Contoh isi pesan secara konseptual: pelanggan tertarik pada **Tas Anyam Lontar Nusa**, melihat harga dalam **IDR**, dan ingin mengonfirmasi **ketersediaan serta pengiriman ke Indonesia**. Untuk tujuan luar Indonesia, draf menyebut **USD** dan meminta konfirmasi **tujuan pengiriman serta biaya lintas negara**. Isi contoh ini bukan kode dan dapat disesuaikan dengan nada komunikasi brand.

### 10.2 Dampak pada pekerjaan admin

- Pelanggan mengidentifikasi sendiri produk dari katalog; admin tidak perlu memulai dengan mengirim kumpulan foto satu per satu.
- Nama/tautan produk, harga yang dilihat, dan status mengurangi pertanyaan awal seperti “yang mana?” atau “harganya berapa?”.
- Untuk kebutuhan khusus, jumlah, tujuan, dan tanggal acara dapat dikumpulkan sejak pesan pertama.
- Admin tetap memverifikasi stok, biaya final, dan detail pengiriman; tombol WhatsApp mempercepat konsultasi, bukan menggantikan konfirmasi transaksi.

### 10.3 Kondisi CTA

- Nomor WhatsApp admin harus dikonfigurasi sebagai kontak resmi; jika belum tersedia, tombol tidak boleh mengarah ke nomor yang tidak valid.
- Pastikan pesan tetap ringkas dan terbaca pada perangkat seluler.
- Jika membuka WhatsApp gagal, sediakan cara alternatif untuk menyalin informasi produk atau melihat kontak resmi.
- Jangan memasukkan data pribadi pelanggan secara otomatis. Informasi tujuan, jumlah, dan tanggal acara hanya ikut bila pelanggan memang memilih/mengisinya.

## 11. Kebutuhan Konten dan Kepercayaan

- Gunakan foto aktual yang memperlihatkan bentuk, detail anyaman, skala, dan aksen.
- Tulis bahan, asal, motif, dan cerita berdasarkan informasi yang telah dikonfirmasi.
- Jelaskan variasi alami hasil kerajinan tangan, terutama perbedaan kecil pada warna atau pola, tanpa menjanjikan keseragaman produksi pabrik.
- Cantumkan dimensi dan cara perawatan jika informasi tersedia.
- Hindari klaim “standar ekspor”, sertifikasi, atau asal daerah sebagai kepastian kecuali telah diverifikasi dan memang berlaku untuk produk terkait.
- Produk instansi/kustom perlu menjelaskan bahwa jumlah minimum, personalisasi, jadwal, dan harga final dibicarakan dengan admin.

## 12. Kebutuhan Fungsional Versi Awal

1. Katalog menampilkan produk aktif dari API.
2. Pengunjung dapat mencari dan menggabungkan filter yang telah ditentukan.
3. Katalog memperlihatkan state Loading, Error, hasil kosong, dan hasil berhasil secara berbeda.
4. Setiap produk menampilkan status ketersediaan yang konsisten.
5. Pengunjung dapat memilih pasar Indonesia/luar Indonesia dan melihat mata uang yang sesuai.
6. Harga yang tidak tersedia ditandai sebagai perlu konfirmasi, tidak disubstitusi dengan harga mata uang lain.
7. CTA WhatsApp menghasilkan draf relevan menurut nama produk, status, mata uang, dan tujuan.
8. Produk dapat ditampilkan sebagai referensi meskipun stok habis, selama status dan CTA tidak menyesatkan.

## 13. Kriteria Penerimaan

- Saat katalog sedang mengambil data, indikator Loading terlihat dan tidak disalahartikan sebagai hasil kosong.
- Ketika API gagal, pelanggan mendapat pesan error dan opsi mencoba lagi; kriteria pencarian/filter tidak hilang.
- Pencarian/filter tanpa kecocokan menunjukkan empty state serta cara menghapus filter atau memperbaiki pencarian.
- Produk `Tersedia`, `Stok Habis`, dan `Pre-Order` memiliki label dan CTA yang berbeda serta sesuai definisinya.
- Pasar Indonesia menampilkan harga IDR; pasar luar Indonesia menampilkan harga USD bila tersedia.
- Produk tanpa harga USD tidak menampilkan angka IDR dengan label USD.
- Draf WhatsApp menyebut nama produk dan konteks pasar/status yang dilihat pelanggan.
- Informasi jumlah besar, pengiriman internasional, atau kustom dinyatakan sebagai hal yang perlu dikonfirmasi, bukan dijamin oleh katalog.

## 14. Catatan Transisi ke `desain.md`

Tahap `desain.md` meneruskan rancangan ini menjadi wireframe dan arahan antarmuka, khususnya layout katalog dan kartu produk, pola pencarian/filter, indikator mata uang IDR/USD, badge status stok, detail produk, serta rancangan visual untuk state Loading, Error, dan Empty State. Dokumen desain juga akan memetakan letak dan hierarki CTA WhatsApp tanpa mengubah aturan bisnis yang ditetapkan di sini.
