import { useTranslations } from "next-intl";
import { DotGrid } from "@/components/graphics/DotGrid";
import { buttonVariants } from "@/components/ui/button";
import { PartnerChip } from "@/components/ui/partner-chip";
import { SectionHead } from "@/components/ui/section-head";
import {
  BENEFICIARY_CATEGORIES,
  BENEFICIARY_YEARS,
  countInItems,
} from "@/config/beneficiaries";
import { Link } from "@/i18n/navigation";

type Partner = { name: string; role: string };

// Penerima manfaat di beranda: satu kartu per tahun (jumlah dan kategori),
// masing-masing menuju tahunnya di /penerima-manfaat. Angka dihitung dari data.
export function Beneficiaries() {
  const t = useTranslations("bene");
  const tList = useTranslations("beneficiaries");
  const partners = t.raw("partners") as Partner[];

  return (
    <section
      id="penerima"
      aria-labelledby="bene-title"
      className="section overflow-hidden bg-white"
    >
      <DotGrid />
      <div className="wrap">
        <SectionHead
          titleId="bene-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />
        <ul className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BENEFICIARY_YEARS.map(({ year, items }) => {
            const parts = BENEFICIARY_CATEGORIES.map((category) => ({
              category,
              count: countInItems(items, category),
            })).filter(({ count }) => count > 0);

            return (
              <li key={year} className="min-w-0">
                <Link
                  href={{ pathname: "/penerima-manfaat", hash: `tahun-${year}` }}
                  className="block h-full rounded-md border-l-4 border-teal bg-ice p-7 no-underline hover:bg-mist/60"
                >
                  <span className="text-[.88rem] font-bold text-teal-ink">
                    {tList("yearTitle", { year: String(year) })}
                  </span>
                  <span className="mb-2.5 mt-1.5 block text-[1.6rem] font-extrabold leading-tight text-navy">
                    {tList("yearCount", { count: items.length })}
                  </span>
                  <span className="block text-[.95rem] text-slate-muted">
                    {parts
                      .map(({ category, count }) =>
                        tList(`categoryCount.${category}`, { count }),
                      )
                      .join(" · ")}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="relative mt-8">
          <Link href="/penerima-manfaat" className={buttonVariants({ variant: "ghost" })}>
            {t("allCta")}
          </Link>
        </div>
        <div className="mt-14 border-t border-mist pt-9">
          <h3 className="mb-5 text-base font-semibold text-slate-muted">
            {t("supportedBy")}
          </h3>
          <div className="flex flex-wrap gap-3">
            {partners.map(({ name, role }) => (
              <PartnerChip key={name} name={name} role={role} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
