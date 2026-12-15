import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BeneficiaryList } from "@/components/sections/BeneficiaryList";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

type PageProps = Readonly<{ params: { locale: string } }>;

export async function generateMetadata({
  params: { locale },
}: PageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "beneficiaries" });
  return pageMetadata(
    locale,
    "/penerima-manfaat",
    t("metaTitle"),
    t("metaDescription"),
  );
}

// Halaman Penerima manfaat: ringkasan per kategori, lalu daftar per tahun 2024–2026
export default async function BeneficiariesPage({ params: { locale } }: PageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("beneficiaries");

  return (
    <main id="top">
      <PageHeader kicker={t("kicker")} title={t("title")} intro={t("intro")} />
      <BeneficiaryList />
    </main>
  );
}
