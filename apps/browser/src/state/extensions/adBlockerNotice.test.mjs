import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    if (/app\/toasts$|browser\/store$|windows\/ui$|\.\/store$/.test(specifier)) return { url: "stub:blockers", shortCircuit: true };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url === "stub:blockers") return { format: "module", source: "export const showToast = 0, useBrowser = 0, focusedWindowOf = 0, useExtensions = 0;", shortCircuit: true };
    return next(url, context);
  },
});

const { otherAdBlockers } = await import("./adBlockerNotice.ts");

test("an enabled extension with an ad blocker's name counts once; a disabled one and other extensions do not", () => {
  const lists = {
    a: [{ name: "uBlock Origin", enabled: true }, { name: "Dark Reader", enabled: true }, { name: "AdGuard AdBlocker", enabled: false }],
    b: [{ name: "uBlock Origin", enabled: true }, { name: "Adblock Plus - free ad blocker", enabled: true }, { name: "Grammarly", enabled: true }],
  };
  assert.deepEqual(otherAdBlockers(lists), ["Adblock Plus - free ad blocker", "uBlock Origin"]);
  assert.deepEqual(otherAdBlockers({}), []);
});
