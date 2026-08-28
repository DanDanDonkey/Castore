"use client";

import { AreaChart } from "@/components/charts/area-chart";
import { Area } from "@/components/charts/area";
import { Grid } from "@/components/charts/grid";
import { XAxis } from "@/components/charts/x-axis";
import { ChartTooltip } from "@/components/charts/tooltip";
import { consultingHours } from "@/content/charts";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function HoursAreaChart({
  series = consultingHours.series,
}: {
  series?: readonly { date: string; cycle: string; hours: number }[];
}) {
  const reducedMotion = usePrefersReducedMotion();
  const data = series.map((point) => ({
    date: new Date(point.date),
    cycle: point.cycle,
    hours: point.hours,
  }));

  return (
    <AreaChart
      data={data}
      xDataKey="date"
      aspectRatio="16 / 9"
      className="min-h-56"
      animationDuration={reducedMotion ? 0 : 1100}
    >
      <Grid horizontal />
      <Area
        dataKey="hours"
        fill="var(--color-electric)"
        fillOpacity={0.28}
        animate={!reducedMotion}
        showMarkers
      />
      <XAxis />
      <ChartTooltip showDatePill={false} />
    </AreaChart>
  );
}
