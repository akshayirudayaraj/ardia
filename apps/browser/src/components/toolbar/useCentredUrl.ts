import { useCallback, useState } from "react";
import type { LayoutChangeEvent } from "react-native";
import { useSettings } from "../../state/browser/hooks";

export function useCentredUrl(inSplit: boolean): [boolean, number, ((e: LayoutChangeEvent) => void) | undefined] {
  const centred = useSettings((s) => s.centredAddress) && !inSplit;
  const [lead, setLead] = useState(0);
  const onButtons = useCallback((e: LayoutChangeEvent) => setLead(Math.round(e.nativeEvent.layout.width)), []);
  return [centred, centred ? lead : 0, centred ? onButtons : undefined];
}
