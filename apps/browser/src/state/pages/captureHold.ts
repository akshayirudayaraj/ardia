import { onAppEvent } from "../../platform/app";
import { focusedWindowId } from "../browser/current";
import { activeTab } from "../browser/model";
import { useBrowser } from "../browser/store";
import { beginCaptureSelect, endCaptureSelect, useCaptureSelect } from "./captureSelect";

let started = false;
let held = false;

export function holdChanged(now: boolean, tabId: string | null) {
  held = now;
  const select = useCaptureSelect.getState();
  if (now && tabId && !select.tabId) return beginCaptureSelect(tabId, true);
  if (!now && select.quick && !select.dragging) endCaptureSelect();
}

export const quickDragBegan = () => useCaptureSelect.setState({ dragging: true });

export function quickDragEnded(captured: boolean) {
  if (captured || !held) return endCaptureSelect();
  useCaptureSelect.setState({ dragging: false });
}

function holdTab(): string | null {
  const s = useBrowser.getState();
  const id = focusedWindowId();
  const tab = s.settings.captureDrag && id ? activeTab(s, id) : undefined;
  return tab?.url ? tab.id : null;
}

export function startCaptureHold() {
  if (started) return;
  started = true;
  onAppEvent((e) => {
    if (e.type === "captureHold") holdChanged(e.held, e.held ? holdTab() : null);
    if (e.type === "resignActive" || e.type === "lockedOrAsleep") holdChanged(false, null);
  });
}
