import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSettings, useTab } from "../../state/browser/hooks";
import { deleteNote, newNote, saveNote } from "../../state/notes/actions";
import { noteBlocks, notePreview, noteSpans, noteTitle, sortedNotes, toggledTodo, type Note } from "../../state/notes/notes";
import { openUrl } from "../../state/bookmarks/actions";
import { openInternalPage } from "../../state/pages/urls";
import { Box, Button, Checkbox, EmptyState, Group, Row, Segmented, space, Text, TextField, type SegmentOption } from "../ui";
import { dayLabel, dayStart, matchesQuery, PAGE_WIDTH, PageHeader, timeLabel } from "./PageLayout";
import { pageList } from "./tokens";

export function NotesPage({ tabId, noteId }: { tabId: string; noteId: string }) {
  const windowId = useTab(tabId, (t) => t?.windowId ?? "");
  const notes = useSettings((s) => s.notes);
  const [query, setQuery] = useState("");
  const open = (id: string | null) => openInternalPage("notes", windowId, id ? { query: id } : {});
  const editing = notes.find((n) => n.id === noteId);
  const shown = sortedNotes(notes).filter((n) => matchesQuery(query, n.body));

  return (
    <View style={FILL}>
      <PageHeader
        title="Notes"
        query={query}
        onQuery={setQuery}
        actions={
          <>
            {editing ? <Button title="All Notes" onPress={() => open(null)} /> : null}
            <Button title="New Note" onPress={() => open(newNote().id)} />
          </>
        }
      />
      <ScrollView contentContainerStyle={LIST}>
        <View style={COLUMN}>
          {editing ? <NoteEditor key={editing.id} note={editing} windowId={windowId} onDone={() => open(null)} /> : null}
          {!editing && shown.length === 0 ? <EmptyState symbol="note.text" title={query ? "No notes matching that search" : "Notes you write appear here"} /> : null}
          {!editing && shown.length > 0 ? (
            <Group>
              {shown.map((n) => (
                <Row key={n.id} title={noteTitle(n)} description={notePreview(n) || when(n.updatedAt)} onPress={() => open(n.id)}>
                  <Text size="small" tone="textTertiary">
                    {when(n.updatedAt)}
                  </Text>
                </Row>
              ))}
            </Group>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const when = (ms: number) => `${dayLabel(dayStart(ms)).split(" – ")[0]}, ${timeLabel(ms)}`;

function NoteEditor({ note, windowId, onDone }: { note: Note; windowId: string; onDone: () => void }) {
  const [body, setBody] = useState(note.body);
  const [reading, setReading] = useState(false);
  useEffect(() => setBody(note.body), [note.id]);
  const change = (text: string) => {
    setBody(text);
    saveNote(note.id, text);
  };
  return (
    <View style={EDITOR}>
      <Segmented options={MODES} value={reading ? "read" : "write"} onChange={(mode) => setReading(mode === "read")} />
      {reading ? (
        <Box pad="l" radius="panel" fill="groupFill" border="groupBorder" style={READER}>
          {noteBlocks(body).map((b) =>
            b.kind === "gap" ? (
              <View key={b.line} style={GAP} />
            ) : b.kind === "todo" ? (
              <Checkbox key={b.line} value={!!b.done} label={b.text} onChange={() => change(toggledTodo(body, b.line))} />
            ) : (
              <Text key={b.line} weight={b.kind === "heading" || b.kind === "subheading" ? "semibold" : undefined} size={b.kind === "heading" ? "large" : undefined}>
                {b.kind === "bullet" ? "•  " : ""}
                {noteSpans(b.text).map((span, i) =>
                  span.url ? (
                    <Text key={i} tone="accent" onPress={() => openUrl(span.url!, windowId, "foreground")}>
                      {span.text}
                    </Text>
                  ) : (
                    <Text key={i} weight={span.bold ? "semibold" : undefined} style={span.italic ? ITALIC : span.code ? CODE : undefined}>
                      {span.text}
                    </Text>
                  ),
                )}
              </Text>
            ),
          )}
        </Box>
      ) : null}
      {reading ? null : (
      <TextField
        value={body}
        onChangeText={change}
        placeholder="Write a note. # makes a heading, - a bullet, - [ ] a to-do."
        multiline
        height={EDITOR_HEIGHT}
        width="100%"
        autoFocus
      />
      )}
      <Box row gap="m">
        <Button title="Done" onPress={onDone} />
        <Button
          title="Delete Note"
          kind="destructive"
          onPress={() => {
            deleteNote(note.id);
            onDone();
          }}
        />
      </Box>
    </View>
  );
}

const FILL = { flex: 1 } as const;
const EDITOR_HEIGHT = 420;
const LIST = { alignItems: "center", paddingTop: space.m, paddingBottom: pageList.endPad } as const;
const COLUMN = { width: PAGE_WIDTH - 2 * space.xl, maxWidth: "100%", gap: space.l } as const;
const EDITOR = { gap: space.m } as const;
const READER = { gap: space.s, minHeight: EDITOR_HEIGHT } as const;
const GAP = { height: space.s } as const;
const ITALIC = { fontStyle: "italic" } as const;
const CODE = { fontFamily: "Menlo" } as const;
const MODES: SegmentOption<"write" | "read">[] = [
  { value: "write", title: "Write" },
  { value: "read", title: "Read" },
];
