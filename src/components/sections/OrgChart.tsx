import { useTranslations } from "next-intl";
import { SectionHead } from "@/components/ui/section-head";
import { CHART_LEVELS, type ChartSeat } from "@/config/board";
import { findPerson } from "@/config/founders";
import { cn } from "@/lib/utils";

// Bagan organisasi dari HTML biasa: tiap tingkat satu baris, dihubungkan garis
// tegak. Di layar sempit kotak bertumpuk sendiri, jadi aman untuk teks EN.
function ChartNode({ seat, top }: Readonly<{ seat: ChartSeat; top: boolean }>) {
  const t = useTranslations("board");
  const person = seat.person ? findPerson(seat.person) : undefined;

  return (
    <li
      className={cn(
        "flex min-w-0 flex-col justify-center rounded-md border px-5 py-4 text-center sm:min-w-[220px]",
        top ? "border-navy bg-navy text-white" : "border-mist bg-white",
      )}
    >
      {seat.unit && (
        <span className={cn("text-[1rem] font-bold", top ? "text-white" : "text-navy")}>
          {t(`units.${seat.unit}`)}
        </span>
      )}
      <span
        className={cn(
          "text-[.78rem] font-bold uppercase tracking-[.06em]",
          top ? "text-gold" : "text-teal-ink",
        )}
      >
        {t(`roles.${seat.role}`)}
      </span>
      <span
        className={cn(
          "mt-1 text-[.93rem]",
          person ? "font-semibold" : "italic",
          top ? "text-white" : person ? "text-navy" : "text-slate-muted",
        )}
      >
        {person ? person.name : t("pending")}
      </span>
    </li>
  );
}

export function OrgChart() {
  const t = useTranslations("board");
  const lastLevel = CHART_LEVELS.length - 1;

  return (
    <section id="bagan" aria-labelledby="chart-title" className="section bg-white">
      <div className="wrap">
        <SectionHead
          titleId="chart-title"
          kicker={t("chartKicker")}
          title={t("chartTitle")}
          intro={t("chartIntro")}
        />
        <ol className="flex flex-col items-center">
          {CHART_LEVELS.map((seats, level) => (
            <li key={level} className="flex w-full flex-col items-center">
              {level > 0 && (
                <span aria-hidden="true" className="h-8 w-0.5 bg-teal" />
              )}
              <ul
                className={cn(
                  "w-full gap-4",
                  level === lastLevel
                    ? "grid grid-cols-1 border-t-2 border-teal pt-6 sm:grid-cols-2 lg:grid-cols-4"
                    : "flex flex-col items-stretch sm:flex-row sm:flex-wrap sm:justify-center",
                )}
              >
                {seats.map((seat) => (
                  <ChartNode
                    key={`${seat.role}-${seat.unit ?? ""}`}
                    seat={seat}
                    top={level === 0}
                  />
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
