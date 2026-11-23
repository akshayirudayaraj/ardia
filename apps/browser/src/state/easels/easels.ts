export type EaselItem = { id: string; kind: "text" | "image" | "box" | "stroke"; x: number; y: number; width: number; height: number; text: string; path: string; points?: number[] };

export const MAX_STROKE_POINTS = 1500;
export type Easel = { id: string; title: string; items: EaselItem[]; updatedAt: number };

const MAX_EASELS = 100;
const MAX_ITEMS = 200;
const finite = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

const isPoints = (v: unknown): v is number[] => Array.isArray(v) && v.length >= 2 && v.length % 2 === 0 && v.length <= 2 * MAX_STROKE_POINTS && v.every(finite);

export const isEaselItem = (v: unknown): v is EaselItem => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const i = v as Record<string, unknown>;
  return (
    typeof i.id === "string" && !!i.id && (i.kind === "text" || i.kind === "image" || i.kind === "box" || (i.kind === "stroke" && isPoints(i.points))) &&
    finite(i.x) && finite(i.y) && finite(i.width) && finite(i.height) && i.width > 0 && i.height > 0 &&
    typeof i.text === "string" && i.text.length <= 20_000 && typeof i.path === "string"
  );
};

export const isEasel = (v: unknown): v is Easel => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const e = v as Record<string, unknown>;
  return typeof e.id === "string" && !!e.id && typeof e.title === "string" && finite(e.updatedAt) && Array.isArray(e.items) && e.items.length <= MAX_ITEMS && e.items.every(isEaselItem);
};

export const isEasels = (v: unknown): v is Easel[] => Array.isArray(v) && v.length <= MAX_EASELS && v.every(isEasel) && new Set(v.map((e) => (e as Easel).id)).size === v.length;

export const easelTitle = (e: Pick<Easel, "title">) => e.title.trim() || "Untitled Easel";

export const withEasel = (easels: readonly Easel[], easel: Easel): Easel[] => [easel, ...easels.filter((e) => e.id !== easel.id)].slice(0, MAX_EASELS);

export const withoutEasel = (easels: readonly Easel[], id: string): Easel[] => easels.filter((e) => e.id !== id);

const STEP = 24;

export function placedItem(easel: Pick<Easel, "items">, item: Omit<EaselItem, "x" | "y">): EaselItem {
  const n = easel.items.length % 10;
  return { ...item, x: 32 + n * STEP, y: 32 + n * STEP };
}

export const withItem = (easel: Easel, item: EaselItem, at: number): Easel => ({ ...easel, items: [...easel.items.filter((i) => i.id !== item.id), item].slice(-MAX_ITEMS), updatedAt: at });

export const withoutItem = (easel: Easel, id: string, at: number): Easel => ({ ...easel, items: easel.items.filter((i) => i.id !== id), updatedAt: at });

export function movedItem(item: EaselItem, dx: number, dy: number): EaselItem {
  return { ...item, x: Math.max(0, Math.round(item.x + dx)), y: Math.max(0, Math.round(item.y + dy)) };
}

export const MIN_ITEM = { width: 140, height: 60 } as const;

export function resizedItem(item: EaselItem, dx: number, dy: number): EaselItem {
  return { ...item, width: Math.max(MIN_ITEM.width, Math.round(item.width + dx)), height: Math.max(MIN_ITEM.height, Math.round(item.height + dy)) };
}

export const easelExtent = (e: Pick<Easel, "items">) => ({
  width: Math.max(0, ...e.items.map((i) => i.x + i.width)),
  height: Math.max(0, ...e.items.map((i) => i.y + i.height)),
});

export function easelMarkdown(e: Easel): string {
  const items = [...e.items].sort((a, b) => a.y - b.y || a.x - b.x);
  const body = items.filter((i) => i.kind !== "box" && i.kind !== "stroke").map((i) => (i.kind === "image" ? `![Capture](${encodeURI(`file://${i.path}`)})` : i.text.trim())).filter(Boolean);
  return [`# ${easelTitle(e)}`, ...body].join("\n\n") + "\n";
}

export function strokeItem(id: string, points: readonly number[]): EaselItem | null {
  const kept = points.slice(0, 2 * MAX_STROKE_POINTS).filter(finite);
  if (kept.length < 2 || kept.length % 2) return null;
  const xs = kept.filter((_, i) => i % 2 === 0);
  const ys = kept.filter((_, i) => i % 2 === 1);
  const left = Math.max(0, Math.min(...xs));
  const top = Math.max(0, Math.min(...ys));
  return {
    id,
    kind: "stroke",
    x: Math.round(left),
    y: Math.round(top),
    width: Math.max(1, Math.round(Math.max(...xs) - left)),
    height: Math.max(1, Math.round(Math.max(...ys) - top)),
    text: "",
    path: "",
    points: kept.map((v, i) => Math.round((v - (i % 2 === 0 ? left : top)) * 10) / 10),
  };
}

export function strokeDots(points: readonly number[], spacing = 2): number[] {
  const out: number[] = [];
  for (let i = 0; i + 3 < points.length; i += 2) {
    const [x0, y0, x1, y1] = [points[i]!, points[i + 1]!, points[i + 2]!, points[i + 3]!];
    const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / spacing));
    for (let s = 0; s < steps; s++) out.push(x0 + ((x1 - x0) * s) / steps, y0 + ((y1 - y0) * s) / steps);
  }
  if (points.length >= 2) out.push(points[points.length - 2]!, points[points.length - 1]!);
  return out;
}

export const lastStrokeId = (e: Pick<Easel, "items">): string | null => [...e.items].reverse().find((i) => i.kind === "stroke")?.id ?? null;
