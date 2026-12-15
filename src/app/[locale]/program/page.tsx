import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DirectoratePrograms } from "@/components/sections/DirectoratePrograms";
import { PriorityCards } from "@/components/sections/PriorityCards";
import { ProgramDone, ProgramPlanned } from "@/components/sections/ProgramStatus";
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

// Urutan: kepentingan utama, yang sudah terlaksana, empat direktorat (rencana),
// pelatihan, lalu rencana program lain
export default async function ProgramPage({ params: { locale } }: PageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("programs");

  return (
    <main id="top">
      <PageHeader kicker={t("kicker")} title={t("title")} intro={t("intro")} />
      <PriorityCards />
      <ProgramDone />
      <DirectoratePrograms />
      <TrainingLevels />
      <ProgramPlanned />
    </main>
  );
}
