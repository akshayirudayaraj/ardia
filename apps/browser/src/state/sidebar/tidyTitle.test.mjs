import assert from "node:assert/strict";
import { test } from "node:test";

const { tidyTitle, tidiedSite } = await import("./tidyTitle.ts");

test("a tidy title drops the name of the site and keeps the first part that remains", () => {
  assert.equal(tidyTitle("Inbox (3) - akshay@example.com - Gmail", "https://mail.google.com/mail/u/0/"), "Inbox (3)");
  assert.equal(tidyTitle("GitHub - mantrakp04/ardia: a browser", "https://github.com/mantrakp04/ardia"), "mantrakp04/ardia: a browser");
  assert.equal(tidyTitle("Mars | Wikipedia", "https://en.wikipedia.org/wiki/Mars"), "Mars");
  assert.equal(tidyTitle("Q4 plan – Notion", "https://www.notion.so/q4"), "Q4 plan");
});

test("a title with one part, or with only the site name, stays as it is", () => {
  assert.equal(tidyTitle("Example Domain", "https://example.com/"), "Example Domain");
  assert.equal(tidyTitle("GitHub - GitHub", "https://github.com/"), "GitHub");
  assert.equal(tidyTitle("well-known words", "https://example.com/"), "well-known words");
  assert.equal(tidyTitle("A - B", "not a url"), "A");
});

test("a title that lost the site name gives the host of the page", () => {
  assert.equal(tidiedSite("hermes live doc - Google Docs", "https://docs.google.com/document/d/1"), "docs.google.com");
  assert.equal(tidiedSite("Mars | Wikipedia", "https://www.wikipedia.org/wiki/Mars"), "wikipedia.org");
  assert.equal(tidiedSite("Example Domain", "https://example.com/"), null);
  assert.equal(tidiedSite("A - B", "not a url"), null);
});
