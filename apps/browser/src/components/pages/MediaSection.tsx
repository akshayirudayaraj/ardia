import { useState } from "react";
import { FlatList, Image, Pressable, View } from "react-native";
import { useSettings } from "../../state/browser/hooks";
import { updateSettings } from "../../state/settings/actions";
import { revealFile } from "../../state/app/system";
import { openDownload } from "../../state/downloads/openDownload";
import { withoutCapture, type SavedCapture } from "../../state/pages/captures";
import { Box, Button, EmptyState, radius, space, Text, useHover } from "../ui";
import { dayLabel, dayStart, hostLabel, matchesQuery, PAGE_WIDTH, PageHeader, timeLabel } from "./PageLayout";
import { pageList } from "./tokens";

export function MediaSection() {
  const captures = useSettings((s) => s.captures);
  const [query, setQuery] = useState("");
  const shown = captures.filter((c) => matchesQuery(query, c.title, c.url));
  return (
    <View style={FILL}>
      <PageHeader title="Media" query={query} onQuery={setQuery} />
      {shown.length === 0 ? (
        <EmptyState symbol="photo.on.rectangle" title={query ? "No search results found" : "Captures you take appear here"} subtitle={query ? undefined : "Press ⇧⌘2 on a page to capture it."} />
      ) : (
        <FlatList data={shown} keyExtractor={(c) => c.path} contentContainerStyle={LIST} renderItem={({ item }) => <CaptureRow capture={item} onForget={() => updateSettings({ captures: withoutCapture(captures, item.path) })} />} />
      )}
    </View>
  );
}

function CaptureRow({ capture, onForget }: { capture: SavedCapture; onForget: () => void }) {
  const { hovered, hoverProps } = useHover();
  return (
    <View {...hoverProps} style={ROW_WIDTH}>
      <Box row gap="l" pad="l" radius="panel" fill={hovered ? "rowHover" : "groupFill"} border="groupBorder" style={ROW}>
        <Pressable onPress={() => void openDownload(capture.path)}>
          <Image source={{ uri: `file://${capture.path}` }} style={THUMB} resizeMode="cover" />
        </Pressable>
        <View style={ROW_TEXT}>
          <Text lines={1} weight="medium">
            {capture.title || hostLabel(capture.url)}
          </Text>
          <Text lines={1} size="small" tone="textTertiary">
            {hostLabel(capture.url)} · {dayLabel(dayStart(capture.at)).split(" – ")[0]}, {timeLabel(capture.at)}
          </Text>
        </View>
        <Button title="Show in Finder" onPress={() => void revealFile(capture.path)} />
        <Button variant="icon" icon="xmark" size="l" onPress={onForget} tooltip="Remove from List" />
      </Box>
    </View>
  );
}

const THUMB_SIZE = { width: 96, height: 64 } as const;
const THUMB = { ...THUMB_SIZE, borderRadius: radius.control } as const;
const LIST = { alignItems: "center", paddingTop: space.m, paddingBottom: pageList.endPad, gap: space.s } as const;
const ROW_WIDTH = { width: PAGE_WIDTH - 2 * space.xl, maxWidth: "100%" } as const;
const ROW = { alignItems: "center" } as const;
const ROW_TEXT = { flex: 1 } as const;
const FILL = { flex: 1 } as const;
