import { describe, it, expect } from "vitest";

// Amazon rejects developer sites with placeholder text or links to generic pages.
const sources = import.meta.glob(["../{pages,components,data}/*.{ts,tsx}"], {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const bad = /\$X\b|\bX%|\bX\+|"X [a-z]|https:\/\/(www\.)?(linkedin|instagram)\.com\/?"/;

describe("Amazon website rules", () => {
  it("catches the old placeholders", () => {
    for (const old of ["Managed $X in", "Scaled X+ Brands", "Avg X% lift", '"X brands managed"', '"https://linkedin.com"'])
      expect(old).toMatch(bad);
    expect("Weekly strategy calls").not.toMatch(bad);
  });
  it("has no placeholder text or empty social links", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(20);
    expect(Object.keys(sources).filter((f) => bad.test(sources[f]))).toEqual([]);
  });
});
