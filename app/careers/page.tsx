import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import {
  cycleStateLabel,
  formatBritishDate,
  getCurrentCycle,
  getCycleState,
} from "@/content/cycles";
import { publicRoles } from "@/content/roles";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Analyst, consultant, and project manager roles at Castore Consulting. Cycle dates drive when applications are open.",
};

export default function CareersPage() {
  const cycle = getCurrentCycle();
  const state = getCycleState(cycle);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageIntro eyebrow="Careers" title={cycleStateLabel(state, cycle)}>
        <p>
          Three public roles. Application state is derived from dates in
          content/cycles.ts, so this page will not say applications are open
          once they have closed.
        </p>
      </PageIntro>

      <section className="mt-16">
        <h2 className="text-lg text-ink">Roles</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-grey-200 bg-grey-200 sm:grid-cols-3">
          {publicRoles.map((role) => (
            <li key={role.slug} id={role.slug} className="bg-paper px-5 py-8">
              <h3 className="text-lg text-ink">{role.title}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">{cycle.label} timeline</h2>
        <dl className="mt-8 divide-y divide-grey-200 border-y border-grey-200">
          <TimelineRow
            label="Sourcing opens"
            value={formatBritishDate(cycle.sourcingOpens)}
          />
          <TimelineRow
            label="Applications open"
            value={formatBritishDate(cycle.applicationsOpen)}
          />
          <TimelineRow
            label="Applications close"
            value={formatBritishDate(cycle.applicationsClose)}
          />
          <TimelineRow
            label="Engagement starts"
            value={formatBritishDate(cycle.engagementStart)}
          />
          <TimelineRow
            label="Engagement ends"
            value={formatBritishDate(cycle.engagementEnd)}
          />
        </dl>
      </section>
    </div>
  );
}

function TimelineRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
      <dt className="text-sm text-grey-600">{label}</dt>
      <dd className="font-mono text-sm text-ink">{value}</dd>
    </div>
  );
}
