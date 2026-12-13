# Audit Repo terhadap Rencana v0.5 (T-38)

| | |
|---|---|
| **Tanggal** | 13 Desember 2026 |
| **Branch** | `feat/v0.5-konten-resmi` (dari `main` @ `67e0ebd`) |
| **Cakupan** | Tanpa mengubah kode. Membandingkan repo dan situs live dengan `docs/01-PRD-ADDENDUM-v0.5.md` dan `docs/02-CONTENT-v0.5.md` |

## 1. Route yang ada

| Route (pathname internal) | ID | EN | File |
|---|---|---|---|
| `/` | `/id` | `/en` | `src/app/[locale]/page.tsx` |
| `/tentang` | `/id/tentang` | `/en/about` | `src/app/[locale]/tentang/page.tsx` |
| `/tentang/pendiri` | `/id/tentang/pendiri` | `/en/about/founders` | `src/app/[locale]/tentang/pendiri/page.tsx` |
| `/kebijakan-privasi` | `/id/kebijakan-privasi` | `/en/privacy-policy` | `src/app/[locale]/kebijakan-privasi/page.tsx` |

Pathname diatur di `src/i18n/routing.ts`. Sitemap (`src/app/sitemap.ts`) memakai daftar `PAGES` yang ditulis manual, jadi `/program` harus ditambahkan di sana.

## 2. Namespace messages dan pemakainya

| Namespace | Dipakai di |
|---|---|
| `meta` | `[locale]/layout.tsx`, `SiteFooter`, `JsonLd` |
| `nav` | `SiteHeader`, `MobileMenu`, `LanguageSwitcher`, `SiteFooter` |
| `hero`, `figures` | `Hero` (`figures` juga di `FigureStrip`) |
| `track` | `ProjectTimeline` (beranda dan `/tentang`) |
| `why` | `WhySection` |
| `logoMeaning` | `LogoMeaningSection` (`/tentang`) |
| `about` | `tentang/page.tsx` |
| `founders` | `tentang/pendiri/page.tsx`, `FoundersGrid`, `FoundersTeaser`, `FounderCard` |
| `eco` | `EcosystemSection` |
| `program` | `ProgramSection`, **hanya tampil jika `SHOW_PROPOSED`** |
| `steps` | `FirstSteps`, **hanya tampil jika `SHOW_PROPOSED`** |
| `bene` | `Beneficiaries` |
| `partners` | `PartnerGroups` |
| `agenda` | `AgendaSection`, `AgendaToggle`, `JsonLd` (data terstruktur Event) |
| `join` | `JoinSection`, `JoinForm`, `actions/submit.ts` |
| `footer` | `SiteFooter` |
| `privacy` | `kebijakan-privasi/page.tsx` |

`FigureStrip` memanggil `useTranslations()` tanpa namespace dan selalu membaca `figures`. Untuk Anggota awal (F-20), komponen ini perlu menerima namespace atau data sebagai prop.

## 3. Lokasi teks yang disebut di 02-CONTENT §J

| Teks | Kunci | Komponen | Tayang di live? |
|---|---|---|---|
| "Program strategis / Empat bidang kerja" | `program.kicker`, `program.title`, `program.cards` | `ProgramSection` | **Tidak.** Disembunyikan `SHOW_PROPOSED` |
| "Lima langkah awal" | `steps.*` (+ `STEP_STATES` di `src/config/structure.ts`) | `FirstSteps` | **Tidak.** Disembunyikan `SHOW_PROPOSED` |
| Agenda "Acara terdekat … dapat berubah" | `agenda.*` | `AgendaSection` | **Sudah diganti** jadi "Arsip acara" sejak `bb7d588`. `agenda.note` sekarang: "susunan acara yang direncanakan … Pelaksanaannya dapat berbeda." |
| Linimasa Nov 2026 "resmi mengambil alih" | `track.items[4]` | `ProjectTimeline` | **Sudah diganti**: "AVITEK KUKM diluncurkan untuk melanjutkan hasilnya." Tidak ada kata "resmi". |
| "+15 Pendiri lainnya" | `founders.moreCard`, angka dari `FOUNDER_TOTAL = 19` di `src/config/founders.ts` | `FoundersGrid` | **Ya**, di beranda, `/tentang`, dan `/tentang/pendiri` |
| Data profil pendiri | `src/config/founders.ts` (nama, gelar, inisial, foto) + `founders.items.<slug>` (role, afiliasi) | `FounderCard` | Ya, 4 profil |
| Hero "menjelang peluncuran" | `hero.badge` = "Diluncurkan 3 November 2026" | `Hero` | Sudah bernada pascaacara |

Situs live diperiksa 13 Des 2026 (`/id`, `/id/tentang/pendiri`).

## 4. Formulir saat ini

| Bagian | Isi |
|---|---|
| Jalur | `JOIN_PATHS = ["anggota", "mitra"]` di `src/config/structure.ts` (jalur `hadir` sudah ditutup dari UI) |
| Zod | `submissionSchema` di `src/lib/schema.ts`: `path`, `nama`, `institusi`, `email`, `wa?`, `kategori?`, `pesan?`, `consent`, honeypot `website` |
| Server Action | `src/app/actions/submit.ts`; fallback pesan galat hanya mengenal `mitra`/`anggota` (baris 29) |
| Penyimpanan | `src/lib/google-sheet.ts` → Apps Script `scripts/google-apps-script/Code.gs` |
| Apps Script | `TABS = { anggota, mitra, hadir }`, `PATH_LABELS`, `HEADERS` (11 kolom), batas per jam `hadir`/`lainnya` |
| Database | **Tidak ada Supabase**. Tidak ada folder `supabase/` atau migrasi SQL |

## 5. Pemetaan F-18 s/d F-27

| ID | Kebutuhan | Task | File dibuat (B) / diubah (U) | Catatan |
|---|---|---|---|---|
| F-18 | Tujuan di `/tentang` | T-40 | B `sections/GoalList.tsx`; U `tentang/page.tsx` | Teks `aboutGoals.*` |
| F-19 | Fungsi di `/tentang` + beranda | T-40, T-43 | B `sections/FunctionGrid.tsx`; U `tentang/page.tsx`, `[locale]/page.tsx` | `ProgramSection` lama tidak tayang di live, jadi di beranda ini **penambahan**, bukan penggantian yang terlihat |
| F-20 | Anggota awal 15/4/10/20 | T-40 | B `sections/MembershipStats.tsx` atau U `FigureStrip.tsx` (terima namespace) | `figures` di hero tetap 30 penerima manfaat |
| F-21 | Status legal satu baris | T-40 | U `tentang/page.tsx`, `layout/SiteFooter.tsx` | Teks `legal.status` |
| F-22 | Penasihat Kehormatan Internasional | T-41 | U `config/founders.ts` (field `group`, `consent`), `tentang/pendiri/page.tsx`, `FoundersGrid.tsx`; B `sections/AdvisorsSection.tsx` | Tanpa data: tampilkan `advisors.pending`. Label menu "Pendiri & Penasihat" butuh kunci baru |
| F-23 | Halaman `/program` | T-42 | B `[locale]/program/page.tsx`, `sections/ProgramTimeline.tsx`; U `i18n/routing.ts`, `SiteHeader.tsx`, `config/structure.ts` (`FOOTER_MENU`), `sitemap.ts` | Menu "Program" sekarang disembunyikan `SHOW_PROPOSED` dan menuju `/#program` |
| F-24 | Pelatihan 4 level | T-42, T-43 | B `sections/TrainingLevels.tsx` | Dipakai di `/program#pelatihan` dan beranda |
| F-25 | Rekap peluncuran | T-44 | U `AgendaSection.tsx` (atau B `LaunchRecap.tsx` yang membungkus `AgendaToggle`) | Sebagian sudah selesai (arsip). Sisa: teks `launchRecap.*`, rundown default tertutup, anchor `#peluncuran`, catatan foto menyusul |
| F-26 | Jalur "Minat pelatihan" | T-45 | U `config/structure.ts`, `lib/schema.ts`, `actions/submit.ts`, `JoinForm.tsx`, `JoinSection.tsx`, `Code.gs`, `docs/07-GOOGLE-SHEET-SETUP.md` | Tab Sheet baru `Pelatihan` + kolom `Level`. Pemilik harus memasang ulang Apps Script |
| F-27 | Total pendiri 15 | T-41 | U `config/founders.ts` (`FOUNDER_TOTAL`) | **Menunggu konfirmasi pengurus** |

## 6. Hasil dry-run penggabungan messages

`node scripts/merge-messages.mjs` (tanpa `--write`): **13 cabang kunci baru, 0 konflik** untuk ID dan EN. Kunci `nav.*` baru (`programs`, `programsSub`, `training`, `trainingSub`, `advisors`) tidak bertabrakan dengan `nav.program` yang lama.

## 7. Perbedaan dari asumsi paket v0.5

1. **§J di 02-CONTENT sebagian sudah usang.** Agenda sudah berupa arsip, linimasa Nov 2026 tidak memakai kata "resmi", hero sudah pascaacara, dan "Empat bidang kerja" serta "Lima langkah awal" tidak tayang di live. Yang benar-benar masih salah di live hanya **"+15 Pendiri lainnya"**.
2. **Formulir memakai Google Sheet, bukan Supabase.** T-45 tidak memakai migrasi SQL.
3. **Data orang ada di `src/config/founders.ts`**, bukan `src/content/people.ts`.
4. **Nomor task** paket (T-25 s/d T-36) bentrok dengan M6 di `docs/05-TASKS.md`; di repo dipakai T-37 s/d T-48.
5. **Perintah `/task`, `/cek-*`** belum ada di repo.
6. **`SHOW_PROPOSED`** saat ini menyembunyikan `ProgramSection`, `FirstSteps`, dan menu Program. Setelah T-42 dan T-43, flag ini kemungkinan tidak dipakai lagi dan bisa dihapus di T-47.
7. **`JsonLd`** membaca `agenda` untuk data terstruktur Event. Jika kunci `agenda` dirapikan di T-44 atau T-47, `JsonLd` harus ikut dicek.

## 8. Risiko

| Risiko | Mitigasi |
|---|---|
| Angka 15 pendiri ternyata tidak termasuk 4 profil yang tampil | `FOUNDER_TOTAL` baru diubah setelah konfirmasi tertulis pengurus |
| Teks "Rumusan web" tayang sebelum disetujui | Kerjakan di branch; merge ke `main` setelah pengurus mengecek |
| Apps Script lama menolak jalur `pelatihan` | Deploy kode Next.js dan Apps Script bersamaan; uji jalur lama setelahnya |
| `FigureStrip` dipakai ulang untuk anggota awal mengubah tampilan hero | Tambah prop opsional, default tetap `figures` |
