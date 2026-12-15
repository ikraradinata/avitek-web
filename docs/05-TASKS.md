# Rencana Kerja dan Backlog — Website AVITEK KUKM (Bilingual)

Kerjakan berurutan. Satu task = satu sesi Claude Code = satu commit. Centang setelah Definition of Done di `04-TECH-SPEC.md §10` terpenuhi **untuk `/id` dan `/en`**.

Tenggat keras: **tayang sebelum Selasa, 3 November 2026, pukul 09.00 WIB.**

---

## M0 — Persiapan (Sabtu, 31 Okt)
- [x] Mockup bilingual v0.4 dengan palet resmi AVITEK dan toggle ID/EN (`mockup/index.html`)
- [x] `messages/id.json` dan `messages/en.json` (309 kunci, tersinkron)
- [x] `scripts/check-i18n.mjs`
- [x] PRD, konten, design system, tech spec, playbook Claude Code
- [ ] Kirim pertanyaan terbuka PRD §9 ke Prof. Meyliana (terutama **nama resmi EN** dan **peninjau EN**)
- [ ] Buat repo GitHub `avitek-web`, salin folder ini sebagai isi awal

## M1 — Fondasi dan i18n (Minggu, 1 Nov, pagi)
- [x] **T-01** Scaffold Next.js 14 + TS strict + Tailwind + ESLint + pnpm (jangan timpa `docs/`, `messages/`, `mockup/`, `scripts/`, `.claude/`, `CLAUDE.md`)
- [x] **T-02** Token design system (`tailwind.config.ts`, `globals.css`) dan font Plus Jakarta Sans (`latin`, `latin-ext`)
- [x] **T-03** shadcn/ui init dan varian Button (`cta` = oranye berteks navy, `dark`, `ghost`)
- [x] **T-04** **Pasang next-intl:** `routing.ts` (id/en, default id, pathnames), `request.ts`, `navigation.ts`, `middleware.ts`, struktur `app/[locale]`, `generateStaticParams`. Tambahkan `"prebuild": "node scripts/check-i18n.mjs"`.
  - Terima: `/` mengalihkan ke `/id`, `/en` tampil, `<html lang>` benar, build gagal jika satu kunci dihapus dari en.json
- [x] **T-05** Pindahkan field non-teks (`steps.items.*.state`, `agenda.rows.*.key`) dari messages ke `src/config/structure.ts`, lalu sinkronkan kedua JSON
- [x] **T-06** `SiteHeader` + **`LanguageSwitcher`** (mempertahankan hash dan menyimpan cookie) + `NavDropdown` + `MobileMenu` + `SiteFooter`

## M2 — Section (Minggu, 1 Nov, siang–malam)
- [x] **T-07** `Hero` + `StationGrid` + `WaveBackground` + `DiagonalPattern` + `FigureStrip`
- [x] **T-08** `ProjectTimeline`
- [x] **T-09** `WhySection` + `EcosystemSection` (label SVG diambil dari messages)
- [x] **T-10** `ProgramSection` + `FirstSteps` (flag `SHOW_PROPOSED`)
- [x] **T-11** `Beneficiaries` + mitra + `PartnerGroups`
- [x] **T-12** `AgendaSection` (toggle; format waktu mengikuti bahasa)
- [x] **T-13** `JoinSection` UI (3 jalur, kategori berbasis kode, persetujuan, honeypot)
- [x] **T-14** Uji tata letak EN vs ID di 360px, 390px, 768px, dan 1366px. Perbaiki teks yang terpotong atau meluap.

## M3 — Formulir dan backend (Senin, 2 Nov, pagi)
- [x] **T-15** Google Sheet + Apps Script di akun asosiasi (`docs/07-GOOGLE-SHEET-SETUP.md`)
- [x] **T-16** `schema.ts` + Server Action + rate limit, dengan galat dan pesan sukses dalam bahasa aktif
- [x] **T-17** Notifikasi email lewat Apps Script ke sekretariat (Bahasa Indonesia, menyebut bahasa pendaftar)
- [x] **T-18** Halaman `/id/kebijakan-privasi` dan `/en/privacy-policy` (draf, ditinjau pengurus)

## M4 — Rilis (Senin, 2 Nov, siang–malam)
- [x] **T-19** Metadata per bahasa, `hreflang` + x-default, OG image ID dan EN, sitemap, robots, JSON-LD
- [x] **T-20** Header keamanan
- [ ] **T-21** Deploy Vercel, env, domain
- [ ] **T-22** **Masukkan hasil tinjauan terjemahan EN**, lalu jalankan `/cek-i18n`
- [x] **T-23** QA kedua bahasa di HP asli, Lighthouse `/id` dan `/en`, uji 3 jalur formulir × 2 bahasa
- [ ] **T-24** QR code (ke `/`; opsional QR khusus `/en`), ganti logo dengan SVG resmi, setel `SHOW_PROPOSED`

## M5 — Pascaperistiwa (3–30 Nov) → Fase 2
- [ ] Dokumentasi peluncuran dan kutipan testimoni (dengan izin, ID dan EN)
- [ ] Angka tenaga ahli dari laporan INNOBIZ
- [ ] `/[locale]/tentang`, `/[locale]/wawasan` (MDX per bahasa), `/[locale]/acara/[slug]`
- [ ] Kajian penambahan bahasa Korea (`/ko`)

## M6 — Profil organisasi dan pendiri
- [x] **T-25** Menu Tentang jadi dropdown, halaman `/tentang` (`/en/about`) dan `/tentang/pendiri` (`/en/about/founders`), 4 kartu pendiri dengan inisial
- [ ] **T-26** Foto asli dan izin tertulis 4 pendiri, ganti inisial dengan foto (`founders.ts` → `photo`)
- [ ] **T-27** Profil singkat 50–80 kata per pendiri (ID, EN)
- [ ] **T-28** Pendiri ke-5 sampai ke-15, bertahap sesuai data dan izin (lembar isian `docs/09-DATA-PENDIRI.md`, kartu penanda sudah ada)
- [ ] **T-29** Halaman Tata kelola (struktur pengurus, dokumen resmi)

## M7–M10 — Pembaruan v0.5: konten resmi pengurus
Detail di `docs/05-TASKS-v0.5.md`. Nomor di sini menggantikan T-25 s/d T-36 di dokumen paket (bentrok dengan M6).

### M7 — Persiapan
- [x] **T-37** Salin paket v0.5 ke repo, tempel blok CLAUDE.md, buat branch `feat/v0.5-konten-resmi` (paket T-25)
- [x] **T-38** Audit repo tanpa mengubah kode → `docs/AUDIT-v0.5.md` (paket T-26)
- [x] **T-39** Gabungkan `messages-patch` ke `messages/*.json`, lalu cek paritas (paket T-27)

### M8 — Konten resmi
- [x] **T-40** `/tentang`: Tujuan, Fungsi, Anggota awal, Status legal (paket T-28)
- [x] **T-41** `/tentang/pendiri`: angka pendiri, bagian Penasihat Kehormatan Internasional (paket T-29)
- [x] **T-42** Halaman baru `/program` (`/en/programs`) dan menu Program (paket T-30)
- [x] **T-43** Beranda: 4 Fungsi, ringkasan program, ringkasan pelatihan (paket T-31)
- [x] **T-44** Beranda: Rekap peluncuran, koreksi linimasa Nov 2026 (paket T-32)

### M9 — Formulir pelatihan (opsional)
- [x] **T-45** Jalur formulir "Minat pelatihan": Zod, Server Action, UI, kolom Google Sheet, `Code.gs` (paket T-33)

### M10 — Rilis
- [x] **T-46** SEO: metadata `/program`, sitemap, hreflang, `meta.description` (paket T-34)
- [x] **T-47** Bersihkan kunci messages lama yang tidak terpakai (paket T-35)
- [x] **T-48** QA lokal selesai, deskripsi PR di `docs/PR-v0.5.md` (paket T-36)
- [x] **T-48b** Push branch, cek deploy preview Vercel, lalu merge (oleh pemilik, setelah syarat di PR terpenuhi)

## M11 — Halaman Pengurus
- [x] **T-49** Layout halaman `/tentang/pengurus` (`/en/about/board`) mengikuti pola halaman pengurus INOPI: bagan organisasi, kartu per kelompok, penasihat. Nama dan urutan 21 pengurus masuk (branch `feat/halaman-pengurus`)
- [ ] **T-50** Isi jabatan, gelar, instansi, foto, dan izin tampil dari `docs/10-DATA-PENGURUS.md`; ganti bagan contoh dengan struktur resmi
- [ ] **T-51** Persetujuan teks halaman (bagian D), keputusan redirect `/tentang/pendiri`, lalu merge

## M12 — Konten resmi Rapat Perdana (14 Des 2026)
Analisis materi dan pertanyaan terbuka: `docs/11-ANALISIS-MATERI-RAPAT-PERDANA.md`.
- [x] **T-52** Halaman Pengurus sesuai bagan resmi: Dewan Pembina (ex officio), Dewan Pengawas, Penasihat, Pengurus Inti, 4 direktorat bernama (branch `feat/halaman-pengurus`; masih menunggu §4 no. 2–6 dan izin tampil)
- [x] **T-53** Halaman Program per direktorat (kepentingan utama, 4 direktorat, program unggulan). Country Desk, target 2027–2029, dan daftar MoU baru ditunda sampai dijawab pengurus
- [x] **T-54** Halaman Penerima manfaat 2024–2026 (`/penerima-manfaat`, EN `/beneficiaries`): 31 penerima per tahun, data di `src/config/beneficiaries.ts`. Kategori dan ejaan mengikuti materi; §4 no. 7–9 tetap perlu dijawab pengurus
- [x] **T-55** Beranda: kartu 4 direktorat di ringkasan Program, penerima manfaat per tahun (31), mitra proyek + Zestech, Zin Cooperation, Internex. Tentang: 3 kepentingan utama. Angka "24 pengurus" ditunda sampai §4 no. 2 dijawab
- [x] **T-56** Halaman Pendiri per sektor (Akademisi 3, Pemerintah 3, Industri 9) sesuai materi hlm. 2, dengan institusi dan urutan seperti materi (Ikrar: Integra Aplikasi Artifisial). Tidak dialihkan (keputusan pemilik 15 Des 2026)
- [x] **T-57** Foto acara 3 Nov (pendiri, penasihat, MoU) di bagian Peluncuran Beranda, diambil dari materi Rapat Perdana hlm. 2, 4, 30 (izin pengurus 15 Des 2026). Foto profil per orang belum ada

## Catatan risiko jadwal
- Jika peninjau EN belum selesai pada Senin sore, **tayangkan dengan EN draf**. Draf sudah disusun hati-hati dan lebih baik daripada tidak ada halaman EN saat delegasi Korea hadir. Perbaiki setelah acara.
- Jika M3 tidak selesai Senin siang, tayangkan dulu dengan formulir sementara Google Form (ID dan EN).
