import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    if (/platform\/(clipboard|webviews)$|app\/(toasts|sounds)$|browser\/(model|store)$|\.\/capture$|\.\/captures$/.test(specifier)) return { url: "stub:full", shortCircuit: true };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === "stub:full") return { format: "module", source: "export const playEffect = 0, saveStitchedCapture = 0, webviews = 0, showToast = 0, activeTab = 0, resolveWindowId = 0, tabTitle = 0, useBrowser = 0, captureName = 0, withCapture = 0;", shortCircuit: true };
    return next(url, context);
  },
});

const { fullPageStops, pageMetrics, scrolledTo } = await import("./captureFull.ts");

test("what a page says about its size is only numbers in a sane range, whatever the page answers", () => {
  assert.deepEqual(pageMetrics({ height: 2500, viewport: 1000, y: 40 }), { height: 2500, viewport: 1000, y: 40 });
  assert.deepEqual(pageMetrics({ height: 1e12, viewport: 1000, y: -5 }), { height: 400000, viewport: 1000, y: 0 });
  assert.equal(pageMetrics({ height: "9", viewport: 1000 }), null);
  assert.equal(pageMetrics({ height: 100, viewport: 0 }), null);
  assert.equal(pageMetrics({ height: 100, viewport: Infinity }), null);
  assert.equal(pageMetrics("x"), null);
  assert.equal(pageMetrics(null), null);
  assert.equal(scrolledTo({ y: 500 }, 1000), 0.5);
  assert.equal(scrolledTo({ y: NaN }, 1000), null);
  assert.equal(scrolledTo({ y: -1 }, 1000), null);
  assert.equal(scrolledTo({ y: "500" }, 1000), null);
  assert.equal(scrolledTo(null, 1000), null);
});

test("the page is taken a screen at a time, and the last stop ends at the bottom of the page", () => {
  assert.deepEqual(fullPageStops(2500, 1000), [0, 1000, 1500]);
  assert.deepEqual(fullPageStops(3000, 1000), [0, 1000, 2000]);
  assert.deepEqual(fullPageStops(800, 1000), [0]);
  assert.deepEqual(fullPageStops(1000, 1000), [0]);
});

test("a very long page stops at the tile limit, and a page with no size has no stops", () => {
  assert.equal(fullPageStops(1_000_000, 1000, 5).length, 5);
  assert.deepEqual(fullPageStops(0, 1000), []);
  assert.deepEqual(fullPageStops(1000, 0), []);
});
