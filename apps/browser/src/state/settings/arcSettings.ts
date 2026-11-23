import type { JsonSchema } from "../../lib/jsonSchema";
import { isBoosts, type Boosts } from "../site/boosts";
import { isNotes, type Note } from "../notes/notes";

type Spec<T> = { default: T; valid: (value: unknown) => boolean; synced: boolean; schema: JsonSchema };

const boosts: Spec<Boosts> = { default: {}, valid: isBoosts, synced: true, schema: { type: "object", additionalProperties: { type: "object" } } };
const sidebarFooterButtons: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const sidebarSpaceHeader: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const notes: Spec<Note[]> = { default: [], valid: isNotes, synced: true, schema: { type: "array", items: { type: "object", required: ["id", "body", "updatedAt"], properties: { id: { type: "string", pattern: "." }, body: { type: "string" }, updatedAt: { type: "number" } } } } };

export const ARC_SETTING_SPECS = { boosts, notes, sidebarFooterButtons, sidebarSpaceHeader };
