import type { BrowserState } from "../browser/store";
import type { Tab } from "../browser/types";

type ExportState = Pick<BrowserState, "profileOrder" | "profiles" | "tabs" | "groups">;

const link = (t: Pick<Tab, "title" | "customTitle" | "url">) => `- [${(t.customTitle || t.title || t.url).replace(/[\[\]]/g, "\\$&")}](${t.url.replace(/[()]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)})`;

export function spacesMarkdown(s: ExportState): string {
  const out: string[] = [];
  for (const id of s.profileOrder) {
    const profile = s.profiles[id];
    if (!profile) continue;
    const tabs = Object.values(s.tabs).filter((t) => t.profileId === id && /^https?:\/\//i.test(t.url));
    const grouped = new Set<string>();
    const groups = Object.values(s.groups).filter((g) => g.profileId === id);
    for (const g of groups) for (const t of g.tabIds) grouped.add(t);
    const loose = tabs.filter((t) => !grouped.has(t.id));
    const pinned = loose.filter((t) => !!t.pin);
    const open = loose.filter((t) => !t.pin);
    out.push(`# ${profile.name}`, "");
    if (pinned.length) out.push("## Pinned", "", ...pinned.map(link), "");
    for (const g of groups) {
      const members = g.tabIds.map((t) => s.tabs[t]).filter((t): t is Tab => !!t && /^https?:\/\//i.test(t.url));
      if (members.length) out.push(`## ${g.name || "Folder"}`, "", ...members.map(link), "");
    }
    if (open.length) out.push("## Tabs", "", ...open.map(link), "");
  }
  return out.join("\n").trimEnd() + "\n";
}
