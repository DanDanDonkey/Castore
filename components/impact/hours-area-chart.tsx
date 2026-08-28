"use client";

import { AreaChart } from "@/components/charts/area-chart";
import { Area } from "@/components/charts/area";
import { BarChart } from "@/components/charts/bar-chart";
import { Bar } from "@/components/charts/bar";
import { BarXAxis } from "@/components/charts/bar-x-axis";
import { Grid } from "@/components/charts/grid";
import { XAxis } from "@/components/charts/x-axis";
import { ChartTooltip } from "@/components/charts/tooltip";
import { consultingHours } from "@/content/charts";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type HoursPoint = { date: string; cycle: string; hours: number };

export function HoursAreaChart({
  series = consultingHours.series,
}: {
  series?: readonly HoursPoint[];
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (series.length < 2) {
    const data = series.map((point) => ({
      cycle: point.cycle,
      hours: point.hours,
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
          dataKey="hours"
          fill="var(--color-electric)"
          animate={!reducedMotion}
        />
        <BarXAxis showAllLabels />
      </BarChart>
    );
  }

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
