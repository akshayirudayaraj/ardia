import { useRef } from "react";
import { Pressable, View } from "react-native";
import { useProfile } from "../../state/browser/hooks";
import { openProfileMenu } from "../../state/browser/actions";
import { openProfileItemMenu } from "../profiles/profileMenu";
import { ContextMenuArea, radius, space, Text, useHover } from "../ui";
import { layout, profileNameColor, useTheme } from "../ui/theme";
import { sidebarLineHeight } from "../ui/tokens";

export function SpaceHeader({ windowId, profileId }: { windowId: string; profileId: string }) {
  const theme = useTheme();
  const profile = useProfile(profileId, (p) => p);
  const { hovered, hoverProps } = useHover();
  const row = useRef<View>(null);
  if (!profile) return null;
  return (
    <View {...hoverProps} ref={row} style={{ paddingHorizontal: layout.sidebarInset, paddingTop: space.m, paddingBottom: space.xs }} tooltip="Switch between spaces">
      <ContextMenuArea onContextMenu={() => void openProfileItemMenu(profileId, "sidebar", windowId, row.current)}>
        <Pressable onPress={() => void openProfileMenu(windowId)}>
          <View style={{ borderRadius: radius.chrome, paddingHorizontal: space.m, paddingVertical: space.xs, backgroundColor: hovered ? theme.tabHover : undefined }}>
            <Text lines={1} size="caption" weight="semibold" style={{ lineHeight: sidebarLineHeight.caption, color: profileNameColor(profile, theme.dark) }}>
              {profile.name}
            </Text>
          </View>
        </Pressable>
      </ContextMenuArea>
    </View>
  );
}
