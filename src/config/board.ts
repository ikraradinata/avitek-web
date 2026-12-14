// Susunan pengurus AVITEK KUKM untuk halaman /tentang/pengurus.
//
// Orangnya diambil dari src/config/founders.ts, urutannya mengikuti daftar
// PEOPLE di sana (daftar urutan pengurus dari pemilik, 15 Desember 2026).
// Nama jabatan ada di messages board.roles.<role>, nama kelompok di
// board.groups.<id>, nama bidang di board.units.<unit>.
//
// STATUS: pembagian jabatan belum diterima. Bagan organisasi di bawah masih
// contoh tata letak (pola: ketua, wakil, sekretaris dan bendahara, bidang);
// hanya Ketua yang sudah pasti. Lembar isian: docs/10-DATA-PENGURUS.md.
// Jangan di-merge ke main sebelum jabatan dan izin tampil dikonfirmasi.

import { BOARD_MEMBERS, FOUNDERS, type Founder } from "@/config/founders";

export type BoardRole =
  | "chair"
  | "viceChair"
  | "secretary"
  | "treasurer"
  | "divisionHead";

export type ChartSeat = Readonly<{
  role: BoardRole;
  // Slug di src/config/founders.ts; kosong = nama menyusul
  person?: string;
  // Kunci di messages board.units.<unit>, untuk kotak bidang
  unit?: string;
}>;

// Jabatan per orang, tampil sebagai label di atas nama pada kartu.
// Orang tanpa jabatan di sini tampil tanpa label.
export const ROLE_BY_PERSON: Readonly<Record<string, BoardRole>> = {
  // Prof. Meyliana tercatat sebagai Ketua di messages founders.items.meyliana
  meyliana: "chair",
};

// Tingkat bagan dari atas ke bawah. Tingkat terakhir berupa kotak bidang.
export const CHART_LEVELS: readonly (readonly ChartSeat[])[] = [
  [{ role: "chair", person: "meyliana" }],
  [{ role: "viceChair" }],
  [{ role: "secretary" }, { role: "treasurer" }],
  [
    { role: "divisionHead", unit: "division1" },
    { role: "divisionHead", unit: "division2" },
    { role: "divisionHead", unit: "division3" },
    { role: "divisionHead", unit: "division4" },
  ],
];

// Kelompok kartu, urut dari atas. Kelompok kosong tidak ditampilkan.
export const BOARD_GROUPS: readonly Readonly<{
  id: "founders" | "members";
  people: readonly Founder[];
}>[] = [
  { id: "founders", people: FOUNDERS },
  { id: "members", people: BOARD_MEMBERS },
];
