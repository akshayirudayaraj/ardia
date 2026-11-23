import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    if (/platform\/menus$|commands\/commands$|omnibox\/(runBar|barActions)$|pages\/urls$/.test(specifier)) return { url: "stub:footer", shortCircuit: true };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === "stub:footer") return { format: "module", source: "export const showMenu = 0, runCommand = 0, runBarAction = 0, currentBarActions = 0, openInternalPage = 0;", shortCircuit: true };
    return next(url, context);
  },
});

const { plusMenuItems } = await import("./footerMenu.ts");

test("the plus menu leaves out what the window can't do now: no split or Boost without a page", () => {
  assert.deepEqual(plusMenuItems(new Set()).map((i) => i.id), ["newTab", "newGroupWithTabs", "newLittleArdia", "newProfile"]);
  assert.deepEqual(plusMenuItems(new Set(["split:sideBySide", "boost:edit", "notes:new", "easels:new"])).map((i) => i.title), ["New Tab", "New Folder", "New Split View", "New Little Window", "New Note", "New Easel", "New Boost", "New Space…"]);
});
