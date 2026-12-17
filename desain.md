# Desain UI/UX — Katalog Web Loka Anyam

## 1. Tujuan Desain

Desain Loka Anyam membantu pengunjung mengenali produk kriya tanpa harus meminta admin mengirim foto satu per satu. Katalog perlu menjawab pertanyaan penting sejak awal: produk apa ini, dibuat dari bahan apa, berapa harganya untuk tujuan saya, dan apakah bisa dipesan sekarang?

Pengalaman harus terasa hangat dan berkarakter, tetapi tetap ringan dibaca dan mudah digunakan. Unsur anyaman hadir melalui pilihan foto, tekstur halus, dan detail grafis yang terukur—bukan sebagai ornamen yang bersaing dengan produk.

### Prinsip pengalaman

1. **Produk menjadi pusat perhatian.** Foto, nama, bahan, harga, dan ketersediaan mudah dipindai.
2. **Informasi penting tidak disembunyikan.** Mata uang, tujuan pasar, dan status produk tampak di katalog maupun detail.
3. **Budaya disampaikan dengan hormat.** Asal dan motif hanya ditulis bila telah dikonfirmasi; visual tidak mengklaim identitas budaya yang tidak diketahui.
4. **Tindakan terasa jelas.** Setiap status memiliki CTA WhatsApp yang sesuai.
5. **Tetap nyaman di layar kecil.** Filter, harga, dan tombol pemesanan mudah digunakan dengan satu tangan.

## 2. Arah Brand dan Suasana Visual

**Loka Anyam** tampil minimalis, modern, membumi, dan editorial. Kesan yang dicari adalah karya tangan yang teliti dan relevan untuk keseharian, bukan katalog suvenir yang ramai.

### Kata kunci visual

- Serat alami, jalinan, ketelitian tangan
- Hangat, bersahaja, kontemporer
- Rapi, berjarak, mudah dibaca
- Cerita asal yang spesifik dan tidak berlebihan

### Penggunaan motif

- Gunakan garis atau pola jalinan sederhana sebagai aksen pada pemisah bagian, label editorial, atau latar area cerita.
- Jaga pola tetap tipis, berkontras rendah, dan jauh dari teks kecil, harga, serta kontrol interaktif.
- Jangan menempelkan motif daerah pada produk bila asal/motif produk belum diverifikasi.
- Hindari latar berpola penuh, ornamen berulang di setiap kartu, dan simbol budaya dekoratif tanpa konteks.
- Semua bidang warna menggunakan warna solid; tidak memakai gradasi.

## 3. Sistem Visual

### 3.1 Palet warna

Palet mengambil inspirasi dari serat, tanah liat, daun, dan kertas alami. Nilai warna di bawah adalah token awal; pemeriksaan kontras tetap dilakukan pada ukuran teks dan komponen final.

| Token warna | Nilai | Pemakaian |
|---|---|---|
| Kertas hangat | `#F6F2E9` | Latar halaman utama |
| Putih gading | `#FFFEFA` | Kartu, panel, dan permukaan form |
| Arang serat | `#292922` | Teks utama dan ikon penting |
| Hijau lumut | `#40513B` | Tombol primer, tautan aktif, elemen brand |
| Tanah liat | `#98452F` | Aksen brand, label edisi, atau tautan sekunder |
| Pasir | `#D9C9AC` | Garis dekoratif dan latar chip netral |
| Daun kering | `#E7E8DA` | Latar lembut untuk pesan informatif |
| Garis anyam | `#D8D1C4` | Border kartu dan pemisah |
| Teks sekunder | `#625F56` | Deskripsi, metadata, dan keterangan |
| Hijau status | `#35583D` | Teks/ikon status siap kirim, dengan latar hijau pucat |
| Oker status | `#765014` | Teks/ikon status pre-order, dengan latar oker pucat |
| Bata status | `#8A3E2D` | Teks/ikon status stok habis, dengan latar bata pucat |

**Aturan kontras:** teks utama memakai arang serat pada latar terang. Teks di tombol hijau lumut atau tanah liat memakai putih gading hanya setelah rasio kontras diperiksa. Status tidak dibedakan oleh warna saja: setiap badge selalu memuat label teks dan, bila perlu, ikon sederhana.

### 3.2 Tipografi

Gunakan pasangan huruf editorial yang tetap nyaman dibaca di layar:

| Peran | Font | Pemakaian |
|---|---|---|
| Judul dan aksen editorial | **Lora** | Judul hero, judul bagian cerita, kutipan singkat |
| Antarmuka dan teks utama | **DM Sans** | Navigasi, deskripsi produk, harga, filter, tombol, dan pesan status |

Hierarki ukuran awal:

- Judul utama desktop: 48–56 px, Lora, tinggi baris rapat namun nyaman.
- Judul utama mobile: 34–40 px, Lora.
- Judul bagian: 28–36 px desktop dan 24–30 px mobile.
- Nama produk: 18–20 px, DM Sans dengan bobot semibold.
- Isi dan kontrol: 16 px sebagai ukuran dasar.
- Label dan metadata: minimal 14 px; jangan memakai teks kecil untuk harga atau stok.

Batasi maksimal dua keluarga font dan tiga tingkat bobot per halaman. Harga harus memakai angka yang mudah dipindai dan tidak memakai gaya dekoratif.

### 3.3 Bentuk, garis, dan ikon

- Gunakan sudut kartu 10–14 px; bidang tombol dan kontrol 8–10 px.
- Border tipis warna garis anyam lebih diutamakan daripada bayangan tebal.
- Ikon memakai bentuk sederhana dengan ketebalan garis seragam; selalu dampingi ikon penting dengan label.
- Tombol utama dibuat penuh dan jelas, sedangkan aksi sekunder menggunakan outline atau tautan.
- Hindari bentuk kontrol yang terlalu ornamental hingga tampak seperti bagian dari foto produk.

## 4. Struktur Halaman dan Tata Letak

### 4.1 Urutan halaman katalog

1. Pengumuman singkat atau informasi layanan, bila benar-benar diperlukan.
2. Header: logo/nama brand, navigasi kategori, pilihan pasar, dan akses WhatsApp.
3. Hero editorial: kalimat pengenal brand dan ajakan menjelajahi katalog.
4. Pilihan kategori utama.
5. Area katalog: judul, jumlah hasil, pencarian, filter, dan kartu produk.
6. Cerita singkat tentang bahan/perajin atau kurasi.
7. Ajakan untuk kebutuhan instansi, jumlah banyak, atau produk kustom.
8. Footer berisi kontak, informasi layanan, dan tautan kebijakan yang tersedia.

### 4.2 Grid dan ruang

- **Desktop lebar:** konten maksimum sekitar 1.200 px, grid 12 kolom; daftar produk 3 kartu per baris.
- **Tablet:** grid 2 kartu per baris; filter tampil sebagai panel ringkas atau kontrol yang dapat dibuka.
- **Ponsel:** satu kartu per baris untuk area katalog utama; kategori dapat digeser mendatar dengan penanda visual yang jelas.
- Gunakan ruang kosong yang cukup agar foto dan tekstur anyaman tidak terasa padat.
- Jaga jarak antarkomponen konsisten: 8, 16, 24, 32, dan 48 px sebagai skala dasar.

## 5. Spesifikasi Komponen

### 5.1 Header dan navigasi

- Tampilkan nama **Loka Anyam** dengan wordmark sederhana; jangan menempatkan ornamen di dalam huruf bila mengurangi keterbacaan.
- Navigasi desktop berisi **Katalog**, **Suvenir Instansi**, dan **Cerita Anyaman**.
- Di ponsel, gunakan menu ringkas dengan label yang jelas dan tombol yang cukup besar.
- Pilihan tujuan/mata uang ditempatkan di header atau tepat di atas katalog, bukan disembunyikan di footer.
- Akses WhatsApp umum boleh tersedia di header, tetapi CTA pada produk tetap menjadi tindakan utama.

### 5.2 Hero katalog

**Contoh konten siap pakai:**

- Judul: **Anyaman Nusantara, untuk menemani keseharian.**
- Deskripsi: **Temukan tas, pouch, dan suvenir pilihan dari serat alam dengan sentuhan kriya lokal.**
- Tombol utama: **Jelajahi koleksi**
- Tautan sekunder: **Butuh suvenir untuk acara?**

Gunakan satu foto hero yang menunjukkan produk dan detail bahan secara nyata. Hindari teks panjang menutupi foto. Pada layar kecil, susun teks terlebih dahulu dan foto sesudahnya agar pesan tetap terbaca.

### 5.3 Navigasi kategori

Tampilkan kategori dalam kartu ringkas bergambar atau chip besar:

- Tas Anyaman
- Dompet & Pouch
- Suvenir & Hampers
- Aksesori Anyaman
- Edisi Khusus

Setiap kategori menggunakan foto representatif yang berbeda bila tersedia. Pilihan aktif memiliki perubahan border dan label, bukan hanya perubahan warna.

### 5.4 Pilihan tujuan dan mata uang

Gunakan kontrol pilihan dua opsi yang terlihat sebagai:

- **Indonesia · IDR**
- **Luar Indonesia · USD**

Label pendamping di bawah kontrol: **Harga mengikuti tujuan pengiriman yang Anda pilih.**

Perilaku:

- Default awal: **Indonesia · IDR**.
- Setelah memilih **Luar Indonesia · USD**, tampilkan pilihan negara tujuan bila diperlukan untuk konteks konsultasi. Gunakan label yang nyata, misalnya **Negara tujuan pengiriman**.
- Perubahan pilihan memperbarui semua harga dan filter rentang harga tanpa menghapus kata kunci atau filter kategori.
- Tampilkan harga USD yang telah ditetapkan untuk produk. Jika belum tersedia, gunakan teks **Hubungi kami untuk harga**.
- Jangan tampilkan dua harga dengan bobot setara pada setiap kartu. Mata uang aktif menjadi harga utama; informasi mata uang lain dapat ditampilkan di detail jika berguna.
- Pada ponsel, kontrol tetap terlihat di area awal katalog dan tidak hanya muncul setelah membuka filter.

### 5.5 Pencarian

- Letakkan kolom pencarian sebelum grid produk, dekat dengan kontrol filter.
- Label aksesibel: **Cari produk**
- Petunjuk pencarian yang kontekstual: **Contoh: tas pandan, pouch, hampers instansi**
- Sediakan tombol hapus kata kunci saat kolom terisi.
- Tombol pencarian tidak perlu dominan jika hasil diperbarui langsung; tetap tunjukkan status pencarian sedang berjalan.
- Kata kunci contoh merupakan panduan yang bisa digunakan, bukan konten produk fiktif yang dimasukkan ke hasil.

### 5.6 Filter dan chip aktif

Pada desktop, filter tampil sebagai panel samping atau baris filter yang terorganisasi. Pada ponsel, tombol **Filter** membuka panel dari bawah dengan tombol **Tampilkan hasil** dan **Hapus pilihan**.

Kelompok filter:

1. **Jenis produk:** Tas, Dompet & Pouch, Suvenir & Hampers, Aksesori, Edisi Khusus.
2. **Bahan anyaman:** Lontar, Purun, Pandan, Ketak, Pelepah Pisang, Kombinasi.
3. **Ketersediaan:** Siap Kirim, Pre-Order, Stok Habis.
4. **Kebutuhan:** Buah tangan, Hadiah, Harian, Acara/Instansi, Koleksi.
5. **Asal atau motif:** hanya tampilkan pilihan yang telah dikonfirmasi dan memiliki produk aktif.
6. **Rentang harga:** nilai mengikuti mata uang aktif dan memiliki label IDR atau USD.

Setelah filter digunakan, tampilkan pilihan aktif sebagai chip yang dapat dihapus satu per satu, misalnya **Pandan ×** dan **Pre-Order ×**. Tampilkan aksi **Hapus semua filter** jika ada lebih dari satu filter aktif. Jumlah hasil diperbarui setelah permintaan data selesai.

### 5.7 Kartu produk

Urutan informasi:

1. Foto produk dengan rasio konsisten, idealnya 4:3.
2. Badge status pada area foto yang tidak menutupi bagian kerajinan penting.
3. Nama produk dan kategori.
4. Ringkasan bahan dan asal/motif bila telah diverifikasi.
5. Harga utama sesuai pilihan pasar.
6. Tautan **Lihat detail** atau CTA WhatsApp sesuai status.

**Contoh kartu:**

- Nama: **Tas Anyam Lontar Nusa**
- Kategori: **Tas Anyaman**
- Bahan: **Lontar dengan aksen wastra**
- Harga Indonesia: **Rp 450.000**
- Harga luar Indonesia: **USD 38**
- Status contoh: **Siap Kirim**
- CTA: **Pesan via WhatsApp**

Contoh produk dan harga pada dokumen ini adalah materi rancangan antarmuka, bukan penawaran produk yang telah diverifikasi.

### 5.8 Badge ketersediaan dan CTA

Pemetaan status data ke label antarmuka:

| Status sumber | Label di katalog | Gaya visual | CTA utama |
|---|---|---|---|
| Tersedia | **Siap Kirim** | Latar hijau pucat, teks hijau status, ikon centang sederhana | **Pesan via WhatsApp** |
| Stok Habis | **Stok Habis** | Latar bata pucat, teks bata status, ikon informasi | **Tanya restock** |
| Pre-Order | **Pre-Order** | Latar oker pucat, teks oker status, ikon kalender sederhana | **Tanya pre-order** |

- Status selalu ditulis eksplisit dan tidak disampaikan hanya melalui warna.
- Untuk pre-order, tampilkan **Estimasi produksi 2–3 minggu** hanya jika estimasi tersebut benar-benar disediakan dan dikonfirmasi admin. Jika belum ada, jangan tampilkan angka perkiraan.
- Produk stok habis boleh tetap dilihat; gaya CTA tidak boleh menyerupai tindakan pembelian siap kirim.
- Untuk produk instansi, CTA dapat berupa **Konsultasikan pesanan acara** dan mengarah ke WhatsApp dengan konteks kebutuhan pengadaan.

### 5.9 Detail produk

Susunan desktop: galeri foto di satu sisi dan ringkasan pembelian di sisi lain. Pada ponsel, foto berada di atas nama, status, harga, dan CTA. CTA dapat dibuat tetap terlihat di bagian bawah layar selama tidak menutupi informasi atau kontrol lain.

Urutan konten detail:

1. Galeri foto: tampilan keseluruhan, detail anyaman, skala/pemakaian, dan aksen.
2. Nama produk, kategori, dan badge ketersediaan.
3. Harga dalam mata uang aktif atau keterangan harga perlu dikonfirmasi.
4. CTA WhatsApp yang sesuai status.
5. Ringkasan bahan, asal/motif, dimensi, dan berat bila tersedia.
6. Cerita pembuatan dan karakter material.
7. Informasi variasi alami, perawatan, estimasi produksi, serta catatan pengiriman.
8. Produk terkait berdasarkan kategori atau bahan.

## 6. Foto dan Penyajian Kriya

- Gunakan cahaya lembut dan warna yang mendekati tampilan asli material.
- Pilih latar sederhana: kertas, kayu, kain netral, atau permukaan alami yang tidak mengalihkan perhatian.
- Sertakan satu foto bersih untuk bentuk produk, satu foto detail jalinan, dan satu foto untuk skala atau konteks pemakaian.
- Tampilkan aksen wastra secara proporsional dan pastikan tidak mengaburkan bentuk anyaman.
- Hindari filter foto kuat, saturasi berlebihan, watermark besar, atau properti yang memberi klaim asal budaya keliru.
- Teks alternatif menjelaskan produk dan detail penting, misalnya **Tas anyaman lontar beraksen kain wastra merah bata**.

## 7. State Antarmuka

### 7.1 Loading

- Tampilkan susunan kartu kerangka dengan dimensi dan ritme yang sama seperti kartu produk.
- Kerangka berupa bidang visual netral tanpa nama, harga, atau status rekaan.
- Pertahankan header, pilihan pasar, kata kunci, dan filter saat hasil sedang diperbarui.
- Gunakan indikator progres yang tenang; jangan membuat gerakan berulang yang mengganggu.
- Teks status yang tampil: **Memuat koleksi Loka Anyam…**

### 7.2 Error dan coba lagi

Tampilkan panel sederhana dengan ikon gangguan yang netral, judul jelas, penjelasan singkat, dan tombol ulang.

**Konten utama:**

- Judul: **Koleksi belum dapat dimuat**
- Penjelasan: **Periksa koneksi Anda, lalu coba lagi. Pilihan pencarian dan filter tetap tersimpan.**
- Tombol: **Coba lagi**
- Tautan sekunder: **Hubungi Loka Anyam**

Jika katalog tersimpan ditampilkan sebagai alternatif, beri label jelas: **Koleksi terakhir yang tersimpan — informasi stok dan harga mungkin belum terbaru.** Jangan menampilkan data lama tanpa penanda.

### 7.3 Hasil kosong

**Pencarian atau filter tidak menemukan produk:**

- Judul: **Belum ada anyaman yang cocok**
- Penjelasan: **Coba kata lain atau hapus sebagian filter untuk melihat pilihan lainnya.**
- Tombol utama: **Hapus semua filter**
- Aksi sekunder: **Ubah pencarian**

**Belum ada produk aktif dalam katalog:**

- Judul: **Koleksi sedang diperbarui**
- Penjelasan: **Tim Loka Anyam sedang menyiapkan pilihan kriya berikutnya.**
- Tautan: **Tanyakan koleksi melalui WhatsApp**

Jangan gunakan ilustrasi produk yang memberi kesan produk tersedia ketika tidak ada hasil.

### 7.4 Hasil berhasil

- Tampilkan jumlah hasil, misalnya **12 pilihan ditemukan**.
- Jika filter aktif, tampilkan chip aktif dan aksi untuk menghapusnya.
- Setiap kartu memiliki harga dan status yang konsisten dengan detail produk.
- Gunakan pemuatan halaman berikutnya atau tombol **Lihat produk lainnya** bila katalog cukup panjang; jangan memutus konteks filter.

### 7.5 Harga belum tersedia

- Pada kartu, gunakan teks **Hubungi kami untuk harga**.
- Pada detail, jelaskan: **Harga untuk tujuan ini dikonfirmasi oleh tim Loka Anyam.**
- CTA: **Tanyakan harga via WhatsApp**.
- Jangan menampilkan nilai pasar lain dengan simbol mata uang aktif.

## 8. Alur Pesan WhatsApp

### 8.1 Interaksi

1. Pelanggan melihat produk, status, dan harga dalam pasar yang dipilih.
2. Tombol menyesuaikan status: **Pesan via WhatsApp**, **Tanya restock**, atau **Tanya pre-order**.
3. WhatsApp terbuka dengan draf yang menyebut nama produk, mata uang/harga yang terlihat, status, dan tujuan pengiriman.
4. Pelanggan dapat menyunting pesan sebelum mengirim.
5. Admin mengonfirmasi stok, harga final, jumlah, waktu produksi, dan pengiriman.

### 8.2 Contoh draf siap pakai

**Siap Kirim — Indonesia/IDR**

> Halo Loka Anyam, saya tertarik dengan Tas Anyam Lontar Nusa. Di katalog saya melihat harga Rp 450.000 (IDR) dan status Siap Kirim. Apakah stok dan pengiriman ke Indonesia bisa dikonfirmasi?

**Pre-Order — luar Indonesia/USD**

> Halo Loka Anyam, saya tertarik dengan Tas Anyam Lontar Nusa. Di katalog saya melihat harga USD 38 dan status Pre-Order. Apakah produksi dan pengiriman ke negara tujuan saya bisa dikonfirmasi? Mohon informasi estimasi waktu serta biaya pengiriman internasional.

**Stok Habis**

> Halo Loka Anyam, saya tertarik dengan Tas Anyam Lontar Nusa yang berstatus Stok Habis. Apakah ada perkiraan restock atau produk serupa yang tersedia?

**Permintaan instansi**

> Halo Loka Anyam, kami sedang mencari suvenir anyaman untuk acara instansi. Kami tertarik dengan Tas Anyam Lontar Nusa. Mohon informasi ketersediaan untuk sekitar 50 buah, pilihan personalisasi, dan estimasi waktu produksi. Tanggal acara kami 20 Februari 2027.

Tanggal pada contoh ini hanya menunjukkan format pesan. Jangan mengisi nama, alamat, nomor, atau tanggal acara pelanggan secara otomatis.

### 8.3 Tampilan tombol

- Tombol utama memakai teks tindakan spesifik, bukan label generik **Kirim**.
- Tambahkan ikon WhatsApp yang mudah dikenali, tetapi label tetap terbaca jika ikon tidak tampil.
- Di bawah CTA dapat ditampilkan keterangan **Stok, harga akhir, dan pengiriman dikonfirmasi oleh admin.**
- Pada perangkat kecil, tombol selebar area konten dengan tinggi sentuh minimal 48 px.
- Bila WhatsApp tidak terbuka, sediakan alternatif **Salin detail produk** dan tampilkan kontak admin.

## 9. Responsivitas dan Interaksi

### Desktop

- Navigasi kategori dan pasar terlihat tanpa membuka menu tambahan.
- Filter berada dekat katalog dan tidak mengambil lebih banyak ruang daripada hasil produk.
- Kartu menampilkan informasi inti tanpa hover sebagai satu-satunya cara menemukan harga atau stok.

### Ponsel

- Header diringkas; kontrol pasar tetap mudah ditemukan.
- Pencarian selebar konten dan filter dibuka melalui panel yang mudah ditutup.
- Chip filter dapat digeser bila jumlahnya banyak, dengan aksi hapus semua yang tetap terlihat.
- Foto produk cukup besar untuk melihat detail anyaman.
- Harga, badge, dan CTA terlihat tanpa interaksi tersembunyi.

### Perilaku interaksi

- Area klik kartu tidak menghalangi tombol WhatsApp atau kontrol lain.
- Fokus keyboard terlihat jelas pada navigasi, pilihan pasar, filter, dan CTA.
- Perubahan pilihan pasar memberi umpan balik harga yang langsung dan dapat dipahami.
- Animasi hanya digunakan untuk transisi singkat; dukung pengaturan pengurangan gerakan perangkat.

## 10. Aksesibilitas dan Keterbacaan

- Semua kontrol memiliki label yang dapat dikenali pembaca layar.
- Ukuran target sentuh minimal 44 × 44 px; CTA utama di ponsel ditargetkan setinggi 48 px atau lebih.
- Kontras teks, tombol, badge, dan garis fokus diuji terhadap WCAG 2.2 AA.
- Informasi status tidak mengandalkan warna, posisi, atau ikon saja.
- Foto produk memiliki teks alternatif yang spesifik; gambar dekoratif tidak menambah informasi yang membingungkan.
- Urutan judul mengikuti hierarki yang logis dan navigasi dapat digunakan dengan keyboard.
- Teks isi menggunakan kalimat pendek dan istilah yang akrab, seperti **Bahan anyaman**, **Asal/motif**, **Siap Kirim**, dan **Tanya pre-order**.

## 11. Contoh Konten Katalog

Contoh berikut menunjukkan gaya penulisan, bukan klaim produk nyata:

**Tas Anyam Lontar Nusa**  
Tas tangan dari anyaman lontar dengan aksen wastra bernuansa hangat. Ringan untuk membawa barang esensial saat bepergian.  
**Bahan:** Lontar, aksen wastra  
**Harga Indonesia:** Rp 450.000  
**Harga luar Indonesia:** USD 38  
**Ketersediaan:** Siap Kirim  
**Tindakan:** Pesan via WhatsApp

Gaya tulisan mengutamakan fungsi dan bahan. Hindari kalimat promosi berlebihan, klaim asal yang belum terverifikasi, atau keterangan mutu yang tidak dapat dibuktikan.

## 12. Checklist Sebelum Desain Diserahkan

- [ ] Harga mengikuti pilihan pasar dan mata uang yang terlihat.
- [ ] Tujuan Indonesia/luar Indonesia dapat dipilih dan pilihan tidak menghilang saat filter berubah.
- [ ] Produk tanpa harga USD menunjukkan **Hubungi kami untuk harga**.
- [ ] Label dan CTA siap kirim, pre-order, dan stok habis berbeda dengan jelas.
- [ ] Pencarian, filter aktif, reset filter, dan jumlah hasil memiliki keadaan visual yang konsisten.
- [ ] Loading, error/coba lagi, hasil kosong, dan harga belum tersedia sudah memiliki konten final.
- [ ] Pesan WhatsApp memuat nama produk, konteks harga/mata uang, status, serta tujuan bila telah dipilih.
- [ ] Tampilan desktop dan ponsel sudah dirancang, termasuk panel filter ponsel dan CTA.
- [ ] Foto dan cerita produk tidak membuat klaim asal atau budaya yang belum dikonfirmasi.
- [ ] Kontras, fokus keyboard, label kontrol, dan target sentuh sudah ditinjau.
- [ ] Seluruh permukaan warna solid dan tidak ada teks sementara atau konten pengisi.
