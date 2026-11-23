import assert from "node:assert/strict";
import { test } from "node:test";

const { cropOf, selectionRect } = await import("./captureSelect.ts");
const size = { width: 1000, height: 500 };

test("a drag in any direction gives the same rectangle, kept inside the page", () => {
  assert.deepEqual(selectionRect({ x: 300, y: 400 }, { x: 100, y: 100 }, size), { left: 100, top: 100, width: 200, height: 300 });
  assert.deepEqual(selectionRect({ x: -50, y: 450 }, { x: 1200, y: 900 }, size), { left: 0, top: 450, width: 1000, height: 50 });
});

test("the crop is the rectangle as fractions of the page; a click or a sliver is no crop", () => {
  assert.deepEqual(cropOf({ x: 100, y: 100 }, { x: 600, y: 350 }, size), [0.1, 0.2, 0.5, 0.5]);
  assert.equal(cropOf({ x: 100, y: 100 }, { x: 103, y: 400 }, size), null);
  assert.equal(cropOf({ x: 100, y: 100 }, { x: 100, y: 100 }, size), null);
  assert.equal(cropOf({ x: 0, y: 0 }, { x: 10, y: 10 }, { width: 0, height: 0 }), null);
});
