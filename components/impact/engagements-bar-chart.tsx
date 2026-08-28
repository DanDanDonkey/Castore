"use client";

import { BarChart } from "@/components/charts/bar-chart";
import { Bar } from "@/components/charts/bar";
import { BarXAxis } from "@/components/charts/bar-x-axis";
import { engagementsPerCycle } from "@/content/charts";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function EngagementsBarChart({
  series = engagementsPerCycle.series,
}: {
  series?: readonly { cycle: string; engagements: number }[];
}) {
  const reducedMotion = usePrefersReducedMotion();
  const data = series.map((point) => ({
    cycle: point.cycle,
    engagements: point.engagements,
  }));

  return (
    <BarChart
      data={data}
      xDataKey="cycle"
      aspectRatio="16 / 9"
      className="min-h-56"
      barWidth={56}
      animationDuration={reducedMotion ? 0 : 1100}
    >
      <Bar
        dataKey="engagements"
        fill="var(--color-electric)"
        animate={!reducedMotion}
      />
      <BarXAxis showAllLabels />
    </BarChart>
  );
}
