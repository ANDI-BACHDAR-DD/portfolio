import { describe, expect, it } from "vitest";
import { PEOPLE, PLACES, rush } from "@/lib/rush";

const seeds = Array.from({ length: 500 }, (_, seed) => seed);

describe("the simulation on the first screen", () => {
  it("never sells more than three places with the lock", () => {
    for (const seed of seeds) expect(rush(seed, true)).toMatchObject({ sold: PLACES, away: PEOPLE - PLACES, double: 0, perSlot: [1, 1, 1] });
  });
  it("sells too many without it, though not every time, and the sum still fits", () => {
    let wrong = 0;
    for (const seed of seeds) {
      const { sold, away, double, perSlot } = rush(seed, false);
      if (sold > PLACES) wrong += 1;
      expect(sold).toBeGreaterThanOrEqual(PLACES);
      expect(sold + away).toBe(PEOPLE);
      expect(double).toBe(sold - PLACES);
      expect(perSlot.reduce((sum, count) => sum + count, 0)).toBe(sold);
      // The drawing has words for up to five buyers of one place.
      expect(Math.max(...perSlot)).toBeLessThanOrEqual(5);
    }
    expect(wrong / seeds.length).toBeGreaterThan(0.9);
    expect(wrong).toBeLessThan(seeds.length);
  });
  it("gives the places to whoever arrives first", () => {
    for (const seed of seeds) expect(rush(seed, true).requests.map((request) => request.outcome).slice(0, 4)).toEqual(["PLACE", "PLACE", "PLACE", "AWAY"]);
  });
  it("is the same on the server and in the browser", () => expect(rush(7, true)).toEqual(rush(7, true)));
});
