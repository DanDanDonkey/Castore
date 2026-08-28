import { describe, expect, it } from "vitest";
import { cycles, getCurrentCycle, getCycleState } from "./cycles";

const autumn = cycles[0];

describe("getCycleState", () => {
  it("is opening-soon before applications open", () => {
    expect(getCycleState(autumn, new Date("2026-09-21T23:59:59.000Z"))).toBe(
      "opening-soon",
    );
  });

  it("opens at the start of the open date (UTC)", () => {
    expect(getCycleState(autumn, new Date("2026-09-22T00:00:00.000Z"))).toBe(
      "open",
    );
  });

  it("stays open through the close date", () => {
    expect(getCycleState(autumn, new Date("2026-10-05T12:00:00.000Z"))).toBe(
      "open",
    );
    expect(getCycleState(autumn, new Date("2026-10-05T23:59:59.000Z"))).toBe(
      "open",
    );
  });

  it("is closed after the close date", () => {
    expect(getCycleState(autumn, new Date("2026-10-06T00:00:00.000Z"))).toBe(
      "closed",
    );
  });
});

describe("getCurrentCycle", () => {
  it("returns the open cycle when one is open", () => {
    expect(getCurrentCycle(new Date("2026-09-30T00:00:00.000Z")).id).toBe(
      "26-27-autumn",
    );
  });

  it("returns the upcoming cycle when none are open", () => {
    expect(getCurrentCycle(new Date("2026-08-01T00:00:00.000Z")).id).toBe(
      "26-27-autumn",
    );
  });
});
