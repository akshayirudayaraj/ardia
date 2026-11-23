import { copyText } from "../../platform/clipboard";
import { useBrowser } from "../browser/store";
import { easelMarkdown, placedItem, withEasel, withItem, withoutEasel, withoutItem, type Easel, type EaselItem } from "./easels";

let seq = 0;
const id = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(seq++).toString(36)}`;
const save = (easel: Easel) => {
  const s = useBrowser.getState();
  s.updateSettings({ easels: withEasel(s.settings.easels, easel) });
};
const find = (easelId: string) => useBrowser.getState().settings.easels.find((e) => e.id === easelId);

export function newEasel(): Easel {
  const easel: Easel = { id: id("easel"), title: "", items: [], updatedAt: Date.now() };
  save(easel);
  return easel;
}

export function renameEasel(easelId: string, title: string) {
  const easel = find(easelId);
  if (easel) save({ ...easel, title, updatedAt: Date.now() });
}

export function deleteEasel(easelId: string) {
  const s = useBrowser.getState();
  s.updateSettings({ easels: withoutEasel(s.settings.easels, easelId) });
}

export function addEaselText(easelId: string) {
  const easel = find(easelId);
  if (easel) save(withItem(easel, placedItem(easel, { id: id("item"), kind: "text", width: 240, height: 120, text: "", path: "" }), Date.now()));
}

export function addEaselBox(easelId: string) {
  const easel = find(easelId);
  if (easel) save(withItem(easel, placedItem(easel, { id: id("item"), kind: "box", width: 200, height: 140, text: "", path: "" }), Date.now()));
}

export function addEaselImage(easelId: string, path: string) {
  const easel = find(easelId);
  if (easel) save(withItem(easel, placedItem(easel, { id: id("item"), kind: "image", width: 360, height: 240, text: "", path }), Date.now()));
}

export function saveEaselItem(easelId: string, item: EaselItem) {
  const easel = find(easelId);
  if (easel) save(withItem(easel, item, Date.now()));
}

export function removeEaselItem(easelId: string, itemId: string) {
  const easel = find(easelId);
  if (easel) save(withoutItem(easel, itemId, Date.now()));
}

export const copyEasel = (easel: Easel) => copyText(easelMarkdown(easel));
