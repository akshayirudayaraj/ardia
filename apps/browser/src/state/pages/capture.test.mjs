import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    if (/platform\/(clipboard|files|webviews)$/.test(specifier) || /app\/toasts$/.test(specifier) || /browser\/(model|store)$/.test(specifier)) return { url: "stub:empty", shortCircuit: true };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === "stub:empty") return { format: "module", source: "export const saveCapture = 0, importArcCaptures = 0, revealFile = 0, webviews = 0, showToast = 0, activeTab = 0, resolveWindowId = 0, tabTitle = 0, useBrowser = 0;", shortCircuit: true };
    return next(url, context);
  },
});

const { captureName } = await import("./capture.ts");

test("a capture's file name has the day, the time and the page title, without characters a file name can't hold", () => {
  const at = new Date(2026, 10, 3, 9, 5, 7);
  assert.equal(captureName("Hello: World / Docs", at), "Capture 2026-11-03 at 09.05.07 Hello World Docs");
  assert.equal(captureName("", at), "Capture 2026-11-03 at 09.05.07");
  assert.equal(captureName("x".repeat(100), at).length, "Capture 2026-11-03 at 09.05.07 ".length + 60);
});
