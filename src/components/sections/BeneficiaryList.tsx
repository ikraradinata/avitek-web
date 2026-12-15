import { useTranslations } from "next-intl";
import {
  BENEFICIARY_CATEGORIES,
  BENEFICIARY_YEARS,
  countByCategory,
  type Beneficiary,
} from "@/config/beneficiaries";

// Daftar penerima manfaat per tahun: tabel di layar lebar, kartu di HP
export function BeneficiaryList() {
  const t = useTranslations("beneficiaries");

  return (
    <>
      <section aria-labelledby="bene-summary-title" className="bg-white pt-14">
        <div className="wrap">
          <h2 id="bene-summary-title" className="sr-only">
            {t("summaryTitle")}
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {BENEFICIARY_CATEGORIES.map((category) => (
              <li
                key={category}
                className="min-w-0 rounded-md border-t-4 border-teal bg-ice px-6 py-5"
              >
                <span className="block text-[2.2rem] font-extrabold leading-none text-navy">
                  {countByCategory(category)}
                </span>
                <span className="mt-2 block text-[.95rem] font-semibold text-slate-muted">
                  {t(`summary.${category}`)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[.9rem] text-slate-muted">{t("categoryNote")}</p>
        </div>
      </section>

      {BENEFICIARY_YEARS.map(({ year, items }) => (
        <section
          key={year}
          id={`tahun-${year}`}
          aria-labelledby={`bene-year-${year}`}
          className="bg-white py-14"
        >
          <div className="wrap">
            <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 id={`bene-year-${year}`} className="text-[1.6rem]">
                {t("yearTitle", { year: String(year) })}
              </h2>
              <span className="text-[.95rem] font-semibold text-teal-ink">
                {t("yearCount", { count: items.length })}
              </span>
            </div>
            <YearTable items={items} />
            <YearCards items={items} />
          </div>
        </section>
      ))}
    </>
  );
}

function YearTable({ items }: Readonly<{ items: readonly Beneficiary[] }>) {
  const t = useTranslations("beneficiaries");
  const headClass =
    "px-4 py-3 text-left text-[.8rem] font-bold uppercase tracking-[.06em] text-slate-muted";

  return (
    <div className="hidden overflow-hidden rounded-md border border-mist md:block">
      <table className="w-full border-collapse text-[.95rem]">
        <thead className="bg-ice">
          <tr>
            <th scope="col" className={`${headClass} w-12`}>
              {t("columns.number")}
            </th>
            <th scope="col" className={headClass}>
              {t("columns.name")}
            </th>
            <th scope="col" className={headClass}>
              {t("columns.category")}
            </th>
            <th scope="col" className={headClass}>
              {t("columns.city")}
            </th>
            <th scope="col" className={headClass}>
              {t("columns.sector")}
            </th>
            <th scope="col" className={headClass}>
              {t("columns.partner")}
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={item.name} className="border-t border-mist align-top">
              <td className="px-4 py-3 text-slate-muted">{index + 1}</td>
              <th scope="row" className="px-4 py-3 text-left font-semibold text-navy">
                {item.name}
              </th>
              <td className="px-4 py-3">{t(`categories.${item.category}`)}</td>
              <td className="px-4 py-3">{item.city}</td>
              <td className="px-4 py-3">{t(`sectors.${item.sector}`)}</td>
              <td className="px-4 py-3">{item.partner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function YearCards({ items }: Readonly<{ items: readonly Beneficiary[] }>) {
  const t = useTranslations("beneficiaries");

  return (
    <ol className="grid grid-cols-1 gap-3 md:hidden">
      {items.map((item) => (
        <li key={item.name} className="min-w-0 rounded-md border border-mist p-5">
          <h3 className="text-[1.02rem]">{item.name}</h3>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[.92rem]">
            <dt className="text-slate-muted">{t("columns.category")}</dt>
            <dd className="min-w-0">{t(`categories.${item.category}`)}</dd>
            <dt className="text-slate-muted">{t("columns.city")}</dt>
            <dd className="min-w-0">{item.city}</dd>
            <dt className="text-slate-muted">{t("columns.sector")}</dt>
            <dd className="min-w-0">{t(`sectors.${item.sector}`)}</dd>
            <dt className="text-slate-muted">{t("columns.partner")}</dt>
            <dd className="min-w-0">{item.partner}</dd>
          </dl>
        </li>
      ))}
    </ol>
  );
}
