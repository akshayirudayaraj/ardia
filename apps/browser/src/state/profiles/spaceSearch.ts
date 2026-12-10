import type { SpaceSummary } from "./hooks";

type Matches = (query: string, ...fields: string[]) => boolean;

export function spacesMatching(spaces: readonly SpaceSummary[], query: string, matches: Matches): SpaceSummary[] {
  if (!query.trim()) return [...spaces];
  const found: SpaceSummary[] = [];
  for (const space of spaces) {
    if (matches(query, space.name)) found.push(space);
    else {
      const pages = space.pages.filter((page) => matches(query, page.title));
      if (pages.length) found.push({ ...space, pages });
    }
  }
  return found;
}
