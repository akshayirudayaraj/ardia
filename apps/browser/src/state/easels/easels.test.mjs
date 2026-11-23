import assert from "node:assert/strict";
import { test } from "node:test";

const { easelExtent, easelMarkdown, lastStrokeId, resizedItem, strokeDots, strokeItem, easelTitle, isEasels, movedItem, placedItem, withItem, withoutItem } = await import("./easels.ts");

const item = (id, extra = {}) => ({ id, kind: "text", x: 10, y: 20, width: 200, height: 100, text: "hi", path: "", ...extra });
const easel = { id: "e1", title: " ", items: [item("a")], updatedAt: 1 };

test("a new item steps away from the corner so items don't land on each other", () => {
  const placed = placedItem(easel, { id: "b", kind: "text", width: 200, height: 100, text: "", path: "" });
  assert.deepEqual([placed.x, placed.y], [56, 56]);
});

test("an item moves by a drag but never above or left of the board; a changed item comes to the front", () => {
  assert.deepEqual([movedItem(item("a"), 30.4, -5).x, movedItem(item("a"), 30.4, -5).y], [40, 15]);
  assert.deepEqual([movedItem(item("a"), -500, -500).x, movedItem(item("a"), -500, -500).y], [0, 0]);
  const two = withItem(withItem(easel, item("b"), 2), item("a", { text: "edited" }), 3);
  assert.deepEqual(two.items.map((i) => i.id), ["b", "a"]);
  assert.equal(two.updatedAt, 3);
  assert.deepEqual(withoutItem(two, "b", 4).items.map((i) => i.id), ["a"]);
});

test("the board is as large as its furthest item, and an easel with no name has one to show", () => {
  assert.deepEqual(easelExtent({ items: [item("a"), item("b", { x: 400, y: 300 })] }), { width: 600, height: 400 });
  assert.deepEqual(easelExtent({ items: [] }), { width: 0, height: 0 });
  assert.equal(easelTitle(easel), "Untitled Easel");
});

test("easels are whole easels with whole items and distinct ids", () => {
  assert.equal(isEasels([easel]), true);
  assert.equal(isEasels([easel, easel]), false);
  assert.equal(isEasels([{ ...easel, items: [item("a", { width: 0 })] }]), false);
  assert.equal(isEasels([{ ...easel, items: [item("a", { kind: "video" })] }]), false);
  assert.equal(isEasels([{ ...easel, items: [item("a", { kind: "box" })] }]), true);
  assert.equal(isEasels({}), false);
});

test("an easel as Markdown has its title, then its cards from top to bottom, captures as pictures", () => {
  const md = easelMarkdown({ id: "e", title: "Trip", updatedAt: 1, items: [item("b", { y: 300, text: "Second" }), item("a", { y: 10, text: " First " }), item("c", { y: 500, kind: "image", text: "", path: "/tmp/my shot.png" }), item("d", { y: 5, kind: "box", text: "" })] });
  assert.equal(md, "# Trip\n\nFirst\n\nSecond\n\n![Capture](file:///tmp/my%20shot.png)\n");
});

test("a card grows and shrinks by a drag of its corner, down to a smallest size", () => {
  assert.deepEqual([resizedItem(item("a"), 60.6, 40).width, resizedItem(item("a"), 60.6, 40).height], [261, 140]);
  assert.deepEqual([resizedItem(item("a"), -900, -900).width, resizedItem(item("a"), -900, -900).height], [140, 60]);
});

test("a drawn line becomes an item at its own corner, with its points measured from there", () => {
  const stroke = strokeItem("s1", [110, 220, 150, 260, 130, 300]);
  assert.deepEqual([stroke.x, stroke.y, stroke.width, stroke.height], [110, 220, 40, 80]);
  assert.deepEqual(stroke.points, [0, 0, 40, 40, 20, 80]);
  assert.equal(isEasels([{ ...easel, items: [stroke] }]), true);
  assert.equal(isEasels([{ ...easel, items: [{ ...stroke, points: [1] }] }]), false);
  assert.equal(strokeItem("s2", [5]), null);
  assert.equal(lastStrokeId({ items: [item("a"), stroke, item("b")] }), "s1");
  assert.equal(lastStrokeId({ items: [item("a")] }), null);
});

test("the dots of a line fill the gaps between its points", () => {
  assert.deepEqual(strokeDots([0, 0, 6, 0], 2), [0, 0, 2, 0, 4, 0, 6, 0]);
  assert.deepEqual(strokeDots([3, 4]), [3, 4]);
});
