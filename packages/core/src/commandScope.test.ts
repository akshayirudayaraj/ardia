import assert from "node:assert/strict";
import { test } from "node:test";
import { COMMANDS_SCOPE } from "./siteSearch.ts";
import { buildSuggestions, commandScopeActions, rowWindowStart } from "./suggest.ts";

const actions = [
  { id: "openSettings", title: "Settings", keywords: ["preferences"] },
  { id: "newWindow", title: "New Window" },
  { id: "pinTab", title: "Pin Tab" },
  { id: "splitView", title: "Split View Side by Side" },
];
const source = { tabs: [], history: [], bookmarks: [] };
const ids = (text: string) => buildSuggestions(text, source, { actions, scope: COMMANDS_SCOPE }).items.map((i) => (i.kind === "action" ? i.id : i.kind));

test("the commands scope lists every command for an empty query, in their own order", () => {
  assert.deepEqual(ids(""), ["openSettings", "newWindow", "pinTab", "splitView"]);
});

test("the commands scope lists only commands: no search row, no pages", () => {
  assert.deepEqual(ids("zzzz"), []);
  assert.deepEqual(ids("settings"), ["openSettings"]);
});

test("one letter filters by the start of a title word", () => {
  assert.deepEqual(ids("s"), ["openSettings", "splitView"]);
  assert.deepEqual(ids("w"), ["newWindow"]);
});

test("keywords match as in the plain bar", () => {
  assert.deepEqual(ids("preferences"), ["openSettings"]);
});

test("an empty query lists every command, however many", () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ id: `c${i}`, title: `Command ${i}` }));
  assert.equal(commandScopeActions("", many).length, 40);
});

test("the shown rows follow the selection: still inside, one step past either end, a wrap, a shorter list", () => {
  assert.equal(rowWindowStart(0, 5, 40), 0);
  assert.equal(rowWindowStart(0, 12, 40), 1);
  assert.equal(rowWindowStart(1, 12, 40), 1);
  assert.equal(rowWindowStart(5, 4, 40), 4);
  assert.equal(rowWindowStart(0, 39, 40), 28);
  assert.equal(rowWindowStart(28, 0, 40), 0);
  assert.equal(rowWindowStart(28, 2, 6), 0);
});
