import { useTranslations } from "next-intl";

type DoneItem = { title: string; text: string };
type PlannedGroup = { title: string; items: string[] };

// Penanda selesai: lingkaran teal penuh dengan centang
export function DoneMark() {
  return (
    <span
      aria-hidden="true"
      className="grid size-8 flex-none place-items-center rounded-full bg-teal text-white"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

// Penanda rencana: lingkaran garis putus-putus tanpa isi, sengaja berbeda dari selesai
export function PlannedMark() {
  return (
    <span
      aria-hidden="true"
      className="mt-[3px] block size-[18px] flex-none rounded-full border-2 border-dashed border-slate"
    />
  );
}

// Program yang sudah terlaksana, di halaman /program
export function ProgramDone() {
  const t = useTranslations("programs");
  const done = t.raw("done") as DoneItem[];

  return (
    <section
      id="terlaksana"
      aria-labelledby="done-title"
      className="section bg-white"
    >
      <div className="wrap">
        <h2 id="done-title" className="mb-10">
          {t("doneTitle")}
        </h2>
        <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {done.map(({ title, text }) => (
            <li
              key={title}
              className="flex min-w-0 gap-4 rounded-lg border border-mist border-t-4 border-t-teal bg-white px-6 py-7"
            >
              <DoneMark />
              <div className="min-w-0">
                <h3 className="mb-2">{title}</h3>
                <p className="text-[.95rem] text-slate-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Rencana program lain (kemitraan kelembagaan dan seterusnya), di halaman /program
export function ProgramPlanned() {
  const t = useTranslations("programs");
  const groups = t.raw("groups") as PlannedGroup[];

  return (
    <section
      id="rencana"
      aria-labelledby="planned-title"
      className="section bg-ice"
    >
      <div className="wrap">
        <h2 id="planned-title" className="mb-3">
          {t("plannedTitle")}
        </h2>
        <p className="mb-10 flex items-center gap-2.5 text-slate-muted">
          <PlannedMark />
          {t("plannedNote")}
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {groups.map(({ title, items }) => (
            <article
              key={title}
              className="min-w-0 rounded-lg border-2 border-dashed border-mist bg-white px-6 py-7"
            >
              <h3 className="mb-4">{title}</h3>
              <ul className="grid gap-3.5">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-[.95rem]">
                    <PlannedMark />
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
