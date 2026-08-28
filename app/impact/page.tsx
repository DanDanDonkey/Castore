import type { Metadata } from "next";
import { AlumniDestinationsChart } from "@/components/impact/alumni-destinations-chart";
import { EngagementsBarChart } from "@/components/impact/engagements-bar-chart";
import { HoursAreaChart } from "@/components/impact/hours-area-chart";
import {
  alumniDestinations,
  consultingHours,
  engagementsPerCycle,
} from "@/content/charts";
import { facts } from "@/content/facts";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Castore Consulting impact figures from the 2025 report. Engagements, hours, cohort, and alumni destinations.",
};

const metrics = [
  { label: "Engagements to date", fact: facts.engagementsTotal },
  { label: "Engagements this cycle", fact: facts.engagementsCycle },
  { label: "Consulting hours this cycle", fact: facts.consultingHours },
  { label: "Consultants recruited", fact: facts.cohortSize },
  { label: "Acceptance rate", fact: facts.acceptanceRate },
  { label: "Nationalities", fact: facts.nationalities },
  { label: "Disciplines", fact: facts.disciplines },
  { label: "Industries served", fact: facts.industriesServed },
  { label: "Hired by clients", fact: facts.hiredByClients },
  { label: "Returning clients", fact: facts.returningClients },
] as const;

function SourceNote({
  source,
  asOf,
}: {
  source: string;
  asOf?: string;
}) {
  return (
    <p className="mt-3 font-mono text-xs text-grey-600">
      Source: {source}
      {asOf ? ` · as of ${asOf}` : null}
    </p>
  );
}

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="font-mono text-xs tracking-[0.18em] text-electric uppercase">
        Impact Report 2025
      </p>
      <h1 className="font-display mt-4 max-w-3xl text-3xl text-ink sm:text-4xl">
        We exist to give founders and investors a student team that shows up
        every week.
      </h1>
      <p className="mt-6 max-w-2xl text-grey-600">
        Figures below are from the 2025 Impact Report. They are declared once in
        the content layer and rendered here. Disputed claims from other decks
        are not shown.
      </p>

      <section className="mt-16">
        <h2 className="text-lg text-ink">Progress at a glance</h2>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-grey-200 bg-grey-200 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-paper px-4 py-5 sm:px-5">
              <dt className="text-xs text-grey-600">{metric.label}</dt>
              <dd className="mt-2 font-mono text-2xl text-ink">
                {metric.fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <SourceNote
          source="Impact Report 2025, pp.6, 9, 10"
          asOf={facts.engagementsTotal.asOf}
        />
      </section>

      <section className="mt-20 grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-lg text-ink">Where alumni go</h2>
          <p className="mt-3 text-sm text-grey-600">
            Destination mix after Castore, as concentric rings (each ring is
            that share of 100).
          </p>
          <div className="mt-8">
            <AlumniDestinationsChart />
          </div>
          <SourceNote
            source={alumniDestinations.source}
            asOf={alumniDestinations.asOf}
          />
        </div>

        <div>
          <h2 className="text-lg text-ink">Engagements this cycle</h2>
          <p className="mt-3 text-sm text-grey-600">
            Sourced count for 25/26 only. Earlier cycles are not in the facts
            file yet.
          </p>
          <div className="mt-8">
            <EngagementsBarChart />
          </div>
          <SourceNote
            source={engagementsPerCycle.source}
            asOf={engagementsPerCycle.asOf}
          />
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">Hours this cycle</h2>
        <p className="mt-3 max-w-2xl text-sm text-grey-600">
          {consultingHours.note} A bar is shown while only one cycle is sourced.
          When more cycles are added to content/charts.ts, this becomes an area
          chart.
        </p>
        <div className="mt-8">
          <HoursAreaChart />
        </div>
        <SourceNote source={consultingHours.source} asOf={consultingHours.asOf} />
      </section>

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
      </section>
    </div>
  );
}
