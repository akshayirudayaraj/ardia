import { createContext, useContext } from "react";

export const ArcBarLook = createContext(false);

export const useArcBarLook = () => useContext(ArcBarLook);
