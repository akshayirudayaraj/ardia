import type { Settings } from "./settings";

export const ARC_LAYOUT = {
  addressBar: "toolbar",
  addressBarButtons: "always",
  centredAddress: true,
  pageFrame: 10,
  sidebarWidth: 211,
  newTabOpens: "commandBar",
  commandBarPlacement: "centred",
  newTabPosition: "top",
  newTabButtonPosition: "top",
  shareTabsAcrossWindows: true,
  undoReopensClosedTab: true,
  balancedTopApps: true,
  cleanUpInactiveTabsAfterMinutes: 720,
  archiveLittleWindowsAfterMinutes: 720,
  closedPeeksCanReopen: true,
  hoverCardPreview: true,
  instantLinks: true,
  selectedTabGlow: "off",
  batterySaverWhen: "never",
  captureDrag: true,
  incognitoWindows: false,
  shortTabSwitcher: true,
  arcCommandBar: true,
  tidyPinnedTitles: true,
  playingNowAcrossProfiles: true,
  sidebarFooterButtons: true,
  sidebarSpaceHeader: true,
  sidebarTextSize: "arc",
} as const satisfies Partial<Settings>;

export const ARC_SHORTCUTS: Settings["shortcuts"] = {
  togglePinnedRow: ["d", "command"],
  toggleAddressBar: ["d", "command", "shift"],
  newEasel: ["e", "control", "shift"],
  openLibrary: ["l", "command", "shift"],
  savePage: ["s", "command", "shift"],
  newBlankWindow: ["n", "control", "command"],
  "tabSwitcher:forward": ["\t", "control"],
  "tabSwitcher:backward": ["\t", "control", "shift"],
};

export function arcLayoutPatch(settings: Pick<Settings, "shortcuts">): Partial<Settings> {
  return { ...ARC_LAYOUT, shortcuts: { ...settings.shortcuts, ...ARC_SHORTCUTS } };
}

export const usesArcLayout = (settings: Settings): boolean =>
  (Object.keys(ARC_LAYOUT) as (keyof typeof ARC_LAYOUT)[]).every((key) => settings[key] === ARC_LAYOUT[key]);
