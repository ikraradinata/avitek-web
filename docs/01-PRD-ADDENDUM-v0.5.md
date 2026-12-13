# PRD Addendum v0.5 — Website AVITEK KUKM

> **Penyesuaian dengan repo (13 Des 2026), berlaku di atas isi dokumen ini:**
> - **Nomor task:** T-25 s/d T-36 di paket ini sudah dipakai di `docs/05-TASKS.md` (M6). Di repo dipakai **T-37 s/d T-48** (T-25 → T-37, T-26 → T-38, dst.).
> - **Formulir tidak memakai Supabase.** Data formulir masuk ke Google Sheet lewat Apps Script (`scripts/google-apps-script/Code.gs`). Jalur "Minat pelatihan" (F-26, T-45) cukup menambah nilai di `JOIN_PATHS`, Zod, Server Action, UI, kolom Sheet, dan `Code.gs`. **Tidak ada migrasi SQL.**
> - **Data orang:** pendiri sudah ada di `src/config/founders.ts` (`FOUNDER_TOTAL`). Penasihat ditambahkan di file yang sama (field `group`, `consent`), bukan di `src/content/people.ts`.
> - **Perintah `/task`, `/cek-konten`, `/cek-i18n`, `/cek-visual`** di prompt belum ada di `.claude/commands`; pemeriksaannya dijalankan manual.

Melengkapi `docs/01-PRD.md` (v0.4). Bagian yang tidak disebut di sini tetap berlaku.

| | |
|---|---|
| **Versi** | 0.5 |
| **Tanggal** | 13 Desember 2026 |
| **Pemicu** | Dokumen pengurus [P1] *Penjelasan Singkat AVITEK KUKM*, dan acara peluncuran 3 Nov 2026 yang sudah berlalu |

## 1. Tujuan rilis v0.5

1. **Mengganti semua konten berstatus Usulan dengan rumusan resmi pengurus.** Ini menyangkut tujuan, fungsi, dan program.
2. **Mengubah situs dari mode "menjelang peluncuran" ke mode "asosiasi yang sudah berjalan".**
3. Menampilkan **komposisi keanggotaan** dan **dukungan internasional** (penasihat Korea) sebagai sumber kredibilitas.
4. Membuka jalur minat untuk **pelatihan smart factory**.

## 2. Ukuran keberhasilan (tambahan)

| Metrik | Target (Usulan) |
|---|---|
| Konten berstatus Usulan yang tersisa di situs | 0 |
| Halaman `/program` tayang di ID dan EN | Ya |
| Formulir minat pelatihan (jalur baru) | ≥ 20 dalam 60 hari |
| Angka yang tidak konsisten dengan [P1] | 0 |

## 3. Arsitektur informasi v0.5

```
/[locale]                       Beranda
  #top        Hero (pesan pasca-peluncuran)
  #angka      Angka kunci (+ anggota awal)
  #fungsi     4 fungsi            ← mengganti "Empat bidang kerja"
  #program    Ringkasan program   ← mengganti "Lima langkah awal" → tautan ke /program
  #pelatihan  4 level pelatihan (ringkas) → tautan ke /program#pelatihan
  #penerima   Penerima manfaat (tetap)
  #jejak      Jejak proyek ODA (tetap, kalimat Nov 2026 diperbaiki)
  #peluncuran Rekap peluncuran    ← mengganti "Acara terdekat"
  #kemitraan  Kemitraan (tetap)
  #gabung     Formulir (+ jalur "Minat pelatihan")
/[locale]/tentang               Profil (+ Tujuan, Fungsi, Anggota awal, Status legal)
/[locale]/tentang/pendiri       Pendiri (angka diperbaiki) + Penasihat Kehormatan Internasional
/[locale]/program  (EN: /en/programs)     ← BARU: terlaksana, rencana, pelatihan
/[locale]/kebijakan-privasi     (tetap)
```

Menu: Beranda · Tentang ▾ (Profil, Pendiri & Penasihat) · **Program ▾ (Program, Pelatihan)** · Kemitraan · Wawasan ▾ · Gabung AVITEK.
Item "Acara" dihapus dari menu utama sampai ada acara baru; rekap tetap bisa dicapai lewat `#peluncuran`.

## 4. Kebutuhan fungsional baru

| ID | Kebutuhan | Prioritas | Kriteria penerimaan |
|---|---|---|---|
| F-18 | Bagian **Tujuan** (4 butir) di `/tentang` | Wajib | Teks dari `aboutGoals.*`; tampil di ID/EN |
| F-19 | Bagian **Fungsi** (4 butir) di `/tentang` dan beranda | Wajib | Beranda memakai `aboutFunctions.*`; bagian "Empat bidang kerja" lama dihapus beserta kuncinya |
| F-20 | Bagian **Anggota awal** (4 angka) | Wajib | 15 / 4 / 10 / 20 dari `membership.items`; angka sama di semua halaman |
| F-21 | **Status legal** satu baris | Wajib | Tampil di `/tentang` dan footer; teks `legal.status` |
| F-22 | Bagian **Penasihat Kehormatan Internasional** | Wajib | Di `/tentang/pendiri`. Tanpa nama, tampilkan teks `advisors.pending`. Kartu profil memakai komponen yang sama dengan kartu pendiri. |
| F-23 | Halaman **`/program`** (`/en/programs`) | Wajib | 3 butir "Sudah terlaksana" bertanda selesai, 4 grup "Rencana program" dengan catatan `programs.plannedNote`, dan anchor `#pelatihan` |
| F-24 | Bagian **Pelatihan 4 level** | Wajib | 4 kartu berurutan (CEO → operator) di `/program#pelatihan`, ringkasannya di beranda |
| F-25 | **Rekap peluncuran** menggantikan agenda | Wajib | Judul dan teks `launchRecap.*`. Rundown lama tetap ada tetapi disembunyikan di balik tombol `launchRecap.agendaToggle`. Kata "sementara" dan "dapat berubah" dihapus. |
| F-26 | Jalur formulir **"Minat pelatihan"** | Sebaiknya | Nilai enum `pelatihan` ditambahkan di Zod, Server Action, dan DB (`submission_path`), dengan pilihan level (CEO/strategis/supervisor/operator). Migrasi DB **ditambah, bukan diubah**. |
| F-27 | Koreksi angka pendiri | Wajib | Total pendiri tertulis 15 di semua tempat (setelah konfirmasi pengurus, lihat 02-CONTENT §J) |

## 5. Data dan komponen

- Profil pendiri dan penasihat sebaiknya dipindah ke **satu sumber data** (`src/content/people.ts` atau `messages`), dengan field: `name`, `credentials`, `role`, `affiliation`, `photo`, `group: 'founder' | 'advisor'`, `consent: boolean`. Profil dengan `consent: false` tidak dirender.
- Komponen baru: `GoalList`, `FunctionGrid` (boleh memakai ulang gaya ProgramCard), `MembershipStats` (memakai ulang FigureStrip), `ProgramTimeline` (status selesai/rencana), `TrainingLevels` (4 langkah berurutan, boleh bernomor karena memang tingkatan), `LaunchRecap`.
- **Jangan** menghapus kunci lama sebelum komponen baru tayang. Hapus kunci yang sudah tidak terpakai pada task terakhir (T-35).

## 6. Risiko

| Risiko | Mitigasi |
|---|---|
| Rumusan web disetujui setelah tayang | Label status di 02-CONTENT. Tayangkan bagian Terverifikasi dulu; rumusan web bisa disusulkan. |
| Angka 15 pendiri belum dikonfirmasi | Simpan teks angka di messages, bukan di komponen, agar mudah dikoreksi |
| Migrasi DB untuk jalur pelatihan merusak data lama | `ALTER TYPE … ADD VALUE`, bukan membuat ulang tipe. Uji dulu di branch Supabase atau proyek staging. |
| Konflik kunci saat menggabung messages | Skrip merge berjalan dry-run dulu dan tidak menimpa teks lama tanpa `--overwrite` |
