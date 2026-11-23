import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    if (/platform\/(clipboard|files|webviews)$/.test(specifier) || /app\/(toasts|sounds)$/.test(specifier) || /browser\/(model|store)$/.test(specifier) || /profiles\/looks$/.test(specifier) || /\.\/captures$/.test(specifier) || /\.\/captureSelect$/.test(specifier)) return { url: "stub:empty", shortCircuit: true };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === "stub:empty") return { format: "module", source: "export const playEffect = 0, saveCapture = 0, importArcCaptures = 0, profileAccentOf = 0, isSavedCapture = 0, mergedCaptures = 0, withCapture = 0, beginCaptureSelect = 0, revealFile = 0, webviews = 0, showToast = 0, activeTab = 0, resolveWindowId = 0, tabTitle = 0, useBrowser = 0;", shortCircuit: true };
    return next(url, context);
  },
});

const { captureName, portraitColor } = await import("./capture.ts");

test("the portrait frame takes the profile color only when it is a plain hex color", () => {
  assert.equal(portraitColor("#12AB34"), "#12AB34");
  assert.equal(portraitColor("red"), "default");
  assert.equal(portraitColor(undefined), "default");
});

test("a capture's file name has the day, the time and the page title, without characters a file name can't hold", () => {
  const at = new Date(2026, 10, 3, 9, 5, 7);
  assert.equal(captureName("Hello: World / Docs", at), "Capture 2026-11-03 at 09.05.07 Hello World Docs");
  assert.equal(captureName("", at), "Capture 2026-11-03 at 09.05.07");
  assert.equal(captureName("x".repeat(100), at).length, "Capture 2026-11-03 at 09.05.07 ".length + 60);
});
