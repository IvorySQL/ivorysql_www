"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FlipHorizontal2,
  GitCommitHorizontal,
  GitPullRequest,
  CircleDot,
  Sparkles,
} from "lucide-react";

import { Contributor3DCard } from "./Contributor3DCard";
import type { CardTheme, ContributorCardCopy } from "./ContributorCardSvg";

import { Link } from "@/i18n/navigation";
import { formatSerial, type Contributor } from "@/lib/contributors";

export interface SpotlightCopy {
  previous: string;
  next: string;
  flipCard: string;
  randomPick: string;
  openProfile: string;
  cardHint: string;
  recentHeading: string;
  noRecentFallback: string;
  statCommits: string;
  statPrs: string;
  statIssues: string;
  sinceLabel: string;
}

interface ContributorDeckStageProps {
  contributors: Contributor[];
  activeIndex: number;
  onActiveIndexChange: (nextIndex: number) => void;
  theme: CardTheme;
  cardCopy: ContributorCardCopy;
  spotlightCopy: SpotlightCopy;
}

function getMonogram(name: string): string {
  const cleaned = name.replace(/^@/, "").trim();
  const parts = cleaned.split(/[\s-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase() || "IV";
}

export function ContributorDeckStage({
  contributors,
  activeIndex,
  onActiveIndexChange,
  theme,
  cardCopy,
  spotlightCopy,
}: ContributorDeckStageProps) {
  const [flipped, setFlipped] = useState(false);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const activeChipRef = useRef<HTMLButtonElement>(null);
  const dragStartX = useRef<number | null>(null);

  const count = contributors.length;
  const safeIndex = count > 0 ? Math.min(Math.max(0, activeIndex), count - 1) : 0;
  const activeContributor = contributors[safeIndex];

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      const wrapped = ((next % count) + count) % count;
      setFlipped(false);
      onActiveIndexChange(wrapped);
    },
    [count, onActiveIndexChange],
  );

  const pickRandom = useCallback(() => {
    if (count <= 1) return;
    let next = safeIndex;
    while (next === safeIndex) {
      next = Math.floor(Math.random() * count);
    }
    setFlipped(false);
    onActiveIndexChange(next);
  }, [count, onActiveIndexChange, safeIndex]);

  // Auto-center active contributor in the bottom filmstrip
  useEffect(() => {
    activeChipRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [safeIndex]);

  // Keyboard shortcuts (ignored when typing in an input)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(safeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(safeIndex + 1);
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        setFlipped((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, safeIndex]);

  if (!activeContributor) return null;

  const serial = formatSerial(activeContributor.serial);
  const githubUrl = activeContributor.github
    ? `https://github.com/${activeContributor.github}`
    : null;
  const recentHighlights = activeContributor.highlights.slice(0, 3);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-blue-200/60 bg-gradient-to-br from-[#fdfbf6] via-white to-blue-50/50 p-5 shadow-xl shadow-blue-950/5 sm:p-7 md:p-8 dark:border-slate-800 dark:from-[#0b1222] dark:via-[#0d1629] dark:to-[#08101f] dark:shadow-none">
      {/* Main Two-Column Spotlight Layout */}
      <div className="grid items-center gap-8 lg:grid-cols-[340px_1fr] lg:gap-10">
        {/* Left: Portrait 3D Collector Card */}
        <div
          className="mx-auto w-full max-w-[315px] sm:max-w-[330px]"
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartX.current === null) return;
            const delta = e.clientX - dragStartX.current;
            dragStartX.current = null;
            if (Math.abs(delta) > 52) {
              goTo(safeIndex + (delta < 0 ? 1 : -1));
            }
          }}
        >
          <div key={activeContributor.id} className="ivory-spotlight-enter">
            <Contributor3DCard
              contributor={activeContributor}
              theme={theme}
              copy={cardCopy}
              flipped={flipped}
              onFlipToggle={() => setFlipped((prev) => !prev)}
            />
          </div>
          <p className="text-muted-foreground mt-4 text-center text-xs">
            {spotlightCopy.cardHint}
          </p>
        </div>

        {/* Right: Live Contributor Dossier */}
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            {/* Top Meta + Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-600/10 px-3 py-1 font-mono text-xs font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  #{serial}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    activeContributor.role !== "Contributor"
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                      : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {cardCopy.roleLabels[activeContributor.role]}
                </span>
                <span className="text-muted-foreground font-mono text-xs">
                  {safeIndex + 1} / {count}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goTo(safeIndex - 1)}
                  aria-label={spotlightCopy.previous}
                  className="text-foreground inline-flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(safeIndex + 1)}
                  aria-label={spotlightCopy.next}
                  className="text-foreground inline-flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
                >
                  <ChevronRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={pickRandom}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50/90 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
                >
                  <Sparkles className="size-3.5" />
                  {spotlightCopy.randomPick}
                </button>
              </div>
            </div>

            {/* Name & Handle */}
            <div className="mt-4">
              <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
                {activeContributor.name}
              </h2>
              <div className="text-muted-foreground mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                {githubUrl ? (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-blue-600 hover:underline dark:text-blue-400"
                  >
                    @{activeContributor.github}
                    <ExternalLink className="size-3" />
                  </a>
                ) : null}
                <span>
                  {spotlightCopy.sinceLabel} {activeContributor.since}
                </span>
                <span className="font-mono text-xs">
                  {activeContributor.years.join(" · ")}
                </span>
              </div>
            </div>

            {/* Stats Row */}
            {activeContributor.stats.total > 0 ? (
              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:max-w-md">
                <div className="rounded-xl border border-blue-200/50 bg-white/85 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-muted-foreground flex items-center gap-1 text-[11px] font-medium">
                    <GitCommitHorizontal className="size-3.5 text-blue-600 dark:text-blue-400" />
                    {spotlightCopy.statCommits}
                  </div>
                  <p className="text-foreground mt-0.5 font-mono text-lg font-bold">
                    {activeContributor.stats.commits}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-200/50 bg-white/85 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-muted-foreground flex items-center gap-1 text-[11px] font-medium">
                    <GitPullRequest className="size-3.5 text-blue-600 dark:text-blue-400" />
                    {spotlightCopy.statPrs}
                  </div>
                  <p className="text-foreground mt-0.5 font-mono text-lg font-bold">
                    {activeContributor.stats.prs}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-200/50 bg-white/85 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-muted-foreground flex items-center gap-1 text-[11px] font-medium">
                    <CircleDot className="size-3.5 text-amber-600 dark:text-amber-400" />
                    {spotlightCopy.statIssues}
                  </div>
                  <p className="text-foreground mt-0.5 font-mono text-lg font-bold">
                    {activeContributor.stats.issues}
                  </p>
                </div>
              </div>
            ) : null}

            {/* Recent Clickable Contributions */}
            <div className="mt-5">
              <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
                {spotlightCopy.recentHeading}
              </p>
              {recentHighlights.length > 0 ? (
                <ul className="mt-2.5 space-y-2">
                  {recentHighlights.map((item, idx) => {
                    const isInternal = item.url.startsWith("/");
                    const inner = (
                      <>
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 rounded-md bg-blue-600/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                            {item.ref}
                          </span>
                          <span className="text-foreground truncate font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {item.title}
                          </span>
                        </div>
                        <ExternalLink className="text-muted-foreground size-3.5 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
                      </>
                    );
                    return (
                      <li key={`${item.url}-${idx}`}>
                        {isInternal ? (
                          <Link
                            href={item.url}
                            className="group flex items-center justify-between gap-3 rounded-xl border border-blue-100/80 bg-white/75 px-3.5 py-2.5 text-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-700/60"
                          >
                            {inner}
                          </Link>
                        ) : (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-3 rounded-xl border border-blue-100/80 bg-white/75 px-3.5 py-2.5 text-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-700/60"
                          >
                            {inner}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-muted-foreground mt-2.5 rounded-xl border border-dashed border-blue-200/70 bg-white/60 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900/40">
                  {spotlightCopy.noRecentFallback}
                </p>
              )}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="text-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:text-blue-400"
            >
              <FlipHorizontal2 className="size-4" />
              {spotlightCopy.flipCard}
            </button>

            <Link
              href={`/community/contributors/${activeContributor.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700"
            >
              {spotlightCopy.openProfile}
              <ExternalLink className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Avatar Filmstrip */}
      {count > 1 ? (
        <div className="mt-7 border-t border-blue-200/40 pt-5 dark:border-slate-800">
          <div
            ref={filmstripRef}
            className="flex items-center gap-2.5 overflow-x-auto pb-1 [scrollbar-width:thin]"
          >
            {contributors.map((item, idx) => {
              const isSelected = idx === safeIndex;
              const avatarUrl =
                item.avatarSrc ||
                (item.github && item.avatarMode !== "monogram"
                  ? `https://github.com/${item.github}.png?size=96`
                  : null);

              return (
                <button
                  key={item.id}
                  ref={isSelected ? activeChipRef : undefined}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-full border py-1.5 pr-3.5 pl-1.5 text-left transition-all ${
                    isSelected
                      ? "border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "border-zinc-200/80 bg-white/85 text-foreground hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-blue-700"
                  }`}
                >
                  <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-600 text-[11px] font-bold text-white">
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt={item.name}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    ) : (
                      <span>{getMonogram(item.name)}</span>
                    )}
                  </span>
                  <span className="max-w-[110px] truncate text-xs font-semibold">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
