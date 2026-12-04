import { afterEach, expect, test, vi } from "vitest";

import { getDbReleases } from "./db-releases";

function release(version: string, publishedAt: string, prerelease = false) {
  const filename = `IvorySQL-${version}.x86_64.rpm`;
  return {
    tag_name: `IvorySQL_${version}`,
    draft: false,
    prerelease,
    published_at: publishedAt,
    assets: [
      {
        name: filename,
        size: 1024,
        browser_download_url: `https://example.com/${filename}`,
      },
    ],
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("reserves the long-term support slot for the latest stable 1.x version", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json([
        release("6.0", "2026-12-04T00:00:00Z"),
        release("5.6", "2026-09-18T00:00:00Z"),
        release("1.23", "2026-07-27T00:00:00Z"),
        release("1.24", "2026-07-20T00:00:00Z"),
        release("1.25", "2026-08-01T00:00:00Z", true),
      ]),
    ),
  );

  const releases = await getDbReleases();

  expect(releases.map(({ version }) => version)).toEqual(["6.0", "1.24"]);
});

test("omits the long-term support slot when no stable 1.x release exists", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json([
        release("6.0", "2026-12-04T00:00:00Z"),
        release("5.6", "2026-09-18T00:00:00Z"),
      ]),
    ),
  );

  const releases = await getDbReleases();

  expect(releases.map(({ version }) => version)).toEqual(["6.0"]);
});
