import { useTranslations } from "next-intl";
import { PersonAvatar } from "@/components/ui/person-avatar";
import type { Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

export function FounderCard({ founder }: Readonly<{ founder: Founder }>) {
  const namespace = founder.group === "advisor" ? "advisors" : "founders";
  const t = useTranslations(namespace);
  const item = `items.${founder.slug}`;
  // Profil tanpa teks peran memakai peran umum ("Pendiri"); instansi boleh kosong
  const role = t.has(`${item}.role`) ? t(`${item}.role`) : t("roleDefault");

  return (
    <li className="flex min-w-0 flex-col items-center text-center">
      <PersonAvatar person={founder} />
      <h3 className="text-[1.12rem]">{founder.name}</h3>
      {founder.credentials && (
        <p className="mt-1 text-[.82rem] text-slate-muted">{founder.credentials}</p>
      )}
      <p
        className={cn(
          "mt-3 text-[.86rem] font-bold",
          founder.chair ? "text-gold-ink" : "text-teal-ink",
        )}
      >
        {role}
      </p>
      {t.has(`${item}.affiliation`) && (
        <p className="mt-2 text-[.93rem]">{t(`${item}.affiliation`)}</p>
      )}
    </li>
  );
}
