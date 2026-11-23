import type { CommandAction } from "@ardia/core";
import { usesArcLayout } from "../settings/arcLayout";
import { boostFor, boostHost } from "../site/boosts";
import { useBrowser, type BrowserState } from "../browser/store";
import { activeTab, isIncognitoProfile, viewTabIds } from "../browser/model";
import { hiddenEmptyCard } from "../omnibox/newTabBarPolicy";
import { isStacked, MAX_SPLIT_PANES, splitOf, splitTabIds, splitTabIdsOf, splitViewAvailable } from "../splits/splits";
import type { SplitView, Tab } from "../browser/types";

export type OrganizeContext = { s: BrowserState; windowId: string; tab: Tab; split: SplitView | undefined };

type OrganizeDef<Id extends string = string> = {
  id: Id;
  title: string | ((c: OrganizeContext) => string);
  icon: string;
  keywords: string[];
  shows(c: OrganizeContext): boolean;
};

export const sideBySide = (split: SplitView | undefined) => split?.orientation === "horizontal";
const hasRoom = (split: SplitView | undefined) => !split || splitTabIds(split).length < MAX_SPLIT_PANES;
const stacked = ({ split, tab }: OrganizeContext) => !!split && isStacked(split, tab.id);
const inProfiles = ({ s, windowId, tab }: OrganizeContext) => s.windows[windowId]?.kind !== "private" && !isIncognitoProfile(tab.profileId);

export function splitCandidates({ s, windowId, tab, split }: OrganizeContext): Tab[] {
  return viewTabIds(s, windowId)
    .map((id) => s.tabs[id]!)
    .filter((t) => t.id !== tab.id && !!t.url && !splitTabIdsOf(split)?.includes(t.id));
}

export const spaceTabIds = ({ s, windowId, tab }: OrganizeContext): string[] =>
  viewTabIds(s, windowId).filter((id) => s.tabs[id]?.profileId === tab.profileId && !!s.tabs[id]?.url);

export const movedPins = ({ s, windowId, tab }: OrganizeContext): Tab[] =>
  viewTabIds(s, windowId)
    .map((id) => s.tabs[id]!)
    .filter((t) => !!t.pin && t.profileId === tab.profileId && !!t.pinnedUrl && !!t.url && t.url !== t.pinnedUrl);

export const windowGroups = ({ s, windowId, tab }: OrganizeContext) =>
  Object.values(s.groups).filter((g) => g.windowId === windowId && g.profileId === tab.profileId);

const organizeDefs = <const Id extends string>(defs: OrganizeDef<Id>[]) => defs;

const DEFS = organizeDefs([
  {
    id: "split:sideBySide",
    title: "Split View Side by Side",
    icon: "rectangle.split.2x1",
    keywords: ["split view", "side by side", "new split", "vertical split"],
    shows: (c) => !c.split,
  },
  {
    id: "split:stacked",
    title: "Split View Stacked",
    icon: "rectangle.split.1x2",
    keywords: ["split view", "stacked", "top and bottom", "horizontal split"],
    shows: (c) => !c.split,
  },
  {
    id: "split:withTab",
    title: ({ split }) => (split ? "Add Tab to Split View…" : "Split View with Tab…"),
    icon: "plus.rectangle.on.rectangle",
    keywords: ["split view", "add tab to split", "split with tab", "add pane"],
    shows: (c) => hasRoom(c.split) && splitCandidates(c).length > 0,
  },
  {
    id: "split:add",
    title: ({ split }) => (sideBySide(split) ? "Add Vertical Split View" : "Add Horizontal Split View"),
    icon: "rectangle.split.3x1",
    keywords: ["split view", "add pane", "new pane"],
    shows: (c) => !!c.split && hasRoom(c.split),
  },
  {
    id: "split:cross",
    title: ({ split }) => (sideBySide(split) ? "Add Bottom Split" : "Add Right Split"),
    icon: "rectangle.bottomhalf.inset.filled",
    keywords: ["split view", "add pane", "stacked", "side by side"],
    shows: (c) => !!c.split && hasRoom(c.split) && !stacked(c),
  },
  {
    id: "split:flip",
    title: "Flip Split View",
    icon: "arrow.left.arrow.right",
    keywords: ["split view", "swap panes"],
    shows: (c) => !!c.split,
  },
  {
    id: "split:convert",
    title: ({ split }) => (sideBySide(split) ? "Convert to Vertical Split View" : "Convert to Horizontal Split View"),
    icon: "rectangle.split.1x2",
    keywords: ["split view", "rotate split", "stacked", "side by side"],
    shows: (c) => !!c.split,
  },
  {
    id: "split:remove",
    title: "Remove from Split View",
    icon: "rectangle.portrait.and.arrow.right",
    keywords: ["split view", "remove pane", "unsplit tab"],
    shows: (c) => !!c.split,
  },
  {
    id: "split:exit",
    title: "Exit Split View",
    icon: "rectangle.split.3x1",
    keywords: ["split view", "separate all tabs", "unsplit", "close split view", "end split"],
    shows: (c) => !!c.split,
  },
  {
    id: "split:focus1",
    title: "Focus Split View Pane 1",
    icon: "1.square",
    keywords: ["split view", "jump to pane", "switch pane", "pane 1"],
    shows: (c) => !!c.split && splitTabIds(c.split).length >= 1 && splitTabIds(c.split)[0] !== c.tab.id,
  },
  {
    id: "split:focus2",
    title: "Focus Split View Pane 2",
    icon: "2.square",
    keywords: ["split view", "jump to pane", "switch pane", "pane 2"],
    shows: (c) => !!c.split && splitTabIds(c.split).length >= 2 && splitTabIds(c.split)[1] !== c.tab.id,
  },
  {
    id: "split:focus3",
    title: "Focus Split View Pane 3",
    icon: "3.square",
    keywords: ["split view", "jump to pane", "switch pane", "pane 3"],
    shows: (c) => !!c.split && splitTabIds(c.split).length >= 3 && splitTabIds(c.split)[2] !== c.tab.id,
  },
  {
    id: "split:focus4",
    title: "Focus Split View Pane 4",
    icon: "4.square",
    keywords: ["split view", "jump to pane", "switch pane", "pane 4"],
    shows: (c) => !!c.split && splitTabIds(c.split).length >= 4 && splitTabIds(c.split)[3] !== c.tab.id,
  },
  {
    id: "sidebar:spaceHeader",
    title: ({ s }) => (s.settings.sidebarSpaceHeader ? "Hide Space Header" : "Show Space Header"),
    icon: "textformat",
    keywords: ["space header", "space name", "profile name in sidebar", "show space header", "hide space header"],
    shows: () => true,
  },
  {
    id: "sidebar:reveal",
    title: "Reveal Current Tab in Sidebar",
    icon: "sidebar.left",
    keywords: ["reveal tab", "show tab in sidebar", "scroll to tab", "find current tab"],
    shows: () => true,
  },
  {
    id: "pins:separate",
    title: "Separate from Pinned Tab",
    icon: "arrow.up.right.square",
    keywords: ["separate from pinned", "detach page", "open as new tab", "keep pinned"],
    shows: (c) => !!c.tab.pin && !!c.tab.pinnedUrl && !!c.tab.url && c.tab.url !== c.tab.pinnedUrl,
  },
  {
    id: "pins:resetAll",
    title: "Reset All Pinned Tabs",
    icon: "arrow.uturn.backward",
    keywords: ["reset pinned tabs", "reset tabs", "back to pinned url", "reset space"],
    shows: (c) => movedPins(c).length > 0,
  },
  {
    id: "boost:edit",
    title: ({ s, tab }) => (boostFor(s.settings.boosts, tab.url) ? "Edit Boost for This Site" : "New Boost"),
    icon: "paintbrush",
    keywords: ["boost", "new boost", "edit boost", "custom css", "restyle site", "change font", "text size"],
    shows: (c) => !!boostHost(c.tab.url),
  },
  {
    id: "boost:toggle",
    title: ({ s, tab }) => (boostFor(s.settings.boosts, tab.url)?.boost.enabled ? "Turn Off Boost for This Site" : "Turn On Boost for This Site"),
    icon: "paintbrush.pointed",
    keywords: ["boost", "disable boost", "enable boost", "toggle boost"],
    shows: (c) => !!boostFor(c.s.settings.boosts, c.tab.url),
  },
  {
    id: "boost:manage",
    title: "Manage Boosts",
    icon: "paintpalette",
    keywords: ["boosts", "all boosts", "boost list"],
    shows: () => true,
  },
  {
    id: "spaces:copyMarkdown",
    title: "Copy Spaces and Tabs as Markdown",
    icon: "doc.on.clipboard",
    keywords: ["export", "export spaces", "export tabs", "markdown", "backup tabs"],
    shows: () => true,
  },
  {
    id: "little:openPage",
    title: "Open This Page in a Little Window",
    icon: "macwindow.badge.plus",
    keywords: ["open in little arc", "little arc", "little window", "pop out page"],
    shows: (c) => /^https?:\/\//i.test(c.tab.url),
  },
  {
    id: "little:show",
    title: "Show Little Windows",
    icon: "macwindow.on.rectangle",
    keywords: ["show little arc windows", "little arc", "bring little windows forward"],
    shows: (c) => Object.values(c.s.windows).some((w) => w.kind === "small"),
  },
  {
    id: "little:close",
    title: "Close Little Windows",
    icon: "xmark.rectangle",
    keywords: ["close little arc windows", "little arc", "close mini windows"],
    shows: (c) => Object.values(c.s.windows).some((w) => w.kind === "small"),
  },
  {
    id: "tab:volume",
    title: "Adjust Tab Volume…",
    icon: "speaker.wave.2",
    keywords: ["volume", "tab volume", "quieter", "louder", "turn down"],
    shows: (c) => /^https?:\/\//i.test(c.tab.url),
  },
  {
    id: "help:open",
    title: "Help & Resources",
    icon: "questionmark.circle",
    keywords: ["help", "resources", "documentation", "guide", "support"],
    shows: () => true,
  },
  {
    id: "arc:layout",
    title: "Use Arc Layout",
    icon: "sidebar.left",
    keywords: ["arc mode", "arc layout", "arc settings", "make it like arc", "arc preset"],
    shows: (c) => !usesArcLayout(c.s.settings),
  },
  {
    id: "capture:fullPage",
    title: "Capture Full Page",
    icon: "arrow.up.and.down.text.horizontal",
    keywords: ["full page screenshot", "capture whole page", "scrolling screenshot", "long screenshot"],
    shows: (c) => /^https?:\/\//i.test(c.tab.url),
  },
  {
    id: "arc:importCaptures",
    title: "Import Arc Captures",
    icon: "square.and.arrow.down.on.square",
    keywords: ["import captures", "arc captures", "arc screenshots", "import media"],
    shows: () => true,
  },
  {
    id: "easels:new",
    title: "New Easel",
    icon: "rectangle.on.rectangle.angled",
    keywords: ["easel", "new easel", "board", "canvas", "whiteboard"],
    shows: () => true,
  },
  {
    id: "easels:view",
    title: "View Easels",
    icon: "rectangle.on.rectangle",
    keywords: ["easels", "all easels", "easels and notes"],
    shows: () => true,
  },
  {
    id: "notes:new",
    title: "New Note",
    icon: "square.and.pencil",
    keywords: ["note", "new note", "write note", "jot"],
    shows: () => true,
  },
  {
    id: "notes:beside",
    title: "New Note Beside This Page",
    icon: "rectangle.split.2x1",
    keywords: ["note beside page", "note in split", "side note", "new note split"],
    shows: (c) => !!c.tab.url && hasRoom(c.split),
  },
  {
    id: "notes:view",
    title: "View Notes",
    icon: "note.text",
    keywords: ["notes", "all notes", "easels and notes"],
    shows: () => true,
  },
  {
    id: "library:view",
    title: "View Library",
    icon: "books.vertical",
    keywords: ["library", "open library", "spaces", "manage spaces", "space manager"],
    shows: () => true,
  },
  { id: "pins:replace", title: "Replace Pin with Current Page", icon: "pin", keywords: ["replace pinned url", "update pin"], shows: (c) => !!c.tab.pin && !!c.tab.url && c.tab.url !== c.tab.pinnedUrl },
  { id: "meeting:joinNext", title: "Join Next Video Conference", icon: "video", keywords: ["join meeting", "next meeting", "zoom", "meet", "call"], shows: () => true },
  { id: "capture:portrait", title: "Capture in Portrait Mode", icon: "person.crop.rectangle", keywords: ["capture", "portrait", "screenshot background"], shows: (c) => !!c.tab.url },
  { id: "settings:passwords", title: "Manage Passwords", icon: "key", keywords: ["passwords", "saved logins", "autofill"], shows: () => true },
  { id: "settings:airTraffic", title: "Air Traffic Control", icon: "arrow.triangle.branch", keywords: ["link preferences", "link routing", "where links open", "routes"], shows: () => true },
  { id: "page:copyQuote", title: "Copy Current URL as Quote", icon: "text.quote", keywords: ["copy link to highlight", "copy link to selection", "quote"], shows: (c) => !!c.tab.url },
  { id: "spaces:manage", title: "Manage Spaces", icon: "square.stack.3d.up", keywords: ["space manager", "search spaces", "rearrange spaces"], shows: () => true },
  { id: "spaces:themeColor", title: "Edit Theme Color", icon: "paintpalette", keywords: ["theme", "space color", "profile color"], shows: () => true },
  {
    id: "archive:view",
    title: "View Archive",
    icon: "archivebox",
    keywords: ["archive", "archived tabs", "closed tabs", "recently closed", "recently cleaned"],
    shows: () => true,
  },
  {
    id: "folders:expandAll",
    title: "Expand All Folders",
    icon: "folder",
    keywords: ["expand folders", "open all folders", "reveal all folders", "expand groups", "open all groups"],
    shows: (c) => windowGroups(c).some((g) => g.collapsed),
  },
  {
    id: "folders:collapseAll",
    title: "Collapse All Folders",
    icon: "folder.fill",
    keywords: ["collapse folders", "close all folders", "clean up folders", "collapse groups", "close all groups"],
    shows: (c) => windowGroups(c).some((g) => !g.collapsed),
  },
  {
    id: "site:clearCookies",
    title: "Clear Cookies and Refresh",
    icon: "trash",
    keywords: ["clear cookies", "clear site data", "sign out of site", "reset site"],
    shows: (c) => /^https?:\/\//i.test(c.tab.url),
  },
  {
    id: "profile:toFolder",
    title: "Turn This Space into a Folder…",
    icon: "folder.badge.person.crop",
    keywords: ["turn space into folder", "merge space", "space to folder", "move all tabs to profile"],
    shows: (c) => inProfiles(c) && c.s.profileOrder.length > 1 && spaceTabIds(c).length > 0,
  },
  {
    id: "profile:moveTab",
    title: "Move Tab to Profile…",
    icon: "person.crop.circle",
    keywords: ["move tab", "move to profile", "move to space", "send tab to profile"],
    shows: inProfiles,
  },
  {
    id: "profile:rename",
    title: "Rename Profile…",
    icon: "pencil",
    keywords: ["rename profile", "rename space", "profile name"],
    shows: inProfiles,
  },
  {
    id: "profile:edit",
    title: "Edit Profiles…",
    icon: "person.2",
    keywords: ["manage profiles", "reorder profiles", "delete profile", "spaces", "profile settings"],
    shows: inProfiles,
  },
]);

export type OrganizeId = (typeof DEFS)[number]["id"];

const BY_ID = new Map<string, OrganizeDef>(DEFS.map((d) => [d.id, d]));

export const isOrganizeId = (id: string): id is OrganizeId => BY_ID.has(id);

function contextFor(s: BrowserState, windowId: string): OrganizeContext | null {
  const w = s.windows[windowId];
  const tab = activeTab(s, windowId);
  if (!w || w.kind === "small" || !tab || hiddenEmptyCard(s, tab)) return null;
  return { s, windowId, tab, split: splitOf(s, tab.id) };
}

export function organizeActions(s: BrowserState, windowId: string): CommandAction[] {
  const c = contextFor(s, windowId);
  if (!c) return [];
  const out: CommandAction[] = DEFS.filter((d) => (splitViewAvailable || !d.id.startsWith("split:")) && d.shows(c)).map((d) => ({
    id: d.id,
    title: typeof d.title === "string" ? d.title : d.title(c),
    icon: d.icon,
    keywords: d.keywords,
  }));
  if (inProfiles(c)) {
    for (const id of s.profileOrder) {
      if (id === c.tab.profileId) continue;
      const name = s.profiles[id]?.name ?? "";
      out.push({ id: `moveTabToProfile:${id}`, title: `Move Tab to ${name}`, icon: "arrow.right.circle", keywords: [name, "move tab", "move to profile", "move to space"] });
    }
    out.push({ id: "moveTabToProfile:new", title: "Move Tab to New Profile", icon: "person.crop.circle.badge.plus", keywords: ["move tab", "new profile", "new space"] });
  }
  return out;
}

export function shownOrganizeContext(id: OrganizeId, windowId: string): OrganizeContext | null {
  const c = contextFor(useBrowser.getState(), windowId);
  return c && BY_ID.get(id)?.shows(c) ? c : null;
}
