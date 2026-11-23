import { useMemo, useRef, useState } from "react";
import { PanResponder, StyleSheet, View } from "react-native";
import { capturePage } from "../../state/pages/capture";
import { captureFullPage } from "../../state/pages/captureFull";
import { cropOf, endCaptureSelect, selectionRect } from "../../state/pages/captureSelect";
import { Box, Button, Checkbox, space, Text, useTheme } from "../ui";

export function CaptureOverlay({ windowId }: { windowId: string }) {
  const theme = useTheme();
  const size = useRef({ width: 0, height: 0 });
  const from = useRef({ x: 0, y: 0 });
  const [rect, setRect] = useState<ReturnType<typeof selectionRect> | null>(null);
  const [portrait, setPortrait] = useState(false);
  const framed = useRef(false);
  framed.current = portrait;
  const finish = (crop: ReturnType<typeof cropOf>) => {
    endCaptureSelect();
    void capturePage(windowId, crop, framed.current);
  };
  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: (e) => {
          from.current = { x: e.nativeEvent.locationX, y: e.nativeEvent.locationY };
          setRect(null);
        },
        onPanResponderMove: (_, g) => setRect(selectionRect(from.current, { x: from.current.x + g.dx, y: from.current.y + g.dy }, size.current)),
        onPanResponderRelease: (_, g) => finish(cropOf(from.current, { x: from.current.x + g.dx, y: from.current.y + g.dy }, size.current)),
        onPanResponderTerminate: () => setRect(null),
      }),
    [windowId],
  );
  return (
    <View style={StyleSheet.absoluteFill} onLayout={(e) => (size.current = e.nativeEvent.layout)}>
      <View {...pan.panHandlers} style={[StyleSheet.absoluteFill, { backgroundColor: theme.scrim }]}>
        {rect ? <View pointerEvents="none" style={{ position: "absolute", ...rect, borderWidth: 1, borderColor: theme.accent, backgroundColor: theme.selection }} /> : null}
      </View>
      <View style={BAR} pointerEvents="box-none">
        <Box row gap="m" pad="m" radius="panel" fill="card" border="groupBorder" style={BAR_BOX}>
          <Text tone="textSecondary">Drag to capture a part of the page</Text>
          <Checkbox value={portrait} onChange={setPortrait} label="Portrait" />
          <Button title="Visible Part" onPress={() => finish(null)} />
          <Button
            title="Full Page"
            onPress={() => {
              endCaptureSelect();
              void captureFullPage(windowId);
            }}
          />
          <Button title="Cancel" onPress={endCaptureSelect} />
        </Box>
      </View>
    </View>
  );
}

const BAR = { position: "absolute", top: space.l, left: 0, right: 0, alignItems: "center" } as const;
const BAR_BOX = { alignItems: "center" } as const;
