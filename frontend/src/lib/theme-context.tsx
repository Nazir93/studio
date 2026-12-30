"use client";

import { createContext, useContext, useLayoutEffect } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "code1618-theme";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
  isDark: false,
});

function applyLight() {
  const root = document.documentElement;
  root.setAttribute("data-theme", "light");
  root.style.colorScheme = "light";
  root.style.background = "#fafafa";
  try {
    localStorage.setItem(STORAGE_KEY, "light");
    localStorage.setItem("ah_theme", "light");
  } catch {
    /* ignore */
  }
  try {
    document.cookie = "ah_theme=light;path=/;max-age=31536000;samesite=lax";
  } catch {
    /* ignore */
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    applyLight();
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: "light", toggleTheme: () => {}, isDark: false }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
