"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  Check,
  ChevronLeft,
  Download,
  ExternalLink,
  FlipHorizontal2,
  GitCommitHorizontal,
  GitPullRequest,
  CircleDot,
  Link2,
  Share2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { Contributor3DCard } from "@/components/contributors/Contributor3DCard";
import type {
  CardTheme,
  ContributorCardCopy,
} from "@/components/contributors/ContributorCardSvg";
import { Link } from "@/i18n/navigation";
import { formatSerial, type Contributor } from "@/lib/contributors";
import { exportContributorCardPng } from "@/lib/export-contributor-card";

export function ContributorDetailClient({
  contributor,
}: {
  contributor: Contributor;
}) {
  const t = useTranslations("ContributorsPage");
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  const frontSvgRef = useRef<SVGSVGElement>(null);
  const backSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cardTheme: CardTheme =
    mounted && resolvedTheme === "dark" ? "dark" : "light";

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
      roleLabels: {
        "PMC Member": t("rolePmc"),
        Committer: t("roleCommitter"),
        "Significant Contributor": t("roleSignificantContributor"),
        Contributor: t("roleContributor"),
      },
      contributionsUnit: t("cardContributionsUnit"),
      activeYearsUnit: t("cardActiveYearsUnit"),
    }),
    [t],
  );

  const serial = formatSerial(contributor.serial);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }, []);

  const handleSaveImage = useCallback(async () => {
    if (!frontSvgRef.current || !backSvgRef.current || saving) return;
    setSaving(true);
    try {
      await exportContributorCardPng({
        frontSvg: frontSvgRef.current,
        backSvg: backSvgRef.current,
        filename: `ivorysql-${contributor.slug}.png`,
        theme: cardTheme,
      });
    } catch {
      // Export failed silently if browser blocks canvas serialization
    } finally {
      setSaving(false);
    }
  }, [cardTheme, contributor.slug, saving]);

  const shareOnXUrl = useMemo(() => {
    const shareText = t("shareText", {
      name: contributor.name,
      serial,
    });
    const canonical = `https://www.ivorysql.org/community/contributors/${contributor.slug}`;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(canonical)}`;
  }, [contributor.name, contributor.slug, serial, t]);

  const githubUrl = contributor.github
    ? `https://github.com/${contributor.github}`
    : null;

  return (
    <div className="bg-background min-h-[75vh]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.07),transparent_26%),radial-gradient(circle_at_left_20%,rgba(245,158,11,0.06),transparent_24%),linear-gradient(180deg,#fdfbf7_0%,#ffffff_28%,#f8fafc_100%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_28%),radial-gradient(circle_at_left_20%,rgba(251,175,66,0.06),transparent_22%),linear-gradient(180deg,#090f1d_0%,#0c1324_35%,#090f1d_100%)]" />

      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/community/contributors"
            className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            <ChevronLeft className="size-4" />
            {t("backToContributors")}
          </Link>

          {/* Interactive 3D Collector Card Showcase */}
          <div className="mx-auto max-w-[360px]">
            <Contributor3DCard
              contributor={contributor}
              theme={cardTheme}
              copy={cardCopy}
              flipped={flipped}
              onFlipToggle={() => setFlipped((prev) => !prev)}
              frontSvgRef={frontSvgRef}
              backSvgRef={backSvgRef}
            />
          </div>

          {/* Card Action Bar */}
          <div className="mx-auto mt-7 flex max-w-xl flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
              >
                <FlipHorizontal2 className="size-4" />
                {t("actionFlip")}
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
              >
                {copied ? (
                  <Check className="size-4 text-emerald-500" />
                ) : (
                  <Link2 className="size-4" />
                )}
                {copied ? t("actionCopied") : t("actionCopyLink")}
              </button>

              <button
                type="button"
                onClick={handleSaveImage}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700 disabled:opacity-60"
              >
                <Download className="size-4" />
                {saving ? t("actionSaving") : t("actionSaveImage")}
              </button>

              <a
                href={shareOnXUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
              >
                <Share2 className="size-4" />
                {t("actionShareX")}
              </a>
          </div>

          {/* Contributor Summary & Timeline */}
          <div className="mt-12 border-t border-blue-200/40 pt-10 dark:border-slate-800">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-muted-foreground font-mono text-xs font-semibold tracking-wider uppercase">
                    No. {serial}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      contributor.role !== "Contributor"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                    }`}
                  >
                    {cardCopy.roleLabels[contributor.role]}
                  </span>
                </div>
                <h1 className="text-foreground mt-2 text-3xl font-bold tracking-tight">
                  {contributor.name}
                </h1>
                <p className="text-muted-foreground mt-1 text-sm">
                  {t("cardSince")} {contributor.since} ·{" "}
                  {t("activeYearsLabel", {
                    years: contributor.years.join(" · "),
                  })}
                </p>
              </div>

              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
                >
                  GitHub (@{contributor.github})
                  <ExternalLink className="size-3.5" />
                </a>
              ) : null}
            </div>

            {/* Stats breakdown */}
            {contributor.stats.total > 0 ? (
              <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg">
                <div className="rounded-2xl border border-blue-200/50 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
                    <GitCommitHorizontal className="size-3.5 text-blue-600 dark:text-blue-400" />
                    {t("statCommits")}
                  </div>
                  <p className="text-foreground mt-1 font-mono text-2xl font-bold">
                    {contributor.stats.commits}
                  </p>
                </div>
                <div className="rounded-2xl border border-blue-200/50 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
                    <GitPullRequest className="size-3.5 text-blue-600 dark:text-blue-400" />
                    {t("statPrs")}
                  </div>
                  <p className="text-foreground mt-1 font-mono text-2xl font-bold">
                    {contributor.stats.prs}
                  </p>
                </div>
                <div className="rounded-2xl border border-blue-200/50 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
                    <CircleDot className="size-3.5 text-amber-600 dark:text-amber-400" />
                    {t("statIssues")}
                  </div>
                  <p className="text-foreground mt-1 font-mono text-2xl font-bold">
                    {contributor.stats.issues}
                  </p>
                </div>
              </div>
            ) : null}

            {/* Contribution Highlights */}
            <div className="mt-8">
              <h2 className="text-foreground text-lg font-semibold">
                {t("detailHighlightsHeading")}
              </h2>

              {contributor.highlights.length > 0 ? (
                <ul className="mt-4 divide-y divide-blue-100 rounded-2xl border border-blue-200/50 bg-white/80 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
                  {contributor.highlights.map((item, idx) => {
                    const isInternal = item.url.startsWith("/");
                    const badgeText =
                      item.type === "blog" || item.type === "event"
                        ? item.ref
                        : `${item.type.toUpperCase()} ${item.ref}`;
                    const inner = (
                      <>
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="shrink-0 rounded-md bg-blue-100/80 px-2 py-0.5 font-mono text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                            {badgeText}
                          </span>
                          <span className="text-foreground truncate text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {item.title}
                          </span>
                        </div>
                        <div className="text-muted-foreground flex shrink-0 items-center gap-2 font-mono text-xs">
                          {item.date ? <span>{item.date}</span> : null}
                          <ExternalLink className="size-3.5 opacity-60 group-hover:opacity-100" />
                        </div>
                      </>
                    );
                    return (
                      <li key={`${item.url}-${idx}`}>
                        {isInternal ? (
                          <Link
                            href={item.url}
                            className="group flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-blue-50/50 dark:hover:bg-slate-800/60"
                          >
                            {inner}
                          </Link>
                        ) : (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-blue-50/50 dark:hover:bg-slate-800/60"
                          >
                            {inner}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="mt-4 rounded-2xl border border-blue-200/50 bg-white/80 p-5 text-sm text-muted-foreground dark:border-slate-800 dark:bg-slate-900/60">
                  <p>{t("detailNoSyncedActivity", { name: contributor.name })}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
