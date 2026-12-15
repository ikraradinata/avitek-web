import { useTranslations } from "next-intl";
import { SectionHead } from "@/components/ui/section-head";

type Priority = { title: string; text: string };

// Tiga kepentingan utama AVITEK KUKM (materi Rapat Perdana hlm. 16).
// Dipakai di /program (latar putih) dan /tentang (latar ice, agar berselang dengan Tujuan).
export function PriorityCards({
  tone = "white",
}: Readonly<{ tone?: "white" | "ice" }>) {
  const t = useTranslations("priorities");
  const items = t.raw("items") as Priority[];

  return (
    <section id="kepentingan" aria-labelledby="priorities-title" className={`section ${tone === "ice" ? "bg-ice" : "bg-white"}`}>
      <div className="wrap">
        <SectionHead
          titleId="priorities-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map(({ title, text }, index) => (
            <li
              key={title}
              className="min-w-0 rounded-lg border border-mist border-t-4 border-t-gold bg-white px-6 py-7"
            >
              <span
                aria-hidden="true"
                className="mb-4 grid size-10 place-items-center rounded-full bg-navy text-[1rem] font-extrabold text-white"
              >
                {index + 1}
              </span>
              <h3 className="mb-2">{title}</h3>
              <p className="text-[.95rem] text-slate-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
