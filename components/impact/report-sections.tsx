import { AlumniDestinationsChart } from "@/components/impact/alumni-destinations-chart";
import { EngagementsBarChart } from "@/components/impact/engagements-bar-chart";
import { HoursAreaChart } from "@/components/impact/hours-area-chart";
import { SourceNote } from "@/components/source-note";
import {
  alumniDestinations,
  consultingHours,
  engagementsPerCycle,
} from "@/content/charts";
import { facts } from "@/content/facts";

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

export function ImpactReportSections() {
  return (
    <>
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
    </>
  );
}
