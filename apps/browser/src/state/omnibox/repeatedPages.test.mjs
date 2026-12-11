import assert from "node:assert/strict";
import { test } from "node:test";

const { withoutRepeatedPages } = await import("./repeatedPages.ts");

const page = (url, tabId) => ({ kind: "page", url, title: url, ...(tabId ? { tabId } : {}) });
const search = (query) => ({ kind: "search", query, url: `https://duckduckgo.com/?q=${query}`, engine: "DuckDuckGo" });

test("a page row that repeats an open tab goes away, and the tab row stays", () => {
  const items = [page("https://github.com/", "t1"), search("git"), page("https://github.com"), page("https://gitlab.com/")];
  assert.deepEqual(withoutRepeatedPages(items).map((s) => s.url), [items[0].url, items[1].url, items[3].url]);
});

test("the first row stays, and a list with no repeat is the same list", () => {
  const first = [page("https://github.com/"), page("https://github.com/", "t1")];
  assert.equal(withoutRepeatedPages(first), first);
  const plain = [search("git"), page("https://gitlab.com/")];
  assert.equal(withoutRepeatedPages(plain), plain);
});

test("a page row that repeats an earlier page row goes away", () => {
  const items = [page("https://example.com"), search("example.com"), page("http://www.example.com/"), page("https://example.org/")];
  assert.deepEqual(withoutRepeatedPages(items).map((s) => s.url), [items[0].url, items[1].url, items[3].url]);
});

test("two pages of one site with different paths both stay", () => {
  const items = [page("https://Example.com/A"), page("https://example.com/a"), page("https://EXAMPLE.com/A")];
  assert.deepEqual(withoutRepeatedPages(items).map((s) => s.url), [items[0].url, items[1].url]);
});
