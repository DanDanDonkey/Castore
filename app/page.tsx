import Link from "next/link";
import {
  cycleStateLabel,
  getCurrentCycle,
  getCycleState,
} from "@/content/cycles";

export default function HomePage() {
  const cycle = getCurrentCycle();
  const state = getCycleState(cycle);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-20 sm:px-6">
      <p className="font-mono text-xs tracking-[0.18em] text-electric uppercase">
        {cycleStateLabel(state, cycle)}
      </p>
      <h1 className="font-display text-3xl text-ink sm:text-4xl">
        Castore Consulting
      </h1>
      <p className="max-w-xl text-grey-600">
        Student consultancy at the London School of Economics. We work pro bono.
        A small commitment fee holds the engagement.
      </p>
      <p className="flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href="/capabilities"
          className="text-electric-2 underline-offset-4 hover:underline"
        >
          Capabilities
        </Link>
        <Link
          href="/impact"
          className="text-electric-2 underline-offset-4 hover:underline"
        >
          2025 impact figures
        </Link>
      </p>
    </div>
  );
}
