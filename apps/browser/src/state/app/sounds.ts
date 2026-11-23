import { playSound } from "../../platform/clipboard";
import { useBrowser } from "../browser/store";

const SOUNDS = { capture: "Tink", archive: "Pop", done: "Glass" } as const;

export function playEffect(effect: keyof typeof SOUNDS) {
  if (useBrowser.getState().settings.soundEffects) playSound(SOUNDS[effect]);
}
