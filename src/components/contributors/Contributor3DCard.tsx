"use client";

import { useCallback, useEffect, useRef } from "react";

import {
  ContributorCardBackSvg,
  ContributorCardFrontSvg,
  type CardTheme,
  type ContributorCardCopy,
} from "./ContributorCardSvg";

import type { Contributor } from "@/lib/contributors";

import "./contributor-card.css";

const EDGE_SLICES = [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75];
const FLIP_DURATION_MS = 560;
const LIGHT_VEC = normalize3([0.4, -0.5, 0.77]);

function normalize3([x, y, z]: [number, number, number]): [number, number, number] {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export interface Contributor3DCardProps {
  contributor: Contributor;
  theme: CardTheme;
  copy: ContributorCardCopy;
  flipped?: boolean;
  onFlipToggle?: () => void;
  interactive?: boolean;
  frontSvgRef?: React.Ref<SVGSVGElement>;
  backSvgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

export function Contributor3DCard({
  contributor,
  theme,
  copy,
  flipped = false,
  onFlipToggle,
  interactive = true,
  frontSvgRef,
  backSvgRef,
  className = "",
}: Contributor3DCardProps) {
  const sceneRef = useRef<HTMLDivElement>(null);

  // Physics state kept in refs so rAF runs with zero React re-renders
  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    rx: 0,
    ry: 0,
    flipAngle: flipped ? 180 : 0,
    flipFrom: flipped ? 180 : 0,
    flipTo: flipped ? 180 : 0,
    flipStart: 0,
    flipping: false,
    hovering: false,
    rafId: 0,
  });

  const applyFrame = useCallback(() => {
    const el = sceneRef.current;
    const s = stateRef.current;
    if (!el) {
      s.rafId = 0;
      return;
    }

    // Spring-eased tilt toward pointer target
    s.rx += (s.targetRx - s.rx) * 0.16;
    s.ry += (s.targetRy - s.ry) * 0.16;

    // Flip animation with sinusoidal Z-lift
    let liftPx = 0;
    if (s.flipping) {
      const elapsed = performance.now() - s.flipStart;
      const progress = Math.min(1, elapsed / FLIP_DURATION_MS);
      const eased = easeInOutQuart(progress);
      s.flipAngle = s.flipFrom + (s.flipTo - s.flipFrom) * eased;
      const rad = ((s.flipAngle % 180) * Math.PI) / 180;
      liftPx = Math.sin(rad) * Math.min(el.clientWidth * 0.16, 86);
      if (progress >= 1) {
        s.flipping = false;
        s.flipAngle = s.flipTo;
        liftPx = 0;
      }
    }

    // Directional lighting & Gaussian specular glare
    const rxRad = (s.rx * Math.PI) / 180;
    const ryRad = ((s.ry + s.flipAngle) * Math.PI) / 180;
    const nx = Math.sin(ryRad) * Math.cos(rxRad);
    const ny = -Math.sin(rxRad);
    const nz = Math.cos(ryRad) * Math.cos(rxRad);
    const faceSign = nz >= 0 ? 1 : -1;
    const dot = Math.max(
      0,
      nx * faceSign * LIGHT_VEC[0] +
        ny * faceSign * LIGHT_VEC[1] +
        Math.abs(nz) * LIGHT_VEC[2],
    );

    const dx = s.ry / 9;
    const dy = s.rx / 7;
    const glareIntensity = s.hovering
      ? Math.min(0.55, 0.38 * Math.exp(-(dx * dx) / 0.55 - (dy * dy) / 0.7))
      : 0;
    const gx = 50 + dx * 28;
    const gy = 38 - dy * 26;
    // Zero darkening veil at rest; only shade subtly when tilted away from light
    const restDot = LIGHT_VEC[2];
    const dim =
      s.hovering || s.flipping
        ? Math.max(0, (restDot - dot) * (theme === "dark" ? 0.22 : 0.1))
        : 0;
    const edgeBright = 0.92 + dot * 0.35;
    const thickness = Math.max(1.8, Math.min(3.2, el.clientWidth * 0.0044));

    el.style.setProperty("--rx", `${s.rx.toFixed(3)}deg`);
    el.style.setProperty("--ry", `${s.ry.toFixed(3)}deg`);
    el.style.setProperty("--flip", `${s.flipAngle.toFixed(3)}deg`);
    el.style.setProperty("--lift", `${liftPx.toFixed(2)}px`);
    el.style.setProperty("--glare", glareIntensity.toFixed(3));
    el.style.setProperty("--gx", `${gx.toFixed(2)}%`);
    el.style.setProperty("--gy", `${gy.toFixed(2)}%`);
    el.style.setProperty("--dim", dim.toFixed(3));
    el.style.setProperty("--sx", `${(-s.ry * 1.4).toFixed(2)}px`);
    el.style.setProperty("--sy", `${(18 + s.rx * 1.1).toFixed(2)}px`);
    el.style.setProperty("--edge-bright", edgeBright.toFixed(3));
    el.style.setProperty("--t", `${thickness.toFixed(2)}px`);

    const settled =
      !s.flipping &&
      !s.hovering &&
      Math.abs(s.rx - s.targetRx) < 0.02 &&
      Math.abs(s.ry - s.targetRy) < 0.02;

    if (settled) {
      s.rx = s.targetRx;
      s.ry = s.targetRy;
      s.rafId = 0;
      return;
    }

    s.rafId = requestAnimationFrame(applyFrame);
  }, [theme]);

  const startLoop = useCallback(() => {
    const s = stateRef.current;
    if (!s.rafId) {
      s.rafId = requestAnimationFrame(applyFrame);
    }
  }, [applyFrame]);

  // Trigger flip animation when `flipped` prop changes
  useEffect(() => {
    const s = stateRef.current;
    const nextAngle = flipped ? 180 : 0;
    if (s.flipTo !== nextAngle) {
      s.flipFrom = s.flipAngle;
      s.flipTo = nextAngle;
      s.flipStart = performance.now();
      s.flipping = true;
      startLoop();
    }
  }, [flipped, startLoop]);

  useEffect(() => {
    const state = stateRef.current;
    return () => {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || event.pointerType !== "mouse") return;
      const el = sceneRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      const s = stateRef.current;
      s.hovering = true;
      s.targetRy = Math.max(-9, Math.min(9, px * 18));
      s.targetRx = Math.max(-7, Math.min(7, -py * 14));
      startLoop();
    },
    [interactive, startLoop],
  );

  const handlePointerLeave = useCallback(() => {
    const s = stateRef.current;
    s.hovering = false;
    s.targetRx = 0;
    s.targetRy = 0;
    startLoop();
  }, [startLoop]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (!interactive || !onFlipToggle) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        onFlipToggle();
      }
    },
    [interactive, onFlipToggle],
  );

  return (
    <div
      ref={sceneRef}
      role={interactive && onFlipToggle ? "button" : undefined}
      tabIndex={interactive && onFlipToggle ? 0 : undefined}
      aria-pressed={interactive && onFlipToggle ? flipped : undefined}
      aria-label={
        interactive && onFlipToggle
          ? `${contributor.name} contributor card`
          : undefined
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={interactive && onFlipToggle ? onFlipToggle : undefined}
      onKeyDown={handleKeyDown}
      className={`ivory-card-scene ${interactive && onFlipToggle ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-4 rounded-[24px]" : ""} ${className}`}
    >
      <div className="ivory-card-shadow" aria-hidden="true" />
      <div className="ivory-card-body">
        {EDGE_SLICES.map((z) => (
          <span
            key={z}
            aria-hidden="true"
            className="ivory-card-edge"
            style={{ "--z": z } as React.CSSProperties}
          />
        ))}

        <div className="ivory-card-face ivory-card-face-front">
          <ContributorCardFrontSvg
            contributor={contributor}
            theme={theme}
            copy={copy}
            svgRef={frontSvgRef}
          />
          <div className="ivory-card-glare" aria-hidden="true" />
          <div className="ivory-card-dim" aria-hidden="true" />
        </div>

        <div className="ivory-card-face ivory-card-face-back">
          <ContributorCardBackSvg
            contributor={contributor}
            theme={theme}
            copy={copy}
            svgRef={backSvgRef}
          />
          <div className="ivory-card-glare" aria-hidden="true" />
          <div className="ivory-card-dim" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
