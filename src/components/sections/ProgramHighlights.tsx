import { useTranslations } from "next-intl";
import { DoneMark, PlannedMark } from "@/components/sections/ProgramStatus";
import { buttonVariants } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { Link } from "@/i18n/navigation";

type DoneItem = { title: string };
type PlannedGroup = { items: string[] };

// Grup rencana yang disorot di beranda: Kemitraan, Pelatihan, Pembiayaan.
// Diambil butir pertamanya saja; daftar lengkap ada di /program.
const HIGHLIGHT_GROUPS = [0, 2, 3] as const;

// Ringkasan program di beranda, menggantikan "Lima langkah awal"
export function ProgramHighlights() {
  const t = useTranslations("programs");
  const done = t.raw("done") as DoneItem[];
  const groups = t.raw("groups") as PlannedGroup[];
  const highlights = HIGHLIGHT_GROUPS.map((index) => groups[index].items[0]);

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
            <h3 className="mb-2">{t("plannedTitle")}</h3>
            <p className="mb-5 text-[.93rem] text-slate-muted">{t("plannedNote")}</p>
            <ul className="grid gap-4">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-[.97rem]">
                  <PlannedMark />
                  <span className="min-w-0">{item}</span>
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
