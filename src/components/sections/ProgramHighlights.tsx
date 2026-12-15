import { useTranslations } from "next-intl";
import { DoneMark } from "@/components/sections/ProgramStatus";
import { buttonVariants } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { DIRECTORATE_IDS } from "@/config/structure";
import { Link } from "@/i18n/navigation";

type DoneItem = { title: string };

// Ringkasan program di beranda: yang sudah terlaksana dan 4 direktorat.
// Tiap kartu direktorat menuju bagiannya di /program (#direktorat-1 s/d 4).
export function ProgramHighlights() {
  const t = useTranslations("programs");
  const tDir = useTranslations("directorates");
  const done = t.raw("done") as DoneItem[];

  return (
    <section id="program" aria-labelledby="program-highlights-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          titleId="program-highlights-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <h3 className="mb-5">{t("doneTitle")}</h3>
            <ul className="grid gap-4">
              {done.map(({ title }) => (
                <li key={title} className="flex items-center gap-4 font-semibold text-navy">
                  <DoneMark />
                  <span className="min-w-0">{title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="mb-5">{tDir("title")}</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DIRECTORATE_IDS.map((id, index) => (
                <li key={id} className="min-w-0">
                  <Link
                    href={{ pathname: "/program", hash: `direktorat-${index + 1}` }}
                    className="block h-full rounded-md border-t-[3px] border-teal bg-ice px-4 py-3 no-underline hover:bg-mist/60"
                  >
                    <span className="block text-[.72rem] font-bold uppercase tracking-[.1em] text-teal-ink">
                      {tDir(`items.${id}.label`)}
                    </span>
                    <span className="mt-1 block text-[.95rem] font-bold text-navy">
                      {tDir(`items.${id}.name`)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/program" className={`${buttonVariants({ variant: "ghost" })} mt-12`}>
          {t("seeAll")}
        </Link>
      </div>
    </section>
  );
}
