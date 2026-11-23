import { View } from "react-native";
import { openLibrary, openPlusMenu } from "../../state/sidebar/footerMenu";
import { Button } from "../ui";
import { perLook } from "../ui/tokens";
import { DOWNLOADS_BUTTON } from "../downloads/tokens";
import { SIDEBAR_FOOTER_DOWNLOADS } from "./geometry";

const HIT = perLook(() => ({ width: SIDEBAR_FOOTER_DOWNLOADS.size, height: SIDEBAR_FOOTER_DOWNLOADS.size, plateX: 0, plateY: 0, box: SIDEBAR_FOOTER_DOWNLOADS.size, radius: DOWNLOADS_BUTTON.radius }));

export function FooterButtons({ windowId, afterDownloads }: { windowId: string; afterDownloads: boolean }) {
  const left = SIDEBAR_FOOTER_DOWNLOADS.left + (afterDownloads ? SIDEBAR_FOOTER_DOWNLOADS.size : 0);
  return (
    <>
      <View style={{ position: "absolute", left, bottom: SIDEBAR_FOOTER_DOWNLOADS.bottom }}>
        <Button variant="icon" icon="archivebox" glyph={DOWNLOADS_BUTTON.icon} hit={HIT()} tooltip="Library" onPress={() => openLibrary(windowId)} />
      </View>
      <View style={{ position: "absolute", right: SIDEBAR_FOOTER_DOWNLOADS.left, bottom: SIDEBAR_FOOTER_DOWNLOADS.bottom }}>
        <Button variant="icon" icon="plus" glyph={DOWNLOADS_BUTTON.icon} hit={HIT()} tooltip="New…" onPress={() => void openPlusMenu(windowId)} />
      </View>
    </>
  );
}
