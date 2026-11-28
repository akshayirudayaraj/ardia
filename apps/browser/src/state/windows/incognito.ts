import type { Settings } from "../settings/settings";

export const incognitoOffered = (settings: Pick<Settings, "incognitoWindows">): boolean => settings.incognitoWindows;
