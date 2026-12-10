import { sameAddress, type Suggestion } from "@ardia/core";

export function withoutOpenTabRepeats(items: readonly Suggestion[]): Suggestion[] {
  const open = items.flatMap((s) => (s.kind === "page" && s.tabId ? [s.url] : []));
  if (!open.length) return items as Suggestion[];
  const kept = items.filter((s, i) => i === 0 || s.kind !== "page" || !!s.tabId || !open.some((url) => sameAddress(url, s.url)));
  return kept.length === items.length ? (items as Suggestion[]) : kept;
}
