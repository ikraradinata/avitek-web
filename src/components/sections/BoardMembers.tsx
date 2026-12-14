import { useTranslations } from "next-intl";
import { BoardCard } from "@/components/sections/BoardCard";
import { SectionHead } from "@/components/ui/section-head";
import {
  BOARD_CORE,
  BOARD_COUNCILS,
  BOARD_DIRECTORATES,
  type BoardSeat,
  UNSEATED_GROUPS,
} from "@/config/board";
import { findPerson } from "@/config/founders";
import { cn } from "@/lib/utils";

// Judul kelompok bergaya label: belah ketupat, nama, jumlah, lalu garis
function GroupHeading({
  id,
  title,
  count,
  level = 3,
}: Readonly<{ id: string; title: string; count: string; level?: 3 | 4 }>) {
  const Tag = level === 3 ? "h3" : "h4";

  return (
    <Tag
      id={id}
      className={cn(
        "mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-bold uppercase tracking-[.12em]",
        level === 3 ? "text-[.85rem] text-navy" : "text-[.78rem] text-teal-ink",
      )}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-gold" />
      <span className="min-w-0">{title}</span>
      <span className="text-[.8rem] font-semibold normal-case tracking-normal text-slate-muted">
        {count}
      </span>
      <span aria-hidden="true" className="hidden h-px min-w-8 flex-1 bg-mist sm:block" />
    </Tag>
  );
}

function SeatGrid({
  seats,
  columns,
}: Readonly<{ seats: readonly BoardSeat[]; columns: string }>) {
  return (
    <ul className={cn("grid grid-cols-2 gap-4", columns)}>
      {seats.map((seat, index) => (
        <BoardCard
          key={`${seat.person ?? seat.role ?? "seat"}-${index}`}
          person={seat.person ? findPerson(seat.person) : undefined}
          role={seat.role}
        />
      ))}
    </ul>
  );
}

// Profil pengurus per kelompok: Pengurus Inti, Dewan, Direktorat, lalu
// pendiri dan pengurus yang jabatannya belum ditetapkan
export function BoardMembers() {
  const t = useTranslations("board");
  const count = (n: number) => t("count", { count: n });
  const directorateSeats = BOARD_DIRECTORATES.reduce((n, g) => n + g.seats.length, 0);

  return (
    <section id="susunan" aria-labelledby="members-title" className="section bg-ice">
      <div className="wrap">
        <SectionHead
          titleId="members-title"
          kicker={t("membersKicker")}
          title={t("membersTitle")}
          intro={t("membersIntro")}
        />
        <div className="space-y-14">
          <div role="group" aria-labelledby="group-core">
            <GroupHeading
              id="group-core"
              title={t("groups.core.title")}
              count={count(BOARD_CORE.seats.length)}
            />
            <SeatGrid seats={BOARD_CORE.seats} columns="lg:grid-cols-4" />
          </div>

          {BOARD_COUNCILS.map((group) => (
            <div key={group.id} role="group" aria-labelledby={`group-${group.id}`}>
              <GroupHeading
                id={`group-${group.id}`}
                title={t(`groups.${group.id}.title`)}
                count={count(group.seats.length)}
              />
              <SeatGrid
                seats={group.seats}
                columns={group.seats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}
              />
            </div>
          ))}

          <div role="group" aria-labelledby="group-directorates">
            <GroupHeading
              id="group-directorates"
              title={t("groups.directorates.title")}
              count={count(directorateSeats)}
            />
            <p className="-mt-3 mb-8 text-[.93rem] italic text-slate-muted">
              {t("groups.directorates.desc")}
            </p>
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
              {BOARD_DIRECTORATES.map((group) => (
                <div key={group.id} role="group" aria-labelledby={`group-${group.id}`}>
                  <GroupHeading
                    id={`group-${group.id}`}
                    title={t(`groups.${group.id}.title`)}
                    count={count(group.seats.length)}
                    level={4}
                  />
                  <SeatGrid seats={group.seats} columns="" />
                </div>
              ))}
            </div>
          </div>

          {UNSEATED_GROUPS.filter((group) => group.people.length > 0).map((group) => (
            <div key={group.id} role="group" aria-labelledby={`group-${group.id}`}>
              <GroupHeading
                id={`group-${group.id}`}
                title={t(`groups.${group.id}.title`)}
                count={count(group.people.length)}
              />
              <p className="-mt-3 mb-8 text-[.93rem] italic text-slate-muted">
                {t(`groups.${group.id}.desc`)}
              </p>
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
