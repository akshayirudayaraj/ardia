import assert from "node:assert/strict";
import { test } from "node:test";

const { ARC_SHORTCUTS } = await import("./arcLayout.ts");
const { resolveShortcuts } = await import("../commands/shortcuts.ts");
const { shortcutSources } = await import("../commands/commandCatalog.ts");
const { ctrlTabChoiceOf } = await import("../commands/ctrlTabKeys.ts");

test("the Arc shortcuts give Control-Tab to the tab switcher", () => {
  const sources = shortcutSources([], Object.keys(ARC_SHORTCUTS));
  assert.equal(ctrlTabChoiceOf(resolveShortcuts(sources, {})), "step");
  assert.equal(ctrlTabChoiceOf(resolveShortcuts(sources, ARC_SHORTCUTS)), "switcher");
});
