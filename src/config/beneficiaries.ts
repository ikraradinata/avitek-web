// Penerima manfaat proyek ODA Smart Factory Korea–Indonesia per tahun.
// Sumber: materi Rapat Perdana AVITEK KUKM, 14 Des 2026, hlm. 7–9.
// Nama penerima, kota, dan mitra pelaksana adalah nama diri: ditulis persis seperti sumber
// dan tidak diterjemahkan. Pengecualian: "Gint" di sumber ditulis "GINT" agar sama
// dengan chip mitra proyek yang sudah tayang (disetujui pemilik 15 Des 2026). Kategori dan bidang diterjemahkan lewat messages
// (namespace "beneficiaries.categories" dan "beneficiaries.sectors").
// Kategori mengikuti pengelompokan program di sumber, bukan bentuk badan usaha.

export type BeneficiaryCategory = "cooperative" | "sme" | "university";

export type BeneficiarySector =
  | "automotive"
  | "automotiveMetal"
  | "foodBeverage"
  | "foodBeverageLivestock"
  | "food"
  | "beverage"
  | "textile"
  | "electronics"
  | "electronicsMetal"
  | "metalFabrication"
  | "logistics"
  | "plasticRecycling"
  | "pharma"
  | "agriculture"
  | "smartFarming"
  | "smartFarmingTractor"
  | "cosmetics"
  | "medical";

export type Beneficiary = {
  name: string;
  category: BeneficiaryCategory;
  city: string;
  sector: BeneficiarySector;
  partner: string;
};

export type BeneficiaryYear = {
  year: number;
  items: readonly Beneficiary[];
};

export const BENEFICIARY_YEARS: readonly BeneficiaryYear[] = [
  {
    year: 2024,
    items: [
      { name: "PT. Bimuda Karya Teknik", category: "cooperative", city: "Tegal", sector: "automotive", partner: "Zestech" },
      { name: "PT. Javaindo Maju Sejahtera", category: "sme", city: "Depok", sector: "foodBeverage", partner: "Zestech" },
      { name: "PT. Gaya Teknik Logam", category: "cooperative", city: "Tegal", sector: "automotive", partner: "Zestech" },
      // TODO(konten): ejaan "Engginering" sesuai sumber, menunggu konfirmasi pengurus
      { name: "PT. Surya Gemilang Engginering", category: "sme", city: "Karawang", sector: "automotiveMetal", partner: "Zestech" },
      { name: "PT. Trimitra Setia Usaha", category: "sme", city: "Pekalongan", sector: "textile", partner: "Zestech" },
      { name: "PT. Kyodo Utama Indonesia", category: "sme", city: "Karawang", sector: "electronics", partner: "Zestech" },
      { name: "Universitas Bina Nusantara", category: "university", city: "Bekasi", sector: "logistics", partner: "Zin Cooperation" },
    ],
  },
  {
    year: 2025,
    items: [
      { name: "PT. General Dinamik", category: "sme", city: "Karawang", sector: "metalFabrication", partner: "Zin Cooperation" },
      { name: "PT. Tri Jaya Teknik Karawang", category: "sme", city: "Karawang", sector: "automotiveMetal", partner: "Zin Cooperation" },
      { name: "PT. Ganesha Abditama", category: "sme", city: "Depok", sector: "food", partner: "Zin Cooperation" },
      { name: "CV. Fiva Food & Meat Supply", category: "sme", city: "Bekasi", sector: "food", partner: "Zin Cooperation" },
      { name: "PT. Hasura Mitra Gemilang", category: "sme", city: "Tangerang", sector: "electronics", partner: "Internex" },
      { name: "PT. Cemerlang Abadi Tekindo", category: "sme", city: "Karawang", sector: "metalFabrication", partner: "Internex" },
      { name: "PT. Adyawinsa Electrical and Power", category: "sme", city: "Cikarang", sector: "electronicsMetal", partner: "Internex" },
      { name: "PT. Samudera Industri", category: "sme", city: "Bandung", sector: "plasticRecycling", partner: "Internex" },
      { name: "PT. Triman", category: "sme", city: "Bandung", sector: "pharma", partner: "Zin Cooperation" },
      // TODO(konten): kategori Faperta IPB tertulis "Koperasi" di sumber, menunggu konfirmasi
      { name: "Faperta IPB", category: "cooperative", city: "Bogor", sector: "agriculture", partner: "GINT" },
      { name: "PT. Susu KPBS Pangalengan", category: "cooperative", city: "Pangalengan", sector: "foodBeverage", partner: "Zin Cooperation" },
      { name: "PT. Zio Nutri Prima", category: "sme", city: "Depok", sector: "beverage", partner: "Internex" },
    ],
  },
  {
    year: 2026,
    items: [
      { name: "PT. Nandya Karya Perkasa", category: "sme", city: "Bogor", sector: "automotive", partner: "KMAC" },
      { name: "PT. Q-Mould Plastik Indonesia", category: "sme", city: "Depok", sector: "automotive", partner: "Wincom" },
      { name: "PT. Gloria Origita Cosmetics", category: "sme", city: "Bogor", sector: "cosmetics", partner: "Wincom" },
      { name: "Koperasi Al Ittifaq", category: "cooperative", city: "Bandung", sector: "smartFarming", partner: "GINT" },
      { name: "PT. Anara Medical Indonesia", category: "sme", city: "Bekasi", sector: "medical", partner: "Wincom" },
      { name: "Koperasi Eptilu Membangun Indonesia", category: "cooperative", city: "Garut", sector: "smartFarming", partner: "KMAC" },
      { name: "PT. Rani Ray Jaya Makmur", category: "cooperative", city: "Karawang", sector: "smartFarmingTractor", partner: "GINT" },
      { name: "PT. Linggajaya Putra Mandiri (LIPUMA)", category: "sme", city: "Cilegon", sector: "metalFabrication", partner: "Wincom" },
      { name: "Koperasi Tegal Manufacture", category: "cooperative", city: "Tegal", sector: "automotive", partner: "Wincom" },
      { name: "PT. Karya Sinergi Berseri (KSB Farm)", category: "cooperative", city: "Kuningan", sector: "smartFarmingTractor", partner: "GINT" },
      { name: "PT. Dharma Korindo Sejahtera Engineering", category: "sme", city: "Cikarang", sector: "metalFabrication", partner: "Wincom" },
      { name: "Koperasi Produsen Karya Nugraha Jaya Kuningan", category: "cooperative", city: "Kuningan", sector: "foodBeverageLivestock", partner: "Wincom" },
    ],
  },
];

export const BENEFICIARY_CATEGORIES: readonly BeneficiaryCategory[] = [
  "cooperative",
  "sme",
  "university",
];

// Jumlah penerima per kategori, dihitung dari data agar tidak ditulis manual
export function countInItems(
  items: readonly Beneficiary[],
  category: BeneficiaryCategory,
): number {
  return items.filter((item) => item.category === category).length;
}

export function countByCategory(category: BeneficiaryCategory): number {
  return BENEFICIARY_YEARS.reduce(
    (total, { items }) => total + countInItems(items, category),
    0,
  );
}
