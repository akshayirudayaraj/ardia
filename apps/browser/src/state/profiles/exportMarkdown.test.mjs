import assert from "node:assert/strict";
import { test } from "node:test";

const { spacesMarkdown } = await import("./exportMarkdown.ts");

const tab = (id, url, title, extra = {}) => ({ id, url, title, customTitle: null, profileId: "p1", pin: null, ...extra });

test("each space is a heading with its pinned tabs, its folders and its other tabs as Markdown links", () => {
  const md = spacesMarkdown({
    profileOrder: ["p1", "p2"],
    profiles: { p1: { name: "Personal" }, p2: { name: "Work" } },
    tabs: {
      a: tab("a", "https://a.example/", "A [one]", { pin: { as: "row" } }),
      b: tab("b", "https://b.example/x_(y)", "B"),
      c: tab("c", "https://c.example/", "", { customTitle: "Mine" }),
      d: tab("d", "ardia://history", "History"),
      e: tab("e", "https://e.example/", "E", { profileId: "p2" }),
    },
    groups: { g: { id: "g", profileId: "p1", name: "Research", tabIds: ["c"] } },
  });
  assert.equal(md, [
    "# Personal", "", "## Pinned", "", "- [A \\[one\\]](https://a.example/)", "",
    "## Research", "", "- [Mine](https://c.example/)", "",
    "## Tabs", "", "- [B](https://b.example/x_%28y%29)", "",
    "# Work", "", "## Tabs", "", "- [E](https://e.example/)", "",
  ].join("\n"));
});
