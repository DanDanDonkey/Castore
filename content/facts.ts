export type Fact<T extends string | number> = {
  value: T;
  source: string;
  asOf?: string;
};

/**
 * Single source of truth for every number on the site.
 * Do not add a fact without a source. Do not estimate.
 * Claims in content/impact-inventory.md §2.4 stay unused until a human rules.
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
  industriesServed: {
    value: 15,
    source: "Impact Report 2025, p.6",
  },
  hiredByClients: {
    value: 6,
    source: "Impact Report 2025, p.6, p.9",
  },
  returningClients: {
    value: 10,
    source: "Impact Report 2025, p.6",
  },
  nationalities: {
    value: 34,
    source: "Impact Report 2025, p.6",
  },
  disciplines: {
    value: 19,
    source: "Impact Report 2025, p.6",
  },
  corporatePartnerships: {
    value: 3,
    source: "Impact Report 2025, p.6",
  },
  vcPartnerships: {
    value: 4,
    source: "Impact Report 2025, p.6",
  },
  newEmeaGeographies: {
    value: 3,
    source: "Impact Report 2025, p.6",
  },
  fiveStarSatisfaction: {
    value: 97,
    source: "Impact Report 2025, p.6",
  },
  skillsGrowth: {
    value: 80,
    source: "25/26 People Survey, Impact Report 2025, p.8",
  },
  teamHoursMax: {
    value: 80,
    source: "Impact Report 2025, p.5",
  },
  trainingHours: {
    value: 12,
    source: "Impact Report 2025, p.6",
    asOf: "25/26",
  },
} as const satisfies Record<string, Fact<string | number>>;

export type FactKey = keyof typeof facts;

export function factValue(key: FactKey): string | number {
  return facts[key].value;
}
