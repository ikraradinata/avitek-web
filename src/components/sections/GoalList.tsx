import { useTranslations } from "next-intl";
import { SectionHead } from "@/components/ui/section-head";

type Goal = { title: string; text: string };

// Empat tujuan perkumpulan dari dokumen resmi pengurus
export function GoalList() {
  const t = useTranslations("aboutGoals");
  const goals = t.raw("items") as Goal[];

  return (
    <section id="tujuan" aria-labelledby="goals-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          titleId="goals-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />
        <ol className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {goals.map(({ title, text }, index) => (
            <li key={title} className="flex min-w-0 gap-5">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 flex-none place-items-center rounded-full bg-teal-soft text-[1.05rem] font-extrabold text-teal-deep"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="mb-2">{title}</h3>
                <p className="text-slate-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
