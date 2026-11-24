import type { SearchScope } from "@ardia/core";
import { memo, type ReactNode, type RefObject } from "react";
import { StyleSheet, View } from "react-native";
import { Button, capsule, ContextMenuArea, ink, useHover, useTheme } from "../ui";
import { GlassFill, useGlass } from "../ui/Glass";
import { GoButton } from "./GoButton";
import { ScopeChip } from "./ScopeChip";
import { ARC_BAR, BAR, GO_BUTTON } from "./tokens";
import { ArcRowTint, useArcBarLook } from "./arcLook";
import { ArcFieldEnd } from "./ArcFieldEnd";

type FrameProps = {
  rootRef: RefObject<View | null>;
  onContextMenu(): void;
  leadingIcon: ReactNode;
  scope: SearchScope | null;
  field: ReactNode;
  list: ReactNode;
  rowsHover: ReturnType<typeof useHover>["hoverProps"];
  pulse: ReactNode;
};

const ICON_SLOT = { width: BAR.iconSlot, alignItems: "center" } as const;

export function DropdownFrame({ rootRef, onContextMenu, leadingIcon, scope, field, list, rowsHover, pulse, onSiteControls }: FrameProps & { onSiteControls: (() => void) | null }) {
  const theme = useTheme();
  return (
    <View ref={rootRef}>
      {pulse}
      <ContextMenuArea captureDescendants onContextMenu={onContextMenu}>
        <View style={{ flexDirection: "row", alignItems: "center", height: BAR.dropdown.height, paddingLeft: BAR.dropdown.left, paddingRight: BAR.dropdown.right, gap: BAR.dropdown.gap }}>
          <View style={ICON_SLOT}>{leadingIcon}</View>
          {scope && <ScopeChip scope={scope} large={false} />}
          {field}
          {onSiteControls ? (
            <Button variant="icon"
              icon="info.circle"
              size="l"
              glyph={BAR.siteControls.glyph}
              capsule
              color={theme.textSecondary}
              tooltip="Site Controls"
              onPress={onSiteControls}
            />
          ) : null}
        </View>
      </ContextMenuArea>
      <View collapsable={false} {...rowsHover}>
        {list}
      </View>
    </View>
  );
}

export function PanelFrame({ rootRef, onContextMenu, leadingIcon, scope, field, list, rowsHover, pulse, hero, rowHeight, bottom, tabHint }: FrameProps & { hero: boolean; rowHeight: number; bottom: ReactNode; tabHint: string | null }) {
  const theme = useTheme();
  const arc = useArcBarLook() && !hero;
  return (
    <View ref={rootRef}>
      {arc ? null : pulse}
      <ContextMenuArea captureDescendants onContextMenu={onContextMenu}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            height: arc ? ARC_BAR.fieldHeight : hero ? BAR.panel.heroHeight : rowHeight,
            paddingLeft: arc ? ARC_BAR.iconLeft : hero ? BAR.panel.heroIconLeft : BAR.panel.iconLeft,
            paddingRight: arc ? ARC_BAR.endRight : BAR.panel.right,
            gap: arc ? ARC_BAR.gap : hero ? BAR.panel.heroGap : BAR.panel.gap,
          }}
        >
          <View style={ICON_SLOT}>{leadingIcon}</View>
          {scope && <ScopeChip scope={scope} large={hero} arc={arc} />}
          {field}
          {arc && !scope ? <ArcFieldEnd tabHint={tabHint} /> : null}
        </View>
      </ContextMenuArea>
      {arc && list ? <View style={{ height: StyleSheet.hairlineWidth, marginHorizontal: ARC_BAR.dividerInset, backgroundColor: theme.divider }} /> : null}
      <View collapsable={false} {...rowsHover}>
        <ArcRowTint.Provider value={arc && scope && scope.kind !== "commands" ? ARC_BAR.scopeFill : null}>{list}</ArcRowTint.Provider>
        {arc ? null : bottom}
      </View>
    </View>
  );
}

export function BottomRow({ hero, addChip, onDictate, label, enabled, onGo }: { hero: boolean; addChip: ReactNode; onDictate?: () => void; label: string; enabled: boolean; onGo(): void }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: hero ? BAR.bottom.heroLeft : BAR.bottom.left,
        paddingRight: hero ? BAR.bottom.heroRight : BAR.bottom.right,
        height: hero ? BAR.bottom.heroHeight : BAR.bottom.height,
        marginBottom: hero ? BAR.bottom.heroBelow : 0,
      }}
    >
      {addChip}
      <View style={{ flex: 1 }} />
      {onDictate && <DictateButton onPress={onDictate} />}
      <GoButton label={label} enabled={enabled} onPress={onGo} />
    </View>
  );
}

const DictateButton = memo(function DictateButton({ onPress }: { onPress(): void }) {
  const theme = useTheme();
  const glass = useGlass();
  const { hovered, hoverProps } = useHover();
  if (!glass) return <Button variant="icon" icon="mic" glyph={BAR.bottom.mic} color={theme.textTertiary} tooltip="Dictate" onPress={onPress} />;
  return (
    <View {...hoverProps}>
      <GlassFill radius={capsule(GO_BUTTON.height)} state={hovered ? "lit" : "rest"} />
      <Button
        variant="icon"
        icon="mic"
        box={GO_BUTTON.height}
        capsule
        glyph={BAR.bottom.mic}
        color={theme.textTertiary}
        palette={{ icon: theme.textTertiary, iconDisabled: theme.iconDisabled, hover: ink.clear, pressed: theme.toolbarPressed }}
        tooltip="Dictate"
        onPress={onPress}
      />
    </View>
  );
});
