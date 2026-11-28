import { memo } from "react";
import { View } from "react-native";
import { FadeLabel } from "../ui";
import { hex, layout } from "../ui/theme";
import { withAlpha } from "../ui/tokens";
import { SITE_TITLE } from "./arcTokens";
import { SIDEBAR_TYPE, SLEEPING_TITLE_OPACITY, TAB_ROW } from "./tokens";

const TITLE = { height: SITE_TITLE.title, marginTop: SITE_TITLE.top } as const;
const SITE = { height: SITE_TITLE.site, marginTop: -SITE_TITLE.siteLift } as const;

export const SiteTitleLabel = memo(function SiteTitleLabel({ title, site, color, struck = false }: { title: string; site: string; color: string; struck?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${title}, ${site}`} style={{ flex: 1, height: layout.rowHeight, marginLeft: TAB_ROW.titleGap, opacity: struck ? SLEEPING_TITLE_OPACITY : 1 }}>
      <FadeLabel text={title} fontSize={SIDEBAR_TYPE.title} weight={TAB_ROW.titleWeight} color={color} strikethrough={struck} style={TITLE} />
      <FadeLabel text={site} fontSize={SITE_TITLE.siteSize} weight="medium" color={hex(withAlpha(color, SITE_TITLE.siteAlpha))} style={SITE} />
    </View>
  );
});
