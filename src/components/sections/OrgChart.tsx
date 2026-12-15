import { useTranslations } from "next-intl";
import { PersonAvatar } from "@/components/ui/person-avatar";
import {
  BOARD_CORE,
  BOARD_DIRECTORATES,
  BOARD_SUPERVISORS,
  type BoardRole,
  type BoardSeat,
  VICE_CHAIR_SEAT,
} from "@/config/board";
import { findPerson } from "@/config/founders";
import { cn } from "@/lib/utils";

// Bagan organisasi resmi (materi Rapat Perdana hlm. 10):
//   Dewan Pembina
//   Dewan Pengawas · Penasihat Kehormatan Internasional (garis putus-putus)
//   Sekretaris Jenderal · Ketua Umum (dan Wakil) · Bendahara Umum
//   Direktorat 1–4
// Di layar sempit semua kotak bertumpuk dan Ketua Umum tampil lebih dulu.

const coreSeat = (role: BoardRole): BoardSeat =>
  BOARD_CORE.seats.find((seat) => seat.role === role) ?? { role };

function Connector({ dashed = false }: Readonly<{ dashed?: boolean }>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-auto block h-7 w-0 border-l-2",
        dashed ? "border-dashed border-teal" : "border-slate/40",
      )}
    />
  );
}

// Kotak kelompok (dewan, penasihat): judul dan satu atau beberapa baris isi
function GroupBox({ title, lines }: Readonly<{ title: string; lines: readonly string[] }>) {
  return (
    <div className="min-w-0 rounded-md border border-mist bg-white px-5 py-4 text-center shadow-sm">
      <p className="text-[1rem] font-bold text-navy">{title}</p>
      {lines.map((line) => (
        <p key={line} className="mt-1 text-[.88rem] text-slate-muted">
          {line}
        </p>
      ))}
    </div>
  );
}

// Baris jabatan dan nama, dengan lingkaran kecil
function SeatLine({ seat, dark = false }: Readonly<{ seat: BoardSeat; dark?: boolean }>) {
  const t = useTranslations("board");
  const person = seat.person ? findPerson(seat.person) : undefined;

  return (
    <div className="flex min-w-0 items-center gap-3 text-left">
      <PersonAvatar person={person} size={44} className="" />
      <div className="min-w-0">
        {seat.role && (
          <p
            className={cn(
              "text-[.7rem] font-bold uppercase tracking-[.1em]",
              dark ? "text-gold" : "text-teal-ink",
            )}
          >
            {t(`roles.${seat.role}`)}
          </p>
        )}
        <p
          className={cn(
            "text-[.95rem]",
            person ? "font-bold" : "italic",
            dark ? "text-white" : person ? "text-navy" : "text-slate-muted",
          )}
        >
          {person ? person.name : t("pending")}
        </p>
      </div>
    </div>
  );
}

export function OrgChart() {
  const t = useTranslations("board");
  const tDirectorates = useTranslations("directorates.items");
  const supervisorNames = BOARD_SUPERVISORS.seats.flatMap((seat) => {
    const person = seat.person ? findPerson(seat.person) : undefined;
    return person ? [person.name] : [];
  });

  return (
    <section id="bagan" aria-labelledby="chart-title" className="section bg-white">
      <div className="wrap">
        <h2 id="chart-title" className="mb-10">
          {t("chartTitle")}
        </h2>
        <div
          role="group"
          aria-label={t("chartLabel")}
          className="rounded-lg border border-mist bg-ice p-4 sm:p-8"
        >
          {/* Tingkat 1: Dewan Pembina */}
          <div className="mx-auto max-w-[420px]">
            <GroupBox
              title={t("groups.patrons.title")}
              lines={[t("groups.patrons.chartSub")]}
            />
          </div>
          <Connector dashed />

          {/* Tingkat 2: Dewan Pengawas dan Penasihat */}
          <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-4 sm:grid-cols-2">
            <GroupBox title={t("groups.supervisors.title")} lines={supervisorNames} />
            <GroupBox
              title={t("groups.advisors.title")}
              lines={[t("groups.advisors.chartSub")]}
            />
          </div>
          <Connector />

          {/* Tingkat 3: Sekjen · Ketua Umum (dan Wakil) · Bendahara */}
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="order-2 rounded-md border border-mist bg-white px-4 py-3 shadow-sm lg:order-1">
              <SeatLine seat={coreSeat("secretary")} />
            </div>
            <div className="order-1 space-y-3 rounded-md bg-navy px-4 py-4 shadow-sm lg:order-2">
              <SeatLine seat={coreSeat("chair")} dark />
              {VICE_CHAIR_SEAT && <SeatLine seat={VICE_CHAIR_SEAT} dark />}
            </div>
            <div className="order-3 rounded-md border border-mist bg-white px-4 py-3 shadow-sm">
              <SeatLine seat={coreSeat("treasurer")} />
            </div>
          </div>
          <Connector />

          {/* Tingkat 4: Direktorat */}
          <p className="mb-4 text-center text-[.75rem] font-bold uppercase tracking-[.14em] text-teal-ink">
            {t("groups.directorates.title")}
          </p>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOARD_DIRECTORATES.map((group) => (
              <li
                key={group.id}
                className="min-w-0 rounded-md border-t-[3px] border-teal bg-white p-4 shadow-sm"
              >
                <p className="text-[.72rem] font-bold uppercase tracking-[.1em] text-teal-ink">
                  {t(`groups.${group.id}.title`)}
                </p>
                <p className="mt-1 text-[.95rem] font-bold text-navy">
                  {tDirectorates(`${group.id}.name`)}
                </p>
                <p className="mt-2 text-[.82rem] text-slate-muted">
                  {t("count", { count: group.seats.length })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
