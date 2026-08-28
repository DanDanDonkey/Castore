import { facts } from "./facts";

export type SourcedChartPoint = {
  source: string;
  asOf?: string;
};

/**
 * Datasets for Bklit charts. Every point is sourced.
 * Missing years stay missing: do not invent a time series.
 */
export const alumniDestinations = {
  source: "Impact Report 2025, as summarised in BRIEF.md §4",
  asOf: "2025",
  unit: "share of alumni destinations",
  rings: [
    {
      label: "Consulting",
      value: 40,
      maxValue: 100,
      caption: "About 2 in 5",
      color: "#2027FF",
    },
    {
      label: "Finance",
      value: 30,
      maxValue: 100,
      caption: "About 30%",
      color: "#8F8FFE",
    },
    {
      label: "Other",
      value: 30,
      maxValue: 100,
      caption: "About 3 in 10",
      color: "#ACB4F3",
    },
  ],
} as const;

export const engagementsPerCycle = {
  source: facts.engagementsCycle.source,
  asOf: facts.engagementsCycle.asOf,
  series: [
    {
      cycle: "25/26",
      engagements: facts.engagementsCycle.value,
    },
  ],
} as const;

export const consultingHours = {
  source: facts.consultingHours.source,
  asOf: facts.consultingHours.asOf,
  note: "One sourced figure. This is not a cumulative history.",
  series: [
    {
      date: "2026-06-01",
      cycle: "25/26",
      hours: facts.consultingHoursNumeric.value,
    },
  ],
} as const;
