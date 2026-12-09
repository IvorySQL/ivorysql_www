import assert from "node:assert/strict";
import test from "node:test";

import {
  canonicalizeRepos,
  ensureUser,
  isSnapshotUnchanged,
  recordCommit,
  recordMergedPullRequest,
  serializeUsers,
} from "./sync-contributors.mjs";

test("recordMergedPullRequest keeps the chronologically earliest merge SHA even when pulls arrive newest-first", () => {
  const users = new Map();

  // GitHub pulls API returns sort=updated&direction=desc (newest first).
  recordMergedPullRequest(
    users,
    {
      number: 25,
      title: "Latest PR",
      html_url: "https://github.com/IvorySQL/IvorySQL/pull/25",
      merged_at: "2026-12-07T10:00:00Z",
      merge_commit_sha: "ffffff9999999999999999999999999999999999",
      user: { login: "Alice" },
    },
    "IvorySQL/IvorySQL",
  );
  recordMergedPullRequest(
    users,
    {
      number: 8,
      title: "Earliest PR",
      html_url: "https://github.com/IvorySQL/IvorySQL/pull/8",
      merged_at: "2021-12-13T08:00:00Z",
      merge_commit_sha: "1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      user: { login: "Alice" },
    },
    "IvorySQL/IvorySQL",
  );
  recordMergedPullRequest(
    users,
    {
      number: 17,
      title: "Middle PR",
      html_url: "https://github.com/IvorySQL/IvorySQL/pull/17",
      merged_at: "2023-05-01T12:00:00Z",
      merge_commit_sha: "5555555bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      user: { login: "Alice" },
    },
    "IvorySQL/IvorySQL",
  );

  const entry = users.get("alice");
  assert.equal(entry.firstSha, "1111111");
  assert.equal(entry.since, "2021-12-13");
  assert.equal(entry.prs, 3);
});

test("firstSha stays anchored to earliest contribution across mixed PRs and direct commits", () => {
  const users = new Map();

  recordMergedPullRequest(
    users,
    {
      number: 12,
      title: "Earlier PR",
      html_url: "https://github.com/IvorySQL/IvorySQL/pull/12",
      merged_at: "2024-01-10T09:00:00Z",
      merge_commit_sha: "aaaa111000000000000000000000000000000000",
      user: { login: "Bob" },
    },
    "IvorySQL/IvorySQL",
  );

  const entry = ensureUser(users, "Bob", null);
  recordCommit(
    entry,
    {
      sha: "bbbb222000000000000000000000000000000000",
      html_url: "https://github.com/IvorySQL/ivorysql_www/commit/bbbb222",
      commit: {
        message: "Later direct commit",
        author: { date: "2026-06-01T12:00:00Z" },
      },
    },
    "IvorySQL/ivorysql_www",
  );

  // Later direct commit must NOT overwrite the earlier PR's firstSha.
  assert.equal(entry.firstSha, "aaaa111");

  // An even earlier commit DOES update firstSha.
  recordCommit(
    entry,
    {
      sha: "0000999000000000000000000000000000000000",
      html_url: "https://github.com/IvorySQL/ivorysql_docs/commit/0000999",
      commit: {
        message: "Earliest direct commit",
        author: { date: "2023-03-15T00:00:00Z" },
      },
    },
    "IvorySQL/ivorysql_docs",
  );
  assert.equal(entry.firstSha, "0000999");
});

test("serializeUsers produces deterministic highlight order on same-date items regardless of repo order", () => {
  const prA = {
    number: 90,
    title: "Release PR",
    html_url: "https://github.com/IvorySQL/ivory-operator/pull/90",
    merged_at: "2026-12-03T12:00:00Z",
    merge_commit_sha: "aaaaaaa000000000000000000000000000000000",
    user: { login: "Carol" },
  };
  const prB = {
    number: 21,
    title: "Another release PR",
    html_url: "https://github.com/IvorySQL/docker_library/pull/21",
    merged_at: "2026-12-03T12:00:00Z",
    merge_commit_sha: "bbbbbbb000000000000000000000000000000000",
    user: { login: "Carol" },
  };

  const order1 = new Map();
  recordMergedPullRequest(order1, prA, "IvorySQL/ivory-operator");
  recordMergedPullRequest(order1, prB, "IvorySQL/docker_library");

  const order2 = new Map();
  recordMergedPullRequest(order2, prB, "IvorySQL/docker_library");
  recordMergedPullRequest(order2, prA, "IvorySQL/ivory-operator");

  const s1 = serializeUsers(order1);
  const s2 = serializeUsers(order2);

  assert.deepEqual(s1, s2);
  assert.equal(s1.carol.firstSha, "aaaaaaa");
  assert.deepEqual(
    s1.carol.highlights.map((h) => h.url),
    [
      "https://github.com/IvorySQL/docker_library/pull/21",
      "https://github.com/IvorySQL/ivory-operator/pull/90",
    ],
  );
});

test("isSnapshotUnchanged ignores sort=updated repo reordering while detecting real repo additions", () => {
  const users = {
    alice: {
      login: "Alice",
      avatarUrl: null,
      qualified: true,
      since: "2026-01-01",
      firstSha: "1111111",
      commits: 1,
      prs: 1,
      issues: 0,
      years: [2026],
      highlights: [],
    },
  };

  const prev = {
    fetchedAt: "2026-12-05T08:43:45.475Z",
    repos: ["IvorySQL/ivorysql_www", "IvorySQL/IvorySQL", "IvorySQL/age"],
    users,
  };

  const reorderedRepos = canonicalizeRepos([
    "IvorySQL/age",
    "IvorySQL/ivorysql_www",
    "IvorySQL/IvorySQL",
  ]);
  assert.deepEqual(reorderedRepos, [
    "IvorySQL/age",
    "IvorySQL/IvorySQL",
    "IvorySQL/ivorysql_www",
  ]);
  assert.equal(isSnapshotUnchanged(prev, reorderedRepos, users), true);

  const addedRepo = canonicalizeRepos([...reorderedRepos, "IvorySQL/new_repo"]);
  assert.equal(isSnapshotUnchanged(prev, addedRepo, users), false);
});
