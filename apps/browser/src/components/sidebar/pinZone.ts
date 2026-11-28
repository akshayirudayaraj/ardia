import { activeLook } from "../../lib/activeLook";

const TILE_GAPS = { plain: 6, arc: 8 } as const;
export const tileGap = () => (activeLook().arcRows ? TILE_GAPS.arc : TILE_GAPS.plain);
const MIN_TILE = 50;
const BALANCED_MAX_COLUMNS = 4;
export const PIN_ZONE_HYSTERESIS = 6;

type Area = { x: number; y: number; w: number };

function gridColumns(count: number, innerWidth: number, balanced: boolean) {
  const fit = Math.max(1, Math.floor((innerWidth + tileGap()) / (MIN_TILE + tileGap())));
  if (!balanced) return Math.min(count || 1, fit);
  const rows = Math.ceil((count || 1) / Math.min(BALANCED_MAX_COLUMNS, fit));
  return Math.ceil((count || 1) / rows);
}

export function pinGrid(count: number, innerWidth: number, balanced = false) {
  const columns = gridColumns(count, innerWidth, balanced);
  const width = Math.floor(((innerWidth - tileGap() * (columns - 1)) / columns) * 2) / 2;
  return { columns, width };
}

export function pinGridHeight(count: number, innerWidth: number, tileHeight: number, balanced = false): number {
  const rows = Math.max(1, Math.ceil(count / pinGrid(count, innerWidth, balanced).columns));
  return rows * tileHeight + (rows - 1) * tileGap();
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function pinSlot(grid: Area, count: number, tileHeight: number, x: number, y: number, balanced = false): number {
  const { columns, width } = pinGrid(count, grid.w, balanced);
  const rows = Math.max(1, Math.ceil(count / columns));
  const row = clamp(Math.floor((y - grid.y + tileGap() / 2) / (tileHeight + tileGap())), 0, rows - 1);
  const column = clamp(Math.floor((x - grid.x + tileGap() / 2) / (width + tileGap())), 0, columns - 1);
  return clamp(row * columns + column, 0, Math.max(0, count - 1));
}

export function overPins(y: number, listTop: number, wasOver: boolean, hysteresis = PIN_ZONE_HYSTERESIS): boolean {
  return y < listTop + (wasOver ? hysteresis : -hysteresis);
}
