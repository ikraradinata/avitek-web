import { useTranslations } from "next-intl";
import { BoardCard } from "@/components/sections/BoardCard";
import { SectionHead } from "@/components/ui/section-head";
import { BOARD_GROUPS } from "@/config/board";

// Kartu pengurus per kelompok, urut sesuai daftar dari pengurus
export function BoardMembers() {
  const t = useTranslations("board");

  return (
    <section id="susunan" aria-labelledby="members-title" className="section bg-ice">
      <div className="wrap">
        <SectionHead
          titleId="members-title"
          kicker={t("membersKicker")}
          title={t("membersTitle")}
          intro={t("membersIntro")}
        />
        <div className="space-y-16">
          {BOARD_GROUPS.filter((group) => group.people.length > 0).map((group) => (
            <div key={group.id} aria-labelledby={`group-${group.id}`} role="group">
              <div className="mb-8 border-b border-mist pb-4">
                <h3 id={`group-${group.id}`} className="flex flex-wrap items-baseline gap-x-3">
                  {t(`groups.${group.id}.title`)}
                  <span className="text-[.9rem] font-semibold text-slate-muted">
                    {t("count", { count: group.people.length })}
                  </span>
                </h3>
                <p className="mt-1 text-slate-muted">{t(`groups.${group.id}.desc`)}</p>
              </div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                {group.people.map((person) => (
                  <BoardCard key={person.slug} person={person} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
