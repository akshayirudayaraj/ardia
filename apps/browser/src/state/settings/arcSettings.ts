import type { JsonSchema } from "../../lib/jsonSchema";
import { isBoosts, type Boosts } from "../site/boosts";

type Spec<T> = { default: T; valid: (value: unknown) => boolean; synced: boolean; schema: JsonSchema };

const boosts: Spec<Boosts> = { default: {}, valid: isBoosts, synced: true, schema: { type: "object", additionalProperties: { type: "object" } } };
const sidebarFooterButtons: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

const sidebarSpaceHeader: Spec<boolean> = { default: false, valid: (v) => typeof v === "boolean", synced: true, schema: { type: "boolean" } };

export const ARC_SETTING_SPECS = { boosts, sidebarFooterButtons, sidebarSpaceHeader };
