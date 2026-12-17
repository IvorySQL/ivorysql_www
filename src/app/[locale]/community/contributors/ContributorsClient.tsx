"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ExternalLink,
  Eye,
  Search,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import type {
  CardTheme,
  ContributorCardCopy,
} from "@/components/contributors/ContributorCardSvg";
import {
  ContributorDeckStage,
  type SpotlightCopy,
} from "@/components/contributors/ContributorDeckStage";
import { Link } from "@/i18n/navigation";
import {
  formatSerial,
  type Contributor,
  type ContributorRole,
} from "@/lib/contributors";

const PAGE_SIZE = 18;

const toneClasses = [
  "from-blue-600 to-blue-400",
  "from-amber-500 to-amber-300",
  "from-indigo-800 to-blue-600",
  "from-sky-600 to-blue-400",
  "from-blue-700 to-indigo-500",
  "from-amber-600 to-orange-400",
];

function getToneClass(id: string): string {
  const seed = id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return toneClasses[seed % toneClasses.length];
}

function getMonogram(name: string): string {
  const cleaned = name.replace(/^@/, "");
  const parts = cleaned.split(/[\s-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

function DirectoryCard({
  contributor,
  roleLabel,
  onViewInDeck,
  labels,
}: {
  contributor: Contributor;
  roleLabel: string;
  onViewInDeck: () => void;
  labels: {
    viewInDeck: string;
    details: string;
    since: string;
    contributions: string;
  };
}) {
  const toneClass = getToneClass(contributor.id);
  const githubUrl = contributor.github
    ? `https://github.com/${contributor.github}`
    : null;
  const localAvatarUrl = contributor.avatarSrc || null;
  const showGithubAvatar =
    !localAvatarUrl && githubUrl && contributor.avatarMode !== "monogram";
  const avatarSrc = localAvatarUrl
    ? localAvatarUrl
    : showGithubAvatar
      ? `https://github.com/${contributor.github}.png?size=240`
      : null;

  const serial = formatSerial(contributor.serial);
  const recentHighlights = contributor.highlights.slice(0, 2);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-blue-200/50 bg-gradient-to-b from-white to-blue-50/20 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/8 dark:border-slate-800 dark:from-slate-900/90 dark:to-slate-900/50 dark:hover:border-blue-700/70">
      <div>
        <div className="flex items-start gap-3.5">
          <div
            className={`relative flex size-13 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br text-sm font-bold tracking-wide text-white shadow-sm ${toneClass}`}
          >
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt={contributor.name}
                fill
                sizes="52px"
                className="object-cover"
              />
            ) : (
              <span>{getMonogram(contributor.name)}</span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-muted-foreground font-mono text-[11px] font-semibold">
                No. {serial}
              </span>
              {contributor.role !== "Contributor" ? (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                  {roleLabel}
                </span>
              ) : null}
            </div>
            <Link
              href={`/community/contributors/${contributor.slug}`}
              className="text-foreground mt-0.5 block truncate text-sm font-semibold transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              {contributor.name}
            </Link>
            {contributor.github ? (
              <p className="text-muted-foreground truncate text-xs">
                @{contributor.github}
              </p>
            ) : null}
          </div>
        </div>

        {/* Highlights or active years */}
        {recentHighlights.length > 0 ? (
          <ul className="mt-3.5 space-y-1.5 border-t border-blue-100/80 pt-3 dark:border-slate-800">
            {recentHighlights.map((item, idx) => {
              const isInternal = item.url.startsWith("/");
              const content = (
                <>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                    {item.ref}
                  </span>
                  <span className="truncate">{item.title}</span>
                </>
              );
              return (
                <li key={`${item.url}-${idx}`} className="truncate text-xs">
                  {isInternal ? (
                    <Link
                      href={item.url}
                      className="text-muted-foreground inline-flex max-w-full items-center gap-1.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {content}
                    </Link>
                  ) : (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground inline-flex max-w-full items-center gap-1.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {content}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-primary mt-3 text-xs font-semibold">
            {contributor.years.join(" · ")}
          </p>
        )}
      </div>

      {/* Footer meta + quick actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-blue-100/70 pt-3 text-xs dark:border-slate-800">
        <span className="text-muted-foreground font-mono text-[11px]">
          {contributor.stats.total > 0
            ? `${contributor.stats.total} ${labels.contributions}`
            : `${labels.since} ${contributor.since}`}
        </span>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onViewInDeck}
            className="text-muted-foreground inline-flex items-center gap-1 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            <Eye className="size-3.5" />
            {labels.viewInDeck}
          </button>

          <Link
            href={`/community/contributors/${contributor.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-blue-600 transition-colors hover:underline dark:text-blue-400"
          >
            <CreditCard className="size-3.5" />
            {labels.details}
          </Link>

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${contributor.name} on GitHub`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <ExternalLink className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

interface ContributorsClientProps {
  contributors: Contributor[];
  contributorYears: number[];
  contributorRoles: ContributorRole[];
  includedYears: string;
}

export function ContributorsClient({
  contributors: allContributors,
  contributorYears,
  contributorRoles,
  includedYears,
}: ContributorsClientProps) {
  const t = useTranslations("ContributorsPage");
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [activeDeckIndex, setActiveDeckIndex] = useState(0);
  const [page, setPage] = useState(1);

  const deckSectionRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // '/' focuses search, 'Escape' clears search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (event.key === "/" && !isInput) {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        event.key === "Escape" &&
        document.activeElement === searchInputRef.current
      ) {
        setQuery("");
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const cardTheme: CardTheme =
    mounted && resolvedTheme === "dark" ? "dark" : "light";

  const roleLabels = useMemo<Record<ContributorRole, string>>(
    () => ({
      "PMC Member": t("rolePmc"),
      Committer: t("roleCommitter"),
      "Significant Contributor": t("roleSignificantContributor"),
      Contributor: t("roleContributor"),
    }),
    [t],
  );

  const cardCopy: ContributorCardCopy = useMemo(
    () => ({
      sinceLabel: t("cardSince"),
      backTitle: t("cardBackTitle"),
      moreContributions: (count: number) =>
        t("cardMoreContributions", { count }),
      communityFallbackLines: (years: number[]) => [
        t("cardFallbackActiveYears", { years: years.join(" · ") }),
        t("cardFallbackCommunity"),
        t("cardFallbackThankYou"),
      ],
      roleLabels,
      contributionsUnit: t("cardContributionsUnit"),
      activeYearsUnit: t("cardActiveYearsUnit"),
    }),
    [roleLabels, t],
  );

  const spotlightCopy: SpotlightCopy = useMemo(
    () => ({
      previous: t("deckPrevious"),
      next: t("deckNext"),
      flipCard: t("actionFlip"),
      randomPick: t("spotlightRandom"),
      openProfile: t("spotlightOpenProfile"),
      cardHint: t("spotlightCardHint"),
      recentHeading: t("spotlightRecentHeading"),
      noRecentFallback: t("spotlightNoRecent"),
      statCommits: t("statCommits"),
      statPrs: t("statPrs"),
      statIssues: t("statIssues"),
      sinceLabel: t("cardSince"),
    }),
    [t],
  );

  const deferredQuery = query.trim().toLowerCase();

  const roleCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allContributors.length };
    for (const role of contributorRoles) {
      counts[role] = allContributors.filter((c) => c.role === role).length;
    }
    return counts;
  }, [allContributors, contributorRoles]);

  const filteredContributors = useMemo(() => {
    return allContributors.filter((item) => {
      const matchesYear =
        selectedYear === "all" || item.years.includes(Number(selectedYear));
      const matchesRole =
        selectedRole === "all" || item.role === selectedRole;
      const serialStr = formatSerial(item.serial);
      const matchesQuery =
        !deferredQuery ||
        item.name.toLowerCase().includes(deferredQuery) ||
        (item.github && item.github.toLowerCase().includes(deferredQuery)) ||
        (item.searchAliases &&
          item.searchAliases.some((alias) =>
            alias.toLowerCase().includes(deferredQuery),
          )) ||
        serialStr.includes(deferredQuery) ||
        item.role.toLowerCase().includes(deferredQuery);
      return matchesYear && matchesRole && matchesQuery;
    });
  }, [allContributors, deferredQuery, selectedRole, selectedYear]);

  // Reset pagination & deck index when filter result shrinks
  useEffect(() => {
    setPage(1);
    setActiveDeckIndex(0);
  }, [selectedYear, selectedRole, deferredQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredContributors.length / PAGE_SIZE),
  );
  const currentPage = Math.min(page, totalPages);
  const paginatedContributors = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredContributors.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredContributors]);

  const handleViewInDeck = (indexInFiltered: number) => {
    setActiveDeckIndex(indexInFiltered);
    deckSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div className="bg-background">
      {/* Subtle Ivory + Tech Blue ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.07),transparent_26%),radial-gradient(circle_at_left_18%,rgba(245,158,11,0.05),transparent_22%),linear-gradient(180deg,#fdfbf7_0%,#ffffff_24%,#f8fafc_100%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.1),transparent_26%),radial-gradient(circle_at_left_18%,rgba(251,175,66,0.05),transparent_20%),linear-gradient(180deg,#090f1d_0%,#0c1324_24%,#090f1d_100%)]" />

      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        {/* Back Link */}
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1 text-sm transition-colors"
        >
          <ChevronLeft className="size-4" />
          {t("backToHome")}
        </Link>

        {/* Hero */}
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl border border-blue-200/50 bg-gradient-to-b from-[#fdfbf7] to-white p-8 shadow-xl shadow-slate-200/40 md:p-10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/60 dark:shadow-none">
            <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-500/4 to-transparent" />

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                <Users className="size-3.5" />
                {t("badge")}
              </div>
              <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                {t("heading")}
              </h1>
              <p className="text-muted-foreground mt-4 max-w-3xl text-lg leading-relaxed">
                {t("description")}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-white/80 px-3.5 py-2 text-sm dark:border-blue-800/40 dark:bg-slate-800/80">
                  <Users className="size-3.5 text-blue-500" />
                  {t("statContributors", { count: allContributors.length })}
                </span>
                <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-white/80 px-3.5 py-2 text-sm dark:border-blue-800/40 dark:bg-slate-800/80">
                  {t("statYearsIncluded", { years: includedYears })}
                </span>
                <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-50/70 px-3.5 py-2 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                  <CreditCard className="size-3.5" />
                  {t("statCollectorCards")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 3D Collector Spotlight */}
        {filteredContributors.length > 0 ? (
          <div ref={deckSectionRef} className="mx-auto mt-8 max-w-5xl scroll-mt-24">
            <ContributorDeckStage
              contributors={filteredContributors}
              activeIndex={activeDeckIndex}
              onActiveIndexChange={setActiveDeckIndex}
              theme={cardTheme}
              cardCopy={cardCopy}
              spotlightCopy={spotlightCopy}
            />
          </div>
        ) : null}

        {/* Command Bar: Search + Role Pills + Year Pills */}
        <div className="mx-auto mt-8 max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[min(100%,280px)] flex-1">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="text-foreground placeholder:text-muted-foreground w-full rounded-xl border border-blue-200/50 bg-white/90 py-2.5 pr-10 pl-10 text-sm shadow-2xs transition-all focus:border-blue-400/70 focus:ring-4 focus:ring-blue-500/10 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:focus:border-blue-600/60"
                aria-label={t("searchPlaceholder")}
              />
              <kbd className="text-muted-foreground pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] sm:inline dark:border-slate-700 dark:bg-slate-800">
                /
              </kbd>
            </div>

            {/* Role Filters */}
            {contributorRoles.length > 1 ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole("all")}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                    selectedRole === "all"
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                      : "text-muted-foreground border border-zinc-200 bg-white/90 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90"
                  }`}
                >
                  {t("filterAllRoles")} ({roleCounts.all})
                </button>
                {contributorRoles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                      selectedRole === role
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                        : "text-muted-foreground border border-zinc-200 bg-white/90 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90"
                    }`}
                  >
                    {roleLabels[role]} ({roleCounts[role]})
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Year Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                selectedYear === "all"
                  ? "bg-slate-900 text-white dark:bg-blue-500/20 dark:text-blue-300 dark:ring-1 dark:ring-blue-500/40"
                  : "text-muted-foreground border border-zinc-200 bg-white/80 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70"
              }`}
            >
              {t("filterAll")}
            </button>
            {contributorYears.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(String(year))}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedYear === String(year)
                    ? "bg-slate-900 text-white dark:bg-blue-500/20 dark:text-blue-300 dark:ring-1 dark:ring-blue-500/40"
                    : "text-muted-foreground border border-zinc-200 bg-white/80 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Directory Grid */}
        <div className="mx-auto mt-8 max-w-5xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-foreground text-2xl font-semibold">
              {t("gridHeading")}
            </h2>
            <p className="text-muted-foreground text-sm">
              {t("gridCount", { count: filteredContributors.length })}
            </p>
          </div>

          {paginatedContributors.length ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {paginatedContributors.map((contributor, idx) => {
                  const globalFilteredIndex =
                    (currentPage - 1) * PAGE_SIZE + idx;
                  return (
                    <DirectoryCard
                      key={contributor.id}
                      contributor={contributor}
                      roleLabel={roleLabels[contributor.role]}
                      onViewInDeck={() => handleViewInDeck(globalFilteredIndex)}
                      labels={{
                        viewInDeck: t("directoryViewInDeck"),
                        details: t("directoryCardLink"),
                        since: t("cardSince"),
                        contributions: t("directoryContributions"),
                      }}
                    />
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 ? (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="text-foreground inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold transition-colors hover:border-blue-300 hover:text-blue-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <ChevronLeft className="size-3.5" />
                    {t("paginationPrev")}
                  </button>
                  <span className="text-muted-foreground font-mono text-xs">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="text-foreground inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold transition-colors hover:border-blue-300 hover:text-blue-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900"
                  >
                    {t("paginationNext")}
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-blue-300/40 bg-white/80 px-8 py-10 text-center dark:border-blue-700/40 dark:bg-slate-900/60">
              <Users className="text-muted-foreground/50 mb-3 size-8" />
              <p className="text-muted-foreground text-sm">{t("noResults")}</p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mx-auto mt-10 max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-blue-200/30 pt-6 dark:border-slate-800">
            <div className="flex max-w-2xl flex-col gap-2">
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t("ctaWant")}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t("ctaCertificate")}{" "}
                <a
                  href="https://github.com/IvorySQL/community"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  {t("ctaCertificateLink")}
                </a>
              </p>
            </div>
            <Link
              href="/community/contribution-guidelines"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700"
            >
              {t("ctaButton")}
              <ExternalLink className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
