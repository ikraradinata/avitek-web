import { useTranslations } from "next-intl";
import { BoardCard } from "@/components/sections/BoardCard";
import { SectionHead } from "@/components/ui/section-head";
import {
  BOARD_ADVISORS,
  BOARD_CORE,
  BOARD_DIRECTORATES,
  BOARD_SUPERVISORS,
  type BoardGroup,
  UNSEATED_GROUPS,
} from "@/config/board";
import { findPerson } from "@/config/founders";
import { cn } from "@/lib/utils";

type Ministry = { name: string; posts: string[] };

// Judul kelompok bergaya label: belah ketupat, nama, jumlah (opsional), garis
function GroupHeading({
  id,
  title,
  count,
}: Readonly<{ id: string; title: string; count?: string }>) {
  return (
    <h3
      id={id}
      className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[.85rem] font-bold uppercase tracking-[.12em] text-navy"
    >
      <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-gold" />
      <span className="min-w-0">{title}</span>
      {count && (
        <span className="text-[.8rem] font-semibold normal-case tracking-normal text-slate-muted">
          {count}
        </span>
      )}
      <span aria-hidden="true" className="hidden h-px min-w-8 flex-1 bg-mist sm:block" />
    </h3>
  );
}

function GroupIntro({ children }: Readonly<{ children: React.ReactNode }>) {
  return <p className="mb-6 max-w-[70ch] text-[.93rem] text-slate-muted">{children}</p>;
}

// Kelompok kartu orang dengan judul, jumlah, dan deskripsi dari messages
function PeopleGroup({
  group,
  columns,
  detailFor,
}: Readonly<{
  group: BoardGroup;
  columns: string;
  detailFor?: (slug: string, role?: string) => string | undefined;
}>) {
  const t = useTranslations("board");

  return (
    <div role="group" aria-labelledby={`group-${group.id}`}>
      <GroupHeading
        id={`group-${group.id}`}
        title={t(`groups.${group.id}.title`)}
        count={t("count", { count: group.seats.length })}
      />
      <GroupIntro>{t(`groups.${group.id}.desc`)}</GroupIntro>
      <ul className={cn("grid grid-cols-2 gap-4", columns)}>
        {group.seats.map((seat, index) => (
          <BoardCard
            key={`${seat.person ?? seat.role ?? "seat"}-${index}`}
            person={seat.person ? findPerson(seat.person) : undefined}
            role={seat.role}
            detail={seat.person ? detailFor?.(seat.person, seat.role) : undefined}
          />
        ))}
      </ul>
    </div>
  );
}

// Profil pengurus urut sesuai materi Rapat Perdana: Pengurus Inti, Dewan
// Pembina (jabatan ex officio), Dewan Pengawas, Penasihat, lalu Direktorat
export function BoardMembers() {
  const t = useTranslations("board");
  const tAdvisors = useTranslations("advisors");
  const tDirectorates = useTranslations("directorates.items");
  const ministries = t.raw("groups.patrons.ministries") as Ministry[];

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
          <PeopleGroup
            group={BOARD_CORE}
            columns="sm:grid-cols-3"
            detailFor={(_, role) => (role ? t(`duties.${role}`) : undefined)}
          />

          {/* Dewan Pembina: jabatan ex officio, bukan kartu orang */}
          <div role="group" aria-labelledby="group-patrons">
            <GroupHeading id="group-patrons" title={t("groups.patrons.title")} />
            <GroupIntro>{t("groups.patrons.desc")}</GroupIntro>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {ministries.map((ministry) => (
                <li
                  key={ministry.name}
                  className="min-w-0 rounded-md border-l-4 border-gold bg-white p-5 shadow-sm ring-1 ring-mist"
                >
                  <p className="text-[1.02rem] font-bold text-navy">{ministry.name}</p>
                  <ul className="mt-3 space-y-2">
                    {ministry.posts.map((post) => (
                      <li key={post} className="text-[.93rem]">
                        {post} <em className="text-slate-muted">({t("exOfficio")})</em>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-md bg-mist/60 px-4 py-3 text-[.88rem] text-navy">
              {t("groups.patrons.note")}
            </p>
          </div>

          <PeopleGroup group={BOARD_SUPERVISORS} columns="sm:grid-cols-2 lg:grid-cols-4" />

          <PeopleGroup
            group={BOARD_ADVISORS}
            columns="lg:grid-cols-4"
            detailFor={(slug) =>
              tAdvisors.has(`items.${slug}.role`) ? tAdvisors(`items.${slug}.role`) : undefined
            }
          />

          {/* Direktorat: nama resmi, fokus, dan anggota tanpa label jabatan */}
          <div role="group" aria-labelledby="group-directorates">
            <GroupHeading id="group-directorates" title={t("groups.directorates.title")} />
            <GroupIntro>{t("groups.directorates.desc")}</GroupIntro>
            <div className="space-y-10">
              {BOARD_DIRECTORATES.map((group) => (
                <div
                  key={group.id}
                  role="group"
                  aria-labelledby={`group-${group.id}`}
                  className="rounded-lg border-t-[3px] border-teal bg-white/60 p-4 sm:p-6"
                >
                  <h4
                    id={`group-${group.id}`}
                    className="text-[.75rem] font-bold uppercase tracking-[.12em] text-teal-ink"
                  >
                    {t(`groups.${group.id}.title`)}
                    <span className="ml-2 font-semibold normal-case tracking-normal text-slate-muted">
                      {t("count", { count: group.seats.length })}
                    </span>
                  </h4>
                  <p className="mt-1 text-[1.1rem] font-bold text-navy">
                    {tDirectorates(`${group.id}.name`)}
                  </p>
                  <p className="mb-5 mt-1 text-[.9rem] text-slate-muted">
                    {tDirectorates(`${group.id}.focus`)}
                  </p>
                  <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {group.seats.map((seat, index) => (
                      <BoardCard
                        key={`${seat.person ?? "seat"}-${index}`}
                        person={seat.person ? findPerson(seat.person) : undefined}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {UNSEATED_GROUPS.filter((group) => group.people.length > 0).map((group) => (
            <div key={group.id} role="group" aria-labelledby={`group-${group.id}`}>
              <GroupHeading
                id={`group-${group.id}`}
                title={t(`groups.${group.id}.title`)}
                count={t("count", { count: group.people.length })}
              />
              <GroupIntro>{t(`groups.${group.id}.desc`)}</GroupIntro>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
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
