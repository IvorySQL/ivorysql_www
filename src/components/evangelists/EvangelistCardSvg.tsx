"use client";

import { useId, useMemo } from "react";

import type { CardTheme } from "@/components/contributors/ContributorCardSvg";
import { generateEvangelistMotif } from "@/lib/evangelist-motif";
import type { EnrichedEvangelist } from "@/lib/evangelists";

export interface EvangelistCardCopy {
  editionLabel: string;
  tierSeniorLabel: string;
  tierCommunityLabel: string;
  pointsLabel: string;
  articlesLabel: string;
  eventsLabel: string;
  backTitle: string;
  moreItems: (count: number) => string;
  kindBlog: string;
  kindEvent: string;
  kindVideo: string;
  kindArticle: string;
  kindCommunity: string;
}

interface Palette {
  slabStart: string;
  slabMid: string;
  slabEnd: string;
  sheenHighlight: string;
  glowCore: string;
  glowSecondary: string;
  outerStroke: string;
  innerStroke: string;
  hairline: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  inkMicro: string;
  logoMain: string;
  logoTusk: string;
  waveGold: string;
  waveSecondary: string;
  accentTier: string;
  avatarFrame: string;
  avatarRim: string;
  monogramStart: string;
  monogramEnd: string;
}

function getPalette(theme: CardTheme, isSenior: boolean): Palette {
  if (isSenior) {
    if (theme === "dark") {
      // Senior Evangelist — Dark: Obsidian & Royal Gold
      return {
        slabStart: "#12141C",
        slabMid: "#1B1E2B",
        slabEnd: "#0B0D13",
        sheenHighlight: "rgba(254, 240, 199, 0.18)",
        glowCore: "rgba(245, 199, 107, 0.32)",
        glowSecondary: "rgba(59, 130, 246, 0.16)",
        outerStroke: "rgba(245, 199, 107, 0.68)",
        innerStroke: "rgba(245, 199, 107, 0.34)",
        hairline: "rgba(245, 199, 107, 0.24)",
        inkPrimary: "#FFFDF7",
        inkSecondary: "#E7DFCE",
        inkMuted: "#B7AD96",
        inkMicro: "rgba(214, 189, 134, 0.52)",
        logoMain: "#FFFDF7",
        logoTusk: "#F5C76B",
        waveGold: "#F5C76B",
        waveSecondary: "#93C5FD",
        accentTier: "#FCD34D",
        avatarFrame: "#1B1E2B",
        avatarRim: "rgba(245, 199, 107, 0.85)",
        monogramStart: "#B45309",
        monogramEnd: "#D97706",
      };
    }

    // Senior Evangelist — Light: Pearl Platinum & Royal Gold
    return {
      slabStart: "#FFFDF8",
      slabMid: "#F7EEDB",
      slabEnd: "#EFE0BE",
      sheenHighlight: "rgba(255, 255, 255, 0.96)",
      glowCore: "rgba(217, 155, 38, 0.28)",
      glowSecondary: "rgba(251, 191, 36, 0.16)",
      outerStroke: "rgba(180, 118, 16, 0.72)",
      innerStroke: "rgba(202, 138, 32, 0.36)",
      hairline: "rgba(120, 74, 15, 0.16)",
      inkPrimary: "#1C1408",
      inkSecondary: "#4A3516",
      inkMuted: "#7A5D30",
      inkMicro: "rgba(120, 86, 36, 0.58)",
      logoMain: "#2D1F0B",
      logoTusk: "#C98212",
      waveGold: "#B8740B",
      waveSecondary: "#D99B26",
      accentTier: "#9A5B06",
      avatarFrame: "#FFFDF8",
      avatarRim: "rgba(184, 116, 11, 0.85)",
      monogramStart: "#92400E",
      monogramEnd: "#D97706",
    };
  }

  if (theme === "dark") {
    // Community Evangelist — Dark: Deep Indigo Beacon & Amber Gold
    return {
      slabStart: "#101B38",
      slabMid: "#16264E",
      slabEnd: "#0B1329",
      sheenHighlight: "rgba(219, 234, 254, 0.16)",
      glowCore: "rgba(251, 191, 36, 0.24)",
      glowSecondary: "rgba(59, 130, 246, 0.32)",
      outerStroke: "rgba(251, 191, 36, 0.45)",
      innerStroke: "rgba(147, 197, 253, 0.26)",
      hairline: "rgba(226, 232, 240, 0.2)",
      inkPrimary: "#FFFFFF",
      inkSecondary: "#E2E8F0",
      inkMuted: "#A5B4CF",
      inkMicro: "rgba(186, 210, 245, 0.5)",
      logoMain: "#FFFFFF",
      logoTusk: "#FBC95C",
      waveGold: "#FBC95C",
      waveSecondary: "#60A5FA",
      accentTier: "#FCD34D",
      avatarFrame: "#16264E",
      avatarRim: "rgba(251, 201, 92, 0.68)",
      monogramStart: "#1D4ED8",
      monogramEnd: "#3B82F6",
    };
  }

  // Community Evangelist — Light: Warm Champagne Ivory & Amber-Cobalt Beacon
  return {
    slabStart: "#FBF6EC",
    slabMid: "#F3ECDE",
    slabEnd: "#E6EEFA",
    sheenHighlight: "rgba(255, 255, 255, 0.94)",
    glowCore: "rgba(245, 158, 11, 0.24)",
    glowSecondary: "rgba(37, 99, 235, 0.18)",
    outerStroke: "rgba(202, 138, 32, 0.48)",
    innerStroke: "rgba(37, 99, 235, 0.28)",
    hairline: "rgba(15, 23, 42, 0.14)",
    inkPrimary: "#0A1329",
    inkSecondary: "#2B3C59",
    inkMuted: "#516480",
    inkMicro: "rgba(71, 85, 105, 0.5)",
    logoMain: "#1E3A8A",
    logoTusk: "#D98A16",
    waveGold: "#CC8410",
    waveSecondary: "#1D4ED8",
    accentTier: "#B45309",
    avatarFrame: "#FFFFFF",
    avatarRim: "rgba(202, 138, 32, 0.68)",
    monogramStart: "#1E3A8A",
    monogramEnd: "#2563EB",
  };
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
  return trimmed.slice(0, 2).toUpperCase() || "IV";
}

function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars - 1).trimEnd()}…`;
}

function IvoryElephantMark({
  x,
  y,
  size,
  mainColor,
  tuskColor,
  opacity = 1,
}: {
  x: number;
  y: number;
  size: number;
  mainColor: string;
  tuskColor: string;
  opacity?: number;
}) {
  const scale = size / 500;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path
        fill={mainColor}
        d="M234.8,83c28-24,21-38.3,21.2-41.4c0,0,0-0.2,0-0.2c-3-8.4,6.7-7,6.7-7c13.3-4.6,9.3,11.3,8.2,18.6c0,0.2-0.1,0.5-0.2,0.7c-4.4,25.1-48.2,55.7-48.1,55.7c-32,28.9-27.6,56.7-27.6,56.7c7.9,58.6,86.9,74.9,86.9,74.9c76.1,14.5,98.4,55.2,98.4,55.2c34.4,56.4-18.9,89-24.9,92.4c-0.4,0.2-0.8,0.5-1.1,0.8c-2.1,2-2.7,3.9-2.6,5.6c0.2,3.3,2.9,5.9,6.2,6.2c3.7,0.2,7.3-2.1,8-2.6c0.1-0.1,0.2-0.1,0.3-0.2c59.2-34.2,33.6-93.7,33.6-93.7c-18.9-53.4-91.7-71.2-92.3-71.3L292,229c-90.7-21.4-84.2-72.1-84.2-72.1c-0.7-12.4,13.4-31.2,26.9-43.2C253.5,98.1,263,86.9,263,86.9c29-33.4,17.2-66.7,17.1-67c0,0,0,0,0,0C276.9,5.3,272,6.3,272,6.3c-3.9-0.3-8.3,2-7.9,6.4l0,1.5c-0.4,7.4-3.7,9-7.8,8.7c-0.8-0.1-6.2-1.1-6.9-1.2c-11.5-1.4-10.9,6-8,12.1c0.3,0.6,1,2.3,1.3,2.9c14,22-17.2,41.7-24.7,46.2c0,0,0,0,0,0c-27.3,15.1-42.9,34.3-44.8,36.7c-0.1,0.2-0.2,0.3-0.4,0.5c-17.6,26.9-17.2,47.2-17.2,47.5c0,0,0,0,0,0c-2.8,36.4,27.1,121.1,27.1,121.1c18.7,59.8-13.6,89-15.9,91.1c-0.1,0.1-0.2,0.2-0.3,0.3c-19.4,19.7-50.2,22.8-50.2,22.8c-9.6,1.2-13.7-2.5-15.4-6.9c-1.7-4.4-7.2-6-10.8-2.9l-0.5,0.4c0,0,0,0,0,0c-1,1.9-1.7,3.4-2.6,5.2c0,0,0.1,2.3,0.1,2.3c-1.5,17.2,16.9,16.1,16.9,16.1c84.4-0.4,95.6-68.2,95.6-68.2c9.3-35.3-10.1-85-11.9-89.5c-0.1-0.2-0.2-0.4-0.2-0.7c-4.9-17.2-14.3-52-14.3-52s-17.8-59.6,21.1-94c0.1-0.1,0.3-0.3,0.4-0.4C198.6,108.1,219.4,95,234.8,83z"
      />
      <path
        fill={mainColor}
        d="M449.9,307.1c0,46.3,0.1,92.7-0.1,139c-0.1,28.7-13,42.1-41.7,42.2c-58.4,0.3-116.8,0.2-175.2-0.1c-6.9,0-14.2-0.8-20.5-3.3c-20.2-8-23.9-24.1-9-40.1c15.2-16.3,30.7-32.3,38.7-53.6c3.6-9.5,5.2-19.6,4.5-29.9c-0.3-4.9,1.2-9.9,6.3-10c5.2-0.1,6.5,5.2,6.7,9.9c0.9,19.7-4.5,37.6-15.1,54c-8.6,13.3-19,25.3-30.1,36.7c-10,10.4-7.5,18.8,6.5,22.3c4.2,1.1,8.8,0.9,13.3,0.9c57.1,0.1,114.2,0.1,171.4,0c24.8-0.1,31.2-6.7,31.3-31.9c0.1-91.4,0.1-182.8,0-274.2c0-24.6-7-31.6-31.8-31.7c-50.8-0.2-101.6,0-152.3-0.2c-5.7,0-15.4,1.2-15.8-5.4c-0.5-8.6,10-7.2,16.2-7.2c51.4-0.3,102.8-0.3,154.2-0.1c29.7,0.1,42.3,13.3,42.4,43.6C450,214.4,449.9,260.7,449.9,307.1z"
      />
      <path
        fill={mainColor}
        d="M332.2,306.7c-0.6,5.4-3.3,9.6-9.1,9.5c-5.8-0.1-8.7-4.6-8.9-9.9c-0.1-4.9,3.1-8.1,8-8.5C328.2,297.4,331.2,301,332.2,306.7z"
      />
      <path
        fill={mainColor}
        d="M390.6,392.9c-0.2-0.3-0.4-0.7-0.5-1c-0.6-1.5-1-5.1,2.9-7.6c0,0,5.1-3.7,10.4,4.3c0,0,7.7,9.7,9.5,22.6c0,0,5.7,20.7-16.4,43.9c0,0-4.6,4.7-9.6,1.4c-0.3-0.2-0.6-0.4-0.8-0.6c-1.2-1.1-4.8-4.4-0.5-8.4c0,0,19.1-15,13.8-36.4c0-0.2-0.1-0.3-0.1-0.5C398.8,409.1,396.3,402,390.6,392.9z"
      />
      <path
        fill={mainColor}
        d="M98.4,414.4c0,0-11.5,1.5-11.4-12.2V144.1c0,0-0.6-18.3,18.1-20h37.5c0,0,9.3-0.7,8.5,7.5c0,0-0.2,6.5-10.2,5.7h-33.2c0,0-7.9-1.4-7.2,13.7v237.2c0,0-1.5,19.6,12.9,15.3L98.4,414.4z"
      />
      <path
        fill={tuskColor}
        d="M75.3,241.7c32.2,14.9,66.7,20.5,103.4,22.4c1.7,0.1,3.2,1.2,3.7,2.8c2.7,8,6.7,21.7,8.3,30.7c0.5,2.9-2.1,5.4-5,4.8c-45.1-10.4-93.3-29.7-115.2-54.1C67.4,244.8,71.2,239.8,75.3,241.7z"
      />
      <path
        fill={tuskColor}
        d="M227,317.6c0.2,0,0.3-0.1,0.5-0.1c2.8-0.9,32.3-9.6,37.4,9.3c0,0,5.4,16.2-6.7,24.1c-5,3.3-11.6,5.9-22.1,8c0,0-118.6,27.3-204.9-53.8c-3.8-3.5-0.1-9.7,4.8-8C72.7,309.3,155.6,332.4,227,317.6z"
      />
    </g>
  );
}

export function EvangelistCardFrontSvg({
  evangelist,
  rank,
  theme,
  copy,
  svgRef,
}: {
  evangelist: EnrichedEvangelist;
  rank: number;
  theme: CardTheme;
  copy: EvangelistCardCopy;
  svgRef?: React.Ref<SVGSVGElement>;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const isSenior = evangelist.tier === "senior";
  const palette = getPalette(theme, isSenior);
  const motif = useMemo(
    () => generateEvangelistMotif(evangelist.id),
    [evangelist.id],
  );

  const rankStr = String(rank).padStart(2, "0");
  const displayName = evangelist.name;
  const nameFontSize = Math.max(
    24,
    Math.min(36, Math.floor(420 / Math.max(displayName.length, 10))),
  );
  const tierLine = isSenior
    ? `★  ${copy.tierSeniorLabel.toUpperCase()}`
    : `◆  ${copy.tierCommunityLabel.toUpperCase()}`;

  const articlesTotal =
    evangelist.blogs.length +
    evangelist.externalContributions.filter(
      (c) => c.type === "article" || c.type === "video",
    ).length;
  const eventsTotal =
    evangelist.events.length +
    evangelist.externalContributions.filter((c) => c.type === "event").length;

  const microprint = `IVORYSQL EVANGELIST 2026 · NO.${rankStr} · ${motif.code} · OPEN SOURCE ADVOCATE · `;

  return (
    <svg
      ref={svgRef}
      role="img"
      aria-label={`${evangelist.name} IvorySQL 2026 Evangelist Card Front`}
      viewBox="0 0 420 580"
      className="block h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`${uid}-slab`} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor={palette.slabStart} />
          <stop offset="50%" stopColor={palette.slabMid} />
          <stop offset="100%" stopColor={palette.slabEnd} />
        </linearGradient>

        <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.sheenHighlight} stopOpacity="0.5" />
          <stop offset="32%" stopColor={palette.sheenHighlight} stopOpacity="0.05" />
          <stop offset="52%" stopColor={palette.sheenHighlight} stopOpacity="0.82" />
          <stop offset="68%" stopColor={palette.sheenHighlight} stopOpacity="0.04" />
          <stop offset="100%" stopColor={palette.sheenHighlight} stopOpacity="0.4" />
        </linearGradient>

        <radialGradient
          id={`${uid}-glowCore`}
          cx={`${Math.round((motif.cx / 420) * 100)}%`}
          cy={`${Math.round((motif.cy / 580) * 100)}%`}
          r="52%"
        >
          <stop offset="0%" stopColor={palette.glowCore} />
          <stop offset="100%" stopColor="rgba(245, 199, 107, 0)" />
        </radialGradient>

        <radialGradient id={`${uid}-glowSec`} cx="18%" cy="80%" r="48%">
          <stop offset="0%" stopColor={palette.glowSecondary} />
          <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
        </radialGradient>

        <linearGradient id={`${uid}-mono`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.monogramStart} />
          <stop offset="100%" stopColor={palette.monogramEnd} />
        </linearGradient>

        <clipPath id={`${uid}-card-clip`}>
          <rect x="0" y="0" width="420" height="580" rx="26" />
        </clipPath>

        <clipPath id={`${uid}-avatar-clip`}>
          <rect x="34" y="106" width="84" height="84" rx="20" />
        </clipPath>

        <filter id={`${uid}-avatar-shadow`} x="-24%" y="-24%" width="148%" height="148%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="10"
            floodColor="#090D16"
            floodOpacity={theme === "dark" ? "0.62" : "0.18"}
          />
        </filter>
      </defs>

      <g clipPath={`url(#${uid}-card-clip)`}>
        {/* Luminous Metallic Slab */}
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-slab)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-glowCore)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-glowSec)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-sheen)`} />

        {/* Procedural Beacon Rays & Concentric Soundwave Rings */}
        <g>
          {motif.rays.map((ray, idx) => (
            <line
              key={`r-${idx}`}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke={ray.isGold ? palette.waveGold : palette.waveSecondary}
              strokeWidth={ray.strokeWidth}
              strokeLinecap="round"
              opacity={ray.opacity}
            />
          ))}
          {motif.arcs.map((arc, idx) => (
            <path
              key={`a-${idx}`}
              d={arc.d}
              fill="none"
              stroke={arc.isGold ? palette.waveGold : palette.waveSecondary}
              strokeWidth={arc.strokeWidth}
              strokeLinecap="round"
              strokeDasharray={arc.dashed}
              opacity={arc.opacity}
            />
          ))}
          {motif.sparks.map((spark, idx) => (
            <circle
              key={`sp-${idx}`}
              cx={spark.cx}
              cy={spark.cy}
              r={spark.r}
              fill={spark.isGold ? palette.waveGold : palette.waveSecondary}
              opacity={spark.opacity}
            />
          ))}
          <path d={motif.starPath} fill={palette.waveGold} opacity="0.92" />
        </g>

        {/* Double-Bevel Machined Frame */}
        <rect
          x="1"
          y="1"
          width="418"
          height="578"
          rx="25"
          fill="none"
          stroke={palette.outerStroke}
          strokeWidth="1.6"
        />
        <rect
          x="14"
          y="14"
          width="392"
          height="552"
          rx="16"
          fill="none"
          stroke={palette.innerStroke}
          strokeWidth="0.9"
        />

        {/* Top Header */}
        <IvoryElephantMark
          x={34}
          y={34}
          size={28}
          mainColor={palette.logoMain}
          tuskColor={palette.logoTusk}
        />
        <text
          x="70"
          y="53"
          fill={palette.inkPrimary}
          fontFamily='var(--font-sans), "DM Sans", "Inter", system-ui, sans-serif'
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="0.16em"
        >
          IVORYSQL
        </text>
        <text
          x="386"
          y="53"
          textAnchor="end"
          fill={palette.accentTier}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="0.12em"
        >
          {copy.editionLabel}
        </text>

        {/* Medallion Avatar */}
        <g filter={`url(#${uid}-avatar-shadow)`}>
          <rect
            x="30"
            y="102"
            width="92"
            height="92"
            rx="23"
            fill={palette.avatarFrame}
            stroke={palette.avatarRim}
            strokeWidth="1.4"
          />
        </g>
        <g clipPath={`url(#${uid}-avatar-clip)`}>
          <rect
            x="34"
            y="106"
            width="84"
            height="84"
            fill={`url(#${uid}-mono)`}
          />
          <text
            x="76"
            y="157"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily='var(--font-sans), "DM Sans", system-ui, sans-serif'
            fontSize="26"
            fontWeight="700"
          >
            {getInitials(evangelist.name)}
          </text>
          {evangelist.avatarSrc ? (
            <image
              href={evangelist.avatarSrc}
              x="34"
              y="106"
              width="84"
              height="84"
              preserveAspectRatio="xMidYMid slice"
            />
          ) : null}
        </g>

        {/* Tier & Editorial Identity */}
        <text
          x="34"
          y="334"
          fill={palette.accentTier}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="11"
          fontWeight="700"
          letterSpacing="0.14em"
        >
          {tierLine}
        </text>

        <text
          x="34"
          y="381"
          fill={palette.inkPrimary}
          fontFamily='var(--font-sans), "DM Sans", "Inter", system-ui, sans-serif'
          fontSize={nameFontSize}
          fontWeight="700"
          letterSpacing="-0.025em"
        >
          {truncateText(displayName, 18)}
        </text>

        {evangelist.title ? (
          <text
            x="34"
            y="412"
            fill={palette.inkSecondary}
            fontFamily='var(--font-sans), "Inter", system-ui, sans-serif'
            fontSize="13"
            fontWeight="500"
          >
            {truncateText(evangelist.title, 28)}
          </text>
        ) : null}

        {/* Hairline Divider */}
        <line
          x1="34"
          y1="454"
          x2="386"
          y2="454"
          stroke={palette.hairline}
          strokeWidth="1"
        />

        {/* Three Impact Metrics */}
        <text
          x="34"
          y="482"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          {copy.pointsLabel.toUpperCase()}
        </text>
        <text
          x="34"
          y="505"
          fill={palette.inkPrimary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="15"
          fontWeight="700"
        >
          {evangelist.points}
        </text>

        <text
          x="176"
          y="482"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          {copy.articlesLabel.toUpperCase()}
        </text>
        <text
          x="176"
          y="505"
          fill={palette.inkPrimary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="15"
          fontWeight="700"
        >
          {articlesTotal}
        </text>

        <text
          x="386"
          y="482"
          textAnchor="end"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          {copy.eventsLabel.toUpperCase()}
        </text>
        <text
          x="386"
          y="505"
          textAnchor="end"
          fill={palette.inkPrimary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="15"
          fontWeight="700"
        >
          {eventsTotal}
        </text>

        {/* Bottom Microprint */}
        <text
          x="210"
          y="546"
          textAnchor="middle"
          fill={palette.inkMicro}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="6.5"
          fontWeight="500"
          letterSpacing="0.16em"
        >
          {truncateText(microprint + microprint, 68)}
        </text>
      </g>
    </svg>
  );
}

export function EvangelistCardBackSvg({
  evangelist,
  rank,
  theme,
  copy,
  svgRef,
}: {
  evangelist: EnrichedEvangelist;
  rank: number;
  theme: CardTheme;
  copy: EvangelistCardCopy;
  svgRef?: React.Ref<SVGSVGElement>;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const isSenior = evangelist.tier === "senior";
  const palette = getPalette(theme, isSenior);
  const motif = useMemo(
    () => generateEvangelistMotif(evangelist.id),
    [evangelist.id],
  );
  const rankStr = String(rank).padStart(2, "0");

  const combined = [
    ...evangelist.blogs.map((b) => ({
      tag: copy.kindBlog,
      title: b.title,
      date: b.date,
    })),
    ...evangelist.events.map((e) => ({
      tag: copy.kindEvent,
      title: e.title,
      date: e.date,
    })),
    ...evangelist.externalContributions.map((c) => ({
      tag:
        c.type === "video"
          ? copy.kindVideo
          : c.type === "article"
            ? copy.kindArticle
            : c.type === "event"
              ? copy.kindEvent
              : copy.kindCommunity,
      title: c.title,
      date: c.date || "",
    })),
  ];

  const visible = combined.slice(0, 5);
  const extraCount = Math.max(0, combined.length - visible.length);

  return (
    <svg
      ref={svgRef}
      role="img"
      aria-label={`${evangelist.name} IvorySQL 2026 Evangelist Card Back`}
      viewBox="0 0 420 580"
      className="block h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`${uid}-slab`} x1="90%" y1="0%" x2="10%" y2="100%">
          <stop offset="0%" stopColor={palette.slabStart} />
          <stop offset="50%" stopColor={palette.slabMid} />
          <stop offset="100%" stopColor={palette.slabEnd} />
        </linearGradient>

        <clipPath id={`${uid}-card-clip`}>
          <rect x="0" y="0" width="420" height="580" rx="26" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-card-clip)`}>
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-slab)`} />

        {/* Subtle mirrored beacon watermark */}
        <g transform="translate(420, 120) scale(-1, 1)" opacity="0.24">
          {motif.arcs.map((arc, idx) => (
            <path
              key={`ba-${idx}`}
              d={arc.d}
              fill="none"
              stroke={arc.isGold ? palette.waveGold : palette.waveSecondary}
              strokeWidth={arc.strokeWidth}
              opacity={arc.opacity}
            />
          ))}
        </g>

        <rect
          x="1"
          y="1"
          width="418"
          height="578"
          rx="25"
          fill="none"
          stroke={palette.outerStroke}
          strokeWidth="1.6"
        />
        <rect
          x="14"
          y="14"
          width="392"
          height="552"
          rx="16"
          fill="none"
          stroke={palette.innerStroke}
          strokeWidth="0.9"
        />

        {/* Header */}
        <IvoryElephantMark
          x={34}
          y={34}
          size={26}
          mainColor={palette.logoMain}
          tuskColor={palette.logoTusk}
        />
        <text
          x="68"
          y="52"
          fill={palette.inkPrimary}
          fontFamily='var(--font-sans), "DM Sans", system-ui, sans-serif'
          fontSize="14.5"
          fontWeight="700"
        >
          {truncateText(evangelist.name, 18)}
        </text>
        <text
          x="386"
          y="52"
          textAnchor="end"
          fill={palette.accentTier}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.1em"
        >
          2026 · #{rankStr}
        </text>

        <line
          x1="34"
          y1="76"
          x2="386"
          y2="76"
          stroke={palette.hairline}
          strokeWidth="1"
        />

        <text
          x="34"
          y="112"
          fill={palette.accentTier}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="0.14em"
        >
          {copy.backTitle.toUpperCase()}
        </text>

        {/* Numbered Ledger */}
        <g>
          {visible.map((item, idx) => {
            const rowY = 148 + idx * 64;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <g key={`${item.title}-${idx}`}>
                <text
                  x="34"
                  y={rowY}
                  fill={palette.waveGold}
                  fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
                  fontSize="11"
                  fontWeight="700"
                >
                  {num}
                </text>
                <text
                  x="60"
                  y={rowY}
                  fill={palette.accentTier}
                  fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="0.06em"
                >
                  {item.tag.toUpperCase()}
                </text>
                {item.date ? (
                  <text
                    x="386"
                    y={rowY}
                    textAnchor="end"
                    fill={palette.inkMuted}
                    fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
                    fontSize="10"
                  >
                    {item.date}
                  </text>
                ) : null}
                <text
                  x="60"
                  y={rowY + 21}
                  fill={palette.inkPrimary}
                  fontFamily='var(--font-sans), "Inter", system-ui, sans-serif'
                  fontSize="12.5"
                  fontWeight="500"
                >
                  {truncateText(item.title, 34)}
                </text>
                {idx < visible.length - 1 ? (
                  <line
                    x1="60"
                    y1={rowY + 36}
                    x2="386"
                    y2={rowY + 36}
                    stroke={palette.hairline}
                    strokeWidth="0.7"
                  />
                ) : null}
              </g>
            );
          })}

          {extraCount > 0 ? (
            <text
              x="60"
              y={148 + visible.length * 64 + 4}
              fill={palette.inkMuted}
              fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
              fontSize="11"
              fontWeight="600"
            >
              {copy.moreItems(extraCount)}
            </text>
          ) : null}
        </g>

        <line
          x1="34"
          y1="506"
          x2="386"
          y2="506"
          stroke={palette.hairline}
          strokeWidth="1"
        />

        <text
          x="34"
          y="534"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="10"
          fontWeight="500"
        >
          {truncateText(`ivorysql.org/community/evangelists/${evangelist.id}`, 40)}
        </text>
        <text
          x="386"
          y="534"
          textAnchor="end"
          fill={palette.accentTier}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.1em"
        >
          2026
        </text>
      </g>
    </svg>
  );
}
