export type Note = { id: string; body: string; updatedAt: number };

const MAX_NOTES = 500;
const MAX_BODY = 200_000;

export const isNote = (v: unknown): v is Note => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const n = v as Record<string, unknown>;
  return typeof n.id === "string" && !!n.id && typeof n.body === "string" && n.body.length <= MAX_BODY && typeof n.updatedAt === "number";
};

export const isNotes = (v: unknown): v is Note[] => Array.isArray(v) && v.length <= MAX_NOTES && v.every(isNote) && new Set(v.map((n) => (n as Note).id)).size === v.length;

export function noteTitle(n: Pick<Note, "body">): string {
  const line = n.body.split("\n").find((l) => l.trim());
  return line ? line.trim().replace(/^#+\s*/, "").slice(0, 80) : "New Note";
}

export function notePreview(n: Pick<Note, "body">): string {
  const lines = n.body.split("\n").map((l) => l.trim()).filter(Boolean);
  return (lines[1] ?? "").slice(0, 120);
}

export const sortedNotes = (notes: readonly Note[]): Note[] => [...notes].sort((a, b) => b.updatedAt - a.updatedAt);

export const withNote = (notes: readonly Note[], note: Note): Note[] => [note, ...notes.filter((n) => n.id !== note.id)].slice(0, MAX_NOTES);

export const withoutNote = (notes: readonly Note[], id: string): Note[] => notes.filter((n) => n.id !== id);
