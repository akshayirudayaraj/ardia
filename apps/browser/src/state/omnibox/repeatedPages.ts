import type { Suggestion } from "@ardia/core";

const place = (url: string) => url.replace(/^https?:\/\/(www\.)?([^/?#]*)/i, (_, _www, host: string) => host.toLowerCase()).replace(/\/$/, "");
const sameAddress = (a: string, b: string) => place(a) === place(b);

export function withoutRepeatedPages(items: readonly Suggestion[]): Suggestion[] {
  const shown = items.flatMap((s) => (s.kind === "page" && s.tabId ? [s.url] : []));
  const kept = items.filter((s, i) => {
    if (s.kind !== "page" || s.tabId) return true;
    const repeat = i > 0 && shown.some((url) => sameAddress(url, s.url));
    if (!repeat) shown.push(s.url);
    return !repeat;
  });
  return kept.length === items.length ? (items as Suggestion[]) : kept;
}
