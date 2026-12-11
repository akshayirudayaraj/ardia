import { appUrlRoute } from "@ardia/core";

type Window = { profileId: string; activeTabIds: Record<string, string | undefined> };
type Tab = { windowId: string; url: string; pin: unknown };
type State = { settings: { sidebarFooterButtons: boolean }; windows: Record<string, Window>; tabs: Record<string, Tab> };

const isLibrary = (url: string) => {
  const route = url ? appUrlRoute(url) : null;
  return route?.kind === "page" && route.page === "library";
};

const shown = (s: State, windowId: string) => {
  const w = s.windows[windowId];
  return w ? w.activeTabIds[w.profileId] : undefined;
};

export function leftLibraryTabs(s: State, prev: State): string[] {
  if (!s.settings.sidebarFooterButtons || (s.windows === prev.windows && s.tabs === prev.tabs)) return [];
  const left: string[] = [];
  for (const windowId of Object.keys(s.windows)) {
    const was = shown(prev, windowId);
    const now = shown(s, windowId);
    const tab = was && now && was !== now ? s.tabs[was] : undefined;
    if (tab && !tab.pin && tab.windowId === windowId && s.tabs[now!] && isLibrary(tab.url)) left.push(was!);
  }
  return left;
}
