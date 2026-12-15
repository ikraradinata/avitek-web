import { useTranslations } from "next-intl";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { institutionOf, type Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

// `showInstitution`: tampilkan institusi (hanya di halaman Pendiri, sesuai
// persetujuan pemilik 15 Des 2026). Di tempat lain instansi tidak ditampilkan.
export function FounderCard({
  founder,
  showInstitution = false,
}: Readonly<{ founder: Founder; showInstitution?: boolean }>) {
  const namespace = founder.group === "advisor" ? "advisors" : "founders";
  const t = useTranslations(namespace);
  const item = `items.${founder.slug}`;
  // Profil tanpa teks peran memakai peran umum ("Pendiri")
  const institution = showInstitution ? institutionOf(founder.slug) : "";
  const role = t.has(`${item}.role`) ? t(`${item}.role`) : t("roleDefault");

  return (
    <li className="flex min-w-0 flex-col items-center text-center">
      <PersonAvatar person={founder} />
      <h3 className="text-[1.12rem]">{founder.name}</h3>
      {founder.credentials && (
        <p className="mt-1 text-[.82rem] text-slate-muted">{founder.credentials}</p>
      )}
      {institution && (
        <p className="mt-1 text-[.9rem] text-slate-muted">{institution}</p>
      )}
      <p
        className={cn(
          "mt-3 text-[.86rem] font-bold",
          founder.chair ? "text-gold-ink" : "text-teal-ink",
        )}
      >
        {role}
      </p>
    </li>
  );
}
