"use client";

import { useId, useMemo } from "react";

import { generateIvoryCardMotif } from "@/lib/contributor-seal";
import {
  formatSerial,
  type Contributor,
  type ContributorRole,
} from "@/lib/contributors";

export type CardTheme = "light" | "dark";

export interface ContributorCardCopy {
  sinceLabel: string;
  backTitle: string;
  moreContributions: (count: number) => string;
  communityFallbackLines: (years: number[]) => string[];
  roleLabels: Record<ContributorRole, string>;
  contributionsUnit: string;
  activeYearsUnit: string;
}

const ROLE_LEVEL_CODE: Record<ContributorRole, string> = {
  "PMC Member": "L4",
  Committer: "L3",
  "Significant Contributor": "L2",
  Contributor: "L1",
};

interface Palette {
  slabStart: string;
  slabMid: string;
  slabEnd: string;
  sheenHighlight: string;
  ambientGlowA: string;
  ambientGlowB: string;
  outerStroke: string;
  innerStroke: string;
  hairline: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  inkMicro: string;
  logoMain: string;
  logoTusk: string;
  waveBlue: string;
  waveGold: string;
  accentRole: string;
  avatarFrame: string;
  avatarRim: string;
  monogramStart: string;
  monogramEnd: string;
  grainOpacity: number;
}

function getPalette(theme: CardTheme, isElevatedRole: boolean): Palette {
  if (theme === "dark") {
    // Luminous Sapphire Cobalt & Radiant Ivory Gold
    return {
      slabStart: "#12203F",
      slabMid: "#172A54",
      slabEnd: "#0D1830",
      sheenHighlight: "rgba(219, 234, 254, 0.16)",
      ambientGlowA: "rgba(59, 130, 246, 0.36)",
      ambientGlowB: "rgba(251, 191, 36, 0.22)",
      outerStroke: "rgba(251, 206, 112, 0.52)",
      innerStroke: "rgba(147, 197, 253, 0.28)",
      hairline: "rgba(226, 232, 240, 0.22)",
      inkPrimary: "#FFFFFF",
      inkSecondary: "#E2E8F0",
      inkMuted: "#A5B4CF",
      inkMicro: "rgba(186, 210, 245, 0.52)",
      logoMain: "#FFFFFF",
      logoTusk: "#FBC95C",
      waveBlue: "#60A5FA",
      waveGold: "#FBC95C",
      accentRole: isElevatedRole ? "#FCD34D" : "#93C5FD",
      avatarFrame: "#172A54",
      avatarRim: "rgba(251, 201, 92, 0.72)",
      monogramStart: "#2563EB",
      monogramEnd: "#1D4ED8",
      grainOpacity: 0,
    };
  }

  // Gleaming Platinum-Ivory Metallic & Royal Cobalt + Burnished Gold Foil
  return {
    slabStart: "#F7F4EC",
    slabMid: "#E9EFFB",
    slabEnd: "#DCE6F7",
    sheenHighlight: "rgba(255, 255, 255, 0.95)",
    ambientGlowA: "rgba(37, 99, 235, 0.22)",
    ambientGlowB: "rgba(217, 148, 38, 0.22)",
    outerStroke: "rgba(30, 64, 175, 0.42)",
    innerStroke: "rgba(202, 138, 32, 0.52)",
    hairline: "rgba(15, 23, 42, 0.16)",
    inkPrimary: "#0A1329",
    inkSecondary: "#2B3C59",
    inkMuted: "#516480",
    inkMicro: "rgba(51, 65, 85, 0.52)",
    logoMain: "#1E3A8A",
    logoTusk: "#D98A16",
    waveBlue: "#1D4ED8",
    waveGold: "#C98212",
    accentRole: isElevatedRole ? "#B45309" : "#1D4ED8",
    avatarFrame: "#FFFFFF",
    avatarRim: "rgba(202, 138, 32, 0.68)",
    monogramStart: "#1E3A8A",
    monogramEnd: "#2563EB",
    grainOpacity: 0,
  };
}

function getMonogram(name: string): string {
  const cleaned = name.replace(/^@/, "").trim();
  const parts = cleaned.split(/[\s-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase() || "IV";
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

export function ContributorCardFrontSvg({
  contributor,
  theme,
  copy,
  svgRef,
}: {
  contributor: Contributor;
  theme: CardTheme;
  copy: ContributorCardCopy;
  svgRef?: React.Ref<SVGSVGElement>;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const isElevatedRole = contributor.role !== "Contributor";
  const palette = getPalette(theme, isElevatedRole);
  const motif = useMemo(
    () => generateIvoryCardMotif(contributor.sealSeed),
    [contributor.sealSeed],
  );

  const serial = formatSerial(contributor.serial);
  const displayName = contributor.name;
  const nameFontSize = Math.max(
    24,
    Math.min(35, Math.floor(420 / Math.max(displayName.length, 11))),
  );
  const subtitle =
    contributor.title ||
    (contributor.github ? `@${contributor.github}` : "IvorySQL Community");

  const levelCode = ROLE_LEVEL_CODE[contributor.role];
  const roleLine = `${levelCode}  ◆  ${copy.roleLabels[contributor.role].toUpperCase()}`;

  const avatarUrl =
    contributor.avatarSrc ||
    (contributor.github && contributor.avatarMode !== "monogram"
      ? `https://github.com/${contributor.github}.png?size=240`
      : null);

  const metricLine =
    contributor.stats.total > 0
      ? String(contributor.stats.total)
      : contributor.years.join(" · ");

  const microprint = `IVORYSQL.ORG · OPEN SOURCE POSTGRESQL · NO.${serial} · ${motif.patternCode} · `;

  return (
    <svg
      ref={svgRef}
      role="img"
      aria-label={`${contributor.name} IvorySQL contributor card front`}
      viewBox="0 0 420 580"
      className="block h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`${uid}-slab`} x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor={palette.slabStart} />
          <stop offset="48%" stopColor={palette.slabMid} />
          <stop offset="100%" stopColor={palette.slabEnd} />
        </linearGradient>

        {/* Multi-band anisotropic platinum sheen */}
        <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.sheenHighlight} stopOpacity="0.55" />
          <stop offset="28%" stopColor={palette.sheenHighlight} stopOpacity="0.06" />
          <stop offset="48%" stopColor={palette.sheenHighlight} stopOpacity="0.88" />
          <stop offset="64%" stopColor={palette.sheenHighlight} stopOpacity="0.04" />
          <stop offset="100%" stopColor={palette.sheenHighlight} stopOpacity="0.45" />
        </linearGradient>

        <radialGradient id={`${uid}-glowA`} cx="82%" cy="28%" r="54%">
          <stop offset="0%" stopColor={palette.ambientGlowA} />
          <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
        </radialGradient>

        <radialGradient id={`${uid}-glowB`} cx="20%" cy="76%" r="52%">
          <stop offset="0%" stopColor={palette.ambientGlowB} />
          <stop offset="100%" stopColor="rgba(217, 155, 48, 0)" />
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
            floodColor="#0F172A"
            floodOpacity={theme === "dark" ? "0.6" : "0.18"}
          />
        </filter>
      </defs>

      <g clipPath={`url(#${uid}-card-clip)`}>
        {/* Unified Luminous Ivory / Cobalt Metallic Slab */}
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-slab)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-glowA)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-glowB)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-sheen)`} />

        {/* Sculptural Parametric Tusk Moiré (unique per contributor) */}
        <g>
          {motif.strands.map((strand, idx) => (
            <path
              key={`s-${idx}`}
              d={strand.d}
              fill="none"
              stroke={strand.isGold ? palette.waveGold : palette.waveBlue}
              strokeWidth={
                theme === "light" ? strand.strokeWidth * 1.18 : strand.strokeWidth
              }
              strokeLinecap="round"
              opacity={
                theme === "light"
                  ? Math.min(0.92, strand.opacity * 1.28)
                  : strand.opacity
              }
            />
          ))}
          {motif.stars.map((star, idx) => (
            <circle
              key={`st-${idx}`}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill={star.isGold ? palette.waveGold : palette.waveBlue}
              opacity={theme === "light" ? Math.min(0.9, star.opacity * 1.2) : star.opacity}
            />
          ))}
        </g>

        {/* Subtle Embossed Elephant Crest on upper-right background */}
        <IvoryElephantMark
          x={244}
          y={78}
          size={156}
          mainColor={palette.waveBlue}
          tuskColor={palette.waveGold}
          opacity={theme === "dark" ? 0.1 : 0.13}
        />

        {/* Double-Bevel Machined Collector Frame */}
        <rect
          x="1"
          y="1"
          width="418"
          height="578"
          rx="25"
          fill="none"
          stroke={palette.outerStroke}
          strokeWidth="1.5"
        />
        <rect
          x="14"
          y="14"
          width="392"
          height="552"
          rx="16"
          fill="none"
          stroke={palette.innerStroke}
          strokeWidth="0.85"
        />

        {/* Top Header Row: Minimal Crest + Tracked Serial */}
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
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          NO.{" "}
          <tspan fill={palette.inkPrimary} fontWeight="700">
            {serial}
          </tspan>
        </text>

        {/* Machined Medallion Avatar */}
        <g filter={`url(#${uid}-avatar-shadow)`}>
          <rect
            x="30"
            y="102"
            width="92"
            height="92"
            rx="23"
            fill={palette.avatarFrame}
            stroke={palette.avatarRim}
            strokeWidth="1.25"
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
            {getMonogram(contributor.name)}
          </text>
          {avatarUrl ? (
            <image
              href={avatarUrl}
              x="34"
              y="106"
              width="84"
              height="84"
              preserveAspectRatio="xMidYMid slice"
            />
          ) : null}
        </g>

        {/* Editorial Typography Block — Zero UI boxes */}
        <text
          x="34"
          y="336"
          fill={palette.accentRole}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="11"
          fontWeight="700"
          letterSpacing="0.16em"
        >
          {roleLine}
        </text>

        <text
          x="34"
          y="382"
          fill={palette.inkPrimary}
          fontFamily='var(--font-sans), "DM Sans", "Inter", system-ui, sans-serif'
          fontSize={nameFontSize}
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          {truncateText(displayName, 19)}
        </text>

        <text
          x="34"
          y="412"
          fill={palette.inkSecondary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="13.5"
          fontWeight="500"
        >
          {truncateText(subtitle, 30)}
        </text>

        {/* Razor-thin Hairline Divider */}
        <line
          x1="34"
          y1="454"
          x2="386"
          y2="454"
          stroke={palette.hairline}
          strokeWidth="1"
        />

        {/* Refined Architectural Metadata Grid (No boxes) */}
        <text
          x="34"
          y="482"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.14em"
        >
          {copy.sinceLabel.toUpperCase()}
        </text>
        <text
          x="34"
          y="504"
          fill={palette.inkPrimary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.04em"
        >
          {contributor.since}
        </text>

        <text
          x="184"
          y="482"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.14em"
        >
          {contributor.stats.total > 0
            ? copy.contributionsUnit.toUpperCase()
            : copy.activeYearsUnit.toUpperCase()}
        </text>
        <text
          x="184"
          y="504"
          fill={palette.inkPrimary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.04em"
        >
          {metricLine}
        </text>

        <text
          x="386"
          y="482"
          textAnchor="end"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.14em"
        >
          EDITION
        </text>
        <text
          x="386"
          y="504"
          textAnchor="end"
          fill={palette.inkPrimary}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.06em"
        >
          {contributor.firstSha
            ? contributor.firstSha.toUpperCase()
            : String(contributor.latestYear)}
        </text>

        {/* Banknote-style whisper microprint along bottom edge */}
        <text
          x="210"
          y="546"
          textAnchor="middle"
          fill={palette.inkMicro}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="6.5"
          fontWeight="500"
          letterSpacing="0.18em"
        >
          {truncateText(microprint + microprint, 68)}
        </text>
      </g>
    </svg>
  );
}

export function ContributorCardBackSvg({
  contributor,
  theme,
  copy,
  svgRef,
}: {
  contributor: Contributor;
  theme: CardTheme;
  copy: ContributorCardCopy;
  svgRef?: React.Ref<SVGSVGElement>;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const isElevatedRole = contributor.role !== "Contributor";
  const palette = getPalette(theme, isElevatedRole);
  const motif = useMemo(
    () => generateIvoryCardMotif(contributor.sealSeed),
    [contributor.sealSeed],
  );
  const serial = formatSerial(contributor.serial);

  const visibleHighlights = contributor.highlights.slice(0, 5);
  const extraCount = Math.max(
    0,
    contributor.stats.total - visibleHighlights.length,
  );
  const fallbackLines = copy.communityFallbackLines(contributor.years);

  return (
    <svg
      ref={svgRef}
      role="img"
      aria-label={`${contributor.name} IvorySQL contributor card back`}
      viewBox="0 0 420 580"
      className="block h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`${uid}-slab`} x1="88%" y1="0%" x2="12%" y2="100%">
          <stop offset="0%" stopColor={palette.slabStart} />
          <stop offset="50%" stopColor={palette.slabMid} />
          <stop offset="100%" stopColor={palette.slabEnd} />
        </linearGradient>

        <radialGradient id={`${uid}-glow`} cx="22%" cy="82%" r="55%">
          <stop offset="0%" stopColor={palette.ambientGlowA} />
          <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
        </radialGradient>

        <clipPath id={`${uid}-card-clip`}>
          <rect x="0" y="0" width="420" height="580" rx="26" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-card-clip)`}>
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-slab)`} />
        <rect x="0" y="0" width="420" height="580" fill={`url(#${uid}-glow)`} />

        {/* Mirrored subtle sculptural tusk wave watermark */}
        <g transform="translate(420, 0) scale(-1, 1)" opacity="0.28">
          {motif.strands.map((strand, idx) => (
            <path
              key={`bs-${idx}`}
              d={strand.d}
              fill="none"
              stroke={strand.isGold ? palette.waveGold : palette.waveBlue}
              strokeWidth={strand.strokeWidth}
              opacity={strand.opacity}
            />
          ))}
        </g>

        {/* Double-Bevel Frame */}
        <rect
          x="1"
          y="1"
          width="418"
          height="578"
          rx="25"
          fill="none"
          stroke={palette.outerStroke}
          strokeWidth="1.5"
        />
        <rect
          x="14"
          y="14"
          width="392"
          height="552"
          rx="16"
          fill="none"
          stroke={palette.innerStroke}
          strokeWidth="0.85"
        />

        {/* Header Row */}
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
          fontSize="14"
          fontWeight="700"
        >
          {truncateText(contributor.name, 20)}
        </text>
        <text
          x="386"
          y="52"
          textAnchor="end"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          NO. {serial}
        </text>

        <line
          x1="34"
          y1="76"
          x2="386"
          y2="76"
          stroke={palette.hairline}
          strokeWidth="1"
        />

        {/* Section Heading */}
        <text
          x="34"
          y="112"
          fill={palette.accentRole}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="0.14em"
        >
          {copy.backTitle.toUpperCase()}
        </text>

        {/* Editorial Numbered Contribution Ledger (No pill clutter) */}
        {visibleHighlights.length > 0 ? (
          <g>
            {visibleHighlights.map((item, idx) => {
              const rowY = 148 + idx * 64;
              const num = String(idx + 1).padStart(2, "0");
              const refLabel =
                item.type === "pr"
                  ? `PR ${item.ref}`
                  : item.type === "issue"
                    ? `ISSUE ${item.ref}`
                    : item.type === "blog"
                      ? "BLOG"
                      : item.type === "event"
                        ? "EVENT"
                        : `COMMIT ${item.ref}`;
              return (
                <g key={`${item.ref}-${idx}`}>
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
                    fill={palette.accentRole}
                    fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    {truncateText(refLabel, 14)}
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
                    {truncateText(item.title, 37)}
                  </text>
                  {idx < visibleHighlights.length - 1 ? (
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
                y={148 + visibleHighlights.length * 64 + 4}
                fill={palette.inkMuted}
                fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
                fontSize="11"
                fontWeight="600"
              >
                {copy.moreContributions(extraCount)}
              </text>
            ) : null}
          </g>
        ) : (
          <g>
            {fallbackLines.map((line, idx) => (
              <g key={idx}>
                <text
                  x="34"
                  y={154 + idx * 54}
                  fill={palette.waveGold}
                  fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
                  fontSize="11"
                  fontWeight="700"
                >
                  {String(idx + 1).padStart(2, "0")}
                </text>
                <text
                  x="60"
                  y={154 + idx * 54}
                  fill={palette.inkPrimary}
                  fontFamily='var(--font-sans), "Inter", system-ui, sans-serif'
                  fontSize="13.5"
                  fontWeight="500"
                >
                  {truncateText(line, 34)}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Bottom Permalink & Edition */}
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
          {truncateText(`ivorysql.org/community/contributors/${contributor.slug}`, 40)}
        </text>

        <text
          x="386"
          y="534"
          textAnchor="end"
          fill={palette.inkMuted}
          fontFamily='var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace'
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.1em"
        >
          {contributor.latestYear}
        </text>
      </g>
    </svg>
  );
}
