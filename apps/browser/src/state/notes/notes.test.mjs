import assert from "node:assert/strict";
import { test } from "node:test";

const { isNotes, notePreview, noteTitle, sortedNotes, withNote, withoutNote } = await import("./notes.ts");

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
