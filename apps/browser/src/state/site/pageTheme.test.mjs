import assert from "node:assert/strict";
import { test } from "node:test";

const { pageThemeCss, pageThemeScript } = await import("./pageTheme.ts");

test("the page gets Arc's palette variables from the profile's accent, for light and for dark", () => {
  const css = pageThemeCss("#8855CC");
  for (const name of ["--arc-palette-title", "--arc-palette-background", "--arc-palette-foregroundPrimary", "--arc-palette-hover", "--arc-palette-cutoutColor", "--arc-background-gradient-color0", "--arc-background-simple-color"])
    assert.equal(css.split(name + ":").length, 3, `${name} is set for both schemes`);
  assert.match(css, /prefers-color-scheme: dark/);
});

test("only a plain hex color goes into the page, so a profile's color can't carry CSS or script", () => {
  assert.equal(pageThemeCss("red; } body { display: none"), "");
  assert.equal(pageThemeCss(undefined), "");
  assert.equal(pageThemeCss("#12345"), "");
  assert.doesNotThrow(() => new Function(pageThemeScript("#8855CC")));
  assert.ok(pageThemeScript(undefined).includes('const css = "";'));
});

test("the script adds one sheet and empties it when the setting goes off", () => {
  const sheets = [];
  class CSSStyleSheet { constructor() { sheets.push(this); } replaceSync(t) { this.text = t; } }
  const window = {}; const document = { adoptedStyleSheets: [] };
  const run = (accent) => new Function("window", "document", "CSSStyleSheet", pageThemeScript(accent))(window, document, CSSStyleSheet);
  run(undefined);
  assert.equal(sheets.length, 0);
  run("#8855CC"); run("#225588");
  assert.equal(sheets.length, 1);
  assert.match(sheets[0].text, /#225588/);
  run(undefined);
  assert.equal(sheets[0].text, "");
});
