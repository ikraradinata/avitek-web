import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProgramStatus } from "@/components/sections/ProgramStatus";
import { TrainingLevels } from "@/components/sections/TrainingLevels";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

type PageProps = Readonly<{ params: { locale: string } }>;

export async function generateMetadata({
  params: { locale },
}: PageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "programs" });
  return pageMetadata(locale, "/program", t("metaTitle"), t("metaDescription"));
}

export default async function ProgramPage({ params: { locale } }: PageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("programs");

  return (
    <main id="top">
      <PageHeader kicker={t("kicker")} title={t("title")} intro={t("intro")} />
      <ProgramStatus />
      <TrainingLevels />
    </main>
  );
}
