// Data pendiri dan penasihat yang tidak diterjemahkan. Peran dan jabatan ada
// di messages founders.items.<slug> (pendiri) atau advisors.items.<slug>
// (penasihat). Nama dan gelar pendiri ditulis persis sesuai poster peluncuran
// 3 November 2026.

export type PersonGroup = "founder" | "advisor";

export type Founder = {
  slug: string;
  group: PersonGroup;
  // Hanya profil dengan consent: true yang ditampilkan di situs
  consent: boolean;
  name: string;
  // Nama tanpa gelar, untuk data terstruktur mesin pencari
  plainName: string;
  credentials: string;
  initials: string;
  chair?: boolean;
  // Isi setelah foto asli dan izin pendiri diterima, misalnya /founders/meyliana.jpg
  photo?: string;
};

// Jumlah seluruh pendiri. Sumber: Penjelasan Singkat AVITEK KUKM, dikonfirmasi
// pemilik 13 Desember 2026 (4 profil yang tampil termasuk di dalamnya).
// Kartu penanda "pendiri lainnya" menghitung sisa dari angka ini.
export const FOUNDER_TOTAL = 15;

// Menambah orang: salin templat di bawah ke akhir daftar, isi sesuai
// docs/09-DATA-PENDIRI.md, lalu tambahkan founders.items.<slug> (atau
// advisors.items.<slug> untuk penasihat) berisi role dan affiliation di
// messages/id.json dan messages/en.json. Isi consent: true hanya setelah ada
// izin tampil dari yang bersangkutan.
//
//   {
//     slug: "nama-pendiri",
//     group: "founder",
//     consent: false,
//     name: "Dr. Nama Pendiri",
//     plainName: "Nama Pendiri",
//     credentials: "S.T., M.T.",
//     initials: "NP",
//   },

// Empat pendiri pertama tampil di poster peluncuran resmi 3 November 2026
const PEOPLE: readonly Founder[] = [
  {
    slug: "meyliana",
    group: "founder",
    consent: true,
    name: "Prof. Dr. Ir. Meyliana",
    plainName: "Meyliana",
    credentials: "S.Kom., MM, IPU, ASEAN Eng., CDMS, CBDMP, CME",
    initials: "M",
    chair: true,
  },
  {
    slug: "idha-kristiana",
    group: "founder",
    consent: true,
    name: "Dr. Idha Kristiana",
    plainName: "Idha Kristiana",
    credentials: "S.Kom., MMSI, SMIEEE",
    initials: "IK",
  },
  {
    slug: "ikrar-adinata-arin",
    group: "founder",
    consent: true,
    name: "Dr. Ir. Ikrar Adinata Arin",
    plainName: "Ikrar Adinata Arin",
    credentials: "S.T., M.T.I., IPM., ASEAN Eng., SMIEEE",
    initials: "IA",
  },
  {
    slug: "sunardi",
    group: "founder",
    consent: true,
    name: "Dr. Sunardi",
    plainName: "Sunardi",
    credentials: "S.Kom., M.M.S.I.",
    initials: "S",
  },
];

export const FOUNDERS = PEOPLE.filter(
  (person) => person.group === "founder" && person.consent,
);

export const ADVISORS = PEOPLE.filter(
  (person) => person.group === "advisor" && person.consent,
);
