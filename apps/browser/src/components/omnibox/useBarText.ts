import { useReducer, useState } from "react";
import { savedNtpQuery } from "../../state/omnibox/barState";
import { takePendingBarScope } from "../../state/omnibox/pendingScope";
import { barReducer, initialBar, selectionTracker } from "./barText";

export function useBarText(hero: boolean, tabId: string, initialText: string) {
  const [start] = useState(() => {
    const restored = hero ? savedNtpQuery(tabId) : null;
    const scope = hero ? null : takePendingBarScope();
    const first = initialBar(restored, initialText);
    const bar = scope ? { ...first, scope, scopeFrom: "", typed: "", edited: true } : first;
    return { bar, selection: selectionTracker(restored?.selection ?? { start: 0, end: bar.typed.length }) };
  });
  const [state, dispatch] = useReducer(barReducer, start.bar);
  return { ...state, dispatch, selection: start.selection };
}
