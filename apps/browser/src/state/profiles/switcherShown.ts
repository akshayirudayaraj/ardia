import type { Settings } from "../settings/settings";

export const profileSwitcherShown = (settings: Pick<Settings, "showProfileDots"> & Partial<Pick<Settings, "sidebarFooterButtons">>, profileCount: number, incognito: boolean) =>
  settings.showProfileDots && !incognito && profileCount > (settings.sidebarFooterButtons ? 0 : 1);
