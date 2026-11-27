import { Pressable, Text, View } from "react-native";
import { Symbol, useTheme } from "../ui";
import { useWindowId } from "../../state/browser/hooks";
import { runBarAction } from "../../state/omnibox/runBar";
import { mix } from "../../lib/color";
import { ARC_BAR } from "./tokens";

const INFO_GLYPH = { width: ARC_BAR.infoGlyph, height: ARC_BAR.infoGlyph } as const;
const INFO_BOX = { width: ARC_BAR.infoBox, height: ARC_BAR.infoBox, borderRadius: ARC_BAR.infoBox / 2, alignItems: "center", justifyContent: "center" } as const;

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
    <Pressable accessibilityLabel="Help" onPress={() => runBarAction("help:open", windowId)} style={[INFO_BOX, { backgroundColor: mix(ARC_BAR.infoBase, theme.powerUpColor ?? theme.accent, ARC_BAR.infoTint) }]}>
      <Symbol name="info.circle" size={ARC_BAR.infoGlyph} weight="medium" color={ARC_BAR.infoInk[theme.dark ? "dark" : "light"]} style={INFO_GLYPH} />
    </Pressable>
  );
}
