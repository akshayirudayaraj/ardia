import type { SearchScope } from "@ardia/core";

let pending: SearchScope | null = null;

export const setPendingBarScope = (scope: SearchScope | null) => void (pending = scope);

export function takePendingBarScope(): SearchScope | null {
  const scope = pending;
  pending = null;
  return scope;
}
