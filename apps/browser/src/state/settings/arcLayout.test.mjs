import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const { ARC_LAYOUT, ARC_SHORTCUTS, arcLayoutPatch, usesArcLayout } = await import("./arcLayout.ts");
const { SETTING_SPECS } = await import("./settings.ts");

test("the Arc layout sets only real settings to values those settings take", () => {
  for (const [key, value] of Object.entries(ARC_LAYOUT)) {
    assert.ok(SETTING_SPECS[key], `${key} is a setting`);
    assert.equal(SETTING_SPECS[key].valid(value), true, `${key}: ${JSON.stringify(value)}`);
  }
});

test("the Arc layout is the same as the preset file in extras/arc-mode", () => {
  const preset = JSON.parse(readFileSync(new URL("../../../../../extras/arc-mode/config.json", import.meta.url), "utf8")).settings;
  const { shortcuts, ...rest } = preset;
  assert.deepEqual(rest, ARC_LAYOUT);
  assert.deepEqual(shortcuts, { togglePinnedRow: "cmd+d", toggleAddressBar: "cmd+shift+d", newEasel: "ctrl+shift+e", openLibrary: "cmd+shift+l", savePage: "cmd+shift+s", newBlankWindow: "ctrl+cmd+n", "tabSwitcher:forward": "ctrl+tab", "tabSwitcher:backward": "ctrl+shift+tab" });
});

test("the patch keeps the shortcuts the user set and adds ⌘D for Move to Pinned; the layout check reads the settings", () => {
  const patch = arcLayoutPatch({ shortcuts: { newTab: ["t", "command", "shift"] } });
  assert.deepEqual(patch.shortcuts, { newTab: ["t", "command", "shift"], ...ARC_SHORTCUTS });
  assert.equal(usesArcLayout({ ...ARC_LAYOUT }), true);
  assert.equal(usesArcLayout({ ...ARC_LAYOUT, addressBar: "sidebar" }), false);
});
