import { useRef } from "react";
import { Pressable, View } from "react-native";
import { useProfile } from "../../state/browser/hooks";
import { openProfileMenu } from "../../state/browser/actions";
import { openProfileItemMenu } from "../profiles/profileMenu";
import { SwitcherMark } from "../profiles/ProfileIcons";
import { ContextMenuArea, radius, space, Text, useHover } from "../ui";
import { layout, useTheme } from "../ui/theme";
import { sidebarLineHeight } from "../ui/tokens";
import { arcRows } from "../ui/look";
import { ARC_SPACE_HEADER } from "./arcTokens";

const ICON_SCALE = 0.8;

export function SpaceHeader({ windowId, profileId }: { windowId: string; profileId: string }) {
  const theme = useTheme();
  const profile = useProfile(profileId, (p) => p);
  const { hovered, hoverProps } = useHover();
  const row = useRef<View>(null);
  if (!profile) return null;
  return (
    <View {...hoverProps} ref={row} style={{ paddingHorizontal: layout.sidebarInset, paddingTop: space.m + (arcRows() ? ARC_SPACE_HEADER.above : 0), paddingBottom: space.xs + (arcRows() ? ARC_SPACE_HEADER.below : 0) }} tooltip="Switch between spaces">
      <ContextMenuArea onContextMenu={() => void openProfileItemMenu(profileId, "sidebar", windowId, row.current)}>
        <Pressable onPress={() => void openProfileMenu(windowId)}>
          <View style={{ borderRadius: radius.chrome, paddingHorizontal: space.m, paddingVertical: space.xs, flexDirection: "row", alignItems: "center", gap: space.xs, backgroundColor: hovered ? theme.tabHover : undefined }}>
            {profile.icon ? <SwitcherMark icon={profile.icon} color={theme.textSecondary} scale={ICON_SCALE} /> : null}
            <Text lines={1} size="small" weight="medium" style={{ lineHeight: sidebarLineHeight.small, color: theme.textSecondary }}>
              {profile.name}
            </Text>
          </View>
        </Pressable>
      </ContextMenuArea>
    </View>
  );
}
