import { useBrowser, type BrowserState } from "../browser/store";
import { focusedWindowOf } from "../windows/ui";

type ArchiveState = Pick<BrowserState, "windows" | "tabs">;

export function staleLittleWindows(s: ArchiveState, focused: string | null, afterMinutes: number | null, now: number): string[] {
  if (!afterMinutes || !(afterMinutes > 0)) return [];
  const cutoff = now - afterMinutes * 60_000;
  return Object.values(s.windows)
    .filter((w) => w.kind === "small" && w.id !== focused)
    .filter((w) => {
      const tabs = w.tabIds.map((id) => s.tabs[id]).filter((t) => !!t);
      return tabs.length > 0 && tabs.every((t) => t.lastActiveAt < cutoff && w.createdAt < cutoff);
    })
    .map((w) => w.id);
}

let started = false;
const CHECK_EVERY_MS = 60_000;

export function startLittleArdiaAutoArchive() {
  if (started) return;
  started = true;
  setInterval(() => {
    const s = useBrowser.getState();
    for (const id of staleLittleWindows(s, focusedWindowOf(s), s.settings.archiveLittleWindowsAfterMinutes, Date.now())) useBrowser.getState().closeWindow(id);
  }, CHECK_EVERY_MS);
}
