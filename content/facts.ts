export type Fact<T extends string | number> = {
  value: T;
  source: string;
  asOf?: string;
};

/**
 * Single source of truth for every number on the site.
 * Do not add a fact without a source. Do not estimate.
 * Claims that conflict across the pitch deck and Impact Report stay out
 * until a human resolves them (see BRIEF.md §1.3).
 */
export const facts = {
  founded: {
    value: 2018,
    source: "Impact Report 2025, p.4",
  },
  engagementsTotal: {
    value: "70+",
    source: "Impact Report 2025, p.6",
    asOf: "2026-06",
  },
  engagementsCycle: {
    value: 14,
    source: "Impact Report 2025, p.6",
    asOf: "25/26",
  },
  consultingHours: {
    value: "1,200+",
    source: "Impact Report 2025, p.6",
    asOf: "25/26",
  },
  consultingHoursNumeric: {
    value: 1200,
    source: "Impact Report 2025, p.6 (numeric form of 1,200+)",
    asOf: "25/26",
  },
  cohortSize: {
    value: 140,
    source: "Impact Report 2025, p.6",
    asOf: "25/26",
  },
  acceptanceRate: {
    value: "19%",
    source: "Impact Report 2025, p.6",
    asOf: "25/26",
  },
  nationalities: {
    value: 34,
    source: "Impact Report 2025, p.6",
  },
  disciplines: {
    value: 19,
    source: "Impact Report 2025, p.6",
  },
  industriesServed: {
    value: 15,
    source: "Impact Report 2025, p.10",
  },
  hiredByClients: {
    value: 6,
    source: "Impact Report 2025, p.9",
  },
  returningClients: {
    value: 10,
    source: "Impact Report 2025, p.6",
  },
} as const satisfies Record<string, Fact<string | number>>;

export type FactKey = keyof typeof facts;

export function factValue(key: FactKey): string | number {
  return facts[key].value;
}
