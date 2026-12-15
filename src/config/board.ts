// Susunan pengurus AVITEK KUKM untuk halaman /tentang/pengurus, mengikuti pola
// halaman pengurus INOPI: Pengurus Inti, Dewan, lalu Direktorat.
//
// Orangnya diambil dari src/config/founders.ts lewat slug, jadi nama tidak
// ditulis dua kali. Nama jabatan ada di messages board.roles.<role>, nama dan
// fungsi kelompok di board.groups.<id>.
//
// STATUS (15 Des 2026): baru Ketua Umum yang pasti. Kursi tanpa `person` tampil
// sebagai "Nama menyusul"; jumlah kursi dewan dan direktorat masih contoh.
// Lembar isian: docs/10-DATA-PENGURUS.md. Jangan di-merge ke main sebelum
// jabatan dan izin tampil dikonfirmasi.
//
// Mengisi data: tulis slug orang di `person`. Orang yang sudah duduk di kursi
// otomatis keluar dari kelompok "lainnya" di bawah halaman.

import { ADVISORS, BOARD_MEMBERS, FOUNDERS, type Founder } from "@/config/founders";

export type BoardRole =
  | "chair"
  | "viceChair"
  | "secretary"
  | "treasurer"
  | "director"
  | "deputyDirector";

export type BoardSeat = Readonly<{
  // Kosong untuk anggota dewan (kartunya tanpa label jabatan)
  role?: BoardRole;
  // Slug di src/config/founders.ts; kosong = nama menyusul
  person?: string;
}>;

export type BoardGroup = Readonly<{
  // Kunci di messages board.groups.<id>
  id: string;
  seats: readonly BoardSeat[];
}>;

// Pengurus Inti, urut sesuai bagan: Ketua Umum, Wakil, lalu Sekjen dan Bendahara
export const BOARD_CORE: BoardGroup = {
  id: "core",
  seats: [
    // Prof. Meyliana tercatat sebagai Ketua di messages founders.items.meyliana
    { role: "chair", person: "meyliana" },
    { role: "viceChair" },
    { role: "secretary" },
    { role: "treasurer" },
  ],
};

// Jumlah Penasihat Kehormatan Internasional (WN Korea Selatan), fakta yang
// dikunci di CLAUDE.md. Kursi terisi otomatis dari ADVISORS di founders.ts.
const ADVISOR_TOTAL = 4;

// Dewan dan penasihat: tampil sejajar di kolom samping bagan dan sebagai
// kelompok kartu
export const BOARD_COUNCILS: readonly BoardGroup[] = [
  { id: "patrons", seats: [{}, {}, {}] },
  { id: "supervisors", seats: [{}, {}, {}] },
  {
    id: "advisors",
    seats: Array.from({ length: ADVISOR_TOTAL }, (_, index) => ({
      person: ADVISORS[index]?.slug,
    })),
  },
];

// Direktorat: tiap direktorat berisi 4 orang (arahan pemilik 15 Des 2026):
// Direktur, Deputi Direktur, dan dua kursi yang jabatannya belum diketahui
// (tampil tanpa label). Nama direktorat dan orangnya menyusul; jumlah
// direktorat (4) masih contoh. Saat datanya ada, ganti id dengan kunci baru di
// messages board.groups (misalnya "partnership").
export const BOARD_DIRECTORATES: readonly BoardGroup[] = [1, 2, 3, 4].map(
  (n) => ({
    id: `directorate${n}`,
    seats: [{ role: "director" }, { role: "deputyDirector" }, {}, {}],
  }),
);

const SEATED = new Set(
  [BOARD_CORE, ...BOARD_COUNCILS, ...BOARD_DIRECTORATES].flatMap((group) =>
    group.seats.flatMap((seat) => (seat.person ? [seat.person] : [])),
  ),
);

// Pendiri dan pengurus yang belum punya kursi, urut sesuai daftar pemilik.
// Kelompok kosong tidak ditampilkan.
export const UNSEATED_GROUPS: readonly Readonly<{
  id: "otherFounders" | "otherMembers";
  people: readonly Founder[];
}>[] = [
  { id: "otherFounders", people: FOUNDERS.filter((p) => !SEATED.has(p.slug)) },
  { id: "otherMembers", people: BOARD_MEMBERS.filter((p) => !SEATED.has(p.slug)) },
];
