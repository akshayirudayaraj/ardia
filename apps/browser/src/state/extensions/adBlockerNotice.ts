import { showToast } from "../app/toasts";
import { useBrowser } from "../browser/store";
import { focusedWindowOf } from "../windows/ui";
import { useExtensions } from "./store";

const BLOCKER = /\b(ad ?block(er)?( plus)?|ublock|adguard|ghostery|privacy badger|adaway|adnauseam)\b/i;

export function otherAdBlockers(lists: Record<string, readonly { name: string; enabled: boolean }[]>): string[] {
  const names = new Set<string>();
  for (const list of Object.values(lists)) for (const e of list) if (e.enabled && BLOCKER.test(e.name)) names.add(e.name);
  return [...names].sort();
}

let started = false;

export function startAdBlockerNotice() {
  if (started) return;
  started = true;
  const told = new Set<string>();
  const check = () => {
    const fresh = otherAdBlockers(useExtensions.getState().lists).filter((name) => !told.has(name));
    if (!fresh.length) return;
    for (const name of fresh) told.add(name);
    const windowId = focusedWindowOf(useBrowser.getState());
    if (windowId) showToast(windowId, "Two Ad Blockers Are On", `${fresh[0]} does the work that the built-in blocker does. Pages can load faster with only one.`, { icon: "shield.lefthalf.filled" });
  };
  check();
  useExtensions.subscribe(check);
}
