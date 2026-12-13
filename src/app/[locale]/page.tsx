import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { AgendaSection } from "@/components/sections/AgendaSection";
import { Beneficiaries } from "@/components/sections/Beneficiaries";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { FoundersTeaser } from "@/components/sections/FoundersTeaser";
import { FunctionGrid } from "@/components/sections/FunctionGrid";
import { Hero } from "@/components/sections/Hero";
import { JoinSection } from "@/components/sections/JoinSection";
import { PartnerGroups } from "@/components/sections/PartnerGroups";
import { ProgramHighlights } from "@/components/sections/ProgramHighlights";
import { ProjectTimeline } from "@/components/sections/ProjectTimeline";
import { TrainingLevels } from "@/components/sections/TrainingLevels";
import { WhySection } from "@/components/sections/WhySection";

// Beri waktu Server Action menunggu balasan Apps Script
export const maxDuration = 20;

export default function HomePage({
  params: { locale },
}: Readonly<{
  params: { locale: string };
}>) {
  setRequestLocale(locale);

  return (
    <main id="top">
      <JsonLd locale={locale} />
      <Hero />
      <ProjectTimeline />
      <WhySection />
      <FoundersTeaser />
      <EcosystemSection />
      <FunctionGrid />
      <ProgramHighlights />
      <TrainingLevels />
      <Beneficiaries />
      <PartnerGroups />
      <AgendaSection />
      <JoinSection />
    </main>
  );
}
