/**
 * Tests for useFuzzySearch — Mini Kit coverage.
 *
 * Mini Kits (21 one-time $50 sets) must be searchable by kit name and by
 * individual item name/category/how-to-play, same as Play Kits.
 */

import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useFuzzySearch } from "@/hooks/useFuzzySearch";

function search(query: string) {
  const { result } = renderHook(() => useFuzzySearch(query));
  return result.current;
}

describe("useFuzzySearch — Mini Kits", () => {
  it('finds the "Feel It All" Mini Kit by English kit name', () => {
    const results = search("Feel It All");
    expect(
      results.some(
        (r) => r.isMiniKit && r.kitId === "feel-it-all" && r.matchType === "kit",
      ),
    ).toBe(true);
  });

  it('finds the Emotion Map item by English item name', () => {
    const results = search("Emotion Map");
    expect(
      results.some(
        (r) =>
          r.isMiniKit &&
          r.kitId === "feel-it-all" &&
          r.matchType === "toy" &&
          r.toyEnglishName === "Make a Plan Emotion Map",
      ),
    ).toBe(true);
  });

  it('finds the "I Feel Mad" book by English item name', () => {
    const results = search("I Feel Mad");
    expect(
      results.some(
        (r) =>
          r.isMiniKit &&
          r.kitId === "how-do-you-feel" &&
          r.matchType === "toy" &&
          r.toyEnglishName === "I Feel Mad (book)",
      ),
    ).toBe(true);
  });

  it('finds the Emotion Map item by Chinese name "情绪转盘"', () => {
    const results = search("情绪转盘");
    expect(
      results.some(
        (r) =>
          r.isMiniKit &&
          r.kitId === "feel-it-all" &&
          r.matchType === "toy" &&
          r.toyEnglishName === "Make a Plan Emotion Map",
      ),
    ).toBe(true);
  });

  it("returns only Play Kit results for a Play-Kit-only term", () => {
    const results = search("Looker");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((r) => !r.isMiniKit)).toBe(true);
    expect(results.some((r) => r.kitId === "looker")).toBe(true);
  });
});
