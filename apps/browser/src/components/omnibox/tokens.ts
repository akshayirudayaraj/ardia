import { curve, duration } from "../ui/motion";
import { PANEL_FIELD_LIFT } from "../../lib/platformChrome";
import { capsule, concentric, font, perLook, radius, space } from "../ui/tokens";

export const PANEL_TEXT_LEFT = 48;
const PANEL_ICON_LEFT = 21;
const FIELD_TEXT_INSET = 2.5;
const ICON_SLOT = 18;

const pulseRadius = perLook(() => ({ panel: radius.hero, hero: concentric(radius.hero, 0.5), sidebar: radius.panel }));

export const BAR_TYPE = {
  get heroField() { return font.large; },
  get floatingField() { return font.title; },
  get panelField() { return font.body; },
  get goLabel() { return font.title; },
  get scope() { return font.title; },
  get heroScope() { return font.title; },
} as const;

export const BAR = {
  iconSlot: ICON_SLOT,
  leadingIcon: 15,
  panelFieldLift: PANEL_FIELD_LIFT,
  panel: {
    height: 55,
    heroHeight: 60,
    iconLeft: PANEL_ICON_LEFT,
    heroIconLeft: 18,
    right: 18,
    heroGap: space.m,
    gap: PANEL_TEXT_LEFT - FIELD_TEXT_INSET - PANEL_ICON_LEFT - ICON_SLOT,
  },
  dropdown: { height: 44, left: 13, right: 9, gap: 9 },
  siteControls: { glyph: 15 },
  bottom: { left: 14, heroLeft: 13, right: 13, heroRight: 15, height: 52, heroHeight: 43, heroBelow: space.m, mic: 14 },
} as const;

export const ADD_CHIP = {
  height: 32,
  radius: capsule(32),
  border: 1,
  left: 9,
  right: 12,
  gap: 5,
  glyph: 10,
  glyphBox: 14,
  otherTabs: 12,
} as const;

export const GO_BUTTON = {
  before: space.m,
  minWidth: 99,
  height: 32,
  padX: space.xl,
  radius: capsule(32),
  hoverOpacity: 0.9,
  pressedOpacity: 0.78,
  gap: space.s,
  glyph: 11,
  glyphBox: 14,
  glyphAlpha: "99",
} as const;

export const SCOPE_CHIP = {
  height: 26,
  heroHeight: 28,
  get radius() { return radius.tile; },
  left: 7,
  right: 9,
  gap: space.s,
  favicon: 14,
  maxWidth: 220,
} as const;

export const SUGGESTION = {
  listX: 8,
  dropdownListX: space.s,
  listBelow: space.xxs,
  dropdownListBelow: space.s,
  height: 36,
  gapY: 2,
  get radius() { return radius.tile; },
  padX: 13,
  gap: 11,
  icon: 13,
  calcIcon: 14,
  iconBox: 16,
} as const;

export const ARC_BAR = {
  width: 766,
  topShare: 0.3415,
  radius: 14,
  darkFill: "#181818",
  darkBorder: "#4D4D4D",
  borderWidth: 1,
  searchGlyph: 12.5,
  fieldHeight: 64,
  iconLeft: 23,
  gap: 9,
  fieldType: { fontSize: 18, fontWeight: "500" },
  dividerInset: 11,
  listX: 9,
  listTop: 4,
  listBelow: 10,
  rows: 5,
  rowHeight: 46,
  rowGapY: 2,
  rowRadius: 8,
  rowPadX: 10,
  rowGap: 9,
  titleDrop: 2,
  hintDrop: 4,
  rowPadEnd: 14,
  rowType: { fontSize: 14, fontWeight: "500" },
  rowInk: { dark: "#D1D1D1", light: "#2E2E2E" },
  hintType: { fontSize: 13, fontWeight: "600" },
  selectedDim: 0.62,
  hintInk: { dark: "#646464", light: "#9B9B9B" },
  hintGap: 8,
  arrowBox: 24,
  arrowRadius: 6,
  arrowGlyph: 14,
  arrowFill: { dark: "rgba(255,255,255,0.05)", light: "rgba(0,0,0,0.06)" },
  arrowInk: { dark: "#B5B5B5", light: "#4A4A4A" },
  scopeFill: "#743FC7",
  scopeInk: "#FFFFFF",
  chipHeight: 24,
  chipPadX: 10.5,
  chipLeft: 4,
  chipRight: -1.5,
  chipGlow: { radius: 7, opacity: 0.55, offset: [0, 0] as [number, number] },
  chipType: { fontSize: 12.5, fontWeight: "600" },
  endRight: 22,
  endGap: 8,
  endType: { fontSize: 13, fontWeight: "500" },
  keyHeight: 22,
  keyPadX: 6,
  keyRadius: 5,
  infoGlyph: 17,
  infoBox: 24,
  infoTint: 0.18,
  infoBase: "#000000",
  infoInk: { dark: "#8F8F9D", light: "#6E6E7A" },
} as const;

export const SELECTED_SUGGESTION_ALPHA = { dark: 0.56, light: 0.3 } as const;

export const SCOPE_PULSE = {
  fill: { dark: 0.28, light: 0.2 },
  ring: { dark: 0.55, light: 0.45 },
  ringWidth: 1,
  rest: 0.25,
  rise: { duration: duration.fast, easing: curve.enter },
  settle: { duration: duration.long, easing: curve.move },
  waitForColor: duration.base,
  luminance: { dark: [0.16, 0.6], light: [0.06, 0.3] },
  neutralBelowSaturation: 0.16,
  get radius() { return pulseRadius(); },
} as const;

export const SITE_BRAND_COLORS: Readonly<Record<string, string>> = {
  "youtube.com": "#FF0000",
  "google.com": "#4285F4",
  "maps.google.com": "#34A853",
  "drive.google.com": "#1FA463",
  "mail.google.com": "#EA4335",
  "translate.google.com": "#4285F4",
  "bing.com": "#008373",
  "duckduckgo.com": "#DE5833",
  "perplexity.ai": "#20808D",
  "chatgpt.com": "#10A37F",
  "ecosia.org": "#36ACB8",
  "search.brave.com": "#FB542B",
  "kagi.com": "#FFB319",
  "startpage.com": "#6573FF",
  "search.yahoo.com": "#6001D2",
  "baidu.com": "#2932E1",
  "yandex.com": "#FC3F1D",
  "wikipedia.org": "#000000",
  "github.com": "#181717",
  "amazon.com": "#FF9900",
  "reddit.com": "#FF4500",
  "x.com": "#000000",
  "twitter.com": "#000000",
  "stackoverflow.com": "#F48024",
  "npmjs.com": "#CB3837",
  "imdb.com": "#F5C518",
  "open.spotify.com": "#1DB954",
  "linkedin.com": "#0A66C2",
  "ebay.com": "#E53238",
  "pinterest.com": "#E60023",
  "news.ycombinator.com": "#FF6600",
  "developer.mozilla.org": "#000000",
  "figma.com": "#A259FF",
  "notion.so": "#000000",
  "apps.apple.com": "#0D96F6",
};
