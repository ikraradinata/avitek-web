// Data pendiri dan penasihat yang tidak diterjemahkan. Peran dan jabatan ada
// di messages founders.items.<slug> (pendiri) atau advisors.items.<slug>
// (penasihat). Nama dan gelar pendiri ditulis persis sesuai poster peluncuran
// 3 November 2026.

// founder = pendiri, board = pengurus non-pendiri, advisor = penasihat
export type PersonGroup = "founder" | "board" | "advisor";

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
  // Nama dalam aksara asli (misalnya Hangeul untuk penasihat Korea)
  nativeName?: string;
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

// Urutan di bawah = urutan tampil. Sumber: daftar urutan pengurus dari pemilik
// 15 Desember 2026 (15 pendiri, lalu 6 pengurus non-pendiri). Sesuai arahan
// pemilik 15 Desember 2026, hanya Prof. Meyliana yang ditulis dengan gelar;
// yang lain cukup nama tanpa gelar (credentials dikosongkan).
// TODO(izin): consent: true untuk 17 nama baru berdasarkan daftar pengurus dari
// pemilik; konfirmasi izin tampil sebelum branch feat/halaman-pengurus di-merge.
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
    slug: "daniel-asnur",
    group: "founder",
    consent: true,
    name: "Daniel Asnur",
    plainName: "Daniel Asnur",
    credentials: "",
    initials: "DA",
  },
  {
    slug: "meliadi-sembiring",
    group: "founder",
    consent: true,
    name: "Meliadi Sembiring",
    plainName: "Meliadi Sembiring",
    credentials: "",
    initials: "MS",
  },
  {
    slug: "nursidik",
    group: "founder",
    consent: true,
    name: "Nursidik",
    plainName: "Nursidik",
    credentials: "",
    initials: "N",
  },
  {
    slug: "rinto-pamungkas",
    group: "founder",
    consent: true,
    name: "Rinto Pamungkas",
    plainName: "Rinto Pamungkas",
    credentials: "",
    initials: "RP",
  },
  {
    slug: "noerman-taufik",
    group: "founder",
    consent: true,
    name: "Noerman Taufik",
    plainName: "Noerman Taufik",
    credentials: "",
    initials: "NT",
  },
  {
    slug: "subchan-gatot",
    group: "founder",
    consent: true,
    name: "Subchan Gatot",
    plainName: "Subchan Gatot",
    credentials: "",
    initials: "SG",
  },
  {
    slug: "andre-mulpyana",
    group: "founder",
    consent: true,
    name: "Andre Mulpyana",
    plainName: "Andre Mulpyana",
    credentials: "",
    initials: "AM",
  },
  {
    slug: "kieandy-susanto",
    group: "founder",
    consent: true,
    name: "Kieandy Susanto",
    plainName: "Kieandy Susanto",
    credentials: "",
    initials: "KS",
  },
  {
    slug: "victor-osman",
    group: "founder",
    consent: true,
    name: "Victor Osman",
    plainName: "Victor Osman",
    credentials: "",
    initials: "VO",
  },
  {
    slug: "anindhita-dewabharata",
    group: "founder",
    consent: true,
    name: "Anindhita Dewabharata",
    plainName: "Anindhita Dewabharata",
    credentials: "",
    initials: "AD",
  },
  // Ejaan "Arin" dikonfirmasi pemilik 15 Desember 2026 (di daftar urutan
  // sempat tertulis "Arif")
  {
    slug: "ikrar-adinata-arin",
    group: "founder",
    consent: true,
    name: "Ikrar Adinata Arin",
    plainName: "Ikrar Adinata Arin",
    credentials: "",
    initials: "IA",
  },
  {
    slug: "idha-kristiana",
    group: "founder",
    consent: true,
    name: "Idha Kristiana",
    plainName: "Idha Kristiana",
    credentials: "",
    initials: "IK",
  },
  {
    slug: "sunardi",
    group: "founder",
    consent: true,
    name: "Sunardi",
    plainName: "Sunardi",
    credentials: "",
    initials: "S",
  },
  {
    slug: "kevin-deniswara",
    group: "founder",
    consent: true,
    name: "Kevin Deniswara",
    plainName: "Kevin Deniswara",
    credentials: "",
    initials: "KD",
  },
  // Pengurus non-pendiri
  {
    slug: "m-afivudin",
    group: "board",
    consent: true,
    name: "M. Afivudin",
    plainName: "M. Afivudin",
    credentials: "",
    initials: "MA",
  },
  {
    slug: "tutut-handayani",
    group: "board",
    consent: true,
    name: "Tutut Handayani",
    plainName: "Tutut Handayani",
    credentials: "",
    initials: "TH",
  },
  {
    slug: "noerlina",
    group: "board",
    consent: true,
    name: "Noerlina",
    plainName: "Noerlina",
    credentials: "",
    initials: "N",
  },
  {
    slug: "robby-susanto",
    group: "board",
    consent: true,
    name: "Robby Susanto",
    plainName: "Robby Susanto",
    credentials: "",
    initials: "RS",
  },
  {
    slug: "maydian-sunarlie",
    group: "board",
    consent: true,
    name: "Maydian Sunarlie",
    plainName: "Maydian Sunarlie",
    credentials: "",
    initials: "MS",
  },
  // Nama lengkap menyusul (di daftar tertulis "Fadzal I.")
  {
    slug: "fadzal-i",
    group: "board",
    consent: true,
    name: "Fadzal I.",
    plainName: "Fadzal I.",
    credentials: "",
    initials: "FI",
  },
  // Penasihat Kehormatan Internasional (WN Korea Selatan). Sumber: materi
  // Rapat Perdana 14 Des 2026, hlm. 27 (urutan Honorary Advisor 1–4). Fokus
  // kontribusi ada di messages advisors.items.<slug>.role.
  // TODO(izin): konfirmasi izin tampil, sapaan, dan urutan sebelum merge.
  {
    slug: "kwon-keewoon",
    group: "advisor",
    consent: true,
    name: "Kwon Keewoon",
    plainName: "Kwon Keewoon",
    credentials: "",
    initials: "KK",
    nativeName: "권기운",
  },
  {
    slug: "park-nojeong",
    group: "advisor",
    consent: true,
    name: "Park Nojeong",
    plainName: "Park Nojeong",
    credentials: "",
    initials: "PN",
    nativeName: "박노정",
  },
  {
    slug: "kim-heesoon",
    group: "advisor",
    consent: true,
    name: "Kim Heesoon",
    plainName: "Kim Heesoon",
    credentials: "",
    initials: "KH",
    nativeName: "김희순",
  },
  {
    slug: "han-hyejeong",
    group: "advisor",
    consent: true,
    name: "Han Hyejeong",
    plainName: "Han Hyejeong",
    credentials: "",
    initials: "HH",
    nativeName: "한혜정",
  },
];

export const FOUNDERS = PEOPLE.filter(
  (person) => person.group === "founder" && person.consent,
);

export const ADVISORS = PEOPLE.filter(
  (person) => person.group === "advisor" && person.consent,
);

// Ambil satu orang berdasarkan slug untuk halaman Pengurus. Orang tanpa izin
// tampil (consent: false) dianggap belum ada, sehingga kartunya jadi "menyusul".
export function findPerson(slug: string): Founder | undefined {
  return PEOPLE.find((person) => person.slug === slug && person.consent);
}

// Pengurus non-pendiri, untuk halaman Pengurus
export const BOARD_MEMBERS = PEOPLE.filter(
  (person) => person.group === "board" && person.consent,
);

// Sektor dan institusi pendiri untuk halaman Pendiri. Sumber: materi Rapat
// Perdana 14 Des 2026, hlm. 2 (Akademisi 3, Pemerintah 3, Industri 9). Pemilik
// menyetujui tampilan sesuai isi materi (15 Des 2026). Urutan di bawah = urutan
// tampil di dalam tiap sektor. Institusi adalah nama diri, tidak diterjemahkan.
// Koreksi pemilik: Ikrar Adinata Arin = Integra Aplikasi Artifisial
// (materi menulis "Citibank & IAA").
export type FounderSector = "academia" | "government" | "industry";

export const FOUNDER_SECTORS: readonly FounderSector[] = [
  "academia",
  "government",
  "industry",
];

type FounderProfile = { slug: string; sector: FounderSector; institution: string };

const FOUNDER_PROFILES: readonly FounderProfile[] = [
  { slug: "meyliana", sector: "academia", institution: "BINUS" },
  { slug: "anindhita-dewabharata", sector: "academia", institution: "BINUS" },
  { slug: "kevin-deniswara", sector: "academia", institution: "BINUS" },
  { slug: "daniel-asnur", sector: "government", institution: "Kemenkop" },
  { slug: "nursidik", sector: "government", institution: "KemenUMKM" },
  { slug: "meliadi-sembiring", sector: "government", institution: "Innobiz" },
  { slug: "rinto-pamungkas", sector: "industry", institution: "Internex/Wincom" },
  { slug: "noerman-taufik", sector: "industry", institution: "Indonesia Cloud" },
  { slug: "subchan-gatot", sector: "industry", institution: "KADIN & APINDO" },
  { slug: "victor-osman", sector: "industry", institution: "Dreamaxtion" },
  { slug: "andre-mulpyana", sector: "industry", institution: "KADIN & PII" },
  { slug: "kieandy-susanto", sector: "industry", institution: "1SGS" },
  { slug: "ikrar-adinata-arin", sector: "industry", institution: "Integra Aplikasi Artifisial" },
  { slug: "idha-kristiana", sector: "industry", institution: "V-TEKI" },
  { slug: "sunardi", sector: "industry", institution: "SUN EDU" },
];

// Pendiri dalam satu sektor, berurutan sesuai FOUNDER_PROFILES
export function foundersInSector(sector: FounderSector): Founder[] {
  return FOUNDER_PROFILES.filter((profile) => profile.sector === sector)
    .map((profile) => FOUNDERS.find((founder) => founder.slug === profile.slug))
    .filter((founder): founder is Founder => founder !== undefined);
}

// Institusi pendiri untuk kartu di halaman Pendiri (kosong jika tidak ada)
export function institutionOf(slug: string): string {
  return FOUNDER_PROFILES.find((profile) => profile.slug === slug)?.institution ?? "";
}

// Pendiri yang belum diberi sektor (misalnya pendiri baru), agar tidak hilang
export const FOUNDERS_WITHOUT_SECTOR = FOUNDERS.filter(
  (founder) => !FOUNDER_PROFILES.some((profile) => profile.slug === founder.slug),
);
