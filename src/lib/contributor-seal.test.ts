import { describe, expect, it } from "vitest";

import { generateIvoryCardMotif } from "./contributor-seal";
import {
  contributors,
  formatSerial,
  getContributorBySlug,
} from "./contributors";

describe("ivory card sculptural motif", () => {
  it("generates deterministic tusk moire strands and pattern code for the same seed", () => {
    const a = generateIvoryCardMotif("aeac976");
    const b = generateIvoryCardMotif("AEAC976");
    expect(a).toEqual(b);
    expect(a.strands).toHaveLength(22);
    expect(a.stars).toHaveLength(5);
    expect(a.patternCode).toHaveLength(8);
  });

  it("generates distinct motifs for different seeds", () => {
    const a = generateIvoryCardMotif("grantzhou");
    const b = generateIvoryCardMotif("caryhuang");
    expect(a).not.toEqual(b);
  });
});

describe("contributors dataset", () => {
  it("assigns unique serial numbers and URL slugs to all contributors", () => {
    expect(contributors.length).toBeGreaterThan(0);

    const serials = new Set(contributors.map((c) => c.serial));
    const slugs = new Set(contributors.map((c) => c.slug));

    expect(serials.size).toBe(contributors.length);
    expect(slugs.size).toBe(contributors.length);
  });

  it("defaults unconfigured contributors to official Contributor role", () => {
    for (const contributor of contributors) {
      expect([
        "PMC Member",
        "Committer",
        "Significant Contributor",
        "Contributor",
      ]).toContain(contributor.role);
    }
  });

  it("resolves contributors by slug and formats 4-digit serials", () => {
    const first = contributors[0];
    expect(getContributorBySlug(first.slug)?.id).toBe(first.id);
    expect(formatSerial(1)).toBe("0001");
    expect(formatSerial(41)).toBe("0041");
  });
});
