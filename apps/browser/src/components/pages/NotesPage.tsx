import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSettings, useTab } from "../../state/browser/hooks";
import { deleteNote, newNote, saveNote } from "../../state/notes/actions";
import { notePreview, noteTitle, sortedNotes, type Note } from "../../state/notes/notes";
import { openInternalPage } from "../../state/pages/urls";
import { Box, Button, EmptyState, Group, Row, space, Text, TextField } from "../ui";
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
          {editing ? <NoteEditor key={editing.id} note={editing} onDone={() => open(null)} /> : null}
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

function NoteEditor({ note, onDone }: { note: Note; onDone: () => void }) {
  const [body, setBody] = useState(note.body);
  useEffect(() => setBody(note.body), [note.id]);
  return (
    <View style={EDITOR}>
      <TextField
        value={body}
        onChangeText={(text) => {
          setBody(text);
          saveNote(note.id, text);
        }}
        placeholder="Write a note. The first line is its title."
        multiline
        height={EDITOR_HEIGHT}
        width="100%"
        autoFocus
      />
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
