import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FoundersGrid } from "@/components/sections/FoundersGrid";
import {
  FOUNDER_SECTORS,
  FOUNDER_TOTAL,
  FOUNDERS,
  FOUNDERS_WITHOUT_SECTOR,
  foundersInSector,
} from "@/config/founders";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

type PageProps = Readonly<{ params: { locale: string } }>;

export async function generateMetadata({
  params: { locale },
}: PageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "founders" });
  return pageMetadata(
    locale,
    "/tentang/pendiri",
    t("metaTitle"),
    t("metaDescription"),
  );
}

export default async function FoundersPage({ params: { locale } }: PageProps) {
  setRequestLocale(locale);
  const t = await getTranslations("founders");

  return (
    <main id="top">
      <PageHeader kicker={t("kicker")} title={t("title")} intro={t("intro")} />
      {/* Pendiri dikelompokkan per sektor: Akademisi, Pemerintah, Industri */}
      <div className="section bg-white">
        <div className="wrap space-y-16">
          {FOUNDER_SECTORS.map((sector) => {
            const members = foundersInSector(sector);
            if (members.length === 0) return null;
            return (
              <section key={sector} aria-labelledby={`sektor-${sector}`}>
                <div className="mb-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-mist pb-4">
                  <h2 id={`sektor-${sector}`} className="text-[1.6rem]">
                    {t(`sectors.${sector}`)}
                  </h2>
                  <span className="text-[.95rem] font-semibold text-teal-ink">
                    {t("sectorCount", { count: members.length })}
                  </span>
                </div>
                <FoundersGrid founders={members} showInstitution />
              </section>
            );
          })}
          {FOUNDERS_WITHOUT_SECTOR.length > 0 && (
            <FoundersGrid founders={FOUNDERS_WITHOUT_SECTOR} />
          )}
          {/* Catatan "profil lainnya menyusul" hanya selama belum semua tampil */}
          {FOUNDERS.length < FOUNDER_TOTAL && (
            <p className="mx-auto max-w-[60ch] text-center text-[.93rem] text-slate-muted">
              {t("more")}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
