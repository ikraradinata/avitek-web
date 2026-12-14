import { useTranslations } from "next-intl";
import { PersonAvatar } from "@/components/ui/person-avatar";
import type { BoardRole } from "@/config/board";
import type { Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

// Kartu profil di halaman Pengurus: jabatan (jika ada), nama, dan gelar.
// Instansi sengaja tidak ditampilkan (arahan pemilik 15 Des 2026).
// Tanpa `person` = kartu "Nama menyusul".
export function BoardCard({
  person,
  role,
}: Readonly<{ person?: Founder; role?: BoardRole }>) {
  const t = useTranslations("board");

  return (
    <li className="flex min-w-0 flex-col items-center rounded-md bg-white px-4 py-6 text-center shadow-sm ring-1 ring-mist">
      <PersonAvatar person={person} size={80} className="mb-4" />
      {role && (
        <p
          className={cn(
            "mb-1 text-[.7rem] font-bold uppercase tracking-[.1em]",
            person?.chair ? "text-gold-ink" : "text-teal-ink",
          )}
        >
          {t(`roles.${role}`)}
        </p>
      )}
      <p
        className={cn(
          "text-[1rem]",
          person ? "font-bold text-navy" : "italic text-slate-muted",
        )}
      >
        {person ? person.name : t("pending")}
      </p>
      {person?.credentials && (
        <p className="mt-1 text-[.78rem] text-slate-muted">{person.credentials}</p>
      )}
    </li>
  );
}
