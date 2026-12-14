import { useTranslations } from "next-intl";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { ROLE_BY_PERSON } from "@/config/board";
import type { Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

// Kartu orang di halaman Pengurus: jabatan (jika ada) di atas nama,
// lalu gelar dan instansi bila datanya sudah tersedia.
export function BoardCard({ person }: Readonly<{ person: Founder }>) {
  const t = useTranslations("board");
  const tFounders = useTranslations("founders");
  const role = ROLE_BY_PERSON[person.slug];
  const affiliation = `items.${person.slug}.affiliation`;

  return (
    <li className="flex min-w-0 flex-col items-center text-center">
      <PersonAvatar person={person} size={96} />
      {role && (
        <p
          className={cn(
            "mb-1 text-[.8rem] font-bold uppercase tracking-[.06em]",
            person.chair ? "text-gold-ink" : "text-teal-ink",
          )}
        >
          {t(`roles.${role}`)}
        </p>
      )}
      <p className="text-[1.02rem] font-bold text-navy">{person.name}</p>
      {person.credentials && (
        <p className="mt-1 text-[.8rem] text-slate-muted">{person.credentials}</p>
      )}
      {tFounders.has(affiliation) && (
        <p className="mt-2 text-[.88rem]">{tFounders(affiliation)}</p>
      )}
    </li>
  );
}
