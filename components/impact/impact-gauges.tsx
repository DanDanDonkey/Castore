"use client";

import { Gauge } from "@/components/charts/gauge";
import { gauges } from "@/content/charts";
import { useMounted } from "@/lib/use-mounted";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function ImpactGauges({
  items = gauges,
}: {
  items?: typeof gauges;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const mounted = useMounted();

  if (!mounted) {
    return <div className="min-h-64" aria-hidden />;
  }

  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {items.map((gauge) => (
        <figure key={gauge.label} className="flex flex-col items-center">
          <Gauge
            value={gauge.value}
            centerValue={gauge.value}
            defaultLabel={gauge.shortLabel}
            suffix="%"
            activeFill="var(--color-electric)"
            enterTransition={
              reducedMotion ? { duration: 0 } : undefined
            }
            className="mx-auto max-w-xs"
          />
          <figcaption className="mt-4 text-center text-sm text-ink">
            {gauge.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
