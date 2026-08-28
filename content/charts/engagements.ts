/**
 * Cumulative engagements by cycle.
 * Do not render an area chart until every row has sourced numbers
 * and the final cumulative reconciles to the published 70+ (p.6).
 */
export const engagementsByCycle = [
  { cycle: "18/19", engagements: null, cumulative: null },
  { cycle: "19/20", engagements: null, cumulative: null },
  { cycle: "20/21", engagements: null, cumulative: null },
  { cycle: "21/22", engagements: null, cumulative: null },
  { cycle: "22/23", engagements: null, cumulative: null },
  { cycle: "23/24", engagements: null, cumulative: null },
  { cycle: "24/25", engagements: null, cumulative: null },
  { cycle: "25/26", engagements: 14, cumulative: null },
] as const;

export function isEngagementsSeriesComplete(
  series: readonly {
    engagements: number | null;
    cumulative: number | null;
  }[] = engagementsByCycle,
): boolean {
  return series.every(
    (row) => row.engagements !== null && row.cumulative !== null,
  );
}
