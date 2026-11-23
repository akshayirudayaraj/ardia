export type Boost = { enabled: boolean; textSize: number; font: BoostFont; css: string; js: string; colors?: BoostColors; background?: string; ink?: string };
export type BoostColors = "page" | "dark" | "sepia" | "gray";
export type BoostFont = "page" | "system" | "serif" | "mono" | "rounded";
export type Boosts = Record<string, Boost>;

export const BOOST_FONTS: Record<BoostFont, string> = {
  page: "",
  system: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  serif: '"New York", Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, "SF Mono", Menlo, monospace',
  rounded: 'ui-rounded, "SF Pro Rounded", system-ui, sans-serif',
};
const MEDIA = "img, video, picture, canvas, svg, iframe, [style*=\"background-image\"]";
export const BOOST_COLORS: Record<BoostColors, string> = {
  page: "",
  dark: `html { filter: invert(1) hue-rotate(180deg) !important; background: white !important; }\n${MEDIA} { filter: invert(1) hue-rotate(180deg) !important; }`,
  sepia: "html { filter: sepia(0.55) !important; }",
  gray: "html { filter: grayscale(1) !important; }",
};
export const BOOST_TEXT_SIZES = [80, 90, 100, 110, 125, 150] as const;
export const NEW_BOOST: Boost = { enabled: true, textSize: 100, font: "page", css: "", js: "" };
const MAX_CODE = 100_000;

export const isBoostColor = (v: unknown): v is string => typeof v === "string" && (v === "" || /^#[0-9a-f]{6}$/i.test(v));

export function isBoost(v: unknown): v is Boost {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const b = v as Record<string, unknown>;
  return (
    typeof b.enabled === "boolean" &&
    typeof b.textSize === "number" && b.textSize >= 50 && b.textSize <= 300 &&
    typeof b.font === "string" && b.font in BOOST_FONTS &&
    typeof b.css === "string" && b.css.length <= MAX_CODE &&
    typeof b.js === "string" && b.js.length <= MAX_CODE &&
    (b.colors === undefined || (typeof b.colors === "string" && b.colors in BOOST_COLORS)) &&
    (b.background === undefined || isBoostColor(b.background)) &&
    (b.ink === undefined || isBoostColor(b.ink))
  );
}

export const isBoosts = (v: unknown): v is Boosts =>
  !!v && typeof v === "object" && !Array.isArray(v) && Object.entries(v).every(([host, b]) => !!boostHost(`https://${host}/`) && isBoost(b));

export function boostHost(url: string): string | null {
  const m = /^https?:\/\/([^/?#:@]+)(?::\d+)?(?:[/?#]|$)/i.exec(url);
  const host = m?.[1]?.toLowerCase().replace(/^www\./, "");
  return host && /^[a-z0-9.-]+$/.test(host) ? host : null;
}

export function boostFor(boosts: Boosts, url: string): { host: string; boost: Boost } | null {
  let host = boostHost(url);
  while (host) {
    const boost = boosts[host];
    if (boost) return { host, boost };
    const dot = host.indexOf(".");
    host = dot >= 0 && host.indexOf(".", dot + 1) >= 0 ? host.slice(dot + 1) : null;
  }
  return null;
}

export const boostIsEmpty = (b: Boost) => b.textSize === 100 && b.font === "page" && (b.colors ?? "page") === "page" && !b.background && !b.ink && !b.css.trim() && !b.js.trim();

export function boostCss(b: Boost): string {
  const parts: string[] = [];
  if (b.textSize !== 100) parts.push(`html { font-size: ${b.textSize}% !important; }`);
  const family = BOOST_FONTS[b.font];
  if (family) parts.push(`html, body, body *:not(pre):not(code):not(kbd):not(samp):not([class*="icon" i]):not(svg):not(svg *) { font-family: ${family} !important; }`);
  const colors = BOOST_COLORS[b.colors ?? "page"];
  if (colors) parts.push(colors);
  if (b.background && isBoostColor(b.background)) parts.push(`html, body { background-color: ${b.background} !important; background-image: none !important; }`);
  if (b.ink && isBoostColor(b.ink)) parts.push(`body, body *:not(a):not(svg):not(svg *) { color: ${b.ink} !important; }`);
  if (b.css.trim()) parts.push(b.css);
  return parts.join("\n");
}

export function boostScript(boost: Boost | null): string {
  const on = !!boost && boost.enabled;
  const css = on ? boostCss(boost) : "";
  const js = on ? boost.js.trim() : "";
  return `(() => {
  const key = "__ardiaBoost";
  const state = (window[key] ??= { sheet: null, ran: "" });
  const css = ${JSON.stringify(css)};
  try {
    if (css) {
      if (!state.sheet) {
        state.sheet = new CSSStyleSheet();
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, state.sheet];
      }
      state.sheet.replaceSync(css);
    } else if (state.sheet) {
      state.sheet.replaceSync("");
    }
  } catch (e) {}
  const js = ${JSON.stringify(js)};
  if (js && state.ran !== js) {
    state.ran = js;
    const run = () => { try { new Function(js)(); } catch (e) { console.error("Boost script:", e); } };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run, { once: true });
    else run();
  }
})();`;
}
