"use client";

import type { JoinPath } from "@/config/structure";
import { JOIN_PATH_EVENT, JOIN_PATH_PARAM } from "@/config/structure";
import { Link } from "@/i18n/navigation";

// F-10: tautan ke formulir yang sekaligus memilih jalurnya. Peristiwa browser
// dipakai jika formulir sudah ada di halaman; parameter URL dipakai jika tautan
// diklik dari halaman lain.
export function JoinPathLink({
  path,
  className,
  children,
}: Readonly<{
  path: JoinPath;
  className: string;
  children: React.ReactNode;
}>) {
  return (
    <Link
      href={{ pathname: "/", query: { [JOIN_PATH_PARAM]: path }, hash: "gabung" }}
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent(JOIN_PATH_EVENT, { detail: path }))
      }
    >
      {children}
    </Link>
  );
}
