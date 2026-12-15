// Susunan pengurus AVITEK KUKM untuk halaman /tentang/pengurus.
//
// Sumber: materi Rapat Perdana AVITEK KUKM, 14 Desember 2026 (bagan hlm. 10,
// Dewan Pembina hlm. 11, Dewan Pengawas hlm. 12, Pengurus Inti hlm. 13,
// Direktorat hlm. 14–15 dan 17, penasihat hlm. 27). Analisis lengkap dan
// pertanyaan terbuka: docs/11-ANALISIS-MATERI-RAPAT-PERDANA.md §4.
//
// Orangnya diambil dari src/config/founders.ts lewat slug. Nama jabatan ada di
// messages board.roles.<role>, uraian tugas di board.duties.<role>, judul dan
// deskripsi kelompok di board.groups.<id>. Nama resmi dan fokus direktorat ada
// di messages directorates.items.<id> (dipakai juga di halaman Program).
// Jabatan Dewan Pembina (ex officio, tanpa nama orang) ada di messages
// board.groups.patrons.ministries.
//
// Jangan di-merge ke main sebelum pertanyaan §4 no. 1–6 terjawab dan izin
// tampil dikonfirmasi.

import { ADVISORS, BOARD_MEMBERS, FOUNDERS, type Founder } from "@/config/founders";

export type BoardRole =
  | "chair"
  | "viceChair"
  | "secretary"
  | "treasurer"
  | "supervisorChair"
  | "supervisorMember";

export type BoardSeat = Readonly<{
  // Kosong untuk anggota direktorat dan penasihat (tanpa label jabatan)
  role?: BoardRole;
  // Slug di src/config/founders.ts; kosong = nama menyusul
  person?: string;
}>;

export type BoardGroup = Readonly<{
  // Kunci di messages board.groups.<id>
  id: string;
  seats: readonly BoardSeat[];
}>;

// Pengurus Inti (hlm. 13): Ketua Umum, Sekretaris Jenderal, Bendahara Umum
export const BOARD_CORE: BoardGroup = {
  id: "core",
  seats: [
    { role: "chair", person: "meyliana" },
    { role: "secretary", person: "nursidik" },
    // Ejaan "Pamungkas" dikonfirmasi pemilik 15 Des 2026
    { role: "treasurer", person: "rinto-pamungkas" },
  ],
};

// Wakil Ketua tampil di kotak Ketua pada bagan (hlm. 10), tetapi namanya
// belum ada (docs/11 §4 no. 3). Ganti dengan null bila jabatan ini tidak ada.
export const VICE_CHAIR_SEAT: BoardSeat | null = { role: "viceChair" };

// Dewan Pengawas (hlm. 12)
export const BOARD_SUPERVISORS: BoardGroup = {
  id: "supervisors",
  seats: [
    { role: "supervisorChair", person: "daniel-asnur" },
    { role: "supervisorMember", person: "meliadi-sembiring" },
  ],
};

// Penasihat Kehormatan Internasional (hlm. 27), urut sesuai founders.ts
export const BOARD_ADVISORS: BoardGroup = {
  id: "advisors",
  seats: ADVISORS.map((advisor) => ({ person: advisor.slug })),
};

// Direktorat (hlm. 14–15), urutan anggota sesuai materi
export const BOARD_DIRECTORATES: readonly BoardGroup[] = [
  {
    id: "directorate1",
    seats: [
      { person: "noerman-taufik" },
      { person: "kieandy-susanto" },
      { person: "anindhita-dewabharata" },
      { person: "ikrar-adinata-arin" },
    ],
  },
  {
    id: "directorate2",
    seats: [
      { person: "subchan-gatot" },
      { person: "victor-osman" },
      { person: "idha-kristiana" },
      { person: "kevin-deniswara" },
    ],
  },
  {
    id: "directorate3",
    seats: [
      { person: "m-afivudin" },
      { person: "noerlina" },
      { person: "robby-susanto" },
      { person: "maydian-sunarlie" },
    ],
  },
  {
    id: "directorate4",
    seats: [
      { person: "andre-mulpyana" },
      { person: "tutut-handayani" },
      { person: "sunardi" },
      // Sementara di Direktorat 4 atas arahan pemilik 15 Des 2026; tidak ada di
      // materi Rapat Perdana (docs/11 §4 no. 2), menunggu konfirmasi pengurus
      { person: "fadzal-i" },
    ],
  },
];

const SEATED = new Set(
  [BOARD_CORE, BOARD_SUPERVISORS, BOARD_ADVISORS, ...BOARD_DIRECTORATES].flatMap(
    (group) => group.seats.flatMap((seat) => (seat.person ? [seat.person] : [])),
  ),
);

// Total orang yang duduk di struktur (materi hlm. 5: 24 pengurus)
export const SEATED_TOTAL = SEATED.size;

// Pendiri dan pengurus yang belum ada di struktur resmi, urut sesuai daftar
// pemilik. Saat ini kosong (Fadzal I. sudah ditempatkan di Direktorat 4).
// Kelompok kosong tidak ditampilkan.
export const UNSEATED_GROUPS: readonly Readonly<{
  id: "otherFounders" | "otherMembers";
  people: readonly Founder[];
}>[] = [
  { id: "otherFounders", people: FOUNDERS.filter((p) => !SEATED.has(p.slug)) },
  { id: "otherMembers", people: BOARD_MEMBERS.filter((p) => !SEATED.has(p.slug)) },
];
