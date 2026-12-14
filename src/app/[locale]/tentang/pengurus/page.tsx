import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdvisorsSection } from "@/components/sections/AdvisorsSection";
import { BoardMembers } from "@/components/sections/BoardMembers";
import { OrgChart } from "@/components/sections/OrgChart";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

type PageProps = Readonly<{ params: { locale: string } }>;

export async function generateMetadata({
  params: { locale },
}: PageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "board" });
  return pageMetadata(
    locale,
    "/tentang/pengurus",
    t("metaTitle"),
    t("metaDescription"),
  );
}

// Halaman Pengurus: bagan organisasi, susunan pengurus, lalu penasihat
export default async function BoardPage({ params: { locale } }: PageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("board");

  return (
    <main id="top">
      <PageHeader kicker={t("kicker")} title={t("title")} intro={t("intro")} />
      <OrgChart />
      <BoardMembers />
      <AdvisorsSection />
    </main>
  );
}
