"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type AppContextType = {
  termToSearch: string;
  setTermToSearch: (text: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [termToSearch, setTermToSearch] = useState<string>("");

  return (
    <AppContext.Provider value={{ termToSearch, setTermToSearch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useAppContext must be used within AppProvider");
  return context;
}
