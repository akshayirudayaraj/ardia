import type { BrowserState } from "../browser/store";
import type { ClosedTab } from "../browser/types";
import { cleanedTabsFor } from "./closedTabs";

export type ArchiveSource = "closed" | "cleaned";
export type ArchiveFilter = "all" | ArchiveSource;
export type ArchiveEntry = { id: string; source: ArchiveSource; url: string; title: string; favicon: string | null; closedAt: number; small: boolean };

type ArchiveState = Pick<BrowserState, "windows" | "closedTabs" | "cleanedTabs" | "privateCleanedTabs">;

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
  return [...closed, ...cleaned].sort((a, b) => b.closedAt - a.closedAt);
}

export const archiveShown = (entries: readonly ArchiveEntry[], filter: ArchiveFilter): ArchiveEntry[] =>
  filter === "all" ? [...entries] : entries.filter((e) => e.source === filter);
