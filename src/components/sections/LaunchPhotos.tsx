import { useTranslations } from "next-intl";
import Image from "next/image";

// Foto acara peluncuran 3 November 2026, diambil dari materi Rapat Perdana
// 14 Des 2026 (hlm. 2, 4, 30). Izin tampil diberikan pengurus (15 Des 2026).
// `position`: titik fokus saat foto dipotong ke rasio 4:5.
const LAUNCH_PHOTOS = [
  { id: "founders", src: "/photos/peluncuran-pendiri.jpg", width: 960, height: 1280, position: "50% 62%" },
  { id: "advisors", src: "/photos/peluncuran-penasihat.jpg", width: 720, height: 1280, position: "50% 70%" },
  { id: "mou", src: "/photos/peluncuran-mou.jpg", width: 1162, height: 1280, position: "60% 50%" },
] as const;

export function LaunchPhotos() {
  const t = useTranslations("launchRecap.photos");

  return (
    <div className="mt-12">
      <h3 className="mb-5 text-[1.2rem]">{t("title")}</h3>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LAUNCH_PHOTOS.map(({ id, src, width, height, position }) => (
          <li key={id} className="min-w-0">
            <figure>
              <Image
                src={src}
                alt={t(`items.${id}.alt`)}
                width={width}
                height={height}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/5] w-full rounded-md object-cover"
                style={{ objectPosition: position }}
              />
              <figcaption className="mt-3 text-[.9rem] text-slate-muted">
                {t(`items.${id}.caption`)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
