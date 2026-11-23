import { showMenu, type MenuItem } from "../../platform/menus";
import { runCommand } from "../commands/commands";
import { runBarAction } from "../omnibox/runBar";
import { currentBarActions } from "../omnibox/barActions";
import { openInternalPage } from "../pages/urls";

type PlusItem = { id: string; title: string; icon: string; bar?: boolean };

export const PLUS_MENU: readonly PlusItem[] = [
  { id: "newTab", title: "New Tab", icon: "plus" },
  { id: "newGroupWithTabs", title: "New Folder", icon: "folder.badge.plus" },
  { id: "split:sideBySide", title: "New Split View", icon: "rectangle.split.2x1", bar: true },
  { id: "newLittleArdia", title: "New Little Window", icon: "macwindow.badge.plus" },
  { id: "notes:new", title: "New Note", icon: "square.and.pencil", bar: true },
  { id: "easels:new", title: "New Easel", icon: "rectangle.on.rectangle.angled", bar: true },
  { id: "boost:edit", title: "New Boost", icon: "paintbrush", bar: true },
  { id: "newProfile", title: "New Space…", icon: "person.crop.circle.badge.plus" },
];

export function plusMenuItems(available: ReadonlySet<string>): MenuItem[] {
  return PLUS_MENU.filter((item) => !item.bar || available.has(item.id)).map(({ id, title, icon }) => ({ id, title, icon }));
}

export async function openPlusMenu(windowId: string) {
  const available = new Set(currentBarActions(windowId).map((a) => a.id));
  const choice = await showMenu(plusMenuItems(available));
  const item = PLUS_MENU.find((i) => i.id === choice);
  if (!item) return;
  if (item.bar) return runBarAction(item.id, windowId);
  runCommand({ command: item.id as Parameters<typeof runCommand>[0]["command"], arg: null, windowId });
}

export const openLibrary = (windowId: string) => openInternalPage("library", windowId);
