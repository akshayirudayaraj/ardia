import { useBrowser } from "../browser/store";
import { withNote, withoutNote, type Note } from "./notes";

let seq = 0;

export function newNote(): Note {
  const note = { id: `note-${Date.now().toString(36)}-${(seq++).toString(36)}`, body: "", updatedAt: Date.now() };
  const s = useBrowser.getState();
  s.updateSettings({ notes: withNote(s.settings.notes, note) });
  return note;
}

export function saveNote(id: string, body: string) {
  const s = useBrowser.getState();
  s.updateSettings({ notes: withNote(s.settings.notes, { id, body, updatedAt: Date.now() }) });
}

export function deleteNote(id: string) {
  const s = useBrowser.getState();
  s.updateSettings({ notes: withoutNote(s.settings.notes, id) });
}
