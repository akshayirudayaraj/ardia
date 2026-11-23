import assert from "node:assert/strict";
import { test } from "node:test";

const { isNotes, noteBlocks, noteSpans, notePreview, noteTitle, sortedNotes, toggledTodo, withNote, withoutNote } = await import("./notes.ts");

test("a note's title is its first line with text, without a heading mark, and its preview the next one", () => {
  assert.equal(noteTitle({ body: "\n\n# Trip plan\n\nBook the train\nPack" }), "Trip plan");
  assert.equal(notePreview({ body: "\n\n# Trip plan\n\nBook the train\nPack" }), "Book the train");
  assert.equal(noteTitle({ body: "  \n" }), "New Note");
  assert.equal(notePreview({ body: "only one line" }), "");
});

test("saving a note puts it first and replaces its older copy; removing takes only that note", () => {
  const notes = [{ id: "a", body: "A", updatedAt: 1 }, { id: "b", body: "B", updatedAt: 2 }];
  const saved = withNote(notes, { id: "a", body: "A2", updatedAt: 3 });
  assert.deepEqual(saved.map((n) => [n.id, n.body]), [["a", "A2"], ["b", "B"]]);
  assert.deepEqual(withoutNote(saved, "a").map((n) => n.id), ["b"]);
  assert.deepEqual(sortedNotes(notes).map((n) => n.id), ["b", "a"]);
});

test("notes are a list of whole notes with distinct ids", () => {
  assert.equal(isNotes([]), true);
  assert.equal(isNotes([{ id: "a", body: "", updatedAt: 1 }]), true);
  assert.equal(isNotes([{ id: "a", body: "", updatedAt: 1 }, { id: "a", body: "x", updatedAt: 2 }]), false);
  assert.equal(isNotes([{ id: "", body: "", updatedAt: 1 }]), false);
  assert.equal(isNotes({}), false);
});

test("a note reads as headings, bullets, to-dos and text, each with its line", () => {
  const blocks = noteBlocks("# Trip\n\n## Before\n- [ ] Book train\n- [x] Passport\n* Snacks\nLeave at 8");
  assert.deepEqual(blocks.map((b) => [b.kind, b.text, b.done ?? null, b.line]), [
    ["heading", "Trip", null, 0], ["gap", "", null, 1], ["subheading", "Before", null, 2],
    ["todo", "Book train", false, 3], ["todo", "Passport", true, 4], ["bullet", "Snacks", null, 5], ["text", "Leave at 8", null, 6],
  ]);
});

test("a to-do toggles in place and other lines stay as they are", () => {
  const body = "# Trip\n- [ ] Book train\n- [x] Passport\nNot a to-do";
  assert.equal(toggledTodo(body, 1), "# Trip\n- [x] Book train\n- [x] Passport\nNot a to-do");
  assert.equal(toggledTodo(body, 2), "# Trip\n- [ ] Book train\n- [ ] Passport\nNot a to-do");
  assert.equal(toggledTodo(body, 3), body);
  assert.equal(toggledTodo(body, 99), body);
});

test("a line splits into plain, bold, italic, code and link parts; only http links are links", () => {
  assert.deepEqual(noteSpans("Read **this** and *that*, run `ls`, see [docs](https://a.example/x) or https://b.example."), [
    { text: "Read " }, { text: "this", bold: true }, { text: " and " }, { text: "that", italic: true }, { text: ", run " }, { text: "ls", code: true },
    { text: ", see " }, { text: "docs", url: "https://a.example/x" }, { text: " or " }, { text: "https://b.example.", url: "https://b.example." },
  ]);
  assert.deepEqual(noteSpans("[x](javascript:alert(1)) plain"), [{ text: "[x](javascript:alert(1)) plain" }]);
  assert.deepEqual(noteSpans(""), []);
});
