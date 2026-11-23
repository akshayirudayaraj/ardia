import assert from "node:assert/strict";
import { test } from "node:test";

const { downloadKind, ofDownloadKind } = await import("./kinds.ts");

test("a download's kind comes from its extension, whatever its case; no extension is other", () => {
  assert.equal(downloadKind("Photo.PNG"), "image");
  assert.equal(downloadKind("talk.final.mp4"), "video");
  assert.equal(downloadKind("song.flac"), "audio");
  assert.equal(downloadKind("Report 2026.pdf"), "document");
  assert.equal(downloadKind("Dia-1.58.1.dmg"), "archive");
  assert.equal(downloadKind("README"), "other");
  assert.equal(downloadKind("thing.xyz"), "other");
});

test("the filter takes every file for all, and only its own kind otherwise", () => {
  assert.equal(ofDownloadKind("a.png", "all"), true);
  assert.equal(ofDownloadKind("a.png", "image"), true);
  assert.equal(ofDownloadKind("a.png", "document"), false);
});
