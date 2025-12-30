import { useContext, createContext } from "react";
import type { Category } from "../utils/Types";

export const AppContext = createContext<Category[] | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context)
    throw new Error("useAppContext must be used within an AppProvider");

  return context;
};
