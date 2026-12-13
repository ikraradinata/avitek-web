"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

const AGENDA_ID = "agenda-rundown";

// Susunan acara peluncuran, tertutup secara bawaan karena acaranya sudah lewat
export function AgendaToggle({ children }: Readonly<{ children: React.ReactNode }>) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={AGENDA_ID}
        onClick={() => setOpen(!open)}
        className="cursor-pointer py-2 text-left font-bold text-navy underline decoration-orange decoration-2 underline-offset-[5px]"
      >
        {open ? t("agenda.hideAll") : t("launchRecap.agendaToggle")}
      </button>
      <div id={AGENDA_ID} hidden={!open} className="mt-4">
        {children}
      </div>
    </>
  );
}
