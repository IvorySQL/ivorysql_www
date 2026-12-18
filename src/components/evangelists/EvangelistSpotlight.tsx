"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Image from "next/image";

import {
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FlipHorizontal2,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Evangelist3DCard } from "./Evangelist3DCard";
import type { EvangelistCardCopy } from "./EvangelistCardSvg";

import type { CardTheme } from "@/components/contributors/ContributorCardSvg";
import { Link } from "@/i18n/navigation";
import type { EnrichedEvangelist } from "@/lib/evangelists";
import { exportContributorCardPng } from "@/lib/export-contributor-card";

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

export function EvangelistSpotlight({
  evangelists,
  activeIndex,
  onActiveIndexChange,
  theme,
  cardCopy,
}: {
  evangelists: EnrichedEvangelist[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  theme: CardTheme;
  cardCopy: EvangelistCardCopy;
}) {
  const t = useTranslations("EvangelistsPage");
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);

  const frontSvgRef = useRef<SVGSVGElement>(null);
  const backSvgRef = useRef<SVGSVGElement>(null);
  const activeChipRef = useRef<HTMLButtonElement>(null);
  const dragStartX = useRef<number | null>(null);

  const count = evangelists.length;
  const safeIndex = count > 0 ? Math.min(Math.max(0, activeIndex), count - 1) : 0;
  const active = evangelists[safeIndex];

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

  useEffect(() => {
    activeChipRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [safeIndex]);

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

  const handleSavePng = useCallback(async () => {
    if (!active || !frontSvgRef.current || !backSvgRef.current || saving) return;
    setSaving(true);
    try {
      await exportContributorCardPng({
        frontSvg: frontSvgRef.current,
        backSvg: backSvgRef.current,
        filename: `ivorysql-evangelist-2026-${active.id}.png`,
        theme: active.tier === "senior" ? "dark" : theme,
      });
    } catch {
      // Canvas export unavailable
    } finally {
      setSaving(false);
    }
  }, [active, saving, theme]);

  if (!active) return null;

  const isSenior = active.tier === "senior";
  const topLinks = [
    ...active.blogs.slice(0, 2).map((b) => ({
      id: `b-${b.slug}`,
      badge: t("kindBlog"),
      title: b.title,
      href: b.path,
      internal: true,
    })),
    ...active.events.slice(0, 2).map((e) => ({
      id: `e-${e.slug}`,
      badge: t("kindEvent"),
      title: e.title,
      href: e.path,
      internal: true,
    })),
    ...active.externalContributions.slice(0, 2).map((c, i) => ({
      id: `x-${i}`,
      badge: c.type === "video" ? t("kindVideo") : t("kindArticle"),
      title: c.title,
      href: c.url,
      internal: false,
    })),
  ].slice(0, 3);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-br from-[#fdfbf6] via-white to-amber-50/40 p-5 shadow-xl shadow-amber-950/5 sm:p-7 md:p-8 dark:border-slate-800 dark:from-[#0b1222] dark:via-[#0d1629] dark:to-[#141726] dark:shadow-none">
      <div className="grid items-center gap-8 lg:grid-cols-[340px_1fr] lg:gap-10">
        {/* Left: 3D Evangelist Honor Card */}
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
          <div key={active.id} className="ivory-spotlight-enter">
            <Evangelist3DCard
              evangelist={active}
              rank={safeIndex + 1}
              theme={theme}
              copy={cardCopy}
              flipped={flipped}
              onFlipToggle={() => setFlipped((prev) => !prev)}
              frontSvgRef={frontSvgRef}
              backSvgRef={backSvgRef}
            />
          </div>
          <p className="text-muted-foreground mt-4 text-center text-xs">
            {t("cardHint")}
          </p>
        </div>

        {/* Right: Selected Evangelist Summary & Actions */}
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                    isSenior
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                      : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                  }`}
                >
                  <Award className="size-3.5" />
                  {isSenior ? t("tierSenior") : t("tierCommunity")}
                </span>
                <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                  {active.points} {t("pointsUnit")}
                </span>
                <span className="text-muted-foreground font-mono text-xs">
                  {safeIndex + 1} / {count}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goTo(safeIndex - 1)}
                  aria-label="Previous evangelist"
                  className="text-foreground inline-flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white transition-colors hover:border-amber-400 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-500 dark:hover:text-amber-300"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(safeIndex + 1)}
                  aria-label="Next evangelist"
                  className="text-foreground inline-flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white transition-colors hover:border-amber-400 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-amber-500 dark:hover:text-amber-300"
                >
                  <ChevronRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={pickRandom}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50/90 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
                >
                  <Sparkles className="size-3.5" />
                  {t("spotlightRandom")}
                </button>
              </div>
            </div>

            <div className="mt-4">
              <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
                {active.name}
              </h2>
              {active.title ? (
                <p className="text-muted-foreground mt-1 text-sm">
                  {active.title}
                </p>
              ) : null}
              <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                {active.qualifiedDate ? (
                  <span>{t("qualifiedOn", { date: active.qualifiedDate })}</span>
                ) : null}
                {active.blogs.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400">
                    <BookOpen className="size-3.5" />
                    {t("countBlogs", { count: active.blogs.length })}
                  </span>
                ) : null}
                {active.events.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Calendar className="size-3.5" />
                    {t("countEvents", { count: active.events.length })}
                  </span>
                ) : null}
              </div>
            </div>

            {/* Highlight Links */}
            {topLinks.length > 0 ? (
              <div className="mt-5">
                <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
                  {t("contributionsHeading")}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {topLinks.map((item) => {
                    const inner = (
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 rounded-md bg-amber-500/12 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                            {item.badge}
                          </span>
                          <span className="text-foreground truncate text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {item.title}
                          </span>
                        </div>
                        {item.href ? (
                          <ExternalLink className="text-muted-foreground size-3.5 shrink-0 opacity-50 group-hover:opacity-100" />
                        ) : null}
                      </div>
                    );

                    return (
                      <li key={item.id}>
                        {item.href && item.internal ? (
                          <Link
                            href={item.href}
                            className="group block rounded-xl border border-amber-200/50 bg-white/80 px-3.5 py-2.5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/60"
                          >
                            {inner}
                          </Link>
                        ) : item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block rounded-xl border border-amber-200/50 bg-white/80 px-3.5 py-2.5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/60"
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className="rounded-xl border border-amber-200/50 bg-white/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/50">
                            {inner}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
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
              onClick={handleSavePng}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-amber-600/25 transition-colors hover:bg-amber-700 disabled:opacity-60"
            >
              <Download className="size-4" />
              {saving ? t("actionSaving") : t("actionSavePng")}
            </button>

            <Link
              href={`/community/evangelists/${active.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700"
            >
              {t("actionOpenPage")}
              <ExternalLink className="size-4" />
            </Link>

            {active.interview ? (
              <Link
                href={`/community/evangelists/${active.id}/interview`}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/70 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 shadow-2xs transition-colors hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:bg-amber-500/25"
              >
                <MessageSquareQuote className="size-4" />
                {t("interviewReadFull")}
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      {/* Scrollable Avatar Filmstrip */}
      {count > 1 ? (
        <div className="mt-7 border-t border-amber-200/50 pt-5 dark:border-slate-800">
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 [scrollbar-width:thin]">
            {evangelists.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  ref={isSelected ? activeChipRef : undefined}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-1.5 text-left transition-all ${
                    isSelected
                      ? item.tier === "senior"
                        ? "border-amber-500 bg-amber-600 text-white shadow-md shadow-amber-600/20"
                        : "border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "border-zinc-200/80 bg-white/85 text-foreground hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900/75"
                  }`}
                >
                  <span className="relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-800 text-[10px] font-bold text-white">
                    {item.avatarSrc ? (
                      <Image
                        src={item.avatarSrc}
                        alt={item.name}
                        fill
                        sizes="28px"
                        className="object-cover"
                      />
                    ) : (
                      <span>{getInitials(item.name)}</span>
                    )}
                  </span>
                  <span className="max-w-[96px] truncate text-xs font-semibold">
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
