import { create } from "zustand";

export type Crop = [x: number, y: number, width: number, height: number];
type Point = { x: number; y: number };

export const useCaptureSelect = create<{ tabId: string | null; quick: boolean; dragging: boolean }>()(() => ({ tabId: null, quick: false, dragging: false }));

export const beginCaptureSelect = (tabId: string, quick = false) => useCaptureSelect.setState({ tabId, quick, dragging: false });
export const endCaptureSelect = () => useCaptureSelect.setState({ tabId: null, quick: false, dragging: false });

const MIN_SIDE = 8;

export function selectionRect(from: Point, to: Point, size: { width: number; height: number }) {
  const clampX = (v: number) => Math.min(size.width, Math.max(0, v));
  const clampY = (v: number) => Math.min(size.height, Math.max(0, v));
  const left = clampX(Math.min(from.x, to.x));
  const top = clampY(Math.min(from.y, to.y));
  return { left, top, width: clampX(Math.max(from.x, to.x)) - left, height: clampY(Math.max(from.y, to.y)) - top };
}

export function cropOf(from: Point, to: Point, size: { width: number; height: number }): Crop | null {
  if (size.width <= 0 || size.height <= 0) return null;
  const r = selectionRect(from, to, size);
  if (r.width < MIN_SIDE || r.height < MIN_SIDE) return null;
  return [r.left / size.width, r.top / size.height, r.width / size.width, r.height / size.height];
}
