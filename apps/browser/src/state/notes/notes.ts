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

export type NoteBlock = { kind: "heading" | "subheading" | "bullet" | "todo" | "text" | "gap"; text: string; done?: boolean; line: number };

export function noteBlocks(body: string): NoteBlock[] {
  return body.split("\n").map((raw, line): NoteBlock => {
    const text = raw.trim();
    if (!text) return { kind: "gap", text: "", line };
    const todo = /^[-*]\s+\[( |x|X)\]\s+(.*)$/.exec(text);
    if (todo) return { kind: "todo", text: todo[2]!, done: todo[1] !== " ", line };
    if (/^##+\s+/.test(text)) return { kind: "subheading", text: text.replace(/^#+\s+/, ""), line };
    if (/^#\s+/.test(text)) return { kind: "heading", text: text.replace(/^#\s+/, ""), line };
    if (/^[-*]\s+/.test(text)) return { kind: "bullet", text: text.replace(/^[-*]\s+/, ""), line };
    return { kind: "text", text, line };
  });
}

export function toggledTodo(body: string, line: number): string {
  const lines = body.split("\n");
  const at = lines[line];
  if (at === undefined) return body;
  const next = at.replace(/^(\s*[-*]\s+\[)( |x|X)(\])/, (_, open: string, mark: string, close: string) => `${open}${mark === " " ? "x" : " "}${close}`);
  if (next === at) return body;
  lines[line] = next;
  return lines.join("\n");
}

export type NoteSpan = { text: string; bold?: boolean; italic?: boolean; code?: boolean; url?: string };

const SPAN = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)|(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))|(https?:\/\/[^\s)]+)/g;

export function noteSpans(text: string): NoteSpan[] {
  const out: NoteSpan[] = [];
  let at = 0;
  for (const m of text.matchAll(SPAN)) {
    const start = m.index ?? 0;
    if (start > at) out.push({ text: text.slice(at, start) });
    if (m[2]) out.push({ text: m[2], bold: true });
    else if (m[4]) out.push({ text: m[4], italic: true });
    else if (m[6]) out.push({ text: m[6], code: true });
    else if (m[8] && m[9]) out.push({ text: m[8], url: m[9] });
    else if (m[10]) out.push({ text: m[10], url: m[10] });
    at = start + m[0].length;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}
