import { useTranslations } from "next-intl";
import { ProgramDiagonal } from "@/components/graphics/DiagonalPattern";
import { SectionHead } from "@/components/ui/section-head";

type FunctionItem = { role: string; title: string; text: string };

// Empat fungsi perkumpulan, dipakai di halaman Tentang dan beranda
export function FunctionGrid() {
  const t = useTranslations("aboutFunctions");
  const items = t.raw("items") as FunctionItem[];

  return (
    <section
      id="fungsi"
      aria-labelledby="functions-title"
      className="section overflow-hidden bg-navy text-white"
    >
      <ProgramDiagonal />
      <div className="wrap">
        <SectionHead
          titleId="functions-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
          tone="dark"
        />
        <div className="relative grid grid-cols-1 border-t border-white/[.16] sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ role, title, text }) => (
            <article
              key={title}
              className="flex min-w-0 flex-col gap-3 border-b border-white/[.16] pb-7 pr-[26px] pt-8 sm:mr-[26px] lg:border-b-0 lg:border-r lg:last:mr-0 lg:last:border-r-0"
            >
              <span className="text-[.85rem] font-bold text-gold">{role}</span>
              <h3 className="text-white">{title}</h3>
              <p className="text-[.95rem] text-on-dark-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
