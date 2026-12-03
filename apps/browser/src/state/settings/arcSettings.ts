import type { JsonSchema } from "../../lib/jsonSchema";
import { isBoosts, type Boosts } from "../site/boosts";
import { isNotes, type Note } from "../notes/notes";
import { isCaptures, type SavedCapture } from "../pages/captures";
import { isEasels, type Easel } from "../easels/easels";

type Spec<T> = { default: T; valid: (value: unknown) => boolean; synced: boolean; schema: JsonSchema };

const boosts: Spec<Boosts> = { default: {}, valid: isBoosts, synced: true, schema: { type: "object", additionalProperties: { type: "object" } } };
const sidebarFooterButtons: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const sidebarSpaceHeader: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const notes: Spec<Note[]> = { default: [], valid: isNotes, synced: true, schema: { type: "array", items: { type: "object", required: ["id", "body", "updatedAt"], properties: { id: { type: "string", pattern: "." }, body: { type: "string" }, updatedAt: { type: "number" } } } } };

const captures: Spec<SavedCapture[]> = {
  default: [],
  valid: isCaptures,
  synced: false,
  schema: { type: "array", items: { type: "object", required: ["path", "title", "url", "at"], properties: { path: { type: "string", pattern: "^/" }, title: { type: "string" }, url: { type: "string" }, at: { type: "number" } } } },
};

const easels: Spec<Easel[]> = {
  default: [],
  valid: isEasels,
  synced: false,
  schema: { type: "array", items: { type: "object", required: ["id", "title", "items", "updatedAt"], properties: { id: { type: "string", pattern: "." }, title: { type: "string" }, items: { type: "array" }, updatedAt: { type: "number" } } } },
};

const pageThemeColors: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const archiveLittleWindowsAfterMinutes: Spec<number | null> = {
  default: null,
  valid: (v) => v === null || (typeof v === "number" && Number.isFinite(v) && v > 0),
  synced: true,
  schema: { type: ["number", "null"], exclusiveMinimum: 0 },
};

const numberKeysSkipTopApps: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const closedPeeksCanReopen: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const soundEffects: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const hoverCardPreview: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const instantLinks: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
const tidyPinnedTitles: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
const centredAddress: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
const captureDrag: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
const incognitoWindows: Spec<boolean> = { default: true, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
const shortTabSwitcher: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
const arcCommandBar: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };
export const ARC_SETTING_SPECS = { arcCommandBar, shortTabSwitcher, captureDrag, incognitoWindows, centredAddress, archiveLittleWindowsAfterMinutes, hoverCardPreview, instantLinks, tidyPinnedTitles, soundEffects, closedPeeksCanReopen, numberKeysSkipTopApps, boosts, captures, easels, notes, pageThemeColors, sidebarFooterButtons, sidebarSpaceHeader };
