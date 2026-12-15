import { useTranslations } from "next-intl";
import { PlannedMark } from "@/components/sections/ProgramStatus";
import { SectionHead } from "@/components/ui/section-head";
import { DIRECTORATE_IDS } from "@/config/structure";

type FlagshipProgram = { title: string; text: string };

// Nomor jangkar per direktorat: #direktorat-1 s/d #direktorat-4
const anchorFor = (index: number) => `direktorat-${index + 1}`;

// Empat direktorat di halaman /program: fokus, tujuan, tugas, dan program
// unggulan (semuanya rencana). Sumber: materi Rapat Perdana hlm. 17–26.
export function DirectoratePrograms() {
  const t = useTranslations("directorates");

  return (
    <section id="direktorat" aria-labelledby="directorates-title" className="section bg-ice">
      <div className="wrap">
        <SectionHead
          titleId="directorates-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />

        {/* Pintasan ke tiap direktorat */}
        <nav aria-label={t("navLabel")} className="mb-12">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTORATE_IDS.map((id, index) => (
              <li key={id} className="min-w-0">
                <a
                  href={`#${anchorFor(index)}`}
                  className="block h-full rounded-md border-t-[3px] border-teal bg-white px-4 py-3 no-underline shadow-sm ring-1 ring-mist hover:bg-mist/40"
                >
                  <span className="block text-[.72rem] font-bold uppercase tracking-[.1em] text-teal-ink">
                    {t(`items.${id}.label`)}
                  </span>
                  <span className="mt-1 block text-[.92rem] font-bold text-navy">
                    {t(`items.${id}.name`)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mb-10 flex items-center gap-2.5 text-slate-muted">
          <PlannedMark />
          {t("plannedNote")}
        </p>

        <div className="space-y-12">
          {DIRECTORATE_IDS.map((id, index) => {
            const goals = t.raw(`items.${id}.goals`) as string[];
            const tasks = t.raw(`items.${id}.tasks`) as string[];
            const programs = t.raw(`items.${id}.programs`) as FlagshipProgram[];

            return (
              <article
                key={id}
                id={anchorFor(index)}
                aria-labelledby={`${anchorFor(index)}-title`}
                className="scroll-mt-24 rounded-lg border-t-4 border-teal bg-white px-5 py-8 shadow-sm sm:px-8"
              >
                <p className="text-[.75rem] font-bold uppercase tracking-[.12em] text-teal-ink">
                  {t(`items.${id}.label`)}
                </p>
                <h3 id={`${anchorFor(index)}-title`} className="mt-1 text-[1.35rem]">
                  {t(`items.${id}.name`)}
                </h3>
                <p className="mt-1 text-slate-muted">{t(`items.${id}.focus`)}</p>

                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                  <div className="min-w-0">
                    <h4 className="mb-3 text-[1rem]">{t("goalsTitle")}</h4>
                    <ul className="grid list-disc gap-2 pl-5 text-[.95rem] marker:text-teal">
                      {goals.map((goal) => (
                        <li key={goal}>{goal}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="min-w-0">
                    <h4 className="mb-3 text-[1rem]">{t("tasksTitle")}</h4>
                    <ul className="grid list-disc gap-2 pl-5 text-[.95rem] marker:text-teal">
                      {tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <h4 className="mb-4 mt-10 text-[1rem]">{t("programsTitle")}</h4>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {programs.map(({ title, text }) => (
                    <li
                      key={title}
                      className="flex min-w-0 gap-3 rounded-md border-2 border-dashed border-mist px-4 py-4"
                    >
                      <PlannedMark />
                      <div className="min-w-0">
                        <p className="font-bold text-navy">{title}</p>
                        {text && <p className="mt-1 text-[.88rem] text-slate-muted">{text}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
