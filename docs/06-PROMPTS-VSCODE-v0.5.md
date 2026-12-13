# Prompt Claude Code (VS Code) — Pembaruan v0.5

> **Penyesuaian dengan repo (13 Des 2026), berlaku di atas isi dokumen ini:**
> - **Nomor task:** T-25 s/d T-36 di paket ini sudah dipakai di `docs/05-TASKS.md` (M6). Di repo dipakai **T-37 s/d T-48** (T-25 → T-37, T-26 → T-38, dst.).
> - **Formulir tidak memakai Supabase.** Data formulir masuk ke Google Sheet lewat Apps Script (`scripts/google-apps-script/Code.gs`). Jalur "Minat pelatihan" (F-26, T-45) cukup menambah nilai di `JOIN_PATHS`, Zod, Server Action, UI, kolom Sheet, dan `Code.gs`. **Tidak ada migrasi SQL.**
> - **Data orang:** pendiri sudah ada di `src/config/founders.ts` (`FOUNDER_TOTAL`). Penasihat ditambahkan di file yang sama (field `group`, `consent`), bukan di `src/content/people.ts`.
> - **Perintah `/task`, `/cek-konten`, `/cek-i18n`, `/cek-visual`** di prompt belum ada di `.claude/commands`; pemeriksaannya dijalankan manual.

Jalankan berurutan di terminal VS Code, dari root repo `avitek-web`:

```bash
git checkout -b feat/v0.5-konten-resmi
claude
```

**Aturan main setiap prompt:**
- Satu prompt = satu task. Setelah commit, ketik `/clear` sebelum prompt berikutnya.
- Untuk prompt yang mengubah banyak file, nyalakan **plan mode** dulu (Shift+Tab) supaya Claude menulis rencana sebelum mengubah kode.
- Jika hasilnya salah: tekan **Esc dua kali** atau ketik `/rewind`.
- Cek `http://localhost:3000/id` **dan** `/en` setiap selesai satu prompt.

---

## P-01 — Audit repo (T-26) · tanpa mengubah kode

```
Baca CLAUDE.md (termasuk blok "Pembaruan v0.5" di bagian akhir), lalu
docs/00-RINGKASAN-PEMBARUAN-v0.5.md, docs/01-PRD-ADDENDUM-v0.5.md, dan docs/02-CONTENT-v0.5.md.

Lalu audit repo ini TANPA mengubah file kode apa pun:
1. Daftar route yang ada di src/app/[locale] beserta file page-nya.
2. Struktur namespace di messages/id.json (cukup level 1 dan 2) dan komponen yang memakai tiap namespace.
3. Di mana teks berikut berada (file + kunci): "Empat bidang kerja"/program strategis, "Lima langkah awal",
   agenda/"Acara terdekat", linimasa Nov 2026, "+15 Pendiri lainnya", dan data profil pendiri.
4. Skema formulir saat ini: Zod schema, Server Action, enum di migrasi Supabase.
5. Petakan setiap kebutuhan F-18 s/d F-27 di PRD addendum ke file yang akan dibuat atau diubah.

Tulis hasilnya ke docs/AUDIT-v0.5.md (tabel), lalu ringkas dalam ≤ 10 poin di chat,
termasuk risiko atau hal yang berbeda dari asumsi dokumen v0.5.
```

## P-02 — Gabungkan teks baru (T-27)

```
Jalankan: node scripts/merge-messages.mjs   (dry-run)
Tampilkan kunci baru dan konflik. Untuk SETIAP konflik, tampilkan nilai lama vs nilai patch di kedua bahasa,
dan rekomendasikan: pertahankan lama atau pakai patch. JANGAN menulis apa pun sebelum saya setuju.

Setelah saya jawab, jalankan node scripts/merge-messages.mjs --write
(tambahkan --overwrite HANYA jika saya minta), lalu node scripts/check-i18n.mjs.
Pastikan id.json dan en.json tetap sinkron. Jika ada konflik yang saya putuskan berbeda per bahasa,
perbaiki manual supaya kedua bahasa konsisten.
```

## P-03 — Halaman Tentang: tujuan, fungsi, anggota awal, status legal (T-28)

```
/task T-28
Tambahkan ke halaman /[locale]/tentang, setelah bagian pembuka:
1. Tujuan: namespace aboutGoals, 4 butir (judul dan teks), tata letak daftar dua kolom di desktop.
2. Fungsi: namespace aboutFunctions, 4 kartu dengan label role. Buat komponen FunctionGrid
   yang bisa dipakai ulang di beranda (P-06).
3. Anggota awal: namespace membership. Pakai ulang komponen strip angka yang sudah ada di beranda.
4. Status legal: legal.status sebagai satu baris kecil di akhir halaman dan di footer semua halaman.
Teks hanya dari messages. Ikuti token desain yang ada. Jangan mengubah bagian lain halaman.
Cek /id/tentang dan /en/about (atau padanannya) di 390px dan 1366px.
```

## P-04 — Pendiri dan penasihat (T-29)

```
/task T-29
1. Pindahkan data profil pendiri ke satu sumber: src/content/people.ts
   (field: id, name, credentials, roleKey, affiliationKey, photo?, group: 'founder'|'advisor', consent).
   Teks role/afiliasi yang perlu terjemahan tetap di messages; nama dan gelar di people.ts.
   Render hanya profil dengan consent: true.
2. Ubah penghitung "Pendiri lainnya" agar DIHITUNG dari data: 15 − jumlah profil pendiri yang tampil.
   Simpan total 15 di satu konstanta (FOUNDERS_TOTAL) dengan komentar "sumber: Penjelasan Singkat AVITEK, konfirmasi pengurus".
3. Tambah bagian Penasihat Kehormatan Internasional (namespace advisors) di /tentang/pendiri.
   Jika belum ada data advisor, tampilkan advisors.pending, bukan kartu kosong.
4. Ganti label menu "Pendiri" menjadi "Pendiri & Penasihat" / "Founders & Advisors" (tambah kunci di kedua bahasa).
Jangan menambah nama penasihat apa pun; datanya belum ada.
```

## P-05 — Halaman Program baru (T-30)

```
/task T-30
Buat route baru /[locale]/program dengan pathnames: id '/program', en '/programs' (perbarui routing.ts).
Isi dari namespace programs dan training:
1. Header: programs.kicker, title, intro.
2. "Sudah terlaksana": 3 butir programs.done dengan penanda selesai (ikon centang, warna teal).
3. "Rencana program": programs.plannedNote di atas, lalu 4 grup programs.groups (judul grup + daftar butir).
   Penanda visual "rencana" harus jelas berbeda dari "terlaksana". Jangan pakai kata "segera" atau tanggal.
4. Bagian #pelatihan: training.*, 4 level sebagai langkah berurutan (CEO → operator dan teknisi), dengan training.status.
   Tombol "Daftar minat pelatihan" mengarah ke /[locale]#gabung (P-08 akan menambah jalurnya).
5. Tambah menu "Program ▾" berisi Program dan Pelatihan (nav.programs, nav.programsSub, nav.training, nav.trainingSub),
   di desktop dan menu mobile. Item "Acara" dihapus dari menu utama.
6. generateMetadata untuk halaman ini di kedua bahasa, dan tambahkan ke sitemap.
Cek /id/program dan /en/programs di 360, 390, dan 1366px.
```

## P-06 — Beranda: fungsi dan ringkasan program (T-31)

```
/task T-31
Di beranda:
1. Ganti bagian "Program strategis / Empat bidang kerja" dengan FunctionGrid (aboutFunctions), anchor #fungsi.
2. Ganti bagian "Lima langkah awal" dengan ringkasan program: 3 butir programs.done ditambah 3 sorotan rencana
   (ambil butir pertama dari grup 1, 3, dan 4 di programs.groups), lalu tautan "Lihat semua program" ke /program.
   Anchor #program.
3. Tambah ringkasan pelatihan (4 level singkat) dengan tautan ke /program#pelatihan.
4. Hapus pemakaian flag SHOW_PROPOSED untuk bagian yang sudah diganti konten resmi. Biarkan flag itu ada
   jika masih dipakai bagian lain; laporkan ke saya bagian mana saja.
JANGAN menghapus kunci messages lama di task ini (dibersihkan di T-35).
```

## P-07 — Rekap peluncuran dan koreksi linimasa (T-32)

```
/task T-32
1. Ganti bagian agenda "Acara terdekat" di beranda dengan LaunchRecap (namespace launchRecap), anchor #peluncuran.
   Rundown lama tetap ada, tapi disembunyikan di balik tombol launchRecap.agendaToggle (default tertutup).
   Hapus kalimat "Agenda bersifat sementara dan dapat berubah" di kedua bahasa.
   Tampilkan launchRecap.photosPending di tempat galeri.
2. Linimasa jejak proyek, butir Nov 2026: ubah teks agar tidak memakai kata "resmi" untuk status badan hukum.
   Usulan ID: "Proyek dilaporkan, dan AVITEK KUKM dibentuk untuk melanjutkan hasilnya."
   Usulan EN: "The project reports its results, and AVITEK KUKM is formed to carry them forward."
   Ubah di kedua bahasa.
3. Cek hero: jika masih ada badge atau teks "menjelang peluncuran", tunjukkan ke saya dulu sebelum mengubah.
4. Jika ada formulir "konfirmasi kehadiran" yang masih aktif, sembunyikan jalurnya (jangan hapus data DB).
```

## P-08 — Jalur formulir "Minat pelatihan" (T-33, opsional)

```
/task T-33
Tambahkan jalur formulir 'pelatihan':
1. Migrasi BARU supabase/migrations/0002_add_pelatihan.sql:
   ALTER TYPE submission_path ADD VALUE IF NOT EXISTS 'pelatihan';
   ALTER TABLE submissions ADD COLUMN IF NOT EXISTS training_level text
     CHECK (training_level IN ('ceo','strategis','supervisor','operator'));
   JANGAN ubah migrasi lama. Jelaskan langkah menjalankan migrasi di dashboard Supabase untuk saya (bernomor, sederhana).
2. Zod schema dan Server Action: path 'pelatihan' dan training_level wajib jika path = 'pelatihan'.
3. UI: tombol jalur ketiga di #gabung. Pilihan level memakai label dari training.levels.*.title.
   Tambah kunci teks jalur (label, hint, title, sub, msg, submit, ok) di KEDUA bahasa; tulis draf EN dan tandai di laporan.
4. Tombol "Daftar minat pelatihan" di /program#pelatihan langsung memilih jalur ini (/[locale]#gabung?jalur=pelatihan atau mekanisme yang sudah ada).
5. Daftar uji manual: jalur pelatihan × 2 bahasa, tanpa level (harus galat), dan jalur lama tetap jalan.
```

## P-09 — SEO dan pembersihan kunci (T-34, T-35)

```
/task T-34 lalu T-35
T-34: perbarui meta description situs (meta.description) agar mencerminkan asosiasi yang sudah berjalan,
bukan menjelang peluncuran. Usulkan teks ID dan EN, tunggu persetujuan saya.
Pastikan /program ada di sitemap dengan hreflang id/en/x-default.

T-35: cari kunci messages yang tidak lagi dipakai komponen mana pun (bandingkan kunci di id.json dengan pemakaian
t('...') / getTranslations di src). Tampilkan daftarnya. HAPUS dari kedua bahasa hanya setelah saya setuju.
Jalankan node scripts/check-i18n.mjs setelahnya.
```

## P-10 — QA dan rilis (T-36)

```
Jalankan berurutan dan laporkan sebagai checklist ✓/✗:
1. /cek-konten: fokus pada angka (15 pendiri, 4 penasihat, 10 koperasi, 20 UKM, 30 penerima manfaat)
   dan pastikan tidak ada klaim "resmi berbadan hukum", "Korea penghasil sapi", atau "agunan kredit" di situs.
2. /cek-i18n
3. /cek-visual untuk /id, /en, /id/tentang, /id/tentang/pendiri, /id/program, /en/programs
4. pnpm build, lalu Lighthouse mobile untuk /id dan /id/program
5. Ringkas perubahan v0.5 untuk deskripsi Pull Request (Bahasa Indonesia), lalu usulkan pesan commit.
JANGAN push atau merge; saya yang melakukannya.
```

---

## Prompt darurat

| Situasi | Prompt |
|---|---|
| Teks tampil sebagai kunci mentah (`programs.title`) | `Di /en/programs muncul kunci mentah. Cek namespace, kunci di en.json, dan apakah halaman ini memuat messages yang benar.` |
| Angka pendiri tidak sama di dua halaman | `Cari semua tempat yang menampilkan jumlah pendiri. Semuanya harus memakai konstanta FOUNDERS_TOTAL dan data people.ts.` |
| Pengurus mengoreksi rumusan | `Ubah kunci <kunci> menjadi "<teks ID>" / "<teks EN>" di kedua file messages, lalu perbarui baris yang sama di docs/02-CONTENT-v0.5.md.` |
| Data penasihat sudah ada | `Tambahkan 4 penasihat ke src/content/people.ts dengan group 'advisor' dan consent true: <data>. Afiliasi diterjemahkan di messages. Jangan ubah data pendiri.` |
| Migrasi gagal di Supabase | `Migrasi 0002 gagal dengan pesan berikut: <galat>. Jelaskan penyebabnya dan berikan SQL perbaikan yang aman, tanpa menghapus data.` |
