import assert from "node:assert/strict";
import { test } from "node:test";

const { boostCss, boostFor, boostHost, boostIsEmpty, boostScript, isBoost, isBoosts, NEW_BOOST } = await import("./boosts.ts");

test("a boost belongs to a host: www is dropped, ports and paths don't matter, only web pages have one", () => {
  assert.equal(boostHost("https://www.Example.com:8443/a?b#c"), "example.com");
  assert.equal(boostHost("http://docs.example.com"), "docs.example.com");
  assert.equal(boostHost("ardia://history"), null);
  assert.equal(boostHost("file:///tmp/x.html"), null);
});

test("a page takes its own host's boost first, then a parent domain's, never a top-level domain's", () => {
  const boosts = { "example.com": { ...NEW_BOOST, css: "a{}" }, "docs.example.com": { ...NEW_BOOST, css: "b{}" }, com: { ...NEW_BOOST, css: "c{}" } };
  assert.equal(boostFor(boosts, "https://docs.example.com/x").host, "docs.example.com");
  assert.equal(boostFor(boosts, "https://app.example.com/x").host, "example.com");
  assert.equal(boostFor(boosts, "https://other.com/"), null);
});

test("the CSS has the text size, the font and the user's rules, and nothing for a boost that changes nothing", () => {
  assert.equal(boostCss(NEW_BOOST), "");
  assert.equal(boostIsEmpty(NEW_BOOST), true);
  const css = boostCss({ ...NEW_BOOST, textSize: 125, font: "serif", css: "body { color: red }" });
  assert.match(css, /font-size: 125% !important/);
  assert.match(css, /Georgia/);
  assert.match(css, /body \{ color: red \}/);
});

test("the page script carries the CSS and JavaScript as data, and empties the sheet for a boost that is off or gone", () => {
  const on = boostScript({ ...NEW_BOOST, css: 'a::after { content: "</script>`${x}" }', js: "window.boosted = 1" });
  assert.doesNotThrow(() => new Function(on));
  assert.ok(on.includes(JSON.stringify("window.boosted = 1")));
  const off = boostScript({ ...NEW_BOOST, enabled: false, css: "a{}", js: "x()" });
  assert.ok(off.includes('const css = "";'));
  assert.ok(off.includes('const js = "";'));
  assert.ok(boostScript(null).includes('const css = "";'));
});

test("the script applies the sheet once, updates it in place, and runs changed JavaScript once", () => {
  const sheets = [];
  class CSSStyleSheet { constructor() { this.text = null; sheets.push(this); } replaceSync(t) { this.text = t; } }
  const window = {};
  const waiting = [];
  const document = { adoptedStyleSheets: [], readyState: "loading", addEventListener: (_, run) => waiting.push(run) };
  const run = (boost) => new Function("window", "document", "CSSStyleSheet", boostScript(boost))(window, document, CSSStyleSheet);
  run({ ...NEW_BOOST, css: "a{}", js: "globalThis.__boostRuns = (globalThis.__boostRuns || 0) + 1" });
  run({ ...NEW_BOOST, css: "b{}", js: "globalThis.__boostRuns = (globalThis.__boostRuns || 0) + 1" });
  assert.equal(sheets.length, 1);
  assert.equal(document.adoptedStyleSheets.length, 1);
  assert.equal(sheets[0].text, "b{}");
  assert.equal(waiting.length, 1, "JavaScript waits for the document, and the same code is not queued twice");
  assert.equal(globalThis.__boostRuns, undefined);
  waiting[0]();
  assert.equal(globalThis.__boostRuns, 1);
  document.readyState = "complete";
  run({ ...NEW_BOOST, css: "b{}", js: "globalThis.__boostRuns += 10" });
  assert.equal(globalThis.__boostRuns, 11);
  run(null);
  assert.equal(sheets[0].text, "");
});

test("colors add a filter rule, a boost saved before colors existed is still a boost, and an unknown color is not", () => {
  assert.match(boostCss({ ...NEW_BOOST, colors: "dark" }), /invert\(1\) hue-rotate\(180deg\)/);
  assert.match(boostCss({ ...NEW_BOOST, colors: "gray" }), /grayscale\(1\)/);
  assert.equal(boostCss({ ...NEW_BOOST, colors: "page" }), "");
  assert.equal(boostIsEmpty({ ...NEW_BOOST, colors: "sepia" }), false);
  assert.equal(isBoost({ ...NEW_BOOST, colors: "dark" }), true);
  assert.equal(isBoost({ ...NEW_BOOST, colors: "neon" }), false);
});

test("a background color and a text color are plain hex colors, and each adds one rule", () => {
  const css = boostCss({ ...NEW_BOOST, background: "#101820", ink: "#F0E6D2" });
  assert.match(css, /background-color: #101820 !important/);
  assert.match(css, /color: #F0E6D2 !important/);
  assert.equal(isBoost({ ...NEW_BOOST, background: "#101820", ink: "" }), true);
  assert.equal(isBoost({ ...NEW_BOOST, background: "red; } * { display: none" }), false);
  assert.equal(boostCss({ ...NEW_BOOST, background: "", ink: "" }), "");
  assert.equal(boostIsEmpty({ ...NEW_BOOST, ink: "#000000" }), false);
});

test("only a whole, sane boost is a boost", () => {
  assert.equal(isBoost(NEW_BOOST), true);
  assert.equal(isBoost({ ...NEW_BOOST, font: "comic" }), false);
  assert.equal(isBoost({ ...NEW_BOOST, textSize: 1000 }), false);
  assert.equal(isBoost({ enabled: true }), false);
  assert.equal(isBoosts({ "example.com": NEW_BOOST }), true);
  assert.equal(isBoosts({ "not a host": NEW_BOOST }), false);
  assert.equal(isBoosts([]), false);
});
