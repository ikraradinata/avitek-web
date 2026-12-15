import { useTranslations } from "next-intl";
import { FounderCard } from "@/components/sections/FounderCard";
import { FOUNDER_TOTAL, FOUNDERS, type Founder } from "@/config/founders";

// `limit`: tampilkan hanya sekian pendiri pertama (potongan di beranda),
// sisanya diringkas di kartu "+N".
// `founders`: daftar tertentu (misalnya satu sektor); tanpa kartu "+N".
// `showInstitution`: tampilkan institusi di kartu (halaman Pendiri).
export function FoundersGrid({
  limit,
  founders,
  showInstitution = false,
}: Readonly<{
  limit?: number;
  founders?: readonly Founder[];
  showInstitution?: boolean;
}>) {
  const t = useTranslations("founders");
  const shown = founders ?? (limit ? FOUNDERS.slice(0, limit) : FOUNDERS);
  const remaining = founders ? 0 : FOUNDER_TOTAL - shown.length;

  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {shown.map((founder) => (
        <FounderCard key={founder.slug} founder={founder} showInstitution={showInstitution} />
      ))}
      {/* Penanda pendiri yang profilnya belum diisi, hilang sendiri jika sudah lengkap */}
      {remaining > 0 && (
        <li className="flex min-w-0 flex-col items-center text-center">
          <div className="mb-5 grid size-[132px] place-items-center rounded-full border-2 border-dashed border-slate/50 bg-ice">
            <span className="text-[2.2rem] font-extrabold text-slate-muted">
              +{remaining}
            </span>
          </div>
          <h3 className="text-[1.12rem]">{t("moreCard")}</h3>
          {/* "Profil menyusul" hanya jika profilnya memang belum ada */}
          {shown.length === FOUNDERS.length && (
            <p className="mt-1 text-[.86rem] text-slate-muted">{t("moreCardSub")}</p>
          )}
        </li>
      )}
    </ul>
  );
}
