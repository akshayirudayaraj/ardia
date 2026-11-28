const SEPARATOR = /\s+[-|\u2013\u2014\u00b7:\u2022]\s+/;

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function siteWords(url: string): string[] {
  try {
    const labels = new URL(url).hostname.replace(/^www\./, "").split(".");
    return labels.slice(0, -1).filter((label) => label.length > 2);
  } catch {
    return [];
  }
}

export function tidyTitle(title: string, url: string): string {
  const parts = title.split(SEPARATOR).map((part) => part.trim()).filter(Boolean);
  if (parts.length < 2) return title;
  const words = siteWords(url);
  const named = (part: string) => words.some((word) => plain(part) === word || plain(part).startsWith(word) || word.startsWith(plain(part)));
  const kept = parts.filter((part) => !named(part));
  return kept[0] ?? parts[0]!;
}

export function tidiedSite(title: string, url: string): string | null {
  if (tidyTitle(title, url) === title) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "") || null;
  } catch {
    return null;
  }
}
