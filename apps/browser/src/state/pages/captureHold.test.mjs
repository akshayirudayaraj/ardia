import assert from "node:assert/strict";
import { test } from "node:test";

const { holdChanged, quickDragBegan, quickDragEnded } = await import("./captureHold.ts");
const { useCaptureSelect, beginCaptureSelect, endCaptureSelect } = await import("./captureSelect.ts");
const now = () => useCaptureSelect.getState();

test("the hold arms a quick selection on the tab and the release ends it", () => {
  holdChanged(true, "t1");
  assert.deepEqual(now(), { tabId: "t1", quick: true, dragging: false });
  holdChanged(false, null);
  assert.equal(now().tabId, null);
});

test("a release in the middle of a drag keeps the selection until the drag ends", () => {
  holdChanged(true, "t1");
  quickDragBegan();
  holdChanged(false, null);
  assert.equal(now().tabId, "t1");
  quickDragEnded(false);
  assert.equal(now().tabId, null);
});

test("a click with the keys held keeps the selection; a capture ends it", () => {
  holdChanged(true, "t1");
  quickDragBegan();
  quickDragEnded(false);
  assert.deepEqual(now(), { tabId: "t1", quick: true, dragging: false });
  quickDragEnded(true);
  assert.equal(now().tabId, null);
  holdChanged(false, null);
});

test("the hold does not replace the Capture bar and the release does not close it", () => {
  beginCaptureSelect("t2");
  holdChanged(true, "t1");
  holdChanged(false, null);
  assert.deepEqual(now(), { tabId: "t2", quick: false, dragging: false });
  endCaptureSelect();
});
