#!/usr/bin/env node
/**
 * Syncs contributor activity across ALL public repositories in the IvorySQL
 * GitHub organization into src/lib/contributors-activity.snapshot.json and
 * caches avatars locally under public/images/contributors/avatars/.
 *
 * Qualification criteria (Option B — aligned with IvorySQL L1 Contributor):
 *   1. >= 1 Merged PR in any public IvorySQL/* repository
 *   2. >= 1 Valid Issue in any public IvorySQL/* repository:
 *        - Not labeled invalid / duplicate / spam / wontfix
 *        - Either has a qualifying label (bug, enhancement, feature, docs, etc.)
 *          OR is closed with state_reason !== "not_planned"
 *   3. Direct commits in non-PostgreSQL-fork IvorySQL repositories
 *
 * Upstream PostgreSQL history in IvorySQL/IvorySQL is explicitly excluded from
 * auto-qualification so upstream PG committers are never mixed into IvorySQL's
 * contributor wall.
 *
 * Usage:
 *   GITHUB_TOKEN=$(gh auth token) node scripts/sync-contributors.mjs
 */

import { realpathSync } from "node:fs";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_PATH = join(
  ROOT_DIR,
  "src",
  "lib",
  "contributors-activity.snapshot.json",
);
const AVATAR_DIR = join(ROOT_DIR, "public", "images", "contributors", "avatars");

const ORG_NAME = process.env.IVORY_ORG || "IvorySQL";
const TIMEOUT_MS = 30_000;
const SKIP_AVATARS = process.argv.includes("--no-avatars");
const MAX_HIGHLIGHTS_PER_USER = 8;

const EXCLUDED_ISSUE_LABELS = new Set([
  "invalid",
  "duplicate",
  "spam",
  "wontfix",
  "won't fix",
]);

const QUALIFYING_ISSUE_LABELS = [
  "bug",
  "enhancement",
  "feature",
  "doc",
  "documentation",
  "test",
  "performance",
  "security",
  "improvement",
  "oracle",
  "compatibility",
  "good first issue",
  "help wanted",
];

// Repos containing upstream PostgreSQL git history (do NOT auto-qualify via raw commits)
const UPSTREAM_PG_HISTORY_REPOS = new Set([
  "ivorysql/ivorysql",
  "ivorysql/postgres",
]);

async function loadTokenFromEnvFile() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  for (const envName of [".env.local", ".env"]) {
    try {
      const content = await readFile(join(ROOT_DIR, envName), "utf8");
      const match = content.match(/^\s*GITHUB_TOKEN\s*=\s*(.+)\s*$/m);
      if (match) {
        return match[1].trim().replace(/^["']|["']$/g, "");
      }
    } catch {
      // File not present
    }
  }
  return "";
}

let resolvedToken = "";

function apiHeaders() {
  const headers = {
    "User-Agent": "ivorysql-www-contributor-sync",
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (resolvedToken) {
    headers.Authorization = `Bearer ${resolvedToken}`;
  }
  return headers;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: apiHeaders(),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    const extra =
      remaining === "0" ? " (rate limit exceeded; set GITHUB_TOKEN)" : "";
    throw new Error(
      `GET ${url} -> ${response.status} ${response.statusText}${extra}`,
    );
  }
  return {
    data: await response.json(),
    link: response.headers.get("link") || "",
  };
}

function getNextPageUrl(linkHeader) {
  const match = linkHeader.match(/<([^>]+)>;\s*rel="next"/);
  return match ? match[1] : null;
}

async function fetchPaginated(initialUrl, maxPages, label) {
  const items = [];
  let url = initialUrl;
  let page = 0;

  while (url && page < maxPages) {
    page += 1;
    const { data, link } = await fetchJson(url);
    if (!Array.isArray(data) || data.length === 0) break;
    items.push(...data);
    url = getNextPageUrl(link);
  }

  if (label) {
    console.log(`  [${label}] fetched ${items.length} items (${page} page(s))`);
  }
  return items;
}

function isBotLogin(login) {
  if (!login) return true;
  const lower = login.toLowerCase();
  return (
    lower.endsWith("[bot]") ||
    lower === "dependabot" ||
    lower === "github-actions" ||
    lower === "renovate" ||
    lower === "codecov" ||
    lower === "ghost"
  );
}

function isValidIssue(issue) {
  if (!issue || issue.pull_request) return false;
  const labels = (issue.labels || [])
    .map((label) =>
      (typeof label === "string" ? label : label?.name || "").toLowerCase(),
    )
    .filter(Boolean);

  if (labels.some((name) => EXCLUDED_ISSUE_LABELS.has(name))) {
    return false;
  }

  const hasQualifyingLabel = labels.some((name) =>
    QUALIFYING_ISSUE_LABELS.some((keyword) => name.includes(keyword)),
  );
  if (hasQualifyingLabel) return true;

  // Closed as completed (not "not_planned")
  if (issue.state === "closed" && issue.state_reason !== "not_planned") {
    return true;
  }

  return false;
}

export function ensureUser(map, login, avatarUrl) {
  const key = login.toLowerCase();
  let entry = map.get(key);
  if (!entry) {
    entry = {
      login,
      remoteAvatarUrl: avatarUrl || null,
      avatarUrl: null,
      qualified: false,
      since: null,
      firstSha: null,
      firstCommitDate: null,
      commits: 0,
      prs: 0,
      issues: 0,
      years: new Set(),
      highlights: [],
      reposSeen: new Set(),
    };
    map.set(key, entry);
  } else if (!entry.remoteAvatarUrl && avatarUrl) {
    entry.remoteAvatarUrl = avatarUrl;
  }
  return entry;
}

function recordDate(entry, isoDate) {
  if (!isoDate) return;
  const day = isoDate.slice(0, 10);
  const year = Number(day.slice(0, 4));
  if (year >= 2020 && year <= 2030) {
    entry.years.add(year);
  }
  if (!entry.since || day < entry.since) {
    entry.since = day;
  }
}

function addHighlight(entry, item) {
  if (entry.highlights.some((existing) => existing.url === item.url)) return;
  entry.highlights.push(item);
}

export function recordFirstSha(entry, sha, isoDate) {
  const shortSha = typeof sha === "string" ? sha.slice(0, 7) : null;
  if (!shortSha) return;
  if (isoDate) {
    if (
      !entry.firstCommitDate ||
      isoDate < entry.firstCommitDate ||
      (isoDate === entry.firstCommitDate &&
        (!entry.firstSha || shortSha < entry.firstSha))
    ) {
      entry.firstCommitDate = isoDate;
      entry.firstSha = shortSha;
    }
  } else if (!entry.firstSha) {
    entry.firstSha = shortSha;
  }
}

export function recordCommit(entry, commit, repo) {
  const isoDate =
    commit.commit?.author?.date || commit.commit?.committer?.date || null;
  const sha = typeof commit.sha === "string" ? commit.sha.slice(0, 7) : null;
  const message = (commit.commit?.message || "").split("\n")[0].trim();

  recordDate(entry, isoDate);
  recordFirstSha(entry, commit.sha, isoDate);

  if (sha && message && commit.html_url) {
    addHighlight(entry, {
      type: "commit",
      ref: sha,
      title: message,
      url: commit.html_url,
      date: isoDate ? isoDate.slice(0, 10) : "",
      repo,
    });
  }
}

export function recordMergedPullRequest(users, pr, repo) {
  if (!pr?.merged_at) return false;
  const login = pr?.user?.login;
  if (!login || isBotLogin(login)) return true;
  const entry = ensureUser(users, login, pr.user?.avatar_url);
  entry.qualified = true;
  entry.reposSeen.add(repo);
  entry.prs += 1;
  const isoDate = pr.merged_at || pr.created_at || null;
  recordDate(entry, isoDate);
  recordFirstSha(entry, pr.merge_commit_sha, isoDate);

  if (pr.number && pr.title && pr.html_url) {
    addHighlight(entry, {
      type: "pr",
      ref: `#${pr.number}`,
      title: pr.title.trim(),
      url: pr.html_url,
      date: isoDate ? isoDate.slice(0, 10) : "",
      repo,
    });
  }
  return true;
}

async function fileExists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function cacheAvatar(login, remoteUrl) {
  const safeLogin = login.toLowerCase().replace(/[^a-z0-9-_]/g, "");
  if (!safeLogin) return null;
  const filename = `${safeLogin}.png`;
  const targetPath = join(AVATAR_DIR, filename);
  const publicPath = `/images/contributors/avatars/${filename}`;

  if (await fileExists(targetPath)) {
    return publicPath;
  }

  const avatarSource =
    remoteUrl && remoteUrl.includes("avatars.githubusercontent.com")
      ? `${remoteUrl}${remoteUrl.includes("?") ? "&" : "?"}s=240`
      : `https://github.com/${encodeURIComponent(login)}.png?size=240`;

  const response = await fetch(avatarSource, {
    headers: { "User-Agent": "ivorysql-www-contributor-sync" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) return null;

  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 100) return null;
  await writeFile(targetPath, buffer);
  return publicPath;
}

async function discoverOrgRepos() {
  if (process.env.IVORY_REPOS) {
    return process.env.IVORY_REPOS.split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((fullName) => ({
        fullName,
        isFork: UPSTREAM_PG_HISTORY_REPOS.has(fullName.toLowerCase()),
      }));
  }

  const repos = await fetchPaginated(
    `https://api.github.com/orgs/${ORG_NAME}/repos?type=public&per_page=100&sort=updated`,
    5,
    `${ORG_NAME} org repos`,
  );

  return repos
    .filter((repo) => repo && !repo.disabled && repo.full_name)
    .map((repo) => ({
      fullName: repo.full_name,
      isFork:
        Boolean(repo.fork) ||
        UPSTREAM_PG_HISTORY_REPOS.has(repo.full_name.toLowerCase()),
    }));
}

async function syncRepo(repoInfo, users, limits) {
  const { fullName: repo, isFork } = repoInfo;
  console.log(`\nSyncing ${repo}${isFork ? " (upstream history filtered)" : ""}...`);

  // 1. Merged Pull Requests (qualifies contributors in ALL repos)
  try {
    const pulls = await fetchPaginated(
      `https://api.github.com/repos/${repo}/pulls?state=closed&per_page=100&sort=updated&direction=desc`,
      limits.prPages,
      `${repo} closed pulls`,
    );
    let mergedCount = 0;
    for (const pr of pulls) {
      if (recordMergedPullRequest(users, pr, repo)) {
        mergedCount += 1;
      }
    }
    console.log(`    -> ${mergedCount} merged PRs processed`);
  } catch (error) {
    console.warn(`  Warning: failed to fetch pulls: ${error.message}`);
  }

  // 2. Valid Issues (qualifies contributors under Option B in ALL repos)
  try {
    const issues = await fetchPaginated(
      `https://api.github.com/repos/${repo}/issues?state=all&per_page=100&sort=updated&direction=desc`,
      limits.issuePages,
      `${repo} issues`,
    );
    let validIssueCount = 0;
    for (const issue of issues) {
      if (!isValidIssue(issue)) continue;
      const login = issue?.user?.login;
      if (!login || isBotLogin(login)) continue;
      validIssueCount += 1;
      const entry = ensureUser(users, login, issue.user?.avatar_url);
      entry.qualified = true;
      entry.reposSeen.add(repo);
      entry.issues += 1;
      recordDate(entry, issue.created_at);

      if (issue.number && issue.title && issue.html_url) {
        addHighlight(entry, {
          type: "issue",
          ref: `#${issue.number}`,
          title: issue.title.trim(),
          url: issue.html_url,
          date: issue.created_at ? issue.created_at.slice(0, 10) : "",
          repo,
        });
      }
    }
    console.log(`    -> ${validIssueCount} valid issues processed`);
  } catch (error) {
    console.warn(`  Warning: failed to fetch issues: ${error.message}`);
  }

  // 3. Contributors summary & commits
  // For non-fork IvorySQL-native repos: direct commits also qualify contributors.
  // For upstream-PG-history repos (IvorySQL/IvorySQL): only attach commit counts
  // to users who are ALREADY qualified (or already known), never auto-qualifying
  // upstream PostgreSQL committers.
  try {
    const repoContributors = await fetchPaginated(
      `https://api.github.com/repos/${repo}/contributors?per_page=100`,
      isFork ? 3 : 5,
      `${repo} contributors`,
    );
    for (const item of repoContributors) {
      if (!item?.login || isBotLogin(item.login)) continue;
      const key = item.login.toLowerCase();
      if (isFork && !users.has(key)) {
        // Store commit count on non-qualified entry so manual whitelist users
        // still get their stats, without auto-qualifying upstream PG authors.
        const entry = ensureUser(users, item.login, item.avatar_url);
        entry.commits += Number(item.contributions || 0);
        continue;
      }
      const entry = ensureUser(users, item.login, item.avatar_url);
      if (!isFork) {
        entry.qualified = true;
      }
      entry.commits += Number(item.contributions || 0);
      entry.reposSeen.add(repo);
    }
  } catch (error) {
    console.warn(`  Warning: failed to fetch contributors list: ${error.message}`);
  }

  if (!isFork) {
    try {
      const commits = await fetchPaginated(
        `https://api.github.com/repos/${repo}/commits?per_page=100`,
        limits.commitPages,
        `${repo} commits`,
      );
      for (const commit of commits) {
        const login = commit?.author?.login;
        if (!login || isBotLogin(login)) continue;
        const entry = ensureUser(users, login, commit.author?.avatar_url);
        entry.qualified = true;
        entry.reposSeen.add(repo);
        recordCommit(entry, commit, repo);
      }
    } catch (error) {
      console.warn(`  Warning: failed to fetch commits: ${error.message}`);
    }
  }
}

async function backfillMissingDetails(users) {
  const candidates = Array.from(users.values()).filter(
    (entry) =>
      entry.qualified && (entry.highlights.length === 0 || !entry.firstSha),
  );
  if (candidates.length === 0) return;

  console.log(
    `\nBackfilling commit SHA / highlights for ${candidates.length} qualified contributor(s)...`,
  );

  let filled = 0;
  const BATCH_SIZE = 6;
  for (let i = 0; i < candidates.length; i += BATCH_SIZE) {
    const batch = candidates.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (entry) => {
        const targetRepos =
          entry.reposSeen.size > 0
            ? Array.from(entry.reposSeen)
            : ["IvorySQL/IvorySQL"];

        for (const repo of targetRepos) {
          try {
            const { data } = await fetchJson(
              `https://api.github.com/repos/${repo}/commits?author=${encodeURIComponent(entry.login)}&per_page=5`,
            );
            if (Array.isArray(data) && data.length > 0) {
              for (const commit of data) {
                recordCommit(entry, commit, repo);
              }
              filled += 1;
              break;
            }
          } catch {
            // Continue
          }
        }
      }),
    );
  }
  console.log(`  backfilled ${filled}/${candidates.length} contributors`);
}

export function canonicalizeRepos(repos) {
  return [...repos].sort((a, b) => a.localeCompare(b));
}

export function serializeUsers(users) {
  const serializedUsers = {};
  const sortedKeys = Array.from(users.keys()).sort();
  const typeRank = { pr: 0, commit: 1, issue: 2 };
  for (const key of sortedKeys) {
    const entry = users.get(key);
    const highlights = [...entry.highlights]
      .sort((a, b) => {
        if (typeRank[a.type] !== typeRank[b.type]) {
          return typeRank[a.type] - typeRank[b.type];
        }
        const dateDiff = (b.date || "").localeCompare(a.date || "");
        if (dateDiff !== 0) {
          return dateDiff;
        }
        return (a.url || "").localeCompare(b.url || "");
      })
      .slice(0, MAX_HIGHLIGHTS_PER_USER);

    serializedUsers[key] = {
      login: entry.login,
      avatarUrl: entry.avatarUrl,
      qualified: entry.qualified,
      since: entry.since,
      firstSha: entry.firstSha,
      commits: entry.commits,
      prs: entry.prs,
      issues: entry.issues,
      years: Array.from(entry.years).sort((a, b) => b - a),
      highlights,
    };
  }
  return serializedUsers;
}

export function isSnapshotUnchanged(prev, nextRepos, serializedUsers) {
  if (!prev || !Array.isArray(prev.repos) || !prev.users) {
    return false;
  }
  return (
    JSON.stringify(canonicalizeRepos(prev.repos)) ===
      JSON.stringify(canonicalizeRepos(nextRepos)) &&
    JSON.stringify(prev.users) === JSON.stringify(serializedUsers)
  );
}

async function main() {
  resolvedToken = await loadTokenFromEnvFile();

  console.log(`Syncing all public repositories in ${ORG_NAME}...`);
  if (resolvedToken) {
    console.log("  Using authenticated GitHub token.");
  } else {
    console.log(
      "  Tip: set GITHUB_TOKEN=$(gh auth token) for full org-wide history.",
    );
  }

  const limits = resolvedToken
    ? { commitPages: 20, prPages: 100, issuePages: 100 }
    : { commitPages: 1, prPages: 2, issuePages: 1 };

  const repos = await discoverOrgRepos();
  console.log(`Discovered ${repos.length} public repositories in ${ORG_NAME}.`);

  const users = new Map();
  for (const repoInfo of repos) {
    await syncRepo(repoInfo, users, limits);
  }

  if (resolvedToken) {
    await backfillMissingDetails(users);
  }

  const qualifiedUsers = Array.from(users.values()).filter((u) => u.qualified);
  const totalIssuesFetched = qualifiedUsers.reduce((sum, u) => sum + u.issues, 0);
  console.log(
    `\nQualified IvorySQL contributors discovered across org: ${qualifiedUsers.length} (total valid issues: ${totalIssuesFetched})`,
  );

  // Sanity guard: refuse to overwrite snapshot if token lacked `issues: read`
  // permission (causing all issues across the org to vanish).
  try {
    const prevRaw = await readFile(OUTPUT_PATH, "utf8");
    const prev = JSON.parse(prevRaw);
    const prevUsers = Object.values(prev.users || {});
    const prevQualifiedCount = prevUsers.filter((u) => u.qualified).length;
    const prevIssuesTotal = prevUsers.reduce((sum, u) => sum + (u.issues || 0), 0);

    if (prevIssuesTotal > 0 && totalIssuesFetched === 0) {
      throw new Error(
        `Safety guard triggered: 0 valid issues fetched (previous snapshot had ${prevIssuesTotal}). Ensure GITHUB_TOKEN has "issues: read" permission.`,
      );
    }
    if (
      prevQualifiedCount > 20 &&
      qualifiedUsers.length < Math.floor(prevQualifiedCount * 0.85)
    ) {
      throw new Error(
        `Safety guard triggered: qualified count dropped sharply from ${prevQualifiedCount} to ${qualifiedUsers.length}. Aborting overwrite.`,
      );
    }
  } catch (error) {
    if (error.message.startsWith("Safety guard triggered")) {
      throw error;
    }
    // No previous snapshot yet
  }

  if (!SKIP_AVATARS && qualifiedUsers.length > 0) {
    await mkdir(AVATAR_DIR, { recursive: true });
    console.log(`Caching avatars for ${qualifiedUsers.length} qualified contributors...`);
    let cached = 0;
    const BATCH_SIZE = 10;
    for (let i = 0; i < qualifiedUsers.length; i += BATCH_SIZE) {
      const batch = qualifiedUsers.slice(i, i + BATCH_SIZE);
      await Promise.all(
        batch.map(async (entry) => {
          try {
            const localPath = await cacheAvatar(
              entry.login,
              entry.remoteAvatarUrl,
            );
            if (localPath) {
              entry.avatarUrl = localPath;
              cached += 1;
            }
          } catch {
            // Fallback gracefully
          }
        }),
      );
    }
    console.log(`  cached ${cached}/${qualifiedUsers.length} avatars`);
  }

  const serializedUsers = serializeUsers(users);
  const nextRepos = canonicalizeRepos(repos.map((r) => r.fullName));

  // Preserve fetchedAt when repos and users are unchanged so scheduled CI runs
  // stay clean and only commit/open a PR when contributor data actually changes.
  let existingFetchedAt = null;
  let unchanged = false;
  try {
    const prevRaw = await readFile(OUTPUT_PATH, "utf8");
    const prev = JSON.parse(prevRaw);
    if (isSnapshotUnchanged(prev, nextRepos, serializedUsers)) {
      unchanged = true;
      existingFetchedAt = prev.fetchedAt || null;
    }
  } catch {
    // No existing snapshot or unreadable
  }

  if (unchanged) {
    console.log(
      `\nNo contributor data changes detected (${qualifiedUsers.length} qualified). Snapshot left untouched (fetchedAt: ${existingFetchedAt}).`,
    );
    return;
  }

  const snapshot = {
    fetchedAt: new Date().toISOString(),
    repos: nextRepos,
    users: serializedUsers,
  };

  await writeFile(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(
    `\nWrote ${Object.keys(serializedUsers).length} records (${qualifiedUsers.length} qualified) to ${OUTPUT_PATH}`,
  );
}

function isDirectExecution() {
  if (!process.argv[1]) return false;
  try {
    return (
      realpathSync(process.argv[1]) ===
      realpathSync(fileURLToPath(import.meta.url))
    );
  } catch {
    return resolve(process.argv[1]) === fileURLToPath(import.meta.url);
  }
}

if (isDirectExecution()) {
  main().catch((error) => {
    console.error(`\nFailed to sync contributors: ${error.message}`);
    process.exit(1);
  });
}
