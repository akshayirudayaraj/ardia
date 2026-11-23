import { useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { useTab } from "../../state/browser/hooks";
import { archiveShown, type ArchiveEntry, type ArchiveFilter } from "../../state/pins/archive";
import { useArchive } from "../../state/pins/hooks";
import { restoreCleaned } from "../../state/pins/actions";
import { restoreClosed } from "../../state/windows/actions";
import { runCommand } from "../../state/commands/commands";
import { Favicon } from "../favicon/Favicon";
import { Box, Button, Checkbox, EmptyState, PopUp, space, Symbol, Text, useHover, useTheme, type Option } from "../ui";
import { dayLabel, dayStart, hostLabel, matchesQuery, PAGE_WIDTH, PageHeader, timeLabel } from "./PageLayout";
import { pageList } from "./tokens";

const FILTERS: Option<ArchiveFilter>[] = [
  { value: "all", title: "All Tabs" },
  { value: "closed", title: "Manually Closed" },
  { value: "cleaned", title: "Auto-Archived" },
  { value: "little", title: "Little Windows" },
];

export function ArchivePage({ tabId, profileId }: { tabId: string; profileId: string }) {
  const windowId = useTab(tabId, (t) => t?.windowId ?? "");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ArchiveFilter>("all");
  const [everywhere, setEverywhere] = useState(false);
  const entries = useArchive(windowId, everywhere ? null : profileId);
  const shown = archiveShown(entries, filter).filter((e) => matchesQuery(query, e.title, e.url));
  const restore = (e: ArchiveEntry) => (e.source === "cleaned" ? restoreCleaned(e.id, windowId) : restoreClosed(e.id, windowId));

  return (
    <View style={FILL}>
      <PageHeader
        title="Archive"
        query={query}
        onQuery={setQuery}
        actions={
          <>
            <Checkbox value={everywhere} onChange={setEverywhere} label="All Spaces" />
            <PopUp value={filter} options={FILTERS} onChange={setFilter} minWidth={FILTER_WIDTH} />
            {entries.some((e) => e.source === "closed") ? <Button title="Clear" onPress={() => runCommand({ command: "clearRecentlyClosed", arg: null, windowId })} /> : null}
          </>
        }
      />
      {shown.length === 0 ? (
        <EmptyState symbol="archivebox" title={query ? "No tabs matching that search" : "Tabs you close or that are archived appear here"} />
      ) : (
        <FlatList data={shown} keyExtractor={(e) => `${e.source}:${e.id}`} contentContainerStyle={LIST} renderItem={({ item }) => <ArchiveRow entry={item} profileId={profileId} onRestore={restore} />} />
      )}
    </View>
  );
}

const FILL = { flex: 1 } as const;
const FILTER_WIDTH = 150;
const FOLDER_ICON = 16;
const LIST = { alignItems: "center", paddingTop: space.m, paddingBottom: pageList.endPad, gap: space.s } as const;
const ROW_WIDTH = { width: PAGE_WIDTH - 2 * space.xl, maxWidth: "100%" } as const;
const ROW = { alignItems: "center" } as const;
const ROW_TEXT = { flex: 1 } as const;

function ArchiveRow({ entry, profileId, onRestore }: { entry: ArchiveEntry; profileId: string; onRestore: (e: ArchiveEntry) => void }) {
  const { hovered, hoverProps } = useHover();
  const theme = useTheme();
  const when = `${dayLabel(dayStart(entry.closedAt)).split(" – ")[0]}, ${timeLabel(entry.closedAt)}`;
  const how = entry.source === "cleaned" ? "Auto-archived" : entry.folder ? "Folder closed" : entry.small ? "Closed in Little Ardia" : "Closed";
  return (
    <View {...hoverProps} style={ROW_WIDTH}>
      <Pressable onPress={() => onRestore(entry)}>
        <Box row gap="l" pad="l" radius="panel" fill={hovered ? "rowHover" : "groupFill"} border="groupBorder" style={ROW}>
          {entry.folder ? <Symbol name="folder" size={FOLDER_ICON} color={theme.textSecondary} /> : <Favicon url={entry.url} favicon={entry.favicon} profileId={profileId} />}
          <View style={ROW_TEXT}>
            <Text lines={1} weight="medium">
              {entry.title}
            </Text>
            <Text lines={1} size="small" tone="textTertiary">
              {entry.folder ? `${entry.folder} ${entry.folder === 1 ? "tab" : "tabs"}` : hostLabel(entry.url)}
            </Text>
          </View>
          <Text lines={1} size="small" tone="textSecondary">
            {how} · {when}
          </Text>
          {hovered ? <Button title="Restore" onPress={() => onRestore(entry)} /> : null}
        </Box>
      </Pressable>
    </View>
  );
}
