export const particleCount = (mobile: boolean) => (mobile ? 2500 : 7000);
export const HAIR_STRANDS = 60;

/** Fasi dello scroll: pausa sulla forma, trasformazione, pausa sulla forma successiva. */
const HOLD = 0.1;

/**
 * Trasforma il progresso (0→1) in: segmento (0 = ciocca→forbici, 1 = forbici→scritta),
 * blend (0→1, con easing) e cloud (0→1→0, massimo a metà passaggio: la nuvola morbida).
 */
export function morphWeights(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  const seg = p < 0.5 ? 0 : 1;
  const local = seg === 0 ? p * 2 : (p - 0.5) * 2; // 0..1 dentro il segmento
  const span = 1 - HOLD * 2;
  const raw = Math.max(0, Math.min(1, (local - HOLD) / span));
  const blend = raw * raw * (3 - 2 * raw);
  // A fine percorso la scritta è completa (blend 1), a metà il passaggio è "sciolto".
  return { segment: seg, blend: p >= 1 ? 1 : blend, cloud: Math.sin(raw * Math.PI) };
}

/** Pseudo-casuale deterministico, così le forme sono identiche a ogni caricamento. */
export function rand(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Ciocca di capelli: 60 fili ondulati che partono raccolti in alto e si aprono verso il basso. */
export function makeHair(count: number, scale = 1) {
  const points = new Float32Array(count * 3);
  const perStrand = Math.ceil(count / HAIR_STRANDS);
  for (let i = 0; i < count; i++) {
    const strand = i % HAIR_STRANDS;
    const k = Math.floor(i / HAIR_STRANDS);
    const t = perStrand > 1 ? k / (perStrand - 1) : 0;
    const s = strand / (HAIR_STRANDS - 1) - 0.5; // -0.5 .. 0.5
    const phase = s * 1.2 + rand(strand) * 0.5;
    const width = 0.28 + t * 1.35; // si apre verso le punte
    const wave = Math.sin(t * Math.PI * 2.1 + 0.6 + phase * 0.6) * (0.35 + t * 0.55);
    const curl = Math.sin(t * Math.PI * 5.2 + phase * 3) * 0.05 * t;
    const x = wave + s * width + curl;
    const y = 2.05 - t * 4.1 - Math.cos(s * Math.PI) * 0.06;
    const z = Math.cos(t * Math.PI * 2.1 + phase) * 0.32 + s * 0.25;
    const jitter = 0.018;
    points[i * 3] = (x + (rand(i * 3.1) - 0.5) * jitter) * scale;
    points[i * 3 + 1] = (y + (rand(i * 5.7) - 0.5) * jitter) * scale;
    points[i * 3 + 2] = (z + (rand(i * 9.3) - 0.5) * jitter) * scale;
  }
  return points;
}

/** Campiona i pixel pieni di un canvas e li trasforma in punti 3D centrati. */
export function sampleCanvas(
  canvas: HTMLCanvasElement,
  count: number,
  width: number,
  depth: number,
) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const result = new Float32Array(count * 3);
  if (!ctx) return result;
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const hits: number[] = [];
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      if ((pixels[(y * canvas.width + x) * 4 + 3] ?? 0) > 110) {
        hits.push(x, y);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const total = hits.length / 2;
  if (!total) return result;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const unit = width / Math.max(1, maxX - minX);
  for (let i = 0; i < count; i++) {
    const index = Math.floor(rand(i * 1.37 + 0.5) * total) * 2;
    const px = (hits[index] ?? 0) + (rand(i * 2.3) - 0.5) * 2;
    const py = (hits[index + 1] ?? 0) + (rand(i * 4.1) - 0.5) * 2;
    result[i * 3] = (px - cx) * unit;
    result[i * 3 + 1] = (cy - py) * unit;
    result[i * 3 + 2] = (rand(i * 6.9) - 0.5) * depth;
  }
  return result;
}

export type Fit = { width: number; height: number };

/**
 * Crea le tre forme già scalate per lo spazio disponibile (in unità della scena).
 * - ciocca: ~2.6 × 4.1
 * - forbici: sagoma dell'icona Scissors di lucide-react, con spessore 3D
 * - scritta "RIFLESSI" in Cormorant Garamond
 */
export function makeTargets(count: number, fit: Fit = { width: 9, height: 4.4 }) {
  const hairScale = Math.min(1, fit.height / 4.3, fit.width / 3.2);
  const hair = makeHair(count, hairScale);
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 480;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { hair, scissors: hair, word: hair };

  // Scritta
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '600 230px "Cormorant Garamond", Georgia, serif';
  if ("letterSpacing" in ctx)
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "14px";
  ctx.fillText("RIFLESSI", 700, 250, 1360);
  const wordWidth = Math.min(7.4, fit.width * 0.92);
  const word = sampleCanvas(canvas, count, wordWidth, 0.16);

  // Forbici (icona lucide "Scissors", viewBox 24×24)
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(700 - 12 * 19, 240 - 12 * 19);
  ctx.scale(19, 19);
  ctx.strokeStyle = "white";
  ctx.lineWidth = 1.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.arc(6, 6, 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(6, 18, 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.stroke(new Path2D("M8.12 8.12 12 12"));
  ctx.stroke(new Path2D("M20 4 8.12 15.88"));
  ctx.stroke(new Path2D("M14.8 14.8 20 20"));
  ctx.restore();
  const scissorsSize = Math.min(3.9, fit.height * 0.92, fit.width * 0.85);
  const scissors = sampleCanvas(canvas, count, scissorsSize, 0.55 * (scissorsSize / 3.9));

  return { hair, scissors, word };
}
