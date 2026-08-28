import { describe, expect, it } from "vitest";
import { alumniDestinations, gauges, roleCommitment } from "./charts";
import { facts } from "./facts";

describe("alumniDestinations", () => {
  it("sums to 100", () => {
    const sum = alumniDestinations.rings.reduce(
      (total, ring) => total + ring.value,
      0,
    );
    expect(sum).toBe(100);
  });
});

describe("gauges", () => {
  it("uses the sourced satisfaction and skills-growth facts", () => {
    expect(gauges[0]?.value).toBe(facts.fiveStarSatisfaction.value);
    expect(gauges[1]?.value).toBe(facts.skillsGrowth.value);
  });
});

describe("roleCommitment", () => {
  it("keeps each range inside the published weekly scale", () => {
    for (const row of roleCommitment.series) {
      expect(row.min).toBeGreaterThan(0);
      expect(row.max).toBeGreaterThan(row.min);
      expect(row.max).toBeLessThanOrEqual(10);
    }
  });
});

describe("contested facts", () => {
  it("does not publish acceptance rate, cohort size, or hours per engagement", () => {
    expect(facts).not.toHaveProperty("acceptanceRate");
    expect(facts).not.toHaveProperty("cohortSize");
    expect(facts).not.toHaveProperty("consultingHoursNumeric");
  });
});
