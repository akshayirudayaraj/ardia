import assert from "node:assert/strict";
import { test } from "node:test";

const { tabVolumeScript } = await import("./tabVolume.ts");

test("the tab volume script sets every media element, watches for new play once, and keeps a page from turning itself back up", () => {
  class HTMLMediaElement { constructor() { this.volume = 1; } }
  const a = new HTMLMediaElement();
  const listeners = {};
  const document = { querySelectorAll: () => [a], addEventListener: (name, fn) => { (listeners[name] ??= []).push(fn); } };
  const window = {};
  const run = (p) => new Function("window", "document", "HTMLMediaElement", tabVolumeScript(p))(window, document, HTMLMediaElement);
  run(50);
  assert.equal(a.volume, 0.5);
  run(25);
  assert.equal(a.volume, 0.25);
  assert.equal(listeners.play.length, 1, "listeners are added once");
  const b = new HTMLMediaElement();
  listeners.play[0]({ target: b });
  assert.equal(b.volume, 0.25);
  b.volume = 1;
  listeners.volumechange[0]({ target: b });
  assert.equal(b.volume, 0.25);
  run(100);
  b.volume = 0.8;
  listeners.volumechange[0]({ target: b });
  assert.equal(b.volume, 0.8, "at full volume the page controls its own level");
  assert.doesNotThrow(() => new Function(tabVolumeScript(999)));
});
