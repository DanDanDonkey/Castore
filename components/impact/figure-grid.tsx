import { SourceNote } from "@/components/source-note";
import { impactFigures } from "@/content/charts";
import { facts } from "@/content/facts";

export function ImpactFigureGrid() {
  return (
    <section className="mt-16">
      <h2 className="text-lg text-ink">At a glance</h2>
      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-grey-200 bg-grey-200 sm:grid-cols-3">
        {impactFigures.map((figure) => (
          <div key={figure.label} className="bg-paper px-4 py-5 sm:px-5">
            <dt className="text-xs text-grey-600">{figure.label}</dt>
            <dd className="mt-2 font-mono text-2xl text-ink sm:text-3xl">
              {figure.fact.value}
            </dd>
          </div>
        ))}
      </dl>
      <SourceNote
        source="Impact Report 2025, p.6, p.9"
        asOf={facts.engagementsTotal.asOf}
      />
    </section>
  );
}
