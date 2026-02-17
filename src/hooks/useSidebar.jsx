// ─── SIDEBAR STATE CONTEXT ──────────────────────────────────────────────────
// Controls sidebar expanded/collapsed state for the retractable sidebar.

import { useState, useCallback, createContext, useContext } from "react";

const SidebarContext = createContext(null);

export const SIDEBAR_WIDTH_EXPANDED = 230;
export const SIDEBAR_WIDTH_COLLAPSED = 64;

export function SidebarProvider({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = useCallback(() => {
    setCollapsed((c) => !c);
  }, []);

  const sidebarWidth = collapsed
    ? SIDEBAR_WIDTH_COLLAPSED
    : SIDEBAR_WIDTH_EXPANDED;

  const value = {
    collapsed,
    toggleSidebar,
    sidebarWidth,
  };

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}
