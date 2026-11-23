import { ScrollView, View } from "react-native";
import { useTab, useWindowProfile } from "../../state/browser/hooks";
import { plural } from "../../state/browser/model";
import { runCommand } from "../../state/commands/commands";
import { moveTabsWithNotice } from "../../state/profiles/movedNotice";
import { openInternalPage } from "../../state/pages/urls";
import { useSpaceSummaries } from "../../state/profiles/hooks";
import { openSettings } from "../../state/settings/settingsWindows";
import { Box, Button, Group, Row, Segmented, space, Text, type SegmentOption } from "../ui";
import { ArchivePage } from "./ArchivePage";
import { BoostsPage } from "./BoostsPage";
import { DownloadsPage } from "./DownloadsPage";
import { EaselsPage } from "./EaselsPage";
import { NotesPage } from "./NotesPage";
import { MediaSection } from "./MediaSection";
import { PAGE_WIDTH, PageToolbar } from "./PageLayout";
import { pageList } from "./tokens";

export type LibrarySection = "archive" | "downloads" | "media" | "spaces" | "boosts" | "notes" | "easels";
const SECTIONS: SegmentOption<LibrarySection>[] = [
  { value: "archive", title: "Archive" },
  { value: "downloads", title: "Downloads" },
  { value: "media", title: "Media" },
  { value: "spaces", title: "Spaces" },
  { value: "boosts", title: "Boosts" },
  { value: "notes", title: "Notes" },
  { value: "easels", title: "Easels" },
];
const sectionOf = (q: string): LibrarySection => (SECTIONS.some((s) => s.value === q) ? (q as LibrarySection) : "archive");

export function LibraryPage({ tabId, profileId, section }: { tabId: string; profileId: string; section: string }) {
  const windowId = useTab(tabId, (t) => t?.windowId ?? "");
  const shown = sectionOf(section);
  return (
    <View style={FILL}>
      <PageToolbar size="page" drag>
        <View style={CENTER}>
          <Segmented options={SECTIONS} value={shown} onChange={(next) => openInternalPage("library", windowId, { query: next })} />
        </View>
      </PageToolbar>
      <View style={FILL}>
        {shown === "archive" && <ArchivePage tabId={tabId} profileId={profileId} />}
        {shown === "downloads" && <DownloadsPage tabId={tabId} />}
        {shown === "boosts" && <BoostsPage tabId={tabId} site="" />}
        {shown === "easels" && <EaselsPage tabId={tabId} easelId="" />}
        {shown === "media" && <MediaSection />}
        {shown === "notes" && <NotesPage tabId={tabId} noteId="" />}
        {shown === "spaces" && <Spaces windowId={windowId} />}
      </View>
    </View>
  );
}

function Spaces({ windowId }: { windowId: string }) {
  const spaces = useSpaceSummaries();
  const current = useWindowProfile().id;
  return (
    <ScrollView contentContainerStyle={LIST}>
      <View style={COLUMN}>
        {spaces.map((s) => (
          <Group key={s.id}>
            <Row title={s.name} description={`${plural(s.pinned, "pinned tab")} · ${plural(s.tabs, "tab")}`}>
              {s.id === current ? (
                <Text tone="textSecondary">Current</Text>
              ) : (
                <Button title="Switch" onPress={() => runCommand({ command: "switchProfile", arg: s.id, windowId })} />
              )}
            </Row>
            {s.pages.slice(0, MAX_SPACE_ROWS).map((page) => (
              <Row key={page.id} title={page.title} description={page.pinned ? "Pinned" : undefined}>
                <Box row gap="s">
                  {spaces
                    .filter((other) => other.id !== s.id)
                    .slice(0, MAX_MOVE_TARGETS)
                    .map((other) => (
                      <Button key={other.id} title={`Move to ${other.name}`} onPress={() => void moveTabsWithNotice(windowId, [page.id], other.id)} />
                    ))}
                </Box>
              </Row>
            ))}
            {s.pages.length > MAX_SPACE_ROWS ? <Row title={`${s.pages.length - MAX_SPACE_ROWS} more`} /> : null}
          </Group>
        ))}
        <Box row gap="m">
          <Button title="New Space…" onPress={() => runCommand({ command: "newProfile", arg: null, windowId })} />
          <Button title="Manage Spaces…" onPress={() => openSettings("profiles")} />
        </Box>
      </View>
    </ScrollView>
  );
}

const MAX_SPACE_ROWS = 30;
const MAX_MOVE_TARGETS = 3;
const FILL = { flex: 1 } as const;
const CENTER = { flex: 1, alignItems: "center" } as const;
const LIST = { alignItems: "center", paddingTop: space.m, paddingBottom: pageList.endPad } as const;
const COLUMN = { width: PAGE_WIDTH - 2 * space.xl, maxWidth: "100%", gap: space.l } as const;
