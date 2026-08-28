"use client";

import { Bar } from "@/components/charts/bar";
import { BarChart } from "@/components/charts/bar-chart";
import { BarXAxis } from "@/components/charts/bar-x-axis";
import { Grid } from "@/components/charts/grid";
import { roleCommitment } from "@/content/charts";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type RoleRow = (typeof roleCommitment.series)[number];

export function RoleCommitmentChart({
  series = roleCommitment.series,
}: {
  series?: readonly RoleRow[];
}) {
  const reducedMotion = usePrefersReducedMotion();
  // Bklit stacked bars treat each key as a segment length. A transparent
  // `offset` of `min` lifts the coloured span so the bar reads as a range,
  // not a midpoint. Vertical orientation is required: horizontal stacked
  // widths are computed as scale(value) - scale(offset), which collapses
  // these ranges to zero or negative width.
  const data = series.map((row) => ({
    role: row.shortLabel,
    offset: row.min,
    span: row.max - row.min,
  }));

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <BarChart
        data={data}
        xDataKey="role"
        stacked
        aspectRatio="16 / 10"
        className="min-h-56"
        margin={{ top: 16, right: 16, bottom: 40, left: 16 }}
        animationDuration={reducedMotion ? 0 : 1100}
      >
        <Grid horizontal vertical={false} />
        <Bar
          dataKey="offset"
          fill="transparent"
          stroke="transparent"
          lineCap="butt"
          animate={!reducedMotion}
        />
        <Bar
          dataKey="span"
          fill="var(--color-electric)"
          lineCap="butt"
          animate={!reducedMotion}
        />
        <BarXAxis showAllLabels />
      </BarChart>
      <ul className="space-y-4 text-sm">
        {series.map((row) => (
          <li key={row.role}>
            <p className="font-mono text-xs text-electric">
              {row.min} to {row.max} h/week
            </p>
            <p className="mt-1 text-ink">{row.role}</p>
            <p className="text-grey-600">{row.owns}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
