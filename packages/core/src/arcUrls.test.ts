import assert from "node:assert/strict";
import { test } from "node:test";
import { appUrlRoute, toAppUrl } from "./appUrls.ts";

test("an arc:// address goes to the page of the same name", () => {
  assert.equal(toAppUrl("arc://settings"), "ardia://settings");
  assert.equal(toAppUrl("arc://boosts"), "ardia://boosts");
  assert.equal(toAppUrl("ARC://History?q=x"), "ardia://history?q=x");
  assert.deepEqual(appUrlRoute(toAppUrl("arc://settings/shortcuts")), { kind: "settings", section: "shortcuts" });
  assert.deepEqual(appUrlRoute(toAppUrl("arc://extensions")), { kind: "engine", url: "chrome://extensions" });
  assert.equal(toAppUrl("arc:notes"), "arc:notes");
  assert.equal(toAppUrl("https://arc.net/"), "https://arc.net/");
});
