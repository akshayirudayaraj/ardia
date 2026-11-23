import assert from "node:assert/strict";
import { test } from "node:test";

const { useBrowser } = await import("../browser/store.ts");

test("with the setting on, a closed Peek leaves a closed-tab entry that Reopen Closed Tab can use; off, it leaves none", () => {
  const s = () => useBrowser.getState();
  s().hydrate({ profiles: { default: { id: "default", name: "Personal", color: "plum", icon: null, createdAt: 0 } }, profileOrder: ["default"] });
  const windowId = s().createWindow({ url: "https://a.example/" });
  const source = s().windows[windowId].tabIds[0];
  const peekOnce = (url) => s().openPeek(source, url);
  const before = s().closedTabs.length;
  const first = peekOnce("https://peeked.example/one");
  assert.ok(first, "the Peek opened");
  s().closePeek(source);
  assert.equal(s().closedTabs.length, before, "off: no entry");
  s().updateSettings({ closedPeeksCanReopen: true });
  peekOnce("https://peeked.example/two");
  s().closePeek(source);
  assert.equal(s().closedTabs.length, before + 1);
  assert.equal(s().closedTabs.at(-1).tab.url, "https://peeked.example/two");
});
