import { importArcCaptures, saveCapture } from "../../platform/clipboard";
import { revealFile } from "../../platform/files";
import { webviews } from "../../platform/webviews";
import { showToast } from "../app/toasts";
import { activeTab, resolveWindowId, tabTitle } from "../browser/model";
import { useBrowser } from "../browser/store";
import { isSavedCapture, mergedCaptures, withCapture } from "./captures";
import { beginCaptureSelect, type Crop } from "./captureSelect";
import { profileAccentOf } from "../profiles/looks";
import { playEffect } from "../app/sounds";

export const portraitColor = (accent: string | undefined): string => (accent && /^#[0-9a-f]{6}$/i.test(accent) ? accent : "default");

const two = (n: number) => String(n).padStart(2, "0");

export function captureName(title: string, at: Date): string {
  const day = `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`;
  const time = `${two(at.getHours())}.${two(at.getMinutes())}.${two(at.getSeconds())}`;
  const page = title.replace(/[\\/:*?"<>|\n\r\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  return `Capture ${day} at ${time}${page ? ` ${page}` : ""}`;
}

export function startCapture(windowId?: string | null) {
  const s = useBrowser.getState();
  const id = resolveWindowId(s, windowId);
  const tab = id ? activeTab(s, id) : undefined;
  if (tab?.url) beginCaptureSelect(tab.id);
}

export async function capturePage(windowId?: string | null, crop: Crop | null = null, portrait = false, clipboardOnly = false): Promise<string | null> {
  const s = useBrowser.getState();
  const id = resolveWindowId(s, windowId);
  const tab = id ? activeTab(s, id) : undefined;
  if (!id || !tab?.url) return null;
  const picture = await webviews.get(tab.id)?.capturePicture(1).catch(() => null);
  const path = picture ? await saveCapture(picture.data, clipboardOnly ? "" : captureName(tabTitle(tab), new Date()), true, crop, portrait ? portraitColor(profileAccentOf(s.profiles[tab.profileId])) : "").catch(() => null) : null;
  if (path === null) {
    showToast(id, "Couldn't Capture This Page", "Try again when the page is showing.", { icon: "exclamationmark.triangle" });
    return null;
  }
  if (clipboardOnly) {
    playEffect("capture");
    showToast(id, "Capture Copied", undefined, { icon: "camera.viewfinder" });
    return path;
  }
  const now = useBrowser.getState();
  now.updateSettings({ captures: withCapture(now.settings.captures, { path, title: tabTitle(tab), url: tab.url, at: Date.now() }) });
  playEffect("capture");
  showToast(id, "Capture Copied", "Saved to Arc Captures in Pictures.", { icon: "camera.viewfinder", action: { title: "Show", run: () => void revealFile(path) } });
  return path;
}

export const ARC_DATA_FOLDER = "~/Library/Application Support/Arc";
export const ARC_CAPTURES_FOLDER = "~/Pictures/Arc Captures";

export async function importArcCaptureFiles(windowId: string, arcFolder = ARC_DATA_FOLDER, destination = ARC_CAPTURES_FOLDER): Promise<number> {
  const found = await importArcCaptures(arcFolder, destination).catch(() => []);
  const s = useBrowser.getState();
  const before = s.settings.captures;
  const captures = mergedCaptures(before, found.filter(isSavedCapture));
  s.updateSettings({ captures });
  const added = captures.length - before.length;
  showToast(windowId, found.length ? `Imported ${added} Arc ${added === 1 ? "Capture" : "Captures"}` : "No Arc Captures Found", found.length ? "They are in the Media section of the Library." : undefined, { icon: "photo.on.rectangle" });
  return added;
}
