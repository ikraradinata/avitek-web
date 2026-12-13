# v0.5: Konten resmi pengurus, halaman Program, dan jalur minat pelatihan

Branch `feat/v0.5-konten-resmi` → `main`

## Ringkasan

Pengurus memberikan dokumen resmi *Penjelasan Singkat AVITEK KUKM*: tujuan, fungsi, anggota awal, dan program. Pembaruan ini mengganti konten berstatus Usulan dengan konten resmi itu, dan mengubah situs dari mode "menjelang peluncuran" menjadi asosiasi yang sudah berjalan. Semua perubahan tersedia dalam Bahasa Indonesia dan English.

## Yang berubah di situs

**Halaman Profil (`/id/tentang`, `/en/about`)**
- Bagian baru: **4 Tujuan**, **4 Fungsi**, dan **Anggota awal** (15 pendiri, 4 Penasihat Kehormatan Internasional, 10 koperasi, 20 UKM)
- Satu baris **status badan hukum**: akta notaris sedang dalam tahap penyelesaian. Baris ini juga tampil di footer semua halaman.

**Halaman Pendiri & Penasihat (`/id/tentang/pendiri`, `/en/about/founders`)**
- Total pendiri dikoreksi dari 19 menjadi **15**, sesuai dokumen pengurus. Kartu penanda sekarang berbunyi "+11 Pendiri lainnya".
- Bagian baru **Penasihat Kehormatan Internasional**, untuk sementara bertuliskan "Profil penasihat menyusul"
- Label menu menjadi "Pendiri & Penasihat". Alamat halaman tidak berubah.

**Halaman baru Program (`/id/program`, `/en/programs`)**
- **Sudah terlaksana**: pembentukan perkumpulan, peluncuran bersama Menteri Koperasi, dan MoU dengan INNOBIZ Association
- **Rencana program**: 4 kelompok, ditandai jelas sebagai rencana yang belum berjalan
- **Pelatihan smart factory 4 level** (CEO, tim strategis, supervisor, operator dan teknisi), dengan tombol "Daftar minat pelatihan"
- Menu baru "Program ▾". Menu "Acara" dihapus dari header dan footer.

**Beranda**
- "Empat bidang kerja" dan "Lima langkah awal" (konten Usulan) diganti dengan **4 Fungsi**, **ringkasan program**, dan **pelatihan**
- Bagian acara berganti menjadi **rekap peluncuran 3 November 2026**. Susunan acara tetap bisa dibuka lewat tombol. Tautan lama ke `/#acara` tetap berfungsi.

**Formulir**
- Jalur ketiga **"Daftar minat pelatihan"**, dengan pilihan level peserta yang wajib diisi
- Data masuk ke tab baru **Pelatihan** di Google Sheet, dan email notifikasi menyebut level peserta

**Kebijakan Privasi**
- Tujuan penggunaan, lama penyimpanan, dan kotak persetujuan sekarang menyebut **minat pelatihan**

**Lainnya**
- Deskripsi situs untuk mesin pencari diperbarui ke nada pascaperistiwa
- Komponen, flag `SHOW_PROPOSED`, dan teks Usulan v0.4 yang tidak terpakai sudah dihapus

## Yang sengaja tidak dimuat

Dari dokumen pengurus, tiga hal berikut tidak dimasukkan ke situs:
- **Klaim "Korea penghasil sapi terbanyak no. 5 di dunia".** Data menunjukkan Korea Selatan berada di sekitar peringkat 60 dan merupakan pengimpor daging sapi neto.
- **"Sertifikat inovasi sebagai agunan kredit".** Ditulis sebagai *kajian* yang dapat mendukung akses pembiayaan, karena praktik di Korea berupa penjaminan, bukan agunan langsung.
- **Contoh barter business matching (baterai dan ikan).** Masih berupa gagasan, jadi bisa terbaca sebagai komitmen mitra Korea.

## Wajib sebelum merge

- [x] **Apps Script diperbarui** di akun asosiasi, mengikuti `docs/07-GOOGLE-SHEET-SETUP.md` bagian "Pembaruan v0.5". Tanpa ini, kiriman jalur pelatihan akan ditolak. Jalur lain tetap berjalan.
- [x] **Teks berlabel "Rumusan web"** di `docs/02-CONTENT-v0.5.md` sudah dicek pengurus. Teks ini berupa judul, pengantar, label peran fungsi, dan deskripsi level pelatihan. Disetujui semua pada 13 Des 2026.
- [x] **Perubahan Kebijakan Privasi** sudah diketahui pengurus. Disetujui pada 13 Des 2026.
- [x] Uji satu kiriman nyata untuk setiap jalur (keanggotaan, kemitraan, pelatihan), lalu hapus baris ujinya dari Sheet. Ketiganya berhasil pada 13 Des 2026 dengan Apps Script Version 4; baris uji bernama "Uji Coba AVITEK - …".

Terjemahan EN masih berupa draf dan menunggu peninjau (T-22), sama seperti versi sebelumnya.

## Hasil pengujian

| Pemeriksaan | Hasil |
|---|---|
| `pnpm lint`, `pnpm typecheck`, `pnpm build` | Lolos |
| Paritas teks ID/EN (`check-i18n`) | 418 kunci × 2 bahasa, sinkron |
| Angka 15 / +11 / 4 / 10 / 20 / 30 di semua halaman | Konsisten |
| Frasa terlarang ("berbadan hukum", klaim sapi, "agunan", contoh barter, "segera", "dapat berubah") | Tidak ditemukan |
| Sisa bahasa lain di halaman ID/EN | Tidak ada, selain nama diri |
| 10 halaman × 3 lebar layar (360, 390, 1366 px) | Tidak ada guliran ke samping, 1 judul utama per halaman, semua gambar punya teks alternatif |
| Menu HP, tombol susunan acara, 3 jalur formulir × 2 bahasa | Berfungsi |
| Kiriman nyata ke Google Sheet (Apps Script Version 4), 3 jalur | Berhasil, masuk ke tab Anggota, Mitra, dan Pelatihan |
| Sitemap, hreflang, canonical | Lengkap untuk 10 halaman |
| Lighthouse mobile `/id` | Performa 97 · Aksesibilitas 100 · Praktik terbaik 100 · SEO 100 |
| Lighthouse mobile `/id/program` | Performa 98 · Aksesibilitas 100 · Praktik terbaik 100 · SEO 100 |

## Data yang masih ditunggu dari pengurus

- Nama, gelar, foto, dan izin tampil 4 Penasihat Kehormatan Internasional
- Data dan izin tampil 11 pendiri lainnya
- Konfirmasi: Kementerian Koperasi dan Kementerian UMKM sebagai pendiri berarti pejabat secara pribadi atau kelembagaan
- Daftar koperasi dan UKM penerima manfaat yang boleh ditampilkan
- Nomor dan tanggal akta notaris, serta SK Kemenkumham setelah terbit
- Foto dokumentasi peluncuran yang boleh dipublikasikan
- Jadwal kelas pelatihan dan kontak pendaftarannya

🤖 Generated with [Claude Code](https://claude.com/claude-code)
