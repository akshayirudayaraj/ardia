import assert from "node:assert/strict";
import { test } from "node:test";

const { staleLittleWindows } = await import("./autoArchive.ts");
const HOUR = 3_600_000;
const now = 100 * HOUR;
const state = {
  windows: {
    main: { id: "main", kind: "main", tabIds: ["m"], createdAt: 0 },
    old: { id: "old", kind: "small", tabIds: ["o"], createdAt: now - 20 * HOUR },
    fresh: { id: "fresh", kind: "small", tabIds: ["f"], createdAt: now - 20 * HOUR },
    front: { id: "front", kind: "small", tabIds: ["x"], createdAt: now - 20 * HOUR },
  },
  tabs: {
    m: { lastActiveAt: 0 },
    o: { lastActiveAt: now - 13 * HOUR },
    f: { lastActiveAt: now - 1 * HOUR },
    x: { lastActiveAt: now - 13 * HOUR },
  },
};

test("only a little window that nobody touched for the set time is archived: not a main window, not a recent one, not the front one", () => {
  assert.deepEqual(staleLittleWindows(state, "front", 720, now), ["old"]);
});

test("with the setting off, nothing is archived", () => {
  assert.deepEqual(staleLittleWindows(state, "front", null, now), []);
  assert.deepEqual(staleLittleWindows(state, "front", 0, now), []);
});
