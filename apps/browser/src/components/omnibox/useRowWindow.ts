import { COMMAND_SCOPE_ROWS, rowWindowStart, type SearchScope, type Suggestion } from "@ardia/core";
import { useMemo, useRef } from "react";

export function useRowWindow(scope: SearchScope | null, items: Suggestion[], selectedIndex: number) {
  const start = useRef(0);
  const windowed = scope?.kind === "commands" && items.length > COMMAND_SCOPE_ROWS;
  start.current = windowed ? rowWindowStart(start.current, selectedIndex, items.length) : 0;
  const from = start.current;
  const shown = useMemo(() => (windowed ? items.slice(from, from + COMMAND_SCOPE_ROWS) : items), [windowed, items, from]);
  return { shown, selected: selectedIndex - from };
}
