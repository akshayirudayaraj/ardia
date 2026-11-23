import { webviews } from "../../platform/webviews";
import { useBrowser } from "../browser/store";
import { tabDestination } from "../pages/urls";
import { profileAccentOf } from "../profiles/looks";
import { pageThemeScript } from "./pageTheme";
import { boostFor, boostHost, boostIsEmpty, boostScript, NEW_BOOST, type Boost, type Boosts } from "./boosts";

const applied = new Map<string, string>();

function apply(tabId: string, url: string, boosts: Boosts) {
  if (!boostHost(url)) return;
  const found = boostFor(boosts, url);
  if (!found && !applied.has(tabId)) return;
  const script = boostScript(found?.boost ?? null);
  if (found) applied.set(tabId, found.host);
  else applied.delete(tabId);
  void webviews.get(tabId)?.executeJavaScript(script).catch(() => {});
}

const themed = new Set<string>();

function applyPageTheme(tabId: string, url: string) {
  const s = useBrowser.getState();
  const on = s.settings.pageThemeColors && !!boostHost(url);
  if (!on && !themed.has(tabId)) return;
  if (on) themed.add(tabId);
  else themed.delete(tabId);
  const profile = s.profiles[s.tabs[tabId]?.profileId ?? ""];
  void webviews.get(tabId)?.executeJavaScript(pageThemeScript(on ? profileAccentOf(profile) : undefined)).catch(() => {});
}

export function noteBoostPage(tabId: string, url: string | undefined, isLoading: boolean) {
  if (!url) return;
  if (!isLoading) applyPageTheme(tabId, url);
  const boosts = useBrowser.getState().settings.boosts;
  if (!isLoading || boostFor(boosts, url)) apply(tabId, url, boosts);
}

export function forgetBoostPage(tabId: string) {
  applied.delete(tabId);
  themed.delete(tabId);
}

function applyEverywhere(boosts: Boosts) {
  const s = useBrowser.getState();
  for (const tab of Object.values(s.tabs)) apply(tab.id, tabDestination(tab), boosts);
}

export function saveBoost(host: string, boost: Boost) {
  const s = useBrowser.getState();
  const boosts = { ...s.settings.boosts, [host]: boost };
  s.updateSettings({ boosts });
  applyEverywhere(boosts);
}

export function removeBoost(host: string) {
  const s = useBrowser.getState();
  const { [host]: _, ...boosts } = s.settings.boosts;
  s.updateSettings({ boosts });
  applyEverywhere(boosts);
}

export function toggleBoost(host: string) {
  const boost = useBrowser.getState().settings.boosts[host];
  if (boost) saveBoost(host, { ...boost, enabled: !boost.enabled });
}

export const boostOrNew = (boosts: Boosts, host: string): Boost => boosts[host] ?? NEW_BOOST;

export const boostSummary = (b: Boost): string =>
  boostIsEmpty(b)
    ? "No changes yet"
    : [b.textSize !== 100 ? `Text ${b.textSize}%` : "", b.font !== "page" ? `${b.font[0]!.toUpperCase()}${b.font.slice(1)} font` : "", (b.colors ?? "page") !== "page" ? `${b.colors![0]!.toUpperCase()}${b.colors!.slice(1)} colors` : "", b.css.trim() ? "CSS" : "", b.js.trim() ? "JavaScript" : ""].filter(Boolean).join(" · ");
