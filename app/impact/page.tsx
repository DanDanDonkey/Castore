import type { Metadata } from "next";
import { AlumniDestinationsChart } from "@/components/impact/alumni-destinations-chart";
import { ImpactFigureGrid } from "@/components/impact/figure-grid";
import { ImpactGauges } from "@/components/impact/impact-gauges";
import { RoleCommitmentChart } from "@/components/impact/role-commitment-chart";
import { PageIntro } from "@/components/page-intro";
import { SourceNote } from "@/components/source-note";
import { alumniDestinations, gauges, roleCommitment } from "@/content/charts";
import { facts } from "@/content/facts";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Figures from the Castore Consulting Impact Report 2025: alumni destinations, client satisfaction, skills growth, and how an engagement is staffed.",
};

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageIntro
        eyebrow="Impact"
        title="We exist to give founders and investors a student team that shows up every week."
      >
        <p>
          Every figure on this page is published in the Castore Consulting
          Impact Report 2025 (June 2026). Castore has run engagements since{" "}
          {facts.founded.value}. This cycle: {facts.engagementsCycle.value}{" "}
          engagements and {facts.consultingHours.value} consulting hours.
        </p>
      </PageIntro>
      <SourceNote
        source={facts.engagementsCycle.source}
        asOf={facts.engagementsCycle.asOf}
      />

      <ImpactFigureGrid />

      <section className="mt-20">
        <h2 className="text-lg text-ink">Life after Castore</h2>
        <p className="mt-3 max-w-2xl text-sm text-grey-600">
          Destination mix of alumni. Firm names appear on hover, not in the
          legend.
        </p>
        <div className="mt-8">
          <AlumniDestinationsChart />
        </div>
        <SourceNote source={alumniDestinations.source} />
      </section>

      <section className="mt-20 max-w-3xl">
        <h2 className="text-lg text-ink">The people</h2>
        <p className="mt-4 text-grey-600">
          Four in five consultants reported skills growth in the 25/26 People
          Survey. The cohort spans {facts.nationalities.value} nationalities
          and {facts.disciplines.value} disciplines.
        </p>
        <SourceNote source={facts.skillsGrowth.source} />
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">What the surveys measured</h2>
        <p className="mt-3 max-w-2xl text-sm text-grey-600">
          Two gauges only. The satisfaction figure is five-star client
          satisfaction, the wording in the report, not a recommendation rate.
        </p>
        <div className="mt-8">
          <ImpactGauges />
        </div>
        <SourceNote
          source={`${gauges[0].source}; ${gauges[1].source}`}
        />
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">The engagement structure</h2>
        <p className="mt-3 max-w-2xl text-sm text-grey-600">
          Four roles, four weekly hour ranges. A client gets a structured team:
          principal, project manager, consultants, and analysts.{" "}
          {roleCommitment.annotation}
        </p>
        <div className="mt-8">
          <RoleCommitmentChart />
        </div>
        <SourceNote source={roleCommitment.source} />
      </section>

      <section className="mt-20 border-t border-grey-200 pt-10">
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
