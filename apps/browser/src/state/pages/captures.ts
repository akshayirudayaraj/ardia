export type SavedCapture = { path: string; title: string; url: string; at: number };

const MAX_CAPTURES = 200;

export const isCaptures = (v: unknown): v is SavedCapture[] =>
  Array.isArray(v) &&
  v.length <= MAX_CAPTURES &&
  v.every((c) => !!c && typeof c === "object" && !Array.isArray(c) && typeof c.path === "string" && c.path.startsWith("/") && typeof c.title === "string" && typeof c.url === "string" && typeof c.at === "number");

export const withCapture = (list: readonly SavedCapture[], capture: SavedCapture): SavedCapture[] => [capture, ...list.filter((c) => c.path !== capture.path)].slice(0, MAX_CAPTURES);

export const withoutCapture = (list: readonly SavedCapture[], path: string): SavedCapture[] => list.filter((c) => c.path !== path);
