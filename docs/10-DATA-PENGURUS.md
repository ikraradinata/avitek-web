# Data Pengurus AVITEK KUKM

Lembar isian untuk halaman **Pengurus** di `/id/tentang/pengurus` dan `/en/about/board`. Layout halaman ini mengikuti pola halaman pengurus INOPI: bagan organisasi, lalu kartu orang per kelompok. Tempat datanya:

- `src/config/founders.ts`: nama, gelar, inisial, izin tampil. **Urutan di file ini = urutan tampil.**
- `src/config/board.ts`: jabatan per orang (`ROLE_BY_PERSON`) dan isi bagan (`CHART_LEVELS`).
- `messages/id.json` dan `messages/en.json`: nama jabatan, nama bidang, judul kelompok, instansi.

Status: **layout sudah jadi di branch `feat/halaman-pengurus`, belum di-merge.** Nama dan urutan sudah masuk (daftar dari pemilik, 15 Des 2026). Jabatan, gelar, instansi, dan izin tampil masih menunggu. Branch baru boleh di-merge setelah bagian A, C, dan D terisi.

## Aturan isi
- **Nama** ditulis persis sesuai daftar dan tidak diterjemahkan. **Gelar hanya untuk Prof. Meyliana**; yang lain cukup nama tanpa gelar (arahan pemilik 15 Des 2026).
- **Jabatan** memakai nama resmi sesuai AD/ART atau SK pengurus. Claude membuat draf EN untuk disetujui.
- **Instansi** dalam ID dan EN. Jika hanya ada satu bahasa, Claude membuat draf bahasa lainnya.
- **Foto:** persegi, minimal 800×800px, wajah di tengah, latar polos. Simpan di `public/founders/<slug>.jpg`.
- **Izin:** persetujuan tertulis (email atau pesan) untuk menampilkan nama, gelar, jabatan, instansi, dan foto.

## A. Bagan organisasi
Bagan di layout masih **contoh**: Ketua → Wakil Ketua → Sekretaris + Bendahara → Bidang 1–4. Hanya Ketua yang sudah pasti. Isi struktur resminya di bawah. Tingkat dan jumlah kotak boleh berbeda dari contoh.

| Tingkat | Jabatan (nama resmi) | Nama pejabat | Atasan langsung |
|---|---|---|---|
| 1 | Ketua | Prof. Dr. Ir. Meyliana | – |
| 2 | | | |
| 3 | | | |
| 3 | | | |
| 4 | | | |
| 4 | | | |
| 4 | | | |
| 4 | | | |

Nama bidang kerja (jika ada):

| No | Nama bidang (ID) | Nama bidang (EN, opsional) | Ketua bidang | Wakil/anggota bidang |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

Apakah ada **dewan** (misalnya Dewan Pembina, Pengawas, atau Pakar)? ☐ Ya ☐ Tidak. Jika ya, sebutkan nama dewan, fungsinya dalam satu kalimat, dan anggotanya.

## B. Pengurus pendiri (15 orang)
Urutan sesuai daftar dari pemilik. Nomor 1, 12, 13, dan 14 sudah punya instansi dari poster peluncuran 3 November 2026. Gelar hanya ditulis untuk Prof. Meyliana: S.Kom., MM, IPU, ASEAN Eng., CDMS, CBDMP, CME.

| No | Nama | Jabatan di pengurus | Instansi (ID) | Instansi (EN) | Foto | Izin |
|---|---|---|---|---|---|---|
| 1 | Prof. Dr. Ir. Meyliana | Ketua | Profesor Sistem Informasi, BINUS University | Professor in Information Systems, BINUS University | ☐ | ☐ |
| 2 | Daniel Asnur | | | | ☐ | ☐ |
| 3 | Meliadi Sembiring | | | | ☐ | ☐ |
| 4 | Nursidik | | | | ☐ | ☐ |
| 5 | Rinto Pakungkas | | | | ☐ | ☐ |
| 6 | Noerman Taufik | | | | ☐ | ☐ |
| 7 | Subchan Gatot | | | | ☐ | ☐ |
| 8 | Andre Mulpyana | | | | ☐ | ☐ |
| 9 | Kieandy Susanto | | | | ☐ | ☐ |
| 10 | Victor Osman | | | | ☐ | ☐ |
| 11 | Anindhita Dewabharata | | | | ☐ | ☐ |
| 12 | Ikrar Adinata Arin | | Dosen dan Peneliti, BINUS University | Lecturer & Researcher, BINUS University | ☐ | ☐ |
| 13 | Idha Kristiana | | Pendiri & CEO, PT Viktori Aksara Teknologi Indonesia (V-TEKI) | Founder & CEO, PT Viktori Aksara Teknologi Indonesia (V-TEKI) | ☐ | ☐ |
| 14 | Sunardi | | Salah satu Pendiri & CEO, SUNEDU ID | Co-Founder & CEO, SUNEDU ID | ☐ | ☐ |
| 15 | Kevin Deniswara | | | | ☐ | ☐ |

## C. Pengurus non-pendiri (6 orang)
| No | Nama | Jabatan di pengurus | Instansi (ID) | Instansi (EN) | Foto | Izin |
|---|---|---|---|---|---|---|
| 1 | M. Afivudin | | | | ☐ | ☐ |
| 2 | Tutut Handayani | | | | ☐ | ☐ |
| 3 | Noerlina | | | | ☐ | ☐ |
| 4 | Robby Susanto | | | | ☐ | ☐ |
| 5 | Maydian Sunarlie | | | | ☐ | ☐ |
| 6 | Fadzal I. (nama lengkap: ………) | | | | ☐ | ☐ |

## D. Teks halaman yang perlu disetujui pengurus
Semua teks di bawah masih **usulan Claude** (EN berstatus draf). Kunci messages ada di namespace `board` dan `nav`.

| Kunci | ID (usulan) | EN (draf) |
|---|---|---|
| `nav.aboutBoard` | Pengurus | Board |
| `nav.aboutBoardSub` | Struktur organisasi dan susunan pengurus | Organization chart and board members |
| `board.kicker` | Struktur organisasi | Organization |
| `board.title` | Pengurus AVITEK KUKM | AVITEK KUKM board |
| `board.intro` | Para pendiri dan pengurus yang bersama-sama menjalankan AVITEK KUKM. | The founders and board members who run AVITEK KUKM together. |
| `board.chartTitle` | Pembagian peran pengurus | How the board is organized |
| `board.chartIntro` | Garis koordinasi dari ketua hingga bidang kerja. | Lines of coordination from the chairperson to the working divisions. |
| `board.membersTitle` | Orang-orang di dalamnya | The people on the board |
| `board.membersIntro` | Urutan mengikuti susunan yang ditetapkan pengurus. | Listed in the order set by the board. |
| `board.groups.founders` | Pengurus pendiri · Lima belas pendiri AVITEK KUKM. | Founding board members · The fifteen founders of AVITEK KUKM. |
| `board.groups.members` | Pengurus · Pengurus di luar jajaran pendiri. | Board members · Board members from outside the founding group. |
| `board.roles.*` | Ketua, Wakil Ketua, Sekretaris, Bendahara, Ketua Bidang | Chairperson, Vice Chairperson, Secretary, Treasurer, Head of Division |

## E. Keputusan yang masih terbuka
- **Halaman Pendiri:** setelah data lengkap, apakah `/tentang/pendiri` dialihkan ke halaman Pengurus? Usulan: ya, dengan redirect permanen, supaya tidak ada dua daftar yang sama.
- **Penasihat Kehormatan Internasional:** tetap bagian tersendiri di bawah halaman Pengurus, atau masuk ke salah satu dewan?
