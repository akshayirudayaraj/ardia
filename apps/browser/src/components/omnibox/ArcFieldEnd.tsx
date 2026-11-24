import { Pressable, Text, View } from "react-native";
import { Symbol, useTheme } from "../ui";
import { useWindowId } from "../../state/browser/hooks";
import { runBarAction } from "../../state/omnibox/runBar";
import { ARC_BAR } from "./tokens";

const INFO_BOX = { width: ARC_BAR.infoGlyph, height: ARC_BAR.infoGlyph } as const;

export function ArcKey({ label, fill, color }: { label: string; fill: string; color: string }) {
  return (
    <View style={{ height: ARC_BAR.keyHeight, paddingHorizontal: ARC_BAR.keyPadX, borderRadius: ARC_BAR.keyRadius, justifyContent: "center", backgroundColor: fill }}>
      <Text style={{ ...ARC_BAR.endType, color }}>{label}</Text>
    </View>
  );
}

export function ArcFieldEnd({ tabHint }: { tabHint: string | null }) {
  const theme = useTheme();
  const windowId = useWindowId();
  if (tabHint)
    return (
      <View style={{ flexDirection: "row", alignItems: "center", gap: ARC_BAR.endGap }}>
        <Text style={{ ...ARC_BAR.endType, color: theme.textSecondary }}>{`Search ${tabHint}`}</Text>
        <ArcKey label="Tab" fill={theme.dark ? ARC_BAR.arrowFill.dark : ARC_BAR.arrowFill.light} color={theme.textSecondary} />
      </View>
    );
  return (
    <Pressable accessibilityLabel="Help" onPress={() => runBarAction("help:open", windowId)}>
      <Symbol name="info.circle" size={ARC_BAR.infoGlyph} weight="medium" color={theme.textPrimary} style={INFO_BOX} />
    </Pressable>
  );
}
