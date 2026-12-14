import Image from "next/image";
import type { Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

// Lingkaran foto atau inisial. Cincin emas untuk Ketua, teal untuk yang lain,
// mengikuti poster peluncuran. Tanpa `person` = lingkaran putus-putus "menyusul".
export function PersonAvatar({
  person,
  size = 132,
}: Readonly<{ person?: Founder; size?: 96 | 132 }>) {
  const box = size === 132 ? "size-[132px]" : "size-[96px]";
  const text = size === 132 ? "text-[2.2rem]" : "text-[1.6rem]";

  if (!person) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "mb-5 grid place-items-center rounded-full border-2 border-dashed border-slate/50 bg-ice",
          box,
        )}
      >
        <span className={cn("font-extrabold text-slate-muted", text)}>?</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative mb-5 grid place-items-center overflow-hidden rounded-full bg-mist ring-[5px] ring-offset-4 ring-offset-white",
        box,
        person.chair ? "ring-gold" : "ring-teal",
      )}
    >
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          fill
          sizes={`${size}px`}
          className="object-cover"
        />
      ) : (
        <span aria-hidden="true" className={cn("font-extrabold text-navy", text)}>
          {person.initials}
        </span>
      )}
    </div>
  );
}
