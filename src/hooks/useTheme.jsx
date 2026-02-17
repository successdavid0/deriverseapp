import { useState, useCallback, createContext, useContext } from "react";
import { THEMES } from "../styles/themes";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState("dark");

  const toggleTheme = useCallback(() => {
    setThemeName((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const value = {
    themeName,
    T: THEMES[themeName],
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
