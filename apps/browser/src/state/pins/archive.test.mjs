import assert from "node:assert/strict";
import { test } from "node:test";

const { archiveEntries, archiveShown } = await import("./archive.ts");

const closed = (id, url, closedAt, extra = {}) => ({ kind: "tab", id, tab: { url, title: `T ${id}`, favicon: null, pin: null, muted: false, zoom: 1, profileId: "p1", ...extra.tab }, windowId: "w1", index: 0, group: null, closedAt, ...extra.entry });
const now = Date.now();
const state = {
  windows: { w1: { kind: "main" } },
  closedTabs: [closed("a", "https://a.example/", now - 3000), closed("other", "https://o.example/", now - 100, { tab: { profileId: "p2" } }), closed("blank", "", now - 50)],
  cleanedTabs: [closed("b", "https://b.example/", now - 1000, { tab: { customTitle: "Mine" } }), closed("little", "https://l.example/", now - 2000, { entry: { small: true } })],
  privateCleanedTabs: {},
};

test("the archive lists a profile's closed and cleaned tabs, newest first, without other profiles or empty tabs", () => {
  const list = archiveEntries(state, "w1", "p1");
  assert.deepEqual(list.map((e) => [e.id, e.source]), [["b", "cleaned"], ["little", "cleaned"], ["a", "closed"]]);
  assert.equal(list[0].title, "Mine");
  assert.equal(list[1].small, true);
  assert.equal(list[2].title, "T a");
});

test("with no space named, the archive lists every space's tabs", () => {
  assert.deepEqual(archiveEntries(state, "w1", null).map((e) => e.id), ["other", "b", "little", "a"]);
});

test("a closed folder is one entry with its name and its number of tabs", () => {
  const withFolder = { ...state, closedGroups: [{ kind: "group", id: "g", group: { id: "g1", name: "Research", icon: null, color: null, pinned: false }, tabs: [{ url: "https://r.example/", title: "R", profileId: "p1" }, { url: "https://s.example/", title: "S", profileId: "p1" }], windowId: "w1", index: 0, closedAt: now }] };
  const first = archiveEntries(withFolder, "w1", "p1")[0];
  assert.deepEqual([first.id, first.title, first.folder, first.source], ["g", "Research", 2, "closed"]);
  assert.equal(archiveEntries(withFolder, "w1", "p2").some((e) => e.id === "g"), false);
});

test("the filter keeps one source, or all", () => {
  const list = archiveEntries(state, "w1", "p1");
  assert.deepEqual(archiveShown(list, "closed").map((e) => e.id), ["a"]);
  assert.deepEqual(archiveShown(list, "cleaned").map((e) => e.id), ["b", "little"]);
  assert.equal(archiveShown(list, "all").length, 3);
  assert.deepEqual(archiveShown(list, "little").map((e) => e.id), ["little"]);
});
