import assert from "node:assert/strict";
import { test } from "node:test";

const { spacesMatching } = await import("./spaceSearch.ts");

const matches = (query, ...fields) => fields.join(" ").toLowerCase().includes(query.toLowerCase());
const space = (id, name, titles) => ({ id, name, tabs: titles.length, pinned: 0, pages: titles.map((title, i) => ({ id: `${id}-${i}`, title, pinned: false })) });
const SPACES = [space("a", "Personal", ["Mail", "Maps"]), space("b", "School", ["Canvas", "Mail archive"])];

test("an empty search shows every space with every tab", () => {
  assert.deepEqual(spacesMatching(SPACES, "  ", matches), SPACES);
});

test("a search by the name of a space shows that space with all its tabs", () => {
  assert.deepEqual(spacesMatching(SPACES, "school", matches), [SPACES[1]]);
});

test("a search by a tab title shows only the tabs that match, in each space that has one", () => {
  const found = spacesMatching(SPACES, "mail", matches);
  assert.deepEqual(found.map((s) => [s.name, s.pages.map((p) => p.title)]), [["Personal", ["Mail"]], ["School", ["Mail archive"]]]);
  assert.deepEqual(spacesMatching(SPACES, "zzz", matches), []);
});
