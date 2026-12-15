# Data Pendiri AVITEK KUKM

Lembar isian untuk menambah kartu pendiri di halaman `/id/tentang/pendiri` dan `/en/about/founders`. Total pendiri: **15** (Penjelasan Singkat AVITEK KUKM, dikonfirmasi pemilik 13 Des 2026). Nomor 1–4 sudah tayang.

> **Pembaruan 15 Des 2026:** nama dan urutan 15 pendiri sudah diterima dan dimasukkan di branch `feat/halaman-pengurus`. Data lanjutan (gelar, jabatan, instansi, izin) dikumpulkan lewat `docs/10-DATA-PENGURUS.md`; lembar ini disimpan sebagai arsip.

Satu baris = satu kartu. Setelah baris terisi dan izinnya ada, minta Claude Code memasukkannya ke `src/config/founders.ts` dan kedua file messages. Kartu penanda "pendiri lainnya" otomatis berkurang.

## Aturan isi
- **Nama dan gelar** ditulis persis seperti yang diminta pendiri; tidak diterjemahkan.
- **Peran di AVITEK:** misalnya Pendiri, atau Pendiri & Ketua.
- **Jabatan dan institusi** dalam ID dan EN. Jika hanya ada satu bahasa, Claude membuat draf bahasa lainnya untuk disetujui.
- **Foto:** persegi, minimal 800×800px, wajah di tengah, latar polos. Simpan di `public/founders/<slug>.jpg`.
- **Izin:** persetujuan tertulis pendiri (email atau pesan) untuk menampilkan nama, gelar, jabatan, dan foto. Tanpa izin, kartu tidak ditayangkan.

## Sudah tayang
| No | Nama dan gelar | Peran | Jabatan dan institusi | Foto asli | Izin |
|---|---|---|---|---|---|
| 1 | Prof. Dr. Ir. Meyliana, S.Kom., MM, IPU, ASEAN Eng., CDMS, CBDMP, CME | Pendiri & Ketua | Professor in Information Systems, BINUS University | ☐ | ☐ |
| 2 | Dr. Idha Kristiana, S.Kom., MMSI, SMIEEE | Pendiri | Founder & CEO, PT Viktori Aksara Teknologi Indonesia (V-TEKI) | ☐ | ☐ |
| 3 | Dr. Ir. Ikrar Adinata Arin, S.T., M.T.I., IPM., ASEAN Eng., SMIEEE | Pendiri | Lecturer & Researcher, BINUS University | ☐ | ☐ |
| 4 | Dr. Sunardi, S.Kom., M.M.S.I. | Pendiri | Co-Founder & CEO, SUNEDU ID | ☐ | ☐ |

Data nomor 1–4 bersumber dari poster peluncuran 3 November 2026. Izin di sini berarti persetujuan tertulis untuk situs, termasuk foto.

## Belum diisi
| No | Nama | Gelar | Peran | Jabatan (ID) | Jabatan (EN) | Foto | Inisial | Izin |
|---|---|---|---|---|---|---|---|---|
| 5 | | | | | | | | ☐ |
| 6 | | | | | | | | ☐ |
| 7 | | | | | | | | ☐ |
| 8 | | | | | | | | ☐ |
| 9 | | | | | | | | ☐ |
| 10 | | | | | | | | ☐ |
| 11 | | | | | | | | ☐ |
| 12 | | | | | | | | ☐ |
| 13 | | | | | | | | ☐ |
| 14 | | | | | | | | ☐ |
| 15 | | | | | | | | ☐ |
