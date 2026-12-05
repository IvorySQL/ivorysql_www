/**
 * Deterministic IvorySQL Sculptural Tusk Moiré & Micro-Wave generator.
 * Uses FNV-1a 32-bit hash + Mulberry32 PRNG seeded from a contributor's
 * earliest commit SHA (or GitHub handle / ID fallback) to generate a
 * unique, museum-grade multi-strand parametric tusk wave sculpture.
 */

export interface SculpturalStrand {
  d: string;
  strokeWidth: number;
  opacity: number;
  isGold: boolean;
}

export interface CrestStar {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  isGold: boolean;
}

export interface IvoryCardMotif {
  strands: SculpturalStrand[];
  stars: CrestStar[];
  patternCode: string;
  angleDeg: number;
}

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Generates a flowing family of 22 parametric cubic Bezier curves inspired by
 * sculpted ivory tusk contours & fine banknote guilloché interference waves.
 * Canvas coordinate space: 420 x 580.
 */
export function generateIvoryCardMotif(seedInput: string): IvoryCardMotif {
  const normalizedSeed = (seedInput || "ivorysql").trim().toLowerCase();
  const hash = fnv1a32(normalizedSeed);
  const rand = mulberry32(hash);

  const strands: SculpturalStrand[] = [];
  const strandCount = 22;

  // Unique per-contributor sculptural sweep parameters
  const anchorY = 165 + rand() * 85;
  const sweepLift = 95 + rand() * 70;
  const twist = (rand() - 0.5) * 90;
  const spread = 6.5 + rand() * 3.8;
  const phase = rand() * Math.PI * 2;
  const freq = 0.24 + rand() * 0.14;
  const goldIndexA = Math.floor(rand() * 6) + 3;
  const goldIndexB = strandCount - 4 - Math.floor(rand() * 4);

  for (let i = 0; i < strandCount; i += 1) {
    const t = i / (strandCount - 1); // 0..1
    const offset = (i - strandCount / 2) * spread;
    const wave = Math.sin(phase + i * freq) * 26;

    // Flowing diagonal tusk contour from mid-left/bottom-left sweeping upward-right
    const x0 = round(-28 + t * 54);
    const y0 = round(anchorY + 210 + offset * 1.15);

    const cx1 = round(110 + t * 75 + wave);
    const cy1 = round(anchorY + 135 - sweepLift * 0.4 + offset * 0.6 + twist * t);

    const cx2 = round(255 + t * 65 - wave * 0.7);
    const cy2 = round(anchorY - sweepLift * 0.75 + offset * 0.45 - twist * (1 - t));

    const x3 = round(452);
    const y3 = round(anchorY - 125 + offset * 1.25 + wave * 0.4);

    const isGold =
      i === goldIndexA || i === goldIndexB || i === Math.floor(strandCount / 2);
    const centerWeight = 1 - Math.abs(t - 0.5) * 1.45;
    const opacity = round(
      isGold
        ? Math.max(0.42, 0.72 * centerWeight + 0.18)
        : Math.max(0.14, 0.48 * centerWeight + 0.1),
    );

    strands.push({
      d: `M ${x0} ${y0} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x3} ${y3}`,
      strokeWidth: isGold ? 1.15 : 0.72,
      opacity,
      isGold,
    });
  }

  // Minimal celestial / ivory-pinpoint accents along the sculptural curve
  const stars: CrestStar[] = [];
  const starCount = 5;
  for (let i = 0; i < starCount; i += 1) {
    stars.push({
      cx: round(215 + rand() * 165),
      cy: round(86 + rand() * 210),
      r: round(1.2 + rand() * 1.5),
      opacity: round(0.35 + rand() * 0.45),
      isGold: i % 2 === 0,
    });
  }

  const patternCode = hash.toString(16).toUpperCase().padStart(8, "0");
  const angleDeg = Math.round(rand() * 360);

  return { strands, stars, patternCode, angleDeg };
}
