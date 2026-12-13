# Ringkasan Pembaruan v0.5 — Website AVITEK KUKM

| | |
|---|---|
| **Tanggal** | 13 Desember 2026 |
| **Situs live** | https://avitek-web.vercel.app (diperiksa 13 Des 2026) |
| **Sumber baru** | [P1] *Penjelasan Singkat AVITEK KUKM* (dokumen pengurus) |
| **Berlaku untuk** | Repo `avitek-web` (Next.js 14 + next-intl, ID/EN) |

## 1. Yang berubah, dalam satu paragraf

Dulu banyak bagian situs berstatus **Usulan** karena pengurus belum punya rumusan resmi. Sekarang [P1] memberi **tujuan, fungsi, susunan anggota awal, program yang sudah terlaksana, dan 9 rencana program**. Karena itu v0.5 **mengganti konten Usulan dengan konten resmi**, menambah halaman **Program** dan bagian **Pelatihan 4 level**, mengubah agenda yang sudah lewat menjadi **rekap peluncuran**, dan memperbaiki beberapa angka yang sekarang tidak cocok dengan [P1].

## 2. Kondisi situs live vs informasi baru

| Area | Di situs sekarang | Menurut [P1] | Tindakan v0.5 |
|---|---|---|---|
| Jumlah pendiri | 4 profil + "+15 lainnya" (terbaca 19) | **15 pendiri** | Ubah menjadi "+11 lainnya" (setelah dikonfirmasi) |
| Penasihat Korea | Tidak ada | **4 International Honorary Advisor** | Bagian baru (nama menyusul) |
| Komposisi anggota | Tidak ada | 15 pendiri, 4 penasihat, 10 koperasi, 20 UKM | Bagian "Anggota awal" di `/tentang` |
| Tujuan dan fungsi | Tidak ada di `/tentang` | 4 tujuan, 4 fungsi | Bagian baru di `/tentang` |
| Program di beranda | "Empat bidang kerja" (Usulan v0.4) | 4 fungsi resmi | Ganti |
| Lima langkah awal | Usulan v0.4 | 3 terlaksana + 9 rencana | Ganti dengan ringkasan, detail di `/program` |
| Agenda 3 Nov | "Acara terdekat … dapat berubah" | Acara sudah berlangsung | Ganti dengan rekap peluncuran |
| Status legal | Tidak disebut | Akta notaris dalam penyelesaian | Tampilkan satu baris jujur |
| Pelatihan | Disebut umum | Materi siap untuk 4 level (CEO, tim strategis, supervisor, operator dan teknisi) | Bagian baru `#pelatihan` |

## 3. Temuan yang perlu diketahui pengurus

1. **Ada klaim keliru di [P1]: "Korea penghasil sapi terbanyak no. 5 di dunia".** Populasi sapi Korea Selatan berada di sekitar peringkat 60 dunia, dan Korea justru pengimpor daging sapi neto. Klaim ini **tidak dimasukkan** ke situs. Jangan dipakai juga di proposal atau presentasi.
2. **"Sertifikat inovasi sebagai agunan kredit seperti di Korea" perlu dirumuskan hati-hati.** Di Korea, sertifikasi Inno-Biz memberi akses ke penjaminan dan pembiayaan preferensial lewat KIBO (Korea Technology Finance Corporation), bukan menjadi agunan langsung. Di situs ditulis sebagai **kajian**, bukan janji.
3. **Contoh business matching (baterai ditukar ikan) tidak dipublikasikan.** Contoh ini masih gagasan; kalau tampil di web, bisa dibaca sebagai komitmen mitra Korea.
4. **Kementerian sebagai pendiri.** [P1] menyebut Kementerian Koperasi dan Kementerian UMKM di antara 15 pendiri. Perkumpulan biasanya didirikan oleh orang perorangan atau badan hukum, jadi sebaiknya dikonfirmasi apakah yang dimaksud adalah **pejabat secara pribadi** atau kelembagaan. Penulisan di web harus mengikuti akta.
5. **Nama PIDI 4.0** yang benar adalah *Pusat Industri Digital Indonesia 4.0* (Kemenperin).
6. **Akta notaris belum selesai.** Hindari kata "resmi berbadan hukum" sampai SK Kemenkumham terbit. Linimasa "Nov 2026" di situs masih memakai kata "resmi", jadi ikut diperbaiki.

## 4. Isi paket v0.5

| File | Untuk apa |
|---|---|
| `docs/00-RINGKASAN-PEMBARUAN-v0.5.md` | Dokumen ini |
| `docs/01-PRD-ADDENDUM-v0.5.md` | Perubahan cakupan, halaman baru, kebutuhan fungsional F-18 s/d F-26 |
| `docs/02-CONTENT-v0.5.md` | Semua teks baru ID ↔ EN dengan status dan sumbernya, serta daftar koreksi konten live |
| `docs/05-TASKS-v0.5.md` | Task T-25 s/d T-36 |
| `docs/06-PROMPTS-VSCODE-v0.5.md` | **Prompt siap salin untuk Claude Code di VS Code** |
| `CLAUDE-md-TAMBAHAN-v0.5.md` | Blok yang ditempel ke akhir `CLAUDE.md` di repo |
| `messages-patch/id.json`, `en.json` | 93 kunci teks baru, siap digabung |
| `scripts/merge-messages.mjs` | Menggabungkan patch ke `messages/*.json` tanpa menimpa teks lama (dry-run secara default) |

## 5. Urutan kerja yang disarankan

1. Salin paket ini ke root repo `avitek-web` (folder `docs/` digabung, `messages-patch/` dan `scripts/merge-messages.mjs` ditambahkan).
2. Tempel `CLAUDE-md-TAMBAHAN-v0.5.md` ke akhir `CLAUDE.md`.
3. Buka VS Code, jalankan `claude`, lalu ikuti `06-PROMPTS-VSCODE-v0.5.md` mulai dari **P-01**.
4. Sambil berjalan, kirim daftar §K di `02-CONTENT-v0.5.md` ke pengurus.

## Sumber
- [P1] Penjelasan Singkat AVITEK KUKM (internal)
- Situs live avitek-web.vercel.app (`/id`, `/id/tentang`, `/id/tentang/pendiri`), diperiksa 13 Des 2026
- Populasi sapi Korea Selatan: https://geofactbook.com/countries/south-korea/global-cattle-population
- Perdagangan daging sapi global: https://www.angus.org/angus-media/angus-beef-bulletin/abb-extra/2025/05/mkt_global-beef-trade-economics
- Inno-Biz dan KIBO: https://www.asiae.co.kr/en/article/2021040908444185483
- PIDI 4.0: https://katadata.co.id/amp/berita/industri/61a89d9ae3ca9/kemenperin-luncurkan-pusat-industri-digital-ada-lima-layanannya
