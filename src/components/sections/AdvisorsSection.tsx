import { useTranslations } from "next-intl";
import { FounderCard } from "@/components/sections/FounderCard";
import { SectionHead } from "@/components/ui/section-head";
import { ADVISORS } from "@/config/founders";

// Penasihat Kehormatan Internasional. Selama belum ada profil yang boleh
// tampil, bagian ini hanya menampilkan catatan "menyusul".
export function AdvisorsSection() {
  const t = useTranslations("advisors");

  return (
    <section id="penasihat" aria-labelledby="advisors-title" className="section bg-ice">
      <div className="wrap">
        <SectionHead
          titleId="advisors-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />
        {ADVISORS.length > 0 ? (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {ADVISORS.map((advisor) => (
              <FounderCard key={advisor.slug} founder={advisor} />
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border-2 border-dashed border-slate/40 bg-white px-6 py-8 text-center text-slate-muted">
            {t("pending")}
          </p>
        )}
      </div>
    </section>
  );
}
