const HEX = /^#[0-9a-f]{6}$/i;

const palette = (accent: string, base: string, ink: string) => `
  --arc-palette-title: color-mix(in srgb, ${accent} 80%, ${ink});
  --arc-palette-subtitle: color-mix(in srgb, ${accent} 55%, ${ink});
  --arc-palette-foregroundPrimary: color-mix(in srgb, ${accent} 85%, ${ink});
  --arc-palette-foregroundSecondary: color-mix(in srgb, ${accent} 60%, ${base});
  --arc-palette-foregroundTertiary: color-mix(in srgb, ${accent} 35%, ${base});
  --arc-palette-maxContrastColor: ${ink};
  --arc-palette-minContrastColor: color-mix(in srgb, ${accent} 10%, ${base});
  --arc-palette-background: color-mix(in srgb, ${accent} 18%, ${base});
  --arc-palette-backgroundExtra: color-mix(in srgb, ${accent} 28%, ${base});
  --arc-palette-focus: color-mix(in srgb, ${accent} 30%, transparent);
  --arc-palette-hover: color-mix(in srgb, ${accent} 14%, transparent);
  --arc-palette-cutoutColor: color-mix(in srgb, ${accent} 18%, ${base});
  --arc-background-gradient-color0: color-mix(in srgb, ${accent} 18%, ${base});
  --arc-background-gradient-color1: color-mix(in srgb, ${accent} 30%, ${base});
  --arc-background-gradient-overlay-color0: color-mix(in srgb, ${accent} 8%, transparent);
  --arc-background-simple-color: color-mix(in srgb, ${accent} 18%, ${base});`;

export function pageThemeCss(accent: string | undefined): string {
  if (!accent || !HEX.test(accent)) return "";
  return `:root {${palette(accent, "white", "black")}\n}\n@media (prefers-color-scheme: dark) {\n  :root {${palette(accent, "black", "white")}\n  }\n}`;
}

export function pageThemeScript(accent: string | undefined): string {
  return `(() => {
  const key = "__ardiaPageTheme";
  const css = ${JSON.stringify(pageThemeCss(accent))};
  try {
    let sheet = window[key];
    if (!sheet) {
      if (!css) return;
      sheet = window[key] = new CSSStyleSheet();
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    }
    sheet.replaceSync(css);
  } catch (e) {}
})();`;
}
