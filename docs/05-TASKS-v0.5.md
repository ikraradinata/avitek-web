# Task v0.5 — Website AVITEK KUKM

> **Penyesuaian dengan repo (13 Des 2026), berlaku di atas isi dokumen ini:**
> - **Nomor task:** T-25 s/d T-36 di paket ini sudah dipakai di `docs/05-TASKS.md` (M6). Di repo dipakai **T-37 s/d T-48** (T-25 → T-37, T-26 → T-38, dst.).
> - **Formulir tidak memakai Supabase.** Data formulir masuk ke Google Sheet lewat Apps Script (`scripts/google-apps-script/Code.gs`). Jalur "Minat pelatihan" (F-26, T-45) cukup menambah nilai di `JOIN_PATHS`, Zod, Server Action, UI, kolom Sheet, dan `Code.gs`. **Tidak ada migrasi SQL.**
> - **Data orang:** pendiri sudah ada di `src/config/founders.ts` (`FOUNDER_TOTAL`). Penasihat ditambahkan di file yang sama (field `group`, `consent`), bukan di `src/content/people.ts`.
> - **Perintah `/task`, `/cek-konten`, `/cek-i18n`, `/cek-visual`** di prompt belum ada di `.claude/commands`; pemeriksaannya dijalankan manual.

Lanjutan `docs/05-TASKS.md`. Satu task = satu sesi Claude Code = satu commit. Setiap task harus lolos `pnpm lint && pnpm typecheck && pnpm build` dan dicek di `/id` **dan** `/en`.

## M6 — Persiapan
- [ ] **T-25** Salin paket v0.5 ke repo, tempel blok CLAUDE.md, buat branch `feat/v0.5-konten-resmi`
- [ ] **T-26** **Audit repo** (tanpa mengubah file): petakan struktur messages, komponen, dan route yang ada sekarang ke rencana v0.5. Hasilnya `docs/AUDIT-v0.5.md`. → Prompt P-01
- [ ] **T-27** Gabungkan `messages-patch` ke `messages/*.json` (dry-run, tinjau konflik, lalu tulis), lalu `node scripts/check-i18n.mjs` → Prompt P-02

## M7 — Konten resmi
- [ ] **T-28** `/tentang`: bagian Tujuan, Fungsi, Anggota awal, dan Status legal → P-03
- [ ] **T-29** `/tentang/pendiri`: perbaiki angka pendiri, tambah bagian Penasihat Kehormatan Internasional, pindahkan data orang ke satu sumber → P-04
- [ ] **T-30** Halaman baru `/program` (`/en/programs`): terlaksana, rencana, dan pelatihan, ditambah item menu → P-05
- [ ] **T-31** Beranda: ganti "Empat bidang kerja" dengan 4 Fungsi, ganti "Lima langkah awal" dengan ringkasan program, tambah ringkasan pelatihan → P-06
- [ ] **T-32** Beranda: ganti agenda dengan **Rekap peluncuran**, perbaiki kalimat linimasa Nov 2026, perbarui hero ke nada pascaperistiwa jika masih menyebut "menjelang" → P-07

## M8 — Formulir pelatihan (opsional)
- [ ] **T-33** Jalur formulir "Minat pelatihan": Zod, Server Action, migrasi `0002_add_pelatihan.sql`, dan UI → P-08

## M9 — Rilis
- [ ] **T-34** SEO: metadata `/program`, sitemap, hreflang, dan perbarui `meta.description` ke nada pascaperistiwa → P-09
- [ ] **T-35** Bersihkan kunci messages lama yang tidak terpakai (laporan dulu, lalu hapus di kedua bahasa) → P-09
- [ ] **T-36** QA: `/cek-konten`, `/cek-i18n`, `/cek-visual`, Lighthouse, lalu deploy preview Vercel dan merge → P-10

## Bergantung pada pengurus
- Nama dan profil 4 penasihat → T-29 (bisa tayang dengan teks "menyusul")
- Konfirmasi 15 pendiri → T-29
- Persetujuan rumusan web → sebelum T-36
