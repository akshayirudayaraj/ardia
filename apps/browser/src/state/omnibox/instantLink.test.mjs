import assert from "node:assert/strict";
import { test } from "node:test";

const { instantLinkUrl } = await import("./instantLink.ts");

test("an instant link asks the search engine for its first result", () => {
  assert.equal(instantLinkUrl(" folder icons mac "), "https://duckduckgo.com/?q=!%20folder%20icons%20mac");
});
