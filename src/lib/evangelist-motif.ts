/**
 * Deterministic IvorySQL Evangelist "Beacon & Soundwave" procedural motif.
 * Uses FNV-1a 32-bit hash + Mulberry32 PRNG seeded from each Evangelist's ID
 * to generate unique concentric acoustic broadcast rings, radiating beacon rays,
 * and subtle starlight accents — visually distinct from the Contributor Card's
 * diagonal tusk moire lines.
 */

export interface SoundwaveArc {
  d: string;
  strokeWidth: number;
  opacity: number;
  isGold: boolean;
  dashed?: string;
}

export interface BeaconRay {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  strokeWidth: number;
  opacity: number;
  isGold: boolean;
}

export interface BeaconSpark {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  isGold: boolean;
}

export interface EvangelistBeaconMotif {
  cx: number;
  cy: number;
  arcs: SoundwaveArc[];
  rays: BeaconRay[];
  sparks: BeaconSpark[];
  starPath: string;
  code: string;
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

function polar(cx: number, cy: number, r: number, rad: number): [number, number] {
  return [round(cx + r * Math.cos(rad)), round(cy + r * Math.sin(rad))];
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startRad: number,
  endRad: number,
): string {
  const [x1, y1] = polar(cx, cy, r, startRad);
  const [x2, y2] = polar(cx, cy, r, endRad);
  const delta = ((endRad - startRad) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const largeArc = delta > Math.PI ? 1 : 0;
  return `M ${x1} ${y1} A ${round(r)} ${round(r)} 0 ${largeArc} 1 ${x2} ${y2}`;
}

export function generateEvangelistMotif(seedInput: string): EvangelistBeaconMotif {
  const normalized = (seedInput || "ivorysql-evangelist").trim().toLowerCase();
  const hash = fnv1a32(normalized);
  const rand = mulberry32(hash);

  // Focal beacon position in the upper-right quadrant (420 x 580 canvas)
  const cx = round(296 + (rand() - 0.5) * 34);
  const cy = round(166 + (rand() - 0.5) * 30);

  const arcs: SoundwaveArc[] = [];
  const ringCount = 9;
  const baseAngle = rand() * Math.PI * 2;

  for (let i = 0; i < ringCount; i += 1) {
    const r = 24 + i * 21 + (rand() - 0.5) * 4;
    const segments = i < 3 ? 2 : 3;
    const segStep = (Math.PI * 2) / segments;
    const ringRot = baseAngle + i * (0.42 + rand() * 0.25);

    for (let s = 0; s < segments; s += 1) {
      const span = segStep * (0.48 + rand() * 0.34);
      const start = ringRot + s * segStep;
      const end = start + span;
      const isGold = i % 2 === 0 || (i === 1 && s === 0);
      const fade = Math.max(0.16, 0.78 - i * 0.068);

      arcs.push({
        d: describeArc(cx, cy, r, start, end),
        strokeWidth: i < 2 ? 1.35 : isGold ? 1.05 : 0.8,
        opacity: round(fade),
        isGold,
        dashed: i % 4 === 3 && s === 1 ? "3 5" : undefined,
      });
    }
  }

  // Radiating beacon light beams
  const rays: BeaconRay[] = [];
  const rayCount = 12;
  for (let i = 0; i < rayCount; i += 1) {
    const angle = baseAngle * 0.5 + (i / rayCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const innerR = 14 + rand() * 14;
    const outerR = i % 3 === 0 ? 155 + rand() * 55 : 82 + rand() * 48;
    const [x1, y1] = polar(cx, cy, innerR, angle);
    const [x2, y2] = polar(cx, cy, outerR, angle);
    rays.push({
      x1,
      y1,
      x2,
      y2,
      strokeWidth: i % 3 === 0 ? 0.95 : 0.65,
      opacity: round(i % 3 === 0 ? 0.42 : 0.22),
      isGold: i % 2 === 0,
    });
  }

  // Constellation sparks along the broadcast wave
  const sparks: BeaconSpark[] = [];
  for (let i = 0; i < 8; i += 1) {
    const angle = rand() * Math.PI * 2;
    const dist = 38 + rand() * 145;
    const [sx, sy] = polar(cx, cy, dist, angle);
    sparks.push({
      cx: sx,
      cy: sy,
      r: round(1.3 + rand() * 1.8),
      opacity: round(0.4 + rand() * 0.48),
      isGold: i % 2 === 0,
    });
  }

  // Crisp 4-point beacon star at the focal origin
  const outer = 11;
  const inner = 3.2;
  const starPts: string[] = [];
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? outer : inner;
    const [px, py] = polar(cx, cy, r, angle);
    starPts.push(`${i === 0 ? "M" : "L"} ${px} ${py}`);
  }
  const starPath = `${starPts.join(" ")} Z`;
  const code = hash.toString(16).toUpperCase().padStart(8, "0");

  return { cx, cy, arcs, rays, sparks, starPath, code };
}
