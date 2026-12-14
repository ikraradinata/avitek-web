import { useTranslations } from "next-intl";
import { Kicker } from "@/components/ui/kicker";
import { PersonAvatar } from "@/components/ui/person-avatar";
import {
  BOARD_CORE,
  BOARD_COUNCILS,
  BOARD_DIRECTORATES,
  type BoardRole,
  type BoardSeat,
} from "@/config/board";
import { findPerson } from "@/config/founders";
import { cn } from "@/lib/utils";

// Bagan organisasi mengikuti pola halaman pengurus INOPI: panel bagan di kiri
// (Ketua Umum → Wakil → Sekjen dan Bendahara → Direktorat) dan kolom Dewan di
// kanan. Di layar sempit keduanya bertumpuk dan kotak memenuhi lebar.

const seatFor = (role: BoardRole) =>
  BOARD_CORE.seats.find((seat) => seat.role === role) ?? { role };

function Connector() {
  return <span aria-hidden="true" className="mx-auto block h-6 w-0.5 bg-slate/40" />;
}

// Kotak jabatan inti: lingkaran kecil, jabatan, lalu nama
function ChartNode({ seat, top = false }: Readonly<{ seat: BoardSeat; top?: boolean }>) {
  const t = useTranslations("board");
  const person = seat.person ? findPerson(seat.person) : undefined;

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-md px-4 py-3 shadow-sm",
        top ? "bg-navy" : "border border-mist bg-white",
      )}
    >
      <PersonAvatar person={person} size={44} className="" />
      <div className="min-w-0 text-left">
        {seat.role && (
          <p
            className={cn(
              "text-[.7rem] font-bold uppercase tracking-[.1em]",
              top ? "text-gold" : "text-teal-ink",
            )}
          >
            {t(`roles.${seat.role}`)}
          </p>
        )}
        <p
          className={cn(
            "text-[.95rem]",
            person ? "font-bold" : "italic",
            top ? "text-white" : person ? "text-navy" : "text-slate-muted",
          )}
        >
          {person ? person.name : t("pending")}
        </p>
      </div>
    </div>
  );
}

// Daftar jabatan dan nama di dalam kartu direktorat
function SeatLines({ seats }: Readonly<{ seats: readonly BoardSeat[] }>) {
  const t = useTranslations("board");

  return (
    <dl className="mt-3 space-y-2">
      {seats.map((seat, index) => {
        const person = seat.person ? findPerson(seat.person) : undefined;
        return (
          <div key={`${seat.role ?? "member"}-${index}`}>
            {seat.role && (
              <dt className="text-[.7rem] font-bold uppercase tracking-[.1em] text-teal-ink">
                {t(`roles.${seat.role}`)}
              </dt>
            )}
            <dd className={cn("text-[.9rem]", person ? "text-navy" : "italic text-slate-muted")}>
              {person ? person.name : t("pending")}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export function OrgChart() {
  const t = useTranslations("board");

  return (
    <section id="bagan" aria-labelledby="chart-title" className="section bg-white">
      <div className="wrap">
        <h2 id="chart-title" className="mb-10">
          {t("chartTitle")}
        </h2>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
          {/* Panel bagan */}
          <div className="rounded-lg border border-mist bg-ice p-4 sm:p-8 lg:self-start">
            <div className="mx-auto max-w-[340px]">
              <ChartNode seat={seatFor("chair")} top />
            </div>
            <Connector />
            <div className="mx-auto max-w-[340px]">
              <ChartNode seat={seatFor("viceChair")} />
            </div>
            <Connector />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ChartNode seat={seatFor("secretary")} />
              <ChartNode seat={seatFor("treasurer")} />
            </div>
            <Connector />
            <p className="mb-4 text-center text-[.75rem] font-bold uppercase tracking-[.14em] text-teal-ink">
              {t("groups.directorates.title")}
            </p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BOARD_DIRECTORATES.map((group) => (
                <li
                  key={group.id}
                  className="min-w-0 rounded-md border-t-[3px] border-teal bg-white p-4 shadow-sm"
                >
                  <h3 className="text-[1rem]">{t(`groups.${group.id}.title`)}</h3>
                  <SeatLines seats={group.seats} />
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Dewan */}
          <aside
            aria-label={t("councilsKicker")}
            className="border-t border-dashed border-slate/40 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <Kicker>{t("councilsKicker")}</Kicker>
            <p className="mb-6 text-[.93rem] text-slate-muted">{t("councilsIntro")}</p>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {BOARD_COUNCILS.map((group) => (
                <li
                  key={group.id}
                  className="min-w-0 rounded-md border-t-[3px] border-gold bg-white p-5 shadow-sm ring-1 ring-mist"
                >
                  <h3 className="text-[1.05rem]">{t(`groups.${group.id}.title`)}</h3>
                  <p className="mt-1 text-[.85rem] text-slate-muted">
                    {t(`groups.${group.id}.desc`)}
                  </p>
                  <SeatLines seats={group.seats} />
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
