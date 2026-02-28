import { createContext, useContext } from "react";

export type DashboardMode = "normal" | "pro";

interface ModeContextValue {
  mode: DashboardMode;
  setMode: (mode: DashboardMode) => void;
}

export const ModeContext = createContext<ModeContextValue>({
  mode: "normal",
  setMode: () => {},
});

export const useMode = () => useContext(ModeContext);
