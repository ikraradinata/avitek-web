# Data Pengurus AVITEK KUKM

> **Pembaruan 15 Des 2026:** struktur, jabatan, dan anggota direktorat kini mengikuti materi Rapat Perdana 14 Des 2026 (T-52). Bagian A–D di bawah sudah tidak berlaku untuk struktur. Pertanyaan yang masih terbuka ada di `docs/11-ANALISIS-MATERI-RAPAT-PERDANA.md` §4. Lembar ini tetap dipakai untuk foto (bagian B dan C). **Izin tampil nama dan foto sudah diberikan pengurus (15 Des 2026).**

Lembar isian untuk halaman **Pengurus** di `/id/tentang/pengurus` dan `/en/about/board`. Layout halaman ini mengikuti pola halaman pengurus INOPI: bagan organisasi, lalu kartu orang per kelompok. Tempat datanya:

- `src/config/founders.ts`: nama, gelar, inisial, izin tampil. **Urutan di file ini = urutan tampil.**
- `src/config/board.ts`: kursi Pengurus Inti, Dewan, dan Direktorat (`BOARD_CORE`, `BOARD_COUNCILS`, `BOARD_DIRECTORATES`).
- `messages/id.json` dan `messages/en.json`: nama jabatan, nama dan fungsi kelompok.

Status: **layout sudah jadi di branch `feat/halaman-pengurus`, belum di-merge.** Nama dan urutan sudah masuk (daftar dari pemilik, 15 Des 2026). Jabatan dan izin tampil masih menunggu. Branch baru boleh di-merge setelah bagian A, B/C (izin), dan D terisi.

## Aturan isi
- **Nama** ditulis persis sesuai daftar dan tidak diterjemahkan. **Gelar hanya untuk Prof. Meyliana**; yang lain cukup nama tanpa gelar (arahan pemilik 15 Des 2026).
- **Jabatan** memakai nama resmi sesuai AD/ART atau SK pengurus. Claude membuat draf EN untuk disetujui.
- **Instansi tidak ditampilkan** di halaman Pengurus (arahan pemilik 15 Des 2026).
- **Foto:** persegi, minimal 800×800px, wajah di tengah, latar polos. Simpan di `public/founders/<slug>.jpg`.
- **Izin:** persetujuan tertulis (email atau pesan) untuk menampilkan nama, gelar, jabatan, instansi, dan foto.

## A. Struktur pengurus
Layout memakai pola INOPI: **Pengurus Inti** (bagan), **Dewan Pembina** dan **Dewan Pengawas** (kolom samping), lalu **Direktorat**. Baru Ketua Umum yang pasti. Tiap direktorat berisi 4 orang (arahan pemilik 15 Des 2026): Direktur, Deputi Direktur, dan 2 orang lain yang jabatannya belum diketahui. Jumlah kursi dewan (3) dan jumlah direktorat (4) masih contoh tata letak. Tulis nama persis seperti di bagian B atau C.

**Pengurus Inti**

| Jabatan | Nama |
|---|---|
| Ketua Umum | Prof. Dr. Ir. Meyliana |
| Wakil Ketua Umum | |
| Sekretaris Jenderal | |
| Bendahara Umum | |

**Dewan Pembina**: anggota (urut): ……

**Dewan Pengawas**: anggota (urut): ……

**Penasihat Kehormatan Internasional** (4 orang, WN Korea Selatan): kartunya sejajar dengan Dewan Pembina dan Dewan Pengawas. Nama, jabatan, dan izin tampil (urut): ……

**Direktorat** (menyusul)

| No | Nama direktorat (ID) | Nama direktorat (EN, opsional) | Direktur | Deputi Direktur | Anggota lain (nama dan jabatan) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Nama dan orang yang belum ditempatkan tampil di kelompok "Pendiri lainnya" atau "Pengurus lainnya", dan otomatis pindah setelah jabatannya diisi.

## B. Pengurus pendiri (15 orang)
Urutan sesuai daftar dari pemilik. Gelar hanya ditulis untuk Prof. Meyliana: S.Kom., MM, IPU, ASEAN Eng., CDMS, CBDMP, CME.

| No | Nama | Jabatan di pengurus | Foto | Izin |
|---|---|---|---|---|
| 1 | Prof. Dr. Ir. Meyliana | Ketua Umum | ☐ | ☐ |
| 2 | Daniel Asnur | | ☐ | ☐ |
| 3 | Meliadi Sembiring | | ☐ | ☐ |
| 4 | Nursidik | | ☐ | ☐ |
| 5 | Rinto Pamungkas | | ☐ | ☐ |
| 6 | Noerman Taufik | | ☐ | ☐ |
| 7 | Subchan Gatot | | ☐ | ☐ |
| 8 | Andre Mulpyana | | ☐ | ☐ |
| 9 | Kieandy Susanto | | ☐ | ☐ |
| 10 | Victor Osman | | ☐ | ☐ |
| 11 | Anindhita Dewabharata | | ☐ | ☐ |
| 12 | Ikrar Adinata Arin | | ☐ | ☐ |
| 13 | Idha Kristiana | | ☐ | ☐ |
| 14 | Sunardi | | ☐ | ☐ |
| 15 | Kevin Deniswara | | ☐ | ☐ |

## C. Pengurus non-pendiri (6 orang)
| No | Nama | Jabatan di pengurus | Foto | Izin |
|---|---|---|---|---|
| 1 | M. Afivudin | | ☐ | ☐ |
| 2 | Tutut Handayani | | ☐ | ☐ |
| 3 | Noerlina | | ☐ | ☐ |
| 4 | Robby Susanto | | ☐ | ☐ |
| 5 | Maydian Sunarlie | | ☐ | ☐ |
| 6 | Fadzal I. (nama lengkap: ………) | | ☐ | ☐ |

## D. Teks halaman yang perlu disetujui pengurus
Semua teks di bawah masih **usulan Claude** (EN berstatus draf). Nama jabatan mengikuti pola INOPI. Kunci messages ada di namespace `board` dan `nav`.

| Kunci | ID (usulan) | EN (draf) |
|---|---|---|
| `nav.aboutBoard` | Pengurus · Struktur organisasi dan susunan pengurus | Board · Organization chart and board members |
| `board.title` | Pengurus AVITEK KUKM | AVITEK KUKM board |
| `board.intro` | Pengurus inti, dewan, dan direktorat yang bersama-sama menjalankan AVITEK KUKM. | The core board, councils, and directorates that run AVITEK KUKM together. |
| `board.councilsIntro` | Dewan dan Penasihat · Mendampingi, mengawasi, dan memberi arahan kepada pengurus. | Councils and Advisors · Advise, oversee, and guide the board. |
| `board.groups.patrons` | Dewan Pembina · Memberi arahan dan pertimbangan strategis bagi pengurus. | Board of Patrons · Provides direction and strategic counsel to the board. |
| `board.groups.supervisors` | Dewan Pengawas · Mengawasi pelaksanaan program dan pengelolaan keuangan asosiasi. | Supervisory Board · Oversees program delivery and the association's finances. |
| `board.membersTitle` | Profil pengurus · Urutan mengikuti susunan yang ditetapkan pengurus. | Board profiles · Listed in the order set by the board. |
| `board.roles.*` | Ketua Umum, Wakil Ketua Umum, Sekretaris Jenderal, Bendahara Umum, Direktur, Deputi Direktur | Chairperson, Vice Chairperson, Secretary General, Treasurer, Director, Deputy Director |

## E. Keputusan yang masih terbuka
- **Halaman Pendiri:** setelah data lengkap, apakah `/tentang/pendiri` dialihkan ke halaman Pengurus? Usulan: ya, dengan redirect permanen, supaya tidak ada dua daftar yang sama.
