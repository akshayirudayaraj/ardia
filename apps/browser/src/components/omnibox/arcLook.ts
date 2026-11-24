import { createContext, useContext } from "react";

export const ArcBarLook = createContext(false);

export const useArcBarLook = () => useContext(ArcBarLook);

export const ArcRowTint = createContext<string | null>(null);

export const useArcRowTint = () => useContext(ArcRowTint);
