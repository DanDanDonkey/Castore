"use client";

import { useMemo } from "react";
import { SunburstChart } from "@/components/charts/sunburst-chart";
import { SunburstSegment } from "@/components/charts/sunburst-segment";
import { SunburstCenter } from "@/components/charts/sunburst-center";
import { SunburstLabels } from "@/components/charts/sunburst-labels";
import { SunburstHint } from "@/components/charts/sunburst-hint";
import {
  SunburstBreadcrumb,
  useSunburstBreadcrumbItems,
} from "@/components/charts/sunburst-breadcrumb";
import { buildArcs } from "@/components/charts/sunburst";
import type { SunburstNode } from "@/components/charts/sunburst-data";
import { capabilityTree } from "@/content/charts";
import { useMounted } from "@/lib/use-mounted";

function CapabilityBreadcrumbTrail() {
  const { items, zoomTo } = useSunburstBreadcrumbItems();

  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
      {items.map((item, index) => (
        <li key={item.id} className="flex items-center gap-2">
          {index > 0 ? (
            <span className="text-grey-400" aria-hidden>
              /
            </span>
          ) : null}
          {item.isCurrent ? (
            <span className="text-ink">{item.label}</span>
          ) : (
            <button
              type="button"
              onClick={() => zoomTo(item.id)}
              className="text-electric-2 underline-offset-4 hover:underline"
            >
              {item.label}
            </button>
          )}
        </li>
      ))}
    </ol>
  );
}

export function CapabilitySunburst() {
  const mounted = useMounted();
  const data = capabilityTree as unknown as SunburstNode;
  const { arcs } = useMemo(() => buildArcs(data), [data]);

  if (!mounted) {
    return <div className="mx-auto min-h-[320px] w-full max-w-[520px]" aria-hidden />;
  }

  return (
    <SunburstChart data={data} size={520} className="mx-auto w-full max-w-[520px]">
      <SunburstBreadcrumb className="mb-4">
        <CapabilityBreadcrumbTrail />
      </SunburstBreadcrumb>
      {arcs.map((arc) => (
        <SunburstSegment key={arc.id} index={arc.arcIndex} />
      ))}
      <SunburstCenter />
      <SunburstLabels />
      <SunburstHint className="mt-3 min-h-5 text-center text-sm text-grey-600" />
    </SunburstChart>
  );
}
