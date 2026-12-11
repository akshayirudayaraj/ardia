import assert from "node:assert/strict";
import { test } from "node:test";

const { leftLibraryTabs } = await import("./leftLibrary.ts");

const state = (active, on = true, tabs = {}) => ({
  settings: { sidebarFooterButtons: on },
  windows: { w: { profileId: "p", activeTabIds: { p: active } } },
  tabs: { lib: { windowId: "w", url: "ardia://library?q=media", pin: null }, page: { windowId: "w", url: "https://example.com/", pin: null }, ...tabs },
});

test("the Library tab closes when you go to a different tab", () => {
  assert.deepEqual(leftLibraryTabs(state("page"), state("lib")), ["lib"]);
});

test("it stays when it is shown, when it is pinned, and without the footer buttons of Arc", () => {
  assert.deepEqual(leftLibraryTabs(state("lib"), state("page")), []);
  assert.deepEqual(leftLibraryTabs(state("lib"), state("lib")), []);
  const pinned = { lib: { windowId: "w", url: "ardia://library", pin: { key: "k" } } };
  assert.deepEqual(leftLibraryTabs(state("page", true, pinned), state("lib", true, pinned)), []);
  assert.deepEqual(leftLibraryTabs(state("page", false), state("lib", false)), []);
});

test("a different page that you leave stays open", () => {
  assert.deepEqual(leftLibraryTabs(state("lib"), state("page")), []);
  const archive = { lib: { windowId: "w", url: "ardia://archive", pin: null } };
  assert.deepEqual(leftLibraryTabs(state("page", true, archive), state("lib", true, archive)), []);
});
