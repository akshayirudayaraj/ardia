export type EaselItem = { id: string; kind: "text" | "image" | "box"; x: number; y: number; width: number; height: number; text: string; path: string };
export type Easel = { id: string; title: string; items: EaselItem[]; updatedAt: number };

const MAX_EASELS = 100;
const MAX_ITEMS = 200;
const finite = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

export const isEaselItem = (v: unknown): v is EaselItem => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const i = v as Record<string, unknown>;
  return (
    typeof i.id === "string" && !!i.id && (i.kind === "text" || i.kind === "image" || i.kind === "box") &&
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
  const body = items.filter((i) => i.kind !== "box").map((i) => (i.kind === "image" ? `![Capture](${encodeURI(`file://${i.path}`)})` : i.text.trim())).filter(Boolean);
  return [`# ${easelTitle(e)}`, ...body].join("\n\n") + "\n";
}
