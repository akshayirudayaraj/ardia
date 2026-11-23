export type SavedCapture = { path: string; title: string; url: string; at: number };

const MAX_CAPTURES = 2000;

export const isSavedCapture = (c: unknown): c is SavedCapture => {
  if (!c || typeof c !== "object" || Array.isArray(c)) return false;
  const v = c as Record<string, unknown>;
  return typeof v.path === "string" && v.path.startsWith("/") && typeof v.title === "string" && typeof v.url === "string" && typeof v.at === "number";
};

export const isCaptures = (v: unknown): v is SavedCapture[] => Array.isArray(v) && v.length <= MAX_CAPTURES && v.every(isSavedCapture);

export const withCapture = (list: readonly SavedCapture[], capture: SavedCapture): SavedCapture[] => [capture, ...list.filter((c) => c.path !== capture.path)].slice(0, MAX_CAPTURES);

export const withoutCapture = (list: readonly SavedCapture[], path: string): SavedCapture[] => list.filter((c) => c.path !== path);

export function mergedCaptures(list: readonly SavedCapture[], imported: readonly SavedCapture[]): SavedCapture[] {
  const have = new Set(list.map((c) => c.path));
  return [...list, ...imported.filter((c) => !have.has(c.path))].sort((a, b) => b.at - a.at).slice(0, MAX_CAPTURES);
}
