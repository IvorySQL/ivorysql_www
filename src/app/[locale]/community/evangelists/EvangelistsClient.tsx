"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";

import {
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CreditCard,
  ExternalLink,
  Eye,
  Megaphone,
  MessageSquareQuote,
  Search,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import type { CardTheme } from "@/components/contributors/ContributorCardSvg";
import type { EvangelistCardCopy } from "@/components/evangelists/EvangelistCardSvg";
import { EvangelistSpotlight } from "@/components/evangelists/EvangelistSpotlight";
import { Link } from "@/i18n/navigation";
import type { EnrichedEvangelist } from "@/lib/evangelists";

type ContributionItem = {
  id: string;
  kind: "blog" | "event" | "video" | "article" | "community";
  title: string;
  date?: string;
  href?: string;
  isInternal: boolean;
  meta?: string;
};

const TONE_CLASSES = [
  "from-blue-600 to-blue-400",
  "from-amber-500 to-orange-400",
  "from-indigo-700 to-blue-500",
  "from-sky-600 to-cyan-500",
  "from-violet-600 to-indigo-500",
];

function getTone(id: string): string {
  const hash = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return TONE_CLASSES[hash % TONE_CLASSES.length];
}

function getInitials(name: string): string {
  const trimmed = name.trim();
  if (/[\u4e00-\u9fa5]/.test(trimmed)) {
    return trimmed.slice(-2);
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase();
}

function collectContributions(evangelist: EnrichedEvangelist): ContributionItem[] {
  const items: ContributionItem[] = [];

  for (const blog of evangelist.blogs) {
    items.push({
      id: `blog-${blog.slug}`,
      kind: "blog",
      title: blog.title,
      date: blog.date,
      href: blog.path,
      isInternal: true,
    });
  }

  for (const event of evangelist.events) {
    items.push({
      id: `event-${event.slug}`,
      kind: "event",
      title: event.title,
      date: event.date,
      href: event.path,
      isInternal: true,
      meta: event.type,
    });
  }

  evangelist.externalContributions.forEach((ext, idx) => {
    items.push({
      id: `ext-${idx}`,
      kind:
        ext.type === "video"
          ? "video"
          : ext.type === "event"
            ? "event"
            : ext.type === "article"
              ? "article"
              : "community",
      title: ext.title,
      date: ext.date,
      href: ext.url,
      isInternal: false,
      meta: ext.platform,
    });
  });

  return items;
}

function EvangelistCard({
  evangelist,
  onPreview3D,
  featured = false,
}: {
  evangelist: EnrichedEvangelist;
  onPreview3D: () => void;
  featured?: boolean;
}) {
  const t = useTranslations("EvangelistsPage");
  const [expanded, setExpanded] = useState(false);

  const items = useMemo(() => collectContributions(evangelist), [evangelist]);
  const defaultLimit = featured ? 5 : 4;
  const visibleItems = expanded ? items : items.slice(0, defaultLimit);
  const hiddenCount = Math.max(0, items.length - defaultLimit);

  const isSenior = evangelist.tier === "senior";
  const tone = getTone(evangelist.id);

  const kindBadge = (kind: ContributionItem["kind"]) => {
    switch (kind) {
      case "blog":
        return {
          label: t("kindBlog"),
          cls: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
        };
      case "event":
        return {
          label: t("kindEvent"),
          cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
        };
      case "video":
        return {
          label: t("kindVideo"),
          cls: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
        };
      case "article":
        return {
          label: t("kindArticle"),
          cls: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
        };
      default:
        return {
          label: t("kindCommunity"),
          cls: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
        };
    }
  };

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:shadow-lg ${
        isSenior
          ? "border-amber-300/70 bg-gradient-to-b from-[#fffdf7] via-white to-amber-50/30 shadow-md shadow-amber-500/8 dark:border-amber-500/35 dark:from-slate-900 dark:via-slate-900/95 dark:to-amber-950/20"
          : "border-blue-200/60 bg-gradient-to-b from-white to-blue-50/20 shadow-xs hover:border-blue-300 dark:border-slate-800 dark:from-slate-900/90 dark:to-slate-900/50 dark:hover:border-blue-700/60"
      }`}
    >
      <div>
        {/* Header: Avatar + Name + Tier + Points */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <div
              className={`relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-sm font-bold text-white shadow-sm ${
                isSenior ? "ring-2 ring-amber-400/70 ring-offset-2 dark:ring-offset-slate-900" : ""
              } ${tone}`}
            >
              {evangelist.avatarSrc ? (
                <Image
                  src={evangelist.avatarSrc}
                  alt={evangelist.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              ) : (
                <span>{getInitials(evangelist.name)}</span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-foreground truncate text-lg font-bold tracking-tight">
                  {evangelist.name}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isSenior
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                      : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                  }`}
                >
                  <Award className="size-3" />
                  {isSenior ? t("tierSenior") : t("tierCommunity")}
                </span>
              </div>

              {evangelist.title ? (
                <p className="text-muted-foreground mt-0.5 truncate text-xs">
                  {evangelist.title}
                </p>
              ) : null}

              <div className="text-muted-foreground mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                {evangelist.qualifiedDate ? (
                  <span>
                    {t("qualifiedOn", { date: evangelist.qualifiedDate })}
                  </span>
                ) : null}
                {evangelist.blogs.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400">
                    <BookOpen className="size-3" />
                    {t("countBlogs", { count: evangelist.blogs.length })}
                  </span>
                ) : null}
                {evangelist.events.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Calendar className="size-3" />
                    {t("countEvents", { count: evangelist.events.length })}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {/* Points pill */}
          <div className="shrink-0 text-right">
            <span
              className={`inline-block rounded-xl px-2.5 py-1 font-mono text-sm font-bold ${
                isSenior
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : "bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
              }`}
            >
              {evangelist.points} {t("pointsUnit")}
            </span>
          </div>
        </div>

        {/* Linked Contributions List */}
        {visibleItems.length > 0 ? (
          <div className="mt-5 border-t border-blue-100/80 pt-4 dark:border-slate-800">
            <p className="text-muted-foreground mb-2.5 text-[11px] font-semibold tracking-wider uppercase">
              {t("contributionsHeading")}
            </p>
            <ul className="space-y-2">
              {visibleItems.map((item) => {
                const badge = kindBadge(item.kind);
                const innerContent = (
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 items-start gap-2">
                      <span
                        className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-foreground line-clamp-2 text-xs leading-relaxed font-medium group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400">
                        {item.title}
                      </span>
                    </div>
                    <div className="text-muted-foreground flex shrink-0 items-center gap-1.5 font-mono text-[10px]">
                      {item.date ? (
                        <span className="hidden sm:inline">{item.date}</span>
                      ) : null}
                      {item.href ? (
                        <ExternalLink className="size-3 opacity-50 transition-opacity group-hover/item:opacity-100" />
                      ) : null}
                    </div>
                  </div>
                );

                return (
                  <li key={item.id}>
                    {item.href && item.isInternal ? (
                      <Link
                        href={item.href}
                        className="group/item block rounded-xl border border-transparent px-2.5 py-2 transition-colors hover:border-blue-200/70 hover:bg-blue-50/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60"
                      >
                        {innerContent}
                      </Link>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/item block rounded-xl border border-transparent px-2.5 py-2 transition-colors hover:border-blue-200/70 hover:bg-blue-50/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60"
                      >
                        {innerContent}
                      </a>
                    ) : (
                      <div className="block rounded-xl px-2.5 py-2">
                        {innerContent}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {hiddenCount > 0 ? (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-2.5 inline-flex items-center gap-1 px-2.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                {expanded ? (
                  <>
                    <ChevronUp className="size-3.5" />
                    {t("showLess")}
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-3.5" />
                    {t("showAllContributions", { count: items.length })}
                  </>
                )}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Card Footer Links */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100/70 pt-3 text-xs dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPreview3D}
            className="inline-flex items-center gap-1 font-semibold text-amber-700 transition-colors hover:underline dark:text-amber-300"
          >
            <Eye className="size-3.5" />
            {t("preview3DCard")}
          </button>
          <Link
            href={`/community/evangelists/${evangelist.id}`}
            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            <Award className="size-3.5" />
            {t("cardDetailLink")}
          </Link>
          {evangelist.interview ? (
            <Link
              href={`/community/evangelists/${evangelist.id}/interview`}
              className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-semibold text-amber-800 transition-colors hover:bg-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25"
            >
              <MessageSquareQuote className="size-3.5" />
              {t("interviewLink")}
            </Link>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          {evangelist.contributorSlug ? (
            <Link
              href={`/community/contributors/${evangelist.contributorSlug}`}
              className="text-muted-foreground inline-flex items-center gap-1 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              <CreditCard className="size-3.5" />
              {t("viewContributorCard")}
            </Link>
          ) : null}
          {evangelist.github ? (
            <a
              href={`https://github.com/${evangelist.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground inline-flex items-center gap-1 font-mono hover:text-foreground"
            >
              @{evangelist.github}
              <ExternalLink className="size-3" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

interface EvangelistsClientProps {
  evangelists: EnrichedEvangelist[];
  summary: {
    total: number;
    seniorCount: number;
    communityCount: number;
    linkedBlogsCount: number;
    linkedEventsCount: number;
  };
  programNewsPath: string;
  applyUrl: string;
}

export function EvangelistsClient({
  evangelists,
  summary,
  programNewsPath,
  applyUrl,
}: EvangelistsClientProps) {
  const t = useTranslations("EvangelistsPage");
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tierFilter, setTierFilter] = useState<"all" | "senior" | "community">(
    "all",
  );
  const [contentFilter, setContentFilter] = useState<
    "all" | "blog" | "event" | "other"
  >("all");
  const [query, setQuery] = useState("");
  const spotlightRef = useRef<HTMLDivElement>(null);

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

  const handlePreview3D = (evangelistId: string) => {
    const idx = evangelists.findIndex((e) => e.id === evangelistId);
    if (idx !== -1) {
      setActiveIndex(idx);
      spotlightRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEvangelists = useMemo(() => {
    return evangelists.filter((item) => {
      if (tierFilter !== "all" && item.tier !== tierFilter) return false;

      if (contentFilter === "blog" && item.blogs.length === 0) return false;
      if (contentFilter === "event" && item.events.length === 0) return false;
      if (
        contentFilter === "other" &&
        item.externalContributions.length === 0
      ) {
        return false;
      }

      if (!normalizedQuery) return true;

      const haystack = [
        item.name,
        item.nameZh,
        item.nameEn,
        item.title || "",
        item.github || "",
        ...item.blogs.map((b) => b.title),
        ...item.events.map((e) => e.title),
        ...item.externalContributions.map((c) => c.title),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [contentFilter, evangelists, normalizedQuery, tierFilter]);

  return (
    <div className="bg-background">
      {/* Subtle Ivory + Cobalt ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.07),transparent_26%),radial-gradient(circle_at_left_20%,rgba(245,158,11,0.06),transparent_22%),linear-gradient(180deg,#fdfbf7_0%,#ffffff_24%,#f8fafc_100%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.1),transparent_28%),radial-gradient(circle_at_left_20%,rgba(251,175,66,0.06),transparent_22%),linear-gradient(180deg,#090f1d_0%,#0c1324_24%,#090f1d_100%)]" />

      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1 text-sm transition-colors"
        >
          <ChevronLeft className="size-4" />
          {t("backToHome")}
        </Link>

        {/* Hero Section */}
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl border border-blue-200/60 bg-gradient-to-b from-[#fdfbf6] to-white p-8 shadow-xl shadow-slate-200/40 md:p-10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/60 dark:shadow-none">
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-amber-400/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                <Megaphone className="size-3.5" />
                {t("badge")}
              </div>

              <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
                {t("heading")}
              </h1>

              <p className="text-muted-foreground mt-4 max-w-3xl text-lg leading-relaxed">
                {t("description")}
              </p>

              {/* Summary Stats */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="text-foreground inline-flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-white/90 px-3.5 py-2 text-sm font-medium dark:border-slate-700 dark:bg-slate-800/80">
                  <Users className="size-3.5 text-blue-600 dark:text-blue-400" />
                  {t("statTotal", { count: summary.total })}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50/90 px-3.5 py-2 text-sm font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                  <Award className="size-3.5" />
                  {t("statSenior", { count: summary.seniorCount })}
                </span>
                <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-white/90 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800/80">
                  <BookOpen className="size-3.5 text-blue-500" />
                  {t("statBlogs", { count: summary.linkedBlogsCount })}
                </span>
                <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-white/90 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800/80">
                  <Calendar className="size-3.5 text-emerald-500" />
                  {t("statEvents", { count: summary.linkedEventsCount })}
                </span>
              </div>

              {/* Hero Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700"
                >
                  <Sparkles className="size-4" />
                  {t("ctaApply")}
                  <ExternalLink className="size-3.5" />
                </a>

                <Link
                  href={programNewsPath}
                  className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
                >
                  <BookOpen className="size-4" />
                  {t("ctaProgramRules")}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 3D Evangelist Honor Card Spotlight */}
        {evangelists.length > 0 ? (
          <div ref={spotlightRef} className="mx-auto mt-8 max-w-5xl scroll-mt-24">
            <EvangelistSpotlight
              evangelists={evangelists}
              activeIndex={activeIndex}
              onActiveIndexChange={setActiveIndex}
              theme={cardTheme}
              cardCopy={cardCopy}
            />
          </div>
        ) : null}

        {/* Unified Evangelists Roster with Filters */}
        <section className="mx-auto mt-10 max-w-5xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-foreground text-2xl font-semibold">
                {t("directoryHeading")}
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("directorySubtitle")}
              </p>
            </div>
            <span className="text-muted-foreground text-sm">
              {t("showingCount", { count: filteredEvangelists.length })}
            </span>
          </div>

          {/* Search & Filters */}
          <div className="mb-6 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[min(100%,280px)] flex-1">
                <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  aria-label={t("searchPlaceholder")}
                  className="text-foreground placeholder:text-muted-foreground w-full rounded-xl border border-blue-200/60 bg-white/90 py-2.5 pr-4 pl-10 text-sm shadow-2xs transition-all focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: "all", label: `${t("filterAll")} (${summary.total})` },
                    {
                      key: "senior",
                      label: `${t("tierSenior")} (${summary.seniorCount})`,
                    },
                    {
                      key: "community",
                      label: `${t("tierCommunity")} (${summary.communityCount})`,
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setTierFilter(opt.key)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                      tierFilter === opt.key
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                        : "text-muted-foreground border border-zinc-200 bg-white/90 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/90"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: "all", label: t("contentAll"), icon: null },
                  { key: "blog", label: t("contentBlogs"), icon: BookOpen },
                  { key: "event", label: t("contentEvents"), icon: Calendar },
                  { key: "other", label: t("contentOther"), icon: Video },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setContentFilter(opt.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      contentFilter === opt.key
                        ? "bg-slate-900 text-white dark:bg-blue-500/20 dark:text-blue-300 dark:ring-1 dark:ring-blue-500/40"
                        : "text-muted-foreground border border-zinc-200 bg-white/80 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70"
                    }`}
                  >
                    {Icon ? <Icon className="size-3" /> : null}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directory Grid */}
          {filteredEvangelists.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredEvangelists.map((evangelist) => (
                <EvangelistCard
                  key={evangelist.id}
                  evangelist={evangelist}
                  onPreview3D={() => handlePreview3D(evangelist.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-blue-300/40 bg-white/80 px-8 py-12 text-center dark:border-slate-700 dark:bg-slate-900/60">
              <Megaphone className="text-muted-foreground/50 mb-3 size-8" />
              <p className="text-muted-foreground text-sm">{t("noResults")}</p>
            </div>
          )}
        </section>

        {/* Program Tiers & Join CTA */}
        <section className="mx-auto mt-14 max-w-5xl">
          <div className="rounded-3xl border border-blue-200/50 bg-gradient-to-br from-blue-50/60 via-white to-amber-50/40 p-7 md:p-9 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900/90 dark:to-amber-950/15">
            <h2 className="text-foreground text-xl font-semibold md:text-2xl">
              {t("joinHeading")}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
              {t("joinDescription")}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-blue-200/60 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {t("tierCommunity")}
                  </span>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                    ≥ 100 {t("pointsUnit")}
                  </span>
                </div>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  {t("tierCommunityDesc")}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-300/70 bg-white/90 p-5 dark:border-amber-500/30 dark:bg-slate-900/80">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-amber-800 dark:text-amber-300">
                    {t("tierSenior")}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                    ≥ 300 {t("pointsUnit")}
                  </span>
                </div>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  {t("tierSeniorDesc")}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={programNewsPath}
                className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                {t("ctaProgramRules")} →
              </Link>
            </div>
          </div>

          {/* 2027 Program Recruitment CTA */}
          <div className="mt-6 rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50/70 via-white to-blue-50/50 p-7 shadow-sm md:p-9 dark:border-amber-500/35 dark:from-amber-950/25 dark:via-slate-900/95 dark:to-slate-900">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
              <Sparkles className="size-3.5" />
              {t("join2027Badge")}
            </div>

            <h2 className="text-foreground mt-3 text-xl font-semibold md:text-2xl">
              {t("join2027Heading")}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
              {t("join2027Description")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700"
              >
                {t("ctaApply2027")}
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
