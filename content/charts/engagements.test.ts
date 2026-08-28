import { describe, expect, it } from "vitest";
import {
  engagementsByCycle,
  isEngagementsSeriesComplete,
} from "./engagements";

describe("engagementsByCycle", () => {
  it("is incomplete until every cycle is sourced", () => {
    expect(isEngagementsSeriesComplete()).toBe(false);
  });

  it("has a sourced count only for 25/26", () => {
    const known = engagementsByCycle.filter((row) => row.engagements !== null);
    expect(known).toEqual([
      { cycle: "25/26", engagements: 14, cumulative: null },
    ]);
  });

  it("treats a fully filled series as complete", () => {
    const filled = engagementsByCycle.map((row, index) => ({
      cycle: row.cycle,
      engagements: index + 1,
      cumulative: ((index + 1) * (index + 2)) / 2,
    }));
    expect(isEngagementsSeriesComplete(filled)).toBe(true);
  });
});
