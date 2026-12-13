import { useTranslations } from "next-intl";
import { SectionHead } from "@/components/ui/section-head";

type MembershipItem = { value: string; label: string; text: string };

// Komposisi anggota awal. Gayanya mengikuti FigureStrip di hero, tetapi
// datanya terpisah agar angka hero tidak ikut berubah.
export function MembershipStats() {
  const t = useTranslations("membership");
  const legal = useTranslations("legal");
  const items = t.raw("items") as MembershipItem[];

  return (
    <section id="anggota" aria-labelledby="membership-title" className="section bg-ice">
      <div className="wrap">
        <SectionHead
          titleId="membership-title"
          kicker={t("kicker")}
          title={t("title")}
          intro={t("intro")}
        />
        <dl className="grid grid-cols-1 overflow-hidden rounded-lg border border-mist bg-white sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ value, label, text }) => (
            <div
              key={label}
              className="flex min-w-0 flex-col border-b border-mist px-6 py-[30px] last:border-b-0 sm:border-r sm:even:border-r-0 sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0"
            >
              <dt className="order-2 font-bold text-navy">{label}</dt>
              <dd className="order-1 text-[2.2rem] font-extrabold leading-[1.1] tracking-[-.02em] text-navy">
                {value}
              </dd>
              <dd className="order-3 mt-1 text-[.9rem] text-slate-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[.88rem] text-slate-muted">{legal("status")}</p>
      </div>
    </section>
  );
}
