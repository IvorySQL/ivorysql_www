import { describe, expect, it } from "vitest";

import { getEnrichedContributorBySlug, getEnrichedContributors } from "./contributors-server";
import { generateEvangelistMotif } from "./evangelist-motif";
import { EVANGELISTS_2026, getEnrichedEvangelists } from "./evangelists";

describe("evangelists & contributor card linking", () => {
  it("contains all 23 qualified 2026 evangelists with >= 100 points", () => {
    expect(EVANGELISTS_2026).toHaveLength(23);
    for (const item of EVANGELISTS_2026) {
      expect(item.points).toBeGreaterThanOrEqual(100);
      if (item.tier === "senior") {
        expect(item.points).toBeGreaterThanOrEqual(300);
      }
    }
  });

  it("maps every qualified evangelist to a contributor card and links blogs/events", () => {
    const { evangelists, summary } = getEnrichedEvangelists("zh");
    expect(summary.total).toBe(23);
    expect(summary.seniorCount).toBe(3);
    expect(summary.communityCount).toBe(20);
    expect(summary.linkedBlogsCount).toBeGreaterThan(10);
    expect(summary.linkedEventsCount).toBeGreaterThan(5);

    for (const ev of evangelists) {
      expect(ev.contributorSlug, `Missing contributorSlug for ${ev.nameZh}`).toBeTruthy();
    }

    const digoal = evangelists.find((e) => e.id === "digoal");
    expect(digoal?.events.some((e) => e.slug === "event-202623")).toBe(false);
    expect(digoal?.events.some((e) => e.slug === "event-202619")).toBe(true);
  });

  it("enriches contributor cards with both GitHub history and evangelist blogs/events without duplicates", () => {
    const all = getEnrichedContributors("zh");
    expect(all.length).toBeGreaterThanOrEqual(220);

    const shi = getEnrichedContributorBySlug("zh", "sjw1933");
    expect(shi).toBeDefined();
    expect(shi?.stats.issues).toBe(9);
    expect(shi?.highlights.filter((h) => h.type === "blog").length).toBe(3);
    expect(shi?.stats.total).toBe(12);

    const shang = getEnrichedContributorBySlug("zh", "shlei6067");
    expect(shang).toBeDefined();
    expect(shang?.stats.issues).toBe(6);
    expect(shang?.highlights.filter((h) => h.type === "blog").length).toBe(2);
    expect(shang?.highlights.filter((h) => h.type === "event").length).toBe(8);

    const fuchao = getEnrichedContributorBySlug("zh", "liketoochao");
    expect(fuchao?.name).toBe("Fu Chao");
    expect(fuchao?.stats.issues).toBe(2);
    expect(fuchao?.highlights.filter((h) => h.type === "blog").length).toBe(2);
    expect(fuchao?.highlights.filter((h) => h.type === "event").length).toBe(5);
    expect(fuchao?.stats.total).toBe(9);

    const yangxiangbo = getEnrichedContributorBySlug("zh", "yangxiangbo");
    expect(yangxiangbo?.highlights.filter((h) => h.type === "blog").length).toBe(2);
    expect(yangxiangbo?.highlights.filter((h) => h.type === "event").length).toBe(6);

    const liuzhilong = getEnrichedContributorBySlug("zh", "liuzhilong");
    expect(liuzhilong?.highlights.filter((h) => h.type === "blog").length).toBe(1);
    expect(liuzhilong?.highlights.filter((h) => h.type === "event").length).toBe(3);

    const qqtq = getEnrichedContributorBySlug("zh", "julycamellia");
    expect(qqtq?.name).toBe("qqtq-dev");
    expect(qqtq?.highlights.filter((h) => h.type === "blog").length).toBe(3);
  });

  it("generates deterministic Beacon & Soundwave motifs per evangelist", () => {
    const a = generateEvangelistMotif("shang-lei");
    const b = generateEvangelistMotif("SHANG-LEI");
    const c = generateEvangelistMotif("digoal");
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect(a.arcs.length).toBeGreaterThan(15);
    expect(a.rays).toHaveLength(12);
  });
});
