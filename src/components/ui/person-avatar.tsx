import Image from "next/image";
import type { Founder } from "@/config/founders";
import { cn } from "@/lib/utils";

// Ukuran lingkaran: 132 kartu pendiri, 80 kartu pengurus, 44 kotak bagan
const SIZES = {
  132: { box: "size-[132px]", text: "text-[2.2rem]", ring: "ring-[5px] ring-offset-4" },
  80: { box: "size-[80px]", text: "text-[1.4rem]", ring: "ring-2 ring-offset-[3px]" },
  44: { box: "size-[44px]", text: "text-[.9rem]", ring: "ring-2 ring-offset-0" },
} as const;

// Lingkaran foto atau inisial. Cincin emas untuk Ketua, teal untuk yang lain,
// mengikuti poster peluncuran. Tanpa `person` = lingkaran putus-putus "menyusul".
export function PersonAvatar({
  person,
  size = 132,
  className = "mb-5",
}: Readonly<{ person?: Founder; size?: keyof typeof SIZES; className?: string }>) {
  const { box, text, ring } = SIZES[size];

  if (!person) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center rounded-full border-2 border-dashed border-slate/50 bg-ice",
          box,
          className,
        )}
      >
        <span className={cn("font-extrabold text-slate-muted", text)}>?</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-mist ring-offset-white",
        box,
        ring,
        person.chair ? "ring-gold" : "ring-teal",
        className,
      )}
    >
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          fill
          sizes={size === 132 ? "132px" : "80px"}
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
