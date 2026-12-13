import { useTranslations } from "next-intl";
import { JoinPathLink } from "@/components/sections/JoinPathLink";
import { buttonVariants } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";

type Level = { title: string; text: string };

// Empat level pelatihan smart factory, berurutan dari CEO ke operator.
// Dipakai di /program#pelatihan dan ringkasannya di beranda.
export function TrainingLevels() {
  const t = useTranslations("training");
  const levels = t.raw("levels") as Level[];

  return (
    <section id="pelatihan" aria-labelledby="training-title" className="section bg-navy text-white">
      <div className="wrap">
        <SectionHead
          titleId="training-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
          tone="dark"
        />
        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {levels.map(({ title, text }, index) => (
            <li key={title} className="relative min-w-0">
              {/* Garis penghubung antarlevel, hanya di desktop */}
              {index < levels.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-14 right-0 top-[22px] hidden h-0.5 bg-white/20 lg:block"
                />
              )}
              <span
                aria-hidden="true"
                className="relative mb-4 grid size-11 place-items-center rounded-full bg-gold text-[1.05rem] font-extrabold text-navy"
              >
                {index + 1}
              </span>
              <h3 className="mb-2 text-white">{title}</h3>
              <p className="text-[.95rem] text-on-dark-muted">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[.16] pt-8">
          <JoinPathLink path="pelatihan" className={buttonVariants({ variant: "cta" })}>
            {t("cta")}
          </JoinPathLink>
          <p className="text-on-dark-muted">{t("status")}</p>
        </div>
      </div>
    </section>
  );
}
