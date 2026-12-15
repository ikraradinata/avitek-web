import { useTranslations } from "next-intl";
import { PersonAvatar } from "@/components/ui/person-avatar";
import type { BoardRole } from "@/config/board";
import type { Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

// Kartu profil di halaman Pengurus: jabatan (jika ada), nama, nama aksara asli,
// gelar, lalu `detail` (uraian tugas atau fokus kontribusi). Instansi sengaja
// tidak ditampilkan (arahan pemilik 15 Des 2026). Tanpa `person` = "Nama menyusul".
export function BoardCard({
  person,
  role,
  detail,
}: Readonly<{ person?: Founder; role?: BoardRole; detail?: string }>) {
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
      <p className={cn("text-[1rem]", person ? "font-bold text-navy" : "italic text-slate-muted")}>
        {person ? person.name : t("pending")}
      </p>
      {person?.nativeName && (
        <p lang="ko" className="mt-0.5 text-[.88rem] text-slate-muted">
          {person.nativeName}
        </p>
      )}
      {person?.credentials && (
        <p className="mt-1 text-[.78rem] text-slate-muted">{person.credentials}</p>
      )}
      {detail && <p className="mt-3 text-[.85rem] text-slate-muted">{detail}</p>}
    </li>
  );
}
