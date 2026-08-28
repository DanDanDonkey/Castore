"use client";

import { RingChart } from "@/components/charts/ring-chart";
import { Ring } from "@/components/charts/ring";
import { RingCenter } from "@/components/charts/ring-center";
import { alumniDestinations } from "@/content/charts";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type RingItem = (typeof alumniDestinations.rings)[number];

export function AlumniDestinationsChart({
  rings = alumniDestinations.rings,
}: {
  rings?: readonly RingItem[];
}) {
  const reducedMotion = usePrefersReducedMotion();
  const data = rings.map((ring) => ({
    label: ring.label,
    value: ring.value,
    maxValue: ring.maxValue,
    color: ring.color,
  }));

  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,280px)_1fr]">
      <RingChart data={data} size={280} className="mx-auto max-w-[280px]">
        {data.map((item, index) => (
          <Ring
            key={item.label}
            index={index}
            animate={!reducedMotion}
            showGlow={!reducedMotion}
          />
        ))}
        <RingCenter defaultLabel="Alumni" suffix="%" />
      </RingChart>
      <ul className="space-y-3 font-mono text-sm">
        {rings.map((ring) => (
          <li key={ring.label} className="flex items-baseline justify-between gap-4">
            <span className="flex items-center gap-2 text-ink">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: ring.color }}
                aria-hidden
              />
              {ring.label}
            </span>
            <span className="text-grey-600">{ring.caption}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
