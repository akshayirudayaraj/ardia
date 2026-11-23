import { useShallow } from "zustand/react/shallow";
import { useBrowser } from "../browser/store";
import { plural, profileFor } from "../browser/model";
import type { Profile } from "../browser/types";
import { bookmarkRoots } from "../bookmarks/bookmarks";
import { historyOf } from "../history/history";
import type { Settings } from "../settings/settings";
import { useLookValue } from "../tabs/tabWatch";
import { useBasePaletteValue } from "../config/hooks";
import type { BasePalette } from "../../lib/themeFile";
import { topAppSiblings } from "../pins/topApps";
import { sharingProfiles } from "./profiles";
import { useProfileOpened } from "./profileLoading";

export function useProfileRecords(): Record<string, Profile>;
export function useProfileRecords<T>(select: (profiles: Record<string, Profile>) => T): T;
export function useProfileRecords<T>(select?: (profiles: Record<string, Profile>) => T) {
  return useBrowser((s) => (select ? select(s.profiles) : s.profiles));
}

export function useProfileOrder(): string[];
export function useProfileOrder<T>(select: (order: string[]) => T): T;
export function useProfileOrder<T>(select?: (order: string[]) => T) {
  return useBrowser((s) => (select ? select(s.profileOrder) : s.profileOrder));
}

export const useDataSharingProfileIds = (): string[] => useBrowser(useShallow((s) => s.profileOrder.filter((id) => sharingProfiles(s, id).length > 0)));

export const useTopAppSiblingNames = (profileId: string): string[] => useBrowser(useShallow((s) => topAppSiblings(s, profileId).map((id) => s.profiles[id]!.name)));

export const useProfileName = (profileId: string): string => useBrowser((s) => profileFor(s, profileId).name);

export const useWindowProfileValue = <T>(windowId: string, select: (profile: Profile | undefined) => T): T =>
  useBrowser((s) => select(s.profiles[s.windows[windowId]?.profileId ?? ""]));

type ProfileLook<T> = (profile: Profile | undefined, appDark: boolean, settings: Settings, palette: BasePalette | null) => T;

export const useProfileLook = <T>(profileId: string, look: ProfileLook<T>): T => useLookValue(profileId, look);

export function useProfileLooks<T>(pages: readonly { id: string }[], look: ProfileLook<T>): T[] {
  const palette = useBasePaletteValue();
  return useBrowser(useShallow((s) => pages.map((p) => look(s.profiles[p.id], s.ui.appDark, s.settings, palette))));
}

export const useCreateProfileShareDefault = (windowId: string | null): string =>
  useBrowser((s) => (windowId && s.windows[windowId]?.kind !== "private" ? s.windows[windowId]!.profileId : s.settings.defaultProfileId));

export const useProfileDataStats = (profileId: string): string => {
  const opened = useProfileOpened(profileId);
  return useBrowser((s) => {
    const roots = bookmarkRoots(s, profileId);
    let bookmarks = 0;
    const walk = (id: string) => {
      const n = s.bookmarks.nodes[id];
      if (n?.kind === "url") bookmarks++;
      if (n?.kind === "folder") n.children.forEach(walk);
    };
    if (roots) [roots.bar, roots.other].forEach(walk);
    const history = opened ? `${plural(historyOf(s, profileId).length, "page")} in history` : "History not loaded yet";
    return `${history} · ${plural(bookmarks, "bookmark")}`;
  });
};

export type SpaceTab = { id: string; title: string; pinned: boolean };
export type SpaceSummary = { id: string; name: string; tabs: number; pinned: number; pages: SpaceTab[] };

export const spaceSummaries = (s: Pick<ReturnType<typeof useBrowser.getState>, "profileOrder" | "profiles" | "tabs">): SpaceSummary[] =>
  s.profileOrder.map((id) => {
    const tabs = Object.values(s.tabs).filter((t) => t.profileId === id && !!t.url);
    const pages = tabs.filter((t) => /^https?:\/\//i.test(t.url)).map((t) => ({ id: t.id, title: t.customTitle || t.title || t.url, pinned: !!t.pin })).sort((a, b) => Number(b.pinned) - Number(a.pinned));
    return { id, name: s.profiles[id]?.name ?? "", tabs: tabs.filter((t) => !t.pin).length, pinned: tabs.filter((t) => !!t.pin).length, pages };
  });

export const useSpaceSummaries = (): SpaceSummary[] => {
  const profileOrder = useBrowser((s) => s.profileOrder);
  const profiles = useBrowser((s) => s.profiles);
  const tabs = useBrowser((s) => s.tabs);
  return spaceSummaries({ profileOrder, profiles, tabs });
};
