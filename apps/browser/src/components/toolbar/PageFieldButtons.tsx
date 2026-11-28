import { View } from "react-native";
import type { Tab } from "../../state/browser/types";
import { useIsBookmarked } from "../../state/browser/hooks";
import { toggleBookmarkOfTab } from "../../state/bookmarks/actions";
import { useBookmarksShown } from "../../state/bookmarks/hooks";
import { copyPageUrl } from "../../state/site/selection";
import { splitViewAvailable } from "../../state/splits/splits";
import { useShortcutHint, withShortcut } from "../../state/commands/commandShortcuts";
import { Button } from "../ui";
import type { ToolbarPalette } from "../ui/toolbarColors";
import { CENTRED_URL } from "./tokens";

type PageButtonProps = { tab: Pick<Tab, "id" | "url">; palette: ToolbarPalette; windowId: string };

export function PageButton(props: PageButtonProps) {
  return useBookmarksShown() ? <BookmarkButton {...props} /> : <CopyUrlButton {...props} />;
}

function CopyUrlButton({ tab, palette }: PageButtonProps) {
  const copyHint = useShortcutHint("copyUrl");
  return <Button variant="icon" toolbar palette={palette} icon="link" look="field" onPress={() => void copyPageUrl(tab.id)} tooltip={withShortcut("Copy URL", copyHint)} />;
}

function BookmarkButton({ tab, palette, windowId }: PageButtonProps) {
  const bookmarkHint = useShortcutHint("bookmarkPage");
  const bookmarked = useIsBookmarked(tab.url);
  return (
    <Button variant="icon" toolbar palette={palette} icon={bookmarked ? "bookmark.fill" : "bookmark"} look="field" onPress={() => toggleBookmarkOfTab(windowId, tab.id)} tooltip={bookmarked ? "Remove Bookmark" : withShortcut("Bookmark This Page", bookmarkHint)} />
  );
}

type Props = PageButtonProps & { centred: boolean; split: boolean; splitHint: string | undefined; controlsOpen: boolean; onSplit: () => void; onControls: () => void };

export function ToolbarPageButtons({ centred, split, splitHint, controlsOpen, onSplit, onControls, ...page }: Props) {
  const { palette } = page;
  const tint = centred ? palette.secondary : undefined;
  const splitButton = split && splitViewAvailable ? <Button variant="icon" toolbar palette={palette} color={tint} icon="rectangle.split.2x1" weight={centred ? "medium" : undefined} look="field" onPress={onSplit} tooltip={withShortcut("Open Split View", splitHint)} /> : null;
  const controls = <Button variant="icon" toolbar palette={palette} color={controlsOpen ? undefined : tint} icon={centred ? CENTRED_URL.controlsIcon : "slider.horizontal.3"} glyph={centred ? CENTRED_URL.controlsGlyph : undefined} weight={centred ? "medium" : undefined} look="field" onPress={onControls} active={controlsOpen} tooltip="Site Controls" />;
  if (centred) return <View style={CENTRED_ROW}>{controls}{splitButton}</View>;
  return (
    <>
      <PageButton {...page} />
      {splitButton}
      {controls}
    </>
  );
}

const CENTRED_ROW = { flexDirection: "row", alignItems: "center", gap: CENTRED_URL.buttonGap, marginRight: CENTRED_URL.buttonShift } as const;
