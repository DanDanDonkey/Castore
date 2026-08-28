import type { Metadata } from "next";
import { ImpactReportSections } from "@/components/impact/report-sections";
import { PageIntro } from "@/components/page-intro";
import { SourceNote } from "@/components/source-note";
import {
  engagementPhases,
  pillars,
  weekNumbers,
  weeklyCadence,
} from "@/content/capabilities";
import { facts } from "@/content/facts";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Castore works across scaling, international expansion, and capital acquisition. Eight-week engagements, with the 2025 impact figures.",
};

export default function CapabilitiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageIntro
        eyebrow="Capabilities"
        title="We exist to give founders and investors a student team that shows up every week."
      >
        <p>{weeklyCadence.claim}</p>
      </PageIntro>
      <SourceNote source={weeklyCadence.source} />

      <section className="mt-16">
        <h2 className="text-lg text-ink">Three pillars</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-grey-200 bg-grey-200 sm:grid-cols-3">
          {pillars.map((pillar, index) => (
            <li key={pillar.slug} className="bg-paper px-5 py-8">
              <p className="font-mono text-xs text-electric">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-lg text-ink">{pillar.title}</h3>
            </li>
          ))}
        </ul>
        <SourceNote source={pillars[0].source} />
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">Eight weeks</h2>
        <ol className="mt-8 flex gap-2 overflow-x-auto font-mono text-sm text-ink">
          {weekNumbers.map((week) => (
            <li
              key={week}
              className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-grey-200"
            >
              {week}
            </li>
          ))}
        </ol>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {engagementPhases.map((phase) => (
            <li
              key={phase.title}
              className="rounded-lg bg-grey-100 px-4 py-3 text-sm text-ink"
            >
              {phase.title}
            </li>
          ))}
        </ul>
        <SourceNote source="Impact Report 2025, p.5" />
      </section>

      <ImpactReportSections />

      <section className="surface-ink mt-20 rounded-2xl px-6 py-12 sm:px-10">
        <h2 className="font-display text-2xl">How we price the work</h2>
        <p className="mt-4 max-w-2xl text-peri-200">
          We work pro bono. A small commitment fee holds the engagement. We
          discuss it when we scope.
        </p>
      </section>

      <section className="mt-16 border-t border-grey-200 pt-10">
        <h2 className="text-lg text-ink">The report PDF</h2>
        <p className="mt-3 max-w-2xl text-sm text-grey-600">
          This page does not replace the 2025 Impact Report. Add the export at{" "}
          <code className="font-mono text-xs">public/impact-report-2025.pdf</code>{" "}
          and the link below will resolve.
        </p>
        <p className="mt-4">
          <a
            href="/impact-report-2025.pdf"
            className="text-electric-2 underline-offset-4 hover:underline"
          >
            Download the 2025 Impact Report
          </a>
        </p>
        <p className="mt-3 font-mono text-xs text-grey-600">
          Founded {facts.founded.value}. Source: {facts.founded.source}.
        </p>
      </section>
    </div>
  );
}
