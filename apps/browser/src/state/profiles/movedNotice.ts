import { showToast } from "../app/toasts";
import { moveTabsToProfile, switchProfile } from "../browser/actions";
import { useBrowser } from "../browser/store";

export async function moveTabsWithNotice(windowId: string, tabIds: string[], profileId: string): Promise<string[]> {
  await moveTabsToProfile(tabIds, profileId);
  const s = useBrowser.getState();
  const moved = tabIds.filter((id) => s.tabs[id]?.profileId === profileId);
  if (!moved.length) return moved;
  const name = s.profiles[profileId]?.name ?? "the other space";
  showToast(windowId, moved.length === 1 ? "Tab Moved" : `${moved.length} Tabs Moved`, `Now in ${name}.`, {
    icon: "arrow.right.circle",
    action: { title: "Go There", run: () => void switchProfile(windowId, profileId, true) },
  });
  return moved;
}
