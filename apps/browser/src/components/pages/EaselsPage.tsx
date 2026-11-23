import { useMemo, useRef, useState } from "react";
import { Animated, Image, PanResponder, ScrollView, StyleSheet, View } from "react-native";
import { useSettings, useTab } from "../../state/browser/hooks";
import { addEaselBox, addEaselImage, addEaselStroke, addEaselText, copyAllEasels, copyEasel, undoEaselStroke, deleteEasel, newEasel, removeEaselItem, renameEasel, saveEaselItem } from "../../state/easels/actions";
import { easelExtent, easelTitle, lastStrokeId, movedItem, resizedItem, strokeDots, type Easel, type EaselItem } from "../../state/easels/easels";
import { showMenu } from "../../state/app/system";
import { openInternalPage } from "../../state/pages/urls";
import { Box, Button, Checkbox, EmptyState, Group, radius, Row, space, Text, TextField, useTheme } from "../ui";
import { matchesQuery, PAGE_WIDTH, PageHeader } from "./PageLayout";
import { pageList } from "./tokens";

export function EaselsPage({ tabId, easelId }: { tabId: string; easelId: string }) {
  const windowId = useTab(tabId, (t) => t?.windowId ?? "");
  const easels = useSettings((s) => s.easels);
  const [query, setQuery] = useState("");
  const open = (id: string | null) => openInternalPage("easels", windowId, id ? { query: id } : {});
  const editing = easels.find((e) => e.id === easelId);
  const shown = easels.filter((e) => matchesQuery(query, easelTitle(e), ...e.items.map((i) => i.text)));

  return (
    <View style={FILL}>
      <PageHeader
        title="Easels"
        query={query}
        onQuery={setQuery}
        actions={
          <>
            {editing ? <Button title="All Easels" onPress={() => open(null)} /> : easels.length ? <Button title="Copy All as Markdown" onPress={copyAllEasels} /> : null}
            <Button title="New Easel" onPress={() => open(newEasel().id)} />
          </>
        }
      />
      {editing ? (
        <Board key={editing.id} easel={editing} onDone={() => open(null)} />
      ) : (
        <ScrollView contentContainerStyle={LIST}>
          <View style={COLUMN}>
            {shown.length === 0 ? (
              <EmptyState symbol="rectangle.on.rectangle.angled" title={query ? "No Easels matching that search" : "Collect captures and text on an Easel"} />
            ) : (
              <Group>
                {shown.map((e) => (
                  <Row key={e.id} title={easelTitle(e)} description={`${e.items.length} ${e.items.length === 1 ? "item" : "items"}`} onPress={() => open(e.id)} />
                ))}
              </Group>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

function Board({ easel, onDone }: { easel: Easel; onDone: () => void }) {
  const theme = useTheme();
  const captures = useSettings((s) => s.captures);
  const extent = easelExtent(easel);
  const [drawing, setDrawing] = useState(false);
  const [live, setLive] = useState<number[]>([]);
  const line = useRef<number[]>([]);
  const pen = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: (e) => {
          line.current = [e.nativeEvent.locationX, e.nativeEvent.locationY];
          setLive(line.current);
        },
        onPanResponderMove: (_, g) => {
          const [x0, y0] = line.current;
          line.current = [...line.current, x0! + g.dx, y0! + g.dy];
          setLive(line.current);
        },
        onPanResponderRelease: () => {
          addEaselStroke(easel.id, line.current);
          line.current = [];
          setLive([]);
        },
        onPanResponderTerminate: () => setLive([]),
      }),
    [easel.id],
  );
  const addCapture = async () => {
    const choice = await showMenu(captures.map((c) => ({ id: c.path, title: c.title || c.path.split("/").pop() || c.path })));
    if (choice) addEaselImage(easel.id, choice);
  };
  return (
    <View style={FILL}>
      <Box row gap="m" style={BAR}>
        <TextField value={easel.title} onChangeText={(title) => renameEasel(easel.id, title)} placeholder="Untitled Easel" width={TITLE_WIDTH} />
        <Button title="Add Text" onPress={() => addEaselText(easel.id)} />
        <Button title="Add Box" onPress={() => addEaselBox(easel.id)} />
        <Checkbox value={drawing} onChange={setDrawing} label="Draw" />
        {lastStrokeId(easel) ? <Button title="Undo Line" onPress={() => undoEaselStroke(easel.id)} /> : null}
        {captures.length ? <Button title="Add Capture…" onPress={() => void addCapture()} /> : null}
        <View style={FILL} />
        <Button title="Copy as Markdown" onPress={() => copyEasel(easel)} />
        <Button title="Done" onPress={onDone} />
        <Button
          title="Delete Easel"
          kind="destructive"
          onPress={() => {
            deleteEasel(easel.id);
            onDone();
          }}
        />
      </Box>
      <ScrollView style={[FILL, { backgroundColor: theme.groupFill }]} contentContainerStyle={{ minWidth: extent.width + BOARD_ROOM, minHeight: extent.height + BOARD_ROOM }}>
        {easel.items.length === 0 ? (
          <View style={HINT}>
            <Text tone="textTertiary">Add text or a capture, then drag it where you want it.</Text>
          </View>
        ) : null}
        {easel.items.map((item) => (item.kind === "stroke" ? <Stroke key={item.id} x={item.x} y={item.y} points={item.points ?? []} /> : <Card key={item.id} easelId={easel.id} item={item} />))}
        {live.length ? <Stroke x={0} y={0} points={live} /> : null}
        {drawing ? <View {...pen.panHandlers} style={[StyleSheet.absoluteFill, { minWidth: extent.width + BOARD_ROOM, minHeight: extent.height + BOARD_ROOM }]} /> : null}
      </ScrollView>
    </View>
  );
}

function Stroke({ x, y, points }: { x: number; y: number; points: readonly number[] }) {
  const theme = useTheme();
  const dots = useMemo(() => strokeDots(points), [points]);
  const marks = [];
  for (let i = 0; i + 1 < dots.length; i += 2) marks.push(<View key={i} style={[DOT, { left: dots[i]! - PEN / 2, top: dots[i + 1]! - PEN / 2, backgroundColor: theme.textPrimary }]} />);
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: x, top: y }}>
      {marks}
    </View>
  );
}

function Card({ easelId, item }: { easelId: string; item: EaselItem }) {
  const theme = useTheme();
  const drag = useRef(new Animated.ValueXY()).current;
  const latest = useRef(item);
  latest.current = item;
  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (_, g) => drag.setValue({ x: g.dx, y: g.dy }),
        onPanResponderRelease: (_, g) => {
          drag.setValue({ x: 0, y: 0 });
          saveEaselItem(easelId, movedItem(latest.current, g.dx, g.dy));
        },
        onPanResponderTerminate: () => drag.setValue({ x: 0, y: 0 }),
      }),
    [easelId],
  );
  const [grow, setGrow] = useState({ dx: 0, dy: 0 });
  const size = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderMove: (_, g) => setGrow({ dx: g.dx, dy: g.dy }),
        onPanResponderRelease: (_, g) => {
          setGrow({ dx: 0, dy: 0 });
          saveEaselItem(easelId, resizedItem(latest.current, g.dx, g.dy));
        },
        onPanResponderTerminate: () => setGrow({ dx: 0, dy: 0 }),
      }),
    [easelId],
  );
  const shown = resizedItem(item, grow.dx, grow.dy);
  return (
    <Animated.View
      style={{
        position: "absolute",
        left: item.x,
        top: item.y,
        width: shown.width,
        borderRadius: radius.panel,
        backgroundColor: theme.card,
        borderWidth: 1,
        borderColor: theme.groupBorder,
        overflow: "hidden",
        transform: drag.getTranslateTransform(),
      }}
    >
      <View {...pan.panHandlers} style={[GRIP, { backgroundColor: theme.rowHover }]}>
        <Text size="small" tone="textTertiary">
          {item.kind === "image" ? "Capture" : item.kind === "box" ? "Box" : "Text"}
        </Text>
        <Button variant="icon" icon="xmark" size="s" onPress={() => removeEaselItem(easelId, item.id)} tooltip="Remove" />
      </View>
      {item.kind === "box" ? (
        <View style={{ width: shown.width, height: shown.height, backgroundColor: theme.selection }} />
      ) : item.kind === "image" ? (
        <Image source={{ uri: `file://${item.path}` }} style={{ width: shown.width, height: shown.height }} resizeMode="cover" />
      ) : (
        <TextField value={item.text} onChangeText={(text) => saveEaselItem(easelId, { ...latest.current, text })} placeholder="Write here" multiline height={shown.height} width="100%" />
      )}
      <View {...size.panHandlers} style={[CORNER, { backgroundColor: theme.rowHover }]} tooltip="Drag to resize" />
    </Animated.View>
  );
}

const FILL = { flex: 1 } as const;
const TITLE_WIDTH = 260;
const BOARD_ROOM = 400;
const BAR = { alignItems: "center", paddingHorizontal: space.xl, paddingBottom: space.m } as const;
const GRIP = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: space.m, paddingVertical: space.xs } as const;
const CORNER = { position: "absolute", right: 0, bottom: 0, width: space.l, height: space.l, borderTopLeftRadius: radius.control } as const;
const PEN = space.xs;
const DOT = { position: "absolute", width: PEN, height: PEN, borderRadius: PEN / 2 } as const;
const HINT = { padding: space.xl } as const;
const LIST = { alignItems: "center", paddingTop: space.m, paddingBottom: pageList.endPad } as const;
const COLUMN = { width: PAGE_WIDTH - 2 * space.xl, maxWidth: "100%", gap: space.l } as const;
