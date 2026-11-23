import type { BrowserState } from "../browser/store";
import type { ClosedTab } from "../browser/types";
import { cleanedTabsFor } from "./closedTabs";

export type ArchiveSource = "closed" | "cleaned";
export type ArchiveFilter = "all" | ArchiveSource | "little";
export type ArchiveEntry = { id: string; source: ArchiveSource; url: string; title: string; favicon: string | null; closedAt: number; small: boolean; folder?: number };

type ArchiveState = Pick<BrowserState, "windows" | "closedTabs" | "cleanedTabs" | "privateCleanedTabs"> & Partial<Pick<BrowserState, "closedGroups">>;

const entryOf = (c: ClosedTab, source: ArchiveSource): ArchiveEntry => ({
  id: c.id,
  source,
  url: c.tab.url,
  title: c.tab.customTitle || c.tab.title || c.tab.url,
  favicon: c.tab.favicon ?? null,
  closedAt: c.closedAt,
  small: !!c.small,
});

export function archiveEntries(s: ArchiveState, windowId: string, profileId: string | null): ArchiveEntry[] {
  const mine = (c: ClosedTab) => (profileId === null || c.tab.profileId === profileId) && !!c.tab.url;
  const closed = s.closedTabs.filter(mine).map((c) => entryOf(c, "closed"));
  const cleaned = cleanedTabsFor(s, windowId).filter(mine).map((c) => entryOf(c, "cleaned"));
  const folders = (s.closedGroups ?? [])
    .filter((g) => g.tabs.length > 0 && (profileId === null || g.tabs[0]!.profileId === profileId))
    .map((g): ArchiveEntry => ({ id: g.id, source: "closed", url: g.tabs[0]!.url, title: g.group.name || "Folder", favicon: null, closedAt: g.closedAt, small: false, folder: g.tabs.length }));
  return [...closed, ...cleaned, ...folders].sort((a, b) => b.closedAt - a.closedAt);
}

export const archiveShown = (entries: readonly ArchiveEntry[], filter: ArchiveFilter): ArchiveEntry[] =>
  filter === "all" ? [...entries] : filter === "little" ? entries.filter((e) => e.small) : entries.filter((e) => e.source === filter);
