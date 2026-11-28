import { saveStitchedCapture } from "../../platform/clipboard";
import { webviews } from "../../platform/webviews";
import { showToast } from "../app/toasts";
import { activeTab, resolveWindowId, tabTitle } from "../browser/model";
import { useBrowser } from "../browser/store";
import { captureName } from "./capture";
import { withCapture } from "./captures";
import { playEffect } from "../app/sounds";

export const MAX_FULL_PAGE_TILES = 40;

export function fullPageStops(pageHeight: number, viewport: number, max = MAX_FULL_PAGE_TILES): number[] {
  if (!(viewport > 0) || !(pageHeight > 0)) return [];
  const last = Math.max(0, Math.round(pageHeight - viewport));
  const stops: number[] = [];
  for (let y = 0; y < last && stops.length < max - 1; y += Math.round(viewport)) stops.push(y);
  stops.push(Math.min(last, stops.length ? stops[stops.length - 1]! + Math.round(viewport) : 0));
  return stops;
}

const MAX_PAGE_HEIGHT = 400_000;
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

export function pageMetrics(raw: unknown): { height: number; viewport: number; y: number } | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const viewport = num(r.viewport);
  const height = num(r.height);
  if (viewport === null || height === null || viewport < 50 || viewport > 20_000) return null;
  return { viewport, height: Math.min(MAX_PAGE_HEIGHT, Math.max(viewport, height)), y: Math.min(MAX_PAGE_HEIGHT, Math.max(0, num(r.y) ?? 0)) };
}

export function scrolledTo(raw: unknown, viewport: number): number | null {
  const y = raw && typeof raw === "object" ? num((raw as Record<string, unknown>).y) : null;
  return y === null || y < 0 || y > MAX_PAGE_HEIGHT ? null : y / viewport;
}

const MEASURE = `post("result", JSON.stringify({ height: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0), viewport: innerHeight, y: scrollY }))`;
const scrollTo = (y: number) => `scrollTo({ top: ${y}, behavior: "instant" }); requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => post("result", JSON.stringify({ y: scrollY })), 120)))`;

const UNSTICK = `(() => {
  const saved = (window.__ardiaCaptureSaved = []);
  for (const el of document.querySelectorAll("body *")) {
    const position = getComputedStyle(el).position;
    if (position !== "sticky" && position !== "fixed") continue;
    saved.push([el, el.style.getPropertyValue("position"), el.style.getPropertyPriority("position")]);
    el.style.setProperty("position", position === "sticky" ? "static" : "absolute", "important");
    if (saved.length >= 500) break;
  }
  post("result", JSON.stringify({ y: scrollY }));
})()`;
const RESTICK = `(() => {
  for (const [el, value, priority] of window.__ardiaCaptureSaved || []) {
    if (value) el.style.setProperty("position", value, priority);
    else el.style.removeProperty("position");
  }
  window.__ardiaCaptureSaved = [];
  post("result", JSON.stringify({ y: scrollY }));
})()`;

const deadline = <T,>(p: Promise<T>, ms: number): Promise<T | null> => Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), ms))]);

export async function captureFullPage(windowId?: string | null): Promise<string | null> {
  const s = useBrowser.getState();
  const id = resolveWindowId(s, windowId);
  const tab = id ? activeTab(s, id) : undefined;
  const view = tab ? webviews.get(tab.id) : undefined;
  if (!id || !tab?.url || !view) return null;
  const fail = () => {
    showToast(id, "Couldn\u2019t Capture the Full Page", "Try again when the page has loaded.", { icon: "exclamationmark.triangle" });
    return null;
  };
  const page = pageMetrics(await deadline(view.evaluate(MEASURE), 3000).catch(() => null));
  if (!page) return fail();
  await deadline(view.evaluate(UNSTICK), 3000).catch(() => null);
  const tiles: string[] = [];
  const offsets: number[] = [];
  for (const stop of fullPageStops(page.height, page.viewport)) {
    const at = scrolledTo(await deadline(view.evaluate(scrollTo(stop)), 3000).catch(() => null), page.viewport);
    const picture = at === null ? null : await view.capturePicture(1).catch(() => null);
    if (at === null || !picture) break;
    tiles.push(picture.data);
    offsets.push(at);
  }
  await deadline(view.evaluate(RESTICK), 3000).catch(() => null);
  void view.evaluate(scrollTo(page.y)).catch(() => {});
  if (!tiles.length) return fail();
  const path = await saveStitchedCapture(tiles, offsets, `${captureName(tabTitle(tab), new Date())} full page`, true).catch(() => null);
  if (!path) return fail();
  const now = useBrowser.getState();
  now.updateSettings({ captures: withCapture(now.settings.captures, { path, title: tabTitle(tab), url: tab.url, at: Date.now() }) });
  playEffect("capture");
  showToast(id, "Full Page Captured", "Saved to Arc Captures in Pictures and copied.", { icon: "camera.viewfinder" });
  return path;
}
