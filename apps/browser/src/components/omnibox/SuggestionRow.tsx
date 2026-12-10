import { displayHost, displayUrl, hostOf, type Suggestion } from "@ardia/core";
import { internalPageSymbol } from "../../state/pages/urls";
import { memo } from "react";
import { Image, Pressable, Text as NativeText, View } from "react-native";
import { Button, Symbol, Text, useHover, useTheme, withAlpha, type Theme } from "../ui";
import { Favicon } from "../favicon/Favicon";
import { ARC_BAR, SELECTED_SUGGESTION_ALPHA, SUGGESTION } from "./tokens";
import { useArcBarLook, useArcRowTint } from "./arcLook";
import { useProfile, useTab, useWindowProfileId } from "../../state/browser/hooks";
import { ArcKey } from "./ArcFieldEnd";

const ARROW_BOX = { width: ARC_BAR.arrowGlyph + 2, height: ARC_BAR.arrowGlyph + 2 } as const;
const ICON_BOX = { width: SUGGESTION.iconBox, height: SUGGESTION.iconBox } as const;

const selectedFill = (theme: Theme) =>
  theme.powerUpColor ? withAlpha(theme.powerUpColor, theme.dark ? SELECTED_SUGGESTION_ALPHA.dark : SELECTED_SUGGESTION_ALPHA.light) : theme.commandBarSelected;

export function SuggestionIcon({ suggestion: s, color }: { suggestion: Suggestion; color?: string }) {
  const theme = useTheme();
  const tint = color ?? theme.textSecondary;
  switch (s.kind) {
    case "page": {
      const symbol = internalPageSymbol(s.url);
      return symbol ? <Symbol name={symbol} size={SUGGESTION.icon} color={tint} style={ICON_BOX} /> : <Favicon url={s.url} favicon={s.favicon} />;
    }
    case "create":
      return <Favicon url={`https://${s.site}`} />;
    case "search":
      return <Symbol name="magnifyingglass" size={SUGGESTION.icon} color={tint} style={ICON_BOX} />;
    case "calc":
      return <Symbol name="equal.circle" size={SUGGESTION.calcIcon} color={tint} style={ICON_BOX} />;
    case "action":
      return <Symbol name={s.icon ?? "command"} size={SUGGESTION.icon} color={tint} style={ICON_BOX} />;
    case "extension":
      return s.icon ? (
        <Image source={{ uri: s.icon }} style={ICON_BOX} />
      ) : (
        <Symbol name="puzzlepiece.extension" size={SUGGESTION.icon} color={tint} style={ICON_BOX} />
      );
    case "provider":
      return <Favicon url={s.url} favicon={s.icon} />;
  }
}

function labels(s: Suggestion): [string, string | null] {
  switch (s.kind) {
    case "page":
      if (s.tabId) return [s.title || displayUrl(s.url), "Switch to Tab"];
      return s.title ? [s.title, displayUrl(s.url)] : [displayUrl(s.url), null];
    case "search":
      return [s.bang ? `Search ${s.engine} for ${s.query}` : s.query, null];
    case "calc":
      return [s.value, s.expression];
    case "action":
    case "create":
      return [s.title, null];
    case "extension":
      return [s.title, s.open === "action" ? "Open Extension" : "Extension Options"];
    case "provider": {
      const host = displayHost(hostOf(s.url)) || displayUrl(s.url);
      return [s.title, s.subtitle ? `${host} · ${s.subtitle}` : host];
    }
  }
}

export type RowActions = {
  choose(s: Suggestion): void;
  remove(url: string): void;
};

export const SuggestionList = memo(function SuggestionList({
  items,
  selectedIndex,
  trailing,
  dropdown,
  actions,
}: {
  items: Suggestion[];
  selectedIndex: number;
  trailing: string | null;
  dropdown: boolean;
  actions: RowActions;
}) {
  const arc = useArcBarLook() && !dropdown;
  if (!items.length) return null;
  const box = arc
    ? { paddingHorizontal: ARC_BAR.listX, paddingTop: ARC_BAR.listTop, paddingBottom: ARC_BAR.listBelow }
    : { paddingHorizontal: dropdown ? SUGGESTION.dropdownListX : SUGGESTION.listX, paddingBottom: dropdown ? SUGGESTION.dropdownListBelow : SUGGESTION.listBelow };
  const from = arc ? Math.min(Math.max(0, selectedIndex - ARC_BAR.rows + 1), Math.max(0, items.length - ARC_BAR.rows)) : 0;
  const shown = arc ? items.slice(from, from + ARC_BAR.rows) : items;
  return (
    <View style={box}>
      {shown.map((s, i) => (
        <SuggestionRow
          key={i}
          arc={arc}
          suggestion={s}
          selected={i + from === selectedIndex}
          trailing={i + from === 0 && !arc ? trailing : null}
          actions={actions}
        />
      ))}
    </View>
  );
});

function sameSuggestion(a: Suggestion, b: Suggestion): boolean {
  if (a === b) return true;
  const ka = Object.keys(a) as (keyof Suggestion)[];
  return ka.length === Object.keys(b).length && ka.every((k) => a[k] === b[k]);
}

export const isRemovable = (s: Suggestion | undefined): s is Extract<Suggestion, { kind: "page" }> => s?.kind === "page" && !!s.visited && !s.tabId;

const SuggestionRow = memo(
  function SuggestionRow({
    suggestion: s,
    selected,
    trailing,
    actions,
    arc,
  }: {
    suggestion: Suggestion;
    selected: boolean;
    trailing: string | null;
    actions: RowActions;
    arc: boolean;
  }) {
    const theme = useTheme();
    const { hovered, hoverProps } = useHover();
    if (arc) return <ArcRow suggestion={s} selected={selected} hovered={hovered} hoverProps={hoverProps} actions={actions} />;
    const [title, accessory] = labels(s);
    const hint = trailing ?? (s.kind === "action" ? s.hint : s.kind === "provider" ? s.provider : null);
    const onRemove = isRemovable(s) ? () => actions.remove(s.url) : undefined;
    const removable = !!onRemove && (hovered || selected);
    return (
      <View {...hoverProps}>
        <Pressable onPress={() => actions.choose(s)}>
          <View
            style={{
              height: SUGGESTION.height,
              marginVertical: SUGGESTION.gapY,
              borderRadius: SUGGESTION.radius,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: SUGGESTION.padX,
              gap: SUGGESTION.gap,
              backgroundColor: selected ? selectedFill(theme) : hovered ? theme.commandBarHover : undefined,
            }}
          >
            <SuggestionIcon suggestion={s} />
            <Text lines={1} size="title" ardiaCentersCapitals style={{ flexShrink: 1 }}>
              {title}
              {accessory ? (
                <NativeText style={{ color: theme.textSecondary }}>
                  {" — "}
                  {accessory}
                </NativeText>
              ) : null}
            </Text>
            <View style={{ flex: 1 }} />
            {hint && !removable ? <Text size="small" tone="textTertiary" ardiaCentersCapitals>{hint}</Text> : null}
            {removable ? (
              <Button variant="icon" icon="xmark" size="s" color={theme.textSecondary} tooltip="Remove from History" onPress={onRemove} />
            ) : null}
          </View>
        </Pressable>
      </View>
    );
  },
  (a, b) => a.selected === b.selected && a.arc === b.arc && a.trailing === b.trailing && a.actions === b.actions && sameSuggestion(a.suggestion, b.suggestion),
);

const PICTURE_KINDS: ReadonlySet<Suggestion["kind"]> = new Set(["page", "create", "provider", "extension"]);

function ArcRow({ suggestion: s, selected, hovered, hoverProps, actions }: { suggestion: Suggestion; selected: boolean; hovered: boolean; hoverProps: ReturnType<typeof useHover>["hoverProps"]; actions: RowActions }) {
  const theme = useTheme();
  const tint = useArcRowTint() ?? theme.powerUpColor ?? theme.accent;
  const [title, accessory] = labels(s);
  const switches = s.kind === "page" && !!s.tabId;
  const keys = s.kind === "action" ? s.hint : null;
  const tabSpace = useTab(s.kind === "page" ? s.tabId : undefined, (t) => t?.profileId);
  const here = useWindowProfileId();
  const elsewhere = useProfile(tabSpace && tabSpace !== here ? tabSpace : null, (p) => p?.name ?? null);
  const hint = switches ? (elsewhere ?? accessory) : s.kind === "provider" ? s.provider : null;
  const mode = theme.dark ? "dark" : "light";
  const ink = selected ? theme.onAccent : ARC_BAR.rowInk[mode];
  const dim = selected ? theme.onAccent : theme.textSecondary;
  const faint = selected ? theme.onAccent : ARC_BAR.hintInk[mode];
  const tiled = selected && s.kind !== "search" && !(theme.dark && PICTURE_KINDS.has(s.kind));
  const boxFill = selected ? theme.onAccent : theme.dark ? ARC_BAR.arrowFill.dark : ARC_BAR.arrowFill.light;
  const boxInk = selected ? tint : ARC_BAR.arrowInk[mode];
  return (
    <View {...hoverProps}>
      <Pressable onPress={() => actions.choose(s)}>
        <View
          style={{
            height: ARC_BAR.rowHeight,
            marginVertical: ARC_BAR.rowGapY,
            borderRadius: ARC_BAR.rowRadius,
            flexDirection: "row",
            alignItems: "center",
            paddingLeft: ARC_BAR.rowPadX,
            paddingRight: ARC_BAR.rowPadEnd,
            gap: ARC_BAR.rowGap,
            backgroundColor: selected ? tint : hovered ? theme.commandBarHover : undefined,
          }}
        >
          <View style={{ width: ARC_BAR.arrowBox, height: ARC_BAR.arrowBox, borderRadius: ARC_BAR.arrowRadius, alignItems: "center", justifyContent: "center", backgroundColor: tiled ? theme.onAccent : undefined }}>
            <SuggestionIcon suggestion={s} color={tiled ? tint : dim} />
          </View>
          <NativeText numberOfLines={1} style={{ ...ARC_BAR.rowType, color: ink, flexShrink: 1, marginTop: ARC_BAR.titleDrop }}>
            {title}
            {accessory && !switches ? <NativeText style={{ color: selected ? withAlpha(theme.onAccent, ARC_BAR.selectedDim) : dim, fontWeight: ARC_BAR.hintType.fontWeight }}>{` \u2014 ${accessory}`}</NativeText> : null}
          </NativeText>
          <View style={{ flex: 1 }} />
          {keys ? <ArcKey label={keys} fill={boxFill} color={boxInk} /> : null}
          {hint ? <NativeText style={{ ...ARC_BAR.hintType, color: faint, marginRight: ARC_BAR.hintGap - ARC_BAR.rowGap, marginTop: ARC_BAR.hintDrop }}>{hint}</NativeText> : null}
          {hint ? (
            <View style={{ width: ARC_BAR.arrowBox, height: ARC_BAR.arrowBox, borderRadius: ARC_BAR.arrowRadius, alignItems: "center", justifyContent: "center", backgroundColor: boxFill }}>
              <Symbol name="arrow.right" size={ARC_BAR.arrowGlyph} weight="bold" color={boxInk} style={ARROW_BOX} />
            </View>
          ) : null}
        </View>
      </Pressable>
    </View>
  );
}
