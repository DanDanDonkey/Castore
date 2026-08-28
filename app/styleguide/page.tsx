import type { Metadata } from "next";
import { AlumniDestinationsChart } from "@/components/impact/alumni-destinations-chart";
import { CapabilitySunburst } from "@/components/impact/capability-sunburst";
import { ImpactGauges } from "@/components/impact/impact-gauges";
import { RoleCommitmentChart } from "@/components/impact/role-commitment-chart";
import { StyleguideInteractive } from "@/components/styleguide/interactive";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "ink", hex: "#000342", role: "Deepest navy, dominant dark surface" },
  { name: "ink-2", hex: "#000F2E", role: "Secondary navy" },
  { name: "ink-3", hex: "#00011B", role: "Hairlines on dark" },
  { name: "paper", hex: "#FFFFFF", role: "Page background" },
  { name: "electric", hex: "#2027FF", role: "Primary accent. 7.5:1 on white" },
  { name: "electric-2", hex: "#0007B0", role: "Body links. 12.7:1 on white" },
  { name: "peri-500", hex: "#8F8FFE", role: "Periwinkle" },
  { name: "peri-400", hex: "#ACB4F3", role: "Periwinkle" },
  { name: "peri-200", hex: "#D3D5FF", role: "Periwinkle tint" },
  { name: "peri-100", hex: "#D2D2FE", role: "Periwinkle tint" },
  { name: "grey-100", hex: "#F2F2F2", role: "Muted fill" },
  { name: "grey-200", hex: "#E6E6E8", role: "Rules and borders" },
  { name: "grey-400", hex: "#CACACD", role: "Disabled" },
  { name: "grey-600", hex: "#595959", role: "Secondary text" },
] as const;

const typeScale = [
  { name: "xs", size: "12", className: "text-xs", face: "Geist Sans" },
  { name: "sm", size: "14", className: "text-sm", face: "Geist Sans" },
  { name: "base", size: "16 / 1.55", className: "text-base", face: "Geist Sans" },
  { name: "lg", size: "20", className: "text-lg", face: "Geist Sans" },
  { name: "xl", size: "28", className: "text-xl", face: "Geist Sans" },
  { name: "2xl", size: "40", className: "text-2xl font-display", face: "Instrument Serif" },
  { name: "3xl", size: "64", className: "text-3xl font-display", face: "Instrument Serif" },
  { name: "4xl", size: "96", className: "text-4xl font-display", face: "Instrument Serif" },
] as const;

export default function StyleguidePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="font-mono text-xs tracking-[0.18em] text-electric uppercase">
        Visual regression
      </p>
      <h1 className="font-display mt-3 text-3xl text-ink">Styleguide</h1>
      <p className="mt-3 max-w-2xl text-sm text-grey-600">
        Impact Report tokens, type, primitives, and Bklit charts bound to
        sourced facts. This route is noindex.
      </p>

      <section className="mt-16">
        <h2 className="text-lg text-ink">Colour</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {colours.map((colour) => (
            <div key={colour.name} className="overflow-hidden rounded-lg border border-grey-200">
              <div className="h-16" style={{ backgroundColor: colour.hex }} />
              <div className="px-3 py-2">
                <p className="font-mono text-xs text-ink">{colour.name}</p>
                <p className="font-mono text-xs text-grey-600">{colour.hex}</p>
                <p className="mt-1 text-xs text-grey-600">{colour.role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-grey-200 px-4 py-3">
          <p className="font-mono text-xs text-ink">cyan · reserved</p>
          <div className="mt-2 h-8 w-full rounded" style={{ backgroundColor: "#01ABF4" }} />
          <p className="mt-2 text-xs text-grey-600">
            #01ABF4. One use on the site, not assigned yet. Do not reuse as a
            general accent.
          </p>
        </div>
        <p className="mt-4 text-xs text-grey-600">
          Contrast already checked: electric on white 7.5:1. White on electric
          7.5:1. electric-2 on white 12.7:1.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-lg text-ink">Type</h2>
        <div className="mt-6 space-y-4">
          {typeScale.map((step) => (
            <div key={step.name} className="border-b border-grey-200 pb-3">
              <p className="font-mono text-xs text-grey-600">
                {step.name} · {step.size}px · {step.face}
              </p>
              <p className={step.className}>The weekly team, for eight weeks.</p>
            </div>
          ))}
          <p className="font-mono text-sm">
            Geist Mono: 01 02 03 14 140 1,200+
          </p>
        </div>
      </section>

      <section className="surface-ink mt-16 rounded-2xl px-6 py-10">
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-peri-400">
          Ink surface
        </p>
        <p className="font-display mt-4 text-2xl">
          We exist to give founders and investors a student team that shows up
          every week.
        </p>
        <div className="mt-6">
          <Badge variant="secondary">25/26</Badge>
        </div>
      </section>

      <Separator className="my-16" />

      <StyleguideInteractive />

      <Separator className="my-16" />

      <section>
        <h2 className="text-lg text-ink">Bklit · sourced facts</h2>
        <p className="mt-3 text-sm text-grey-600">
          Charts import from content/charts.ts. No interpolated time series.
          The cumulative engagements area chart stays unpublished until every
          cycle is sourced.
        </p>
        <div className="mt-10 space-y-16">
          <AlumniDestinationsChart />
          <ImpactGauges />
          <RoleCommitmentChart />
          <CapabilitySunburst />
        </div>
      </section>
    </div>
  );
}
