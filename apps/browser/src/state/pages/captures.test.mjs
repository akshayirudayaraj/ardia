import assert from "node:assert/strict";
import { test } from "node:test";

const { isCaptures, mergedCaptures, withCapture, withoutCapture } = await import("./captures.ts");
const c = (path, at) => ({ path, title: "t", url: "https://a.example/", at });

test("imported captures join the list newest first, and one already listed is not added again", () => {
  const merged = mergedCaptures([c("/a.png", 5)], [c("/b.png", 9), c("/a.png", 5), c("/c.png", 1)]);
  assert.deepEqual(merged.map((x) => x.path), ["/b.png", "/a.png", "/c.png"]);
});

test("a new capture goes first and replaces its own older entry; removing takes one", () => {
  const list = withCapture([c("/a.png", 1), c("/b.png", 2)], c("/b.png", 3));
  assert.deepEqual(list.map((x) => [x.path, x.at]), [["/b.png", 3], ["/a.png", 1]]);
  assert.deepEqual(withoutCapture(list, "/b.png").map((x) => x.path), ["/a.png"]);
});

test("a capture has an absolute path, a title, a URL and a time", () => {
  assert.equal(isCaptures([c("/a.png", 1)]), true);
  assert.equal(isCaptures([c("a.png", 1)]), false);
  assert.equal(isCaptures([{ path: "/a.png" }]), false);
});
