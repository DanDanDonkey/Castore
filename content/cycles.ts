export const cycles = [
  {
    id: "26-27-autumn",
    label: "Autumn 2026",
    sourcingOpens: "2026-06-01",
    applicationsOpen: "2026-09-22",
    applicationsClose: "2026-10-05",
    engagementStart: "2026-10-13",
    engagementEnd: "2026-12-12",
  },
] as const;

export type Cycle = (typeof cycles)[number];
export type CycleState = "opening-soon" | "open" | "closed";

function startOfUtcDay(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

function endOfUtcDay(isoDate: string): Date {
  return new Date(`${isoDate}T23:59:59.999Z`);
}

export function getCycleState(
  cycle: Cycle,
  now: Date = new Date(),
): CycleState {
  const opens = startOfUtcDay(cycle.applicationsOpen);
  const closes = endOfUtcDay(cycle.applicationsClose);

  if (now.getTime() < opens.getTime()) {
    return "opening-soon";
  }

  if (now.getTime() <= closes.getTime()) {
    return "open";
  }

  return "closed";
}

export function getCurrentCycle(now: Date = new Date()): Cycle {
  const open = cycles.find((cycle) => getCycleState(cycle, now) === "open");
  if (open) {
    return open;
  }

  const upcoming = cycles.find(
    (cycle) => getCycleState(cycle, now) === "opening-soon",
  );
  if (upcoming) {
    return upcoming;
  }

  return cycles[cycles.length - 1];
}

export function cycleStateLabel(state: CycleState, cycle: Cycle): string {
  if (state === "open") {
    return `Applications open: ${cycle.label}`;
  }
  if (state === "opening-soon") {
    return `Applications opening ${formatBritishDate(cycle.applicationsOpen)}`;
  }
  return `Applications closed: ${cycle.label}`;
}

export function formatBritishDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
