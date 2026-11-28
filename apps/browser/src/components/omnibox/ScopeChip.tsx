import type { SearchScope } from "@ardia/core";
import { View } from "react-native";
import { capsule, Surface, Symbol, Text, useTheme } from "../ui";
import { usePageProfileId } from "../../state/browser/hooks";
import { SiteFavicon } from "../favicon/Favicon";
import { ARC_BAR, BAR_TYPE, SCOPE_CHIP } from "./tokens";

export function ScopeChip({ scope, large, arc = false }: { scope: SearchScope; large: boolean; arc?: boolean }) {
  const theme = useTheme();
  const profileId = usePageProfileId();
  if (arc) {
    const fill = scope.kind === "commands" ? (theme.powerUpColor ?? theme.accent) : ARC_BAR.scopeFill;
    return (
      <Surface fill={fill} cornerRadius={capsule(ARC_BAR.chipHeight)} shadowColor={fill} shadowOpacity={ARC_BAR.chipGlow.opacity} shadowRadius={ARC_BAR.chipGlow.radius} shadowOffset={ARC_BAR.chipGlow.offset} style={{ height: ARC_BAR.chipHeight, paddingHorizontal: ARC_BAR.chipPadX, marginLeft: ARC_BAR.chipLeft, marginRight: ARC_BAR.chipRight, justifyContent: "center" }}>
        <Text lines={1} style={[ARC_BAR.chipType, { color: ARC_BAR.scopeInk, maxWidth: SCOPE_CHIP.maxWidth }]}>
          {scope.kind === "commands" ? "Actions" : scope.name}
        </Text>
      </Surface>
    );
  }
  return (
    <View
      style={{
        height: large ? SCOPE_CHIP.heroHeight : SCOPE_CHIP.height,
        borderRadius: SCOPE_CHIP.radius,
        paddingLeft: SCOPE_CHIP.left,
        paddingRight: SCOPE_CHIP.right,
        gap: SCOPE_CHIP.gap,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.rowSelected,
      }}
    >
      {scope.host ? (
        <SiteFavicon host={scope.host} profileId={profileId} size={SCOPE_CHIP.favicon} />
      ) : (
        <Symbol name={scope.kind === "commands" ? "command" : "text.magnifyingglass"} size={SCOPE_CHIP.favicon} color={theme.textSecondary} style={{ width: SCOPE_CHIP.favicon, height: SCOPE_CHIP.favicon }} />
      )}
      <Text lines={1} weight="medium" style={[large ? BAR_TYPE.heroScope : BAR_TYPE.scope, { maxWidth: SCOPE_CHIP.maxWidth }]}>
        {scope.name}
      </Text>
    </View>
  );
}
