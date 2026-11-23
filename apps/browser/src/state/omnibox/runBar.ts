import { tabTitle } from "../browser/model";
import type { Suggestion } from "@ardia/core";
import { showMenu, type MenuItem } from "../../platform/menus";
import type { BrowserCommand } from "../../platform/commands";
import { focus, moveTabToProfile, moveTabsToProfile } from "../browser/actions";
import { runCommand } from "../commands/commands";
import { useBrowser } from "../browser/store";
import { splitOf, splitTabIds, type SplitSide } from "../splits/splits";
import { revealTab } from "../sidebar/reveal";
import { copyText } from "../../platform/clipboard";
import { showToast } from "../app/toasts";
import { spacesMarkdown } from "../profiles/exportMarkdown";
import { newNote } from "../notes/actions";
import { newEasel } from "../easels/actions";
import { openLittleArdia } from "../littleArdia/actions";
import { capturePage, importArcCaptureFiles } from "../pages/capture";
import { joinNextMeeting } from "../live/joinNext";
import { captureFullPage } from "../pages/captureFull";
import { arcLayoutPatch } from "../settings/arcLayout";
import { TAB_VOLUMES, tabVolumeScript } from "../media/tabVolume";
import { webviews } from "../../platform/webviews";
import { openExtensionFromMenu } from "../extensions/bridge";
import { openOptions, shownIn } from "../extensions/actions";
import { openSplitPane } from "../splits/actions";
import { openSettings, SETTINGS_DETAIL } from "../settings/settingsWindows";
import { copyLinkToSelection } from "../site/selection";
import { isOrganizeId, shownOrganizeContext, sideBySide, movedPins, spaceTabIds, splitCandidates, windowGroups, type OrganizeContext, type OrganizeId } from "./organizeActions";
import { clearSiteDataAfterConfirm } from "../site/reloadMenu";
import { openInternalPage } from "../pages/urls";
import { boostFor, boostHost } from "../site/boosts";
import { toggleBoost } from "../site/boostApply";
import { renameProfile } from "../profiles/profileMenu";
import { isPluginAction, runPluginAction } from "../plugins/commands";
import { consentToken } from "../telemetry/client";

const store = () => useBrowser.getState();
const HELP_URL = "https://ardia.dev";

const newPane = ({ windowId, tab }: OrganizeContext, side: SplitSide) => void openSplitPane(windowId, { anchorTabId: tab.id, side });

async function pickTabForSplit(c: OrganizeContext) {
  const tabs = splitCandidates(c);
  if (!tabs.length) return;
  const choice = await showMenu(tabs.map((t) => ({ id: t.id, title: tabTitle(t) })));
  if (!choice) return;
  const now = store();
  const tab = now.tabs[c.tab.id];
  if (!tab || !now.tabs[choice]) return;
  const split = splitOf(now, tab.id);
  openSplitPane(c.windowId, { tabId: choice, anchorTabId: tab.id, side: split && !sideBySide(split) ? "bottom" : "right" });
}

async function pickProfileForTab({ s, tab }: OrganizeContext) {
  const items: MenuItem[] = s.profileOrder.map((id) => ({ id, title: s.profiles[id]?.name ?? "", checked: id === tab.profileId, enabled: id !== tab.profileId }));
  const choice = await showMenu(items);
  if (choice) await moveTabToProfile(tab.id, choice);
}

async function pickTabVolume({ tab }: OrganizeContext) {
  const choice = await showMenu(TAB_VOLUMES.map((v) => ({ id: String(v), title: `${v}%` })));
  if (choice) void webviews.get(tab.id)?.executeJavaScript(tabVolumeScript(Number(choice))).catch(() => {});
}

function focusPane({ split }: OrganizeContext, index: number) {
  const id = split ? splitTabIds(split)[index] : undefined;
  if (id) store().activate(id);
}

function setFoldersCollapsed(c: OrganizeContext, collapsed: boolean) {
  for (const g of windowGroups(c)) if (g.collapsed !== collapsed) store().updateGroup(g.id, { collapsed });
}

async function spaceToFolder(c: OrganizeContext) {
  const from = c.tab.profileId;
  const name = c.s.profiles[from]?.name ?? "Space";
  const choice = await showMenu(c.s.profileOrder.filter((id) => id !== from).map((id) => ({ id, title: `Into ${c.s.profiles[id]?.name ?? ""}` })));
  if (!choice) return;
  const ids = spaceTabIds({ ...c, s: store() });
  await moveTabsToProfile(ids, choice);
  const moved = ids.filter((id) => store().tabs[id]?.profileId === choice);
  if (!moved.length) return;
  store().createGroup(moved, { name });
  showToast(c.windowId, `${name} Is Now a Folder`, `Its ${moved.length === 1 ? "tab is" : `${moved.length} tabs are`} in ${store().profiles[choice]?.name ?? "the other space"}. You can delete the empty space in Settings.`, { icon: "folder" });
}

async function renameWindowProfile({ windowId }: OrganizeContext) {
  const profileId = store().windows[windowId]?.profileId;
  if (profileId) await renameProfile(profileId, windowId);
}

const RUN_ORGANIZE: Record<OrganizeId, (c: OrganizeContext) => void | Promise<void>> = {
  "split:sideBySide": (c) => newPane(c, "right"),
  "split:stacked": (c) => newPane(c, "bottom"),
  "split:withTab": pickTabForSplit,
  "split:add": (c) => newPane(c, sideBySide(c.split) ? "right" : "bottom"),
  "split:cross": (c) => newPane(c, sideBySide(c.split) ? "bottom" : "right"),
  "split:flip": ({ split }) => (split ? store().flipSplit(split.id) : undefined),
  "split:convert": ({ split }) => (split ? store().toggleSplitOrientation(split.id) : undefined),
  "split:remove": ({ tab }) => store().removeTabFromSplit(tab.id),
  "split:exit": ({ split }) => (split ? store().separateSplit(split.id) : undefined),
  "split:focus1": (c) => focusPane(c, 0),
  "split:focus2": (c) => focusPane(c, 1),
  "split:focus3": (c) => focusPane(c, 2),
  "split:focus4": (c) => focusPane(c, 3),
  "sidebar:spaceHeader": ({ s }) => store().updateSettings({ sidebarSpaceHeader: !s.settings.sidebarSpaceHeader }),
  "sidebar:reveal": ({ windowId, tab }) => revealTab(windowId, tab.id),
  "pins:separate": ({ windowId, tab }) => {
    store().newTab(windowId, { url: tab.url, openerId: tab.id, profileId: tab.profileId });
    store().returnToPinnedUrl(tab.id);
  },
  "pins:resetAll": (c) => movedPins(c).forEach((t) => store().returnToPinnedUrl(t.id)),
  "boost:edit": ({ s, windowId, tab }) => openInternalPage("boosts", windowId, { query: boostFor(s.settings.boosts, tab.url)?.host ?? boostHost(tab.url) ?? "" }),
  "boost:toggle": ({ s, tab }) => {
    const found = boostFor(s.settings.boosts, tab.url);
    if (found) toggleBoost(found.host);
  },
  "boost:manage": ({ windowId }) => openInternalPage("boosts", windowId),
  "spaces:copyMarkdown": ({ s, windowId }) => {
    copyText(spacesMarkdown(s));
    showToast(windowId, "Copied Spaces and Tabs", "Paste the Markdown where you want to keep it.", { icon: "doc.on.clipboard" });
  },
  "little:openPage": ({ tab }) => void openLittleArdia(tab.url, tab.profileId),
  "little:show": ({ s }) => Object.values(s.windows).filter((w) => w.kind === "small").forEach((w) => focus(w.id)),
  "little:close": ({ s }) => Object.values(s.windows).filter((w) => w.kind === "small").forEach((w) => store().closeWindow(w.id)),
  "tab:volume": pickTabVolume,
  "help:open": ({ windowId }) => void store().newTab(windowId, { url: HELP_URL }),
  "arc:layout": ({ s, windowId }) => {
    store().updateSettings(arcLayoutPatch(s.settings));
    showToast(windowId, "Arc Layout Is On", "The command bar opens in the center, the address is in the sidebar, and ⌘D pins a tab.", { icon: "sidebar.left" });
  },
  "capture:fullPage": ({ windowId }) => void captureFullPage(windowId),
  "arc:importCaptures": ({ windowId }) => void importArcCaptureFiles(windowId),
  "easels:new": ({ windowId }) => openInternalPage("easels", windowId, { query: newEasel().id }),
  "easels:view": ({ windowId }) => openInternalPage("easels", windowId),
  "notes:new": ({ windowId }) => openInternalPage("notes", windowId, { query: newNote().id }),
  "notes:beside": ({ windowId, tab }) => void openSplitPane(windowId, { url: `ardia://notes?q=${newNote().id}`, anchorTabId: tab.id, side: "right" }),
  "notes:view": ({ windowId }) => openInternalPage("notes", windowId),
  "library:view": ({ windowId }) => openInternalPage("library", windowId),
  "pins:replace": ({ tab }) => store().setPinnedUrl(tab.id),
  "meeting:joinNext": ({ windowId }) => joinNextMeeting(windowId),
  "capture:portrait": ({ windowId }) => void capturePage(windowId, null, true),
  "settings:passwords": ({ tab }) => openSettings("profiles", tab.profileId, SETTINGS_DETAIL.passwords),
  "settings:airTraffic": () => openSettings("automations"),
  "page:copyQuote": ({ tab }) => void copyLinkToSelection(tab.id),
  "spaces:manage": ({ windowId }) => openInternalPage("library", windowId, { query: "spaces" }),
  "spaces:themeColor": ({ tab }) => openSettings("profiles", tab.profileId),
  "archive:view": ({ windowId }) => openInternalPage("archive", windowId),
  "folders:expandAll": (c) => setFoldersCollapsed(c, false),
  "folders:collapseAll": (c) => setFoldersCollapsed(c, true),
  "site:clearCookies": ({ tab }) => void clearSiteDataAfterConfirm(tab, new URL(tab.url).origin),
  "profile:toFolder": spaceToFolder,
  "profile:moveTab": pickProfileForTab,
  "profile:rename": renameWindowProfile,
  "profile:edit": ({ s, windowId }) => openSettings("profiles", s.windows[windowId]?.profileId),
};

export function runBarAction(id: string, windowId: string) {
  const consent = consentToken();
  if (isPluginAction(id)) return void runPluginAction(id, windowId);
  if (isOrganizeId(id)) {
    const c = shownOrganizeContext(id, windowId);
    if (c) void RUN_ORGANIZE[id](c);
    return;
  }
  const i = id.indexOf(":");
  const command = (i < 0 ? id : id.slice(0, i)) as BrowserCommand;
  const arg = i < 0 ? null : id.slice(i + 1);
  runCommand({ command, arg, windowId }, { user: { consent } });
}

export function runBarExtension(s: Extract<Suggestion, { kind: "extension" }>, windowId: string) {
  if (s.open === "action") return openExtensionFromMenu(windowId, s.id);
  const ext = shownIn(windowId, s.id);
  if (ext) openOptions(windowId, ext);
}
