"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  Award,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  CreditCard,
  Download,
  ExternalLink,
  FlipHorizontal2,
  Link2,
  MessageSquareQuote,
  Share2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import type { CardTheme } from "@/components/contributors/ContributorCardSvg";
import { Evangelist3DCard } from "@/components/evangelists/Evangelist3DCard";
import type { EvangelistCardCopy } from "@/components/evangelists/EvangelistCardSvg";
import { Link } from "@/i18n/navigation";
import type { EnrichedEvangelist } from "@/lib/evangelists";
import { exportContributorCardPng } from "@/lib/export-contributor-card";

export function EvangelistDetailClient({
  evangelist,
  rank,
}: {
  evangelist: EnrichedEvangelist;
  rank: number;
}) {
  const t = useTranslations("EvangelistsPage");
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

  const cardCopy: EvangelistCardCopy = useMemo(
    () => ({
      editionLabel: t("cardEdition"),
      tierSeniorLabel: t("tierSenior"),
      tierCommunityLabel: t("tierCommunity"),
      pointsLabel: t("cardPointsLabel"),
      articlesLabel: t("cardArticlesLabel"),
      eventsLabel: t("cardEventsLabel"),
      backTitle: t("contributionsHeading"),
      moreItems: (count: number) => t("cardMoreItems", { count }),
      kindBlog: t("kindBlog"),
      kindEvent: t("kindEvent"),
      kindVideo: t("kindVideo"),
      kindArticle: t("kindArticle"),
      kindCommunity: t("kindCommunity"),
    }),
    [t],
  );

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }, []);

  const handleSavePng = useCallback(async () => {
    if (!frontSvgRef.current || !backSvgRef.current || saving) return;
    setSaving(true);
    try {
      await exportContributorCardPng({
        frontSvg: frontSvgRef.current,
        backSvg: backSvgRef.current,
        filename: `ivorysql-evangelist-2026-${evangelist.id}.png`,
        theme: evangelist.tier === "senior" ? "dark" : cardTheme,
      });
    } catch {
      // Export failed
    } finally {
      setSaving(false);
    }
  }, [cardTheme, evangelist.id, evangelist.tier, saving]);

  const shareOnXUrl = useMemo(() => {
    const tierLabel =
      evangelist.tier === "senior" ? t("tierSenior") : t("tierCommunity");
    const text = t("shareText", { name: evangelist.name, tier: tierLabel });
    const url = `https://www.ivorysql.org/community/evangelists/${evangelist.id}`;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  }, [evangelist.id, evangelist.name, evangelist.tier, t]);

  const isSenior = evangelist.tier === "senior";

  return (
    <div className="bg-background min-h-[75vh]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08),transparent_26%),radial-gradient(circle_at_left_20%,rgba(37,99,235,0.06),transparent_24%),linear-gradient(180deg,#fdfbf6_0%,#ffffff_28%,#f8fafc_100%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(245,199,107,0.1),transparent_28%),radial-gradient(circle_at_left_20%,rgba(59,130,246,0.09),transparent_24%),linear-gradient(180deg,#090f1d_0%,#0c1324_35%,#090f1d_100%)]" />

      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/community/evangelists"
            className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            <ChevronLeft className="size-4" />
            {t("backToEvangelists")}
          </Link>

          {/* Interactive 3D Evangelist Honor Card */}
          <div className="mx-auto max-w-[360px]">
            <Evangelist3DCard
              evangelist={evangelist}
              rank={rank}
              theme={cardTheme}
              copy={cardCopy}
              flipped={flipped}
              onFlipToggle={() => setFlipped((prev) => !prev)}
              frontSvgRef={frontSvgRef}
              backSvgRef={backSvgRef}
            />
          </div>

          {/* Action Bar */}
          <div className="mx-auto mt-7 flex max-w-xl flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-amber-400 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-500 dark:hover:text-amber-300"
            >
              <FlipHorizontal2 className="size-4" />
              {t("actionFlip")}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-amber-400 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-500 dark:hover:text-amber-300"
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
              onClick={handleSavePng}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-amber-600/25 transition-colors hover:bg-amber-700 disabled:opacity-60"
            >
              <Download className="size-4" />
              {saving ? t("actionSaving") : t("actionSavePng")}
            </button>

            <a
              href={shareOnXUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-amber-400 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-500 dark:hover:text-amber-300"
            >
              <Share2 className="size-4" />
              {t("actionShareX")}
            </a>

            {evangelist.interview ? (
              <Link
                href={`/community/evangelists/${evangelist.id}/interview`}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/70 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 shadow-2xs transition-colors hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:bg-amber-500/25"
              >
                <MessageSquareQuote className="size-4" />
                {t("interviewReadFull")}
              </Link>
            ) : null}
          </div>

          {/* Full Profile & Linked Contributions */}
          <div className="mt-12 border-t border-amber-200/50 pt-10 dark:border-slate-800">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-semibold ${
                      isSenior
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                    }`}
                  >
                    <Award className="size-3.5" />
                    {isSenior ? t("tierSenior") : t("tierCommunity")}
                  </span>
                  <span className="font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                    {evangelist.points} {t("pointsUnit")}
                  </span>
                  {evangelist.qualifiedDate ? (
                    <span className="text-muted-foreground text-xs">
                      · {t("qualifiedOn", { date: evangelist.qualifiedDate })}
                    </span>
                  ) : null}
                </div>
                <h1 className="text-foreground mt-2 text-3xl font-bold tracking-tight">
                  {evangelist.name}
                </h1>
                {evangelist.title ? (
                  <p className="text-muted-foreground mt-1 text-sm">
                    {evangelist.title}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {evangelist.contributorSlug ? (
                  <Link
                    href={`/community/contributors/${evangelist.contributorSlug}`}
                    className="text-foreground inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <CreditCard className="size-4 text-blue-600 dark:text-blue-400" />
                    {t("viewContributorCard")}
                  </Link>
                ) : null}
                {evangelist.github ? (
                  <a
                    href={`https://github.com/${evangelist.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900"
                  >
                    @{evangelist.github}
                    <ExternalLink className="size-3.5" />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Linked Blog Articles */}
            {evangelist.blogs.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-foreground flex items-center gap-2 text-lg font-semibold">
                  <BookOpen className="size-4 text-blue-600 dark:text-blue-400" />
                  {t("contentBlogs")} ({evangelist.blogs.length})
                </h2>
                <ul className="mt-3 divide-y divide-blue-100 rounded-2xl border border-blue-200/50 bg-white/85 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
                  {evangelist.blogs.map((blog) => (
                    <li key={blog.slug}>
                      <Link
                        href={blog.path}
                        className="group flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-blue-50/50 dark:hover:bg-slate-800/60"
                      >
                        <span className="text-foreground text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {blog.title}
                        </span>
                        <span className="text-muted-foreground font-mono text-xs">
                          {blog.date}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Linked Community Events */}
            {evangelist.events.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-foreground flex items-center gap-2 text-lg font-semibold">
                  <Calendar className="size-4 text-emerald-600 dark:text-emerald-400" />
                  {t("contentEvents")} ({evangelist.events.length})
                </h2>
                <ul className="mt-3 divide-y divide-blue-100 rounded-2xl border border-blue-200/50 bg-white/85 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
                  {evangelist.events.map((event) => (
                    <li key={event.slug}>
                      <Link
                        href={event.path}
                        className="group flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-blue-50/50 dark:hover:bg-slate-800/60"
                      >
                        <span className="text-foreground text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {event.title}
                        </span>
                        <span className="text-muted-foreground font-mono text-xs">
                          {event.date}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* External Videos / Columns / Community */}
            {evangelist.externalContributions.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-foreground text-lg font-semibold">
                  {t("contentOther")} ({evangelist.externalContributions.length})
                </h2>
                <ul className="mt-3 divide-y divide-blue-100 rounded-2xl border border-blue-200/50 bg-white/85 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
                  {evangelist.externalContributions.map((item, idx) => (
                    <li key={`${item.title}-${idx}`}>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-blue-50/50 dark:hover:bg-slate-800/60"
                        >
                          <span className="text-foreground text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {item.title}
                          </span>
                          <span className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-xs">
                            {item.date}
                            <ExternalLink className="size-3.5 opacity-60 group-hover:opacity-100" />
                          </span>
                        </a>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                          <span className="text-foreground text-sm font-medium">
                            {item.title}
                          </span>
                          {item.date ? (
                            <span className="text-muted-foreground font-mono text-xs">
                              {item.date}
                            </span>
                          ) : null}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
