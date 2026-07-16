"use client";

import { createContext, JSX, useContext, useMemo } from "react";

import { useTheme, type Theme } from "../../hooks/use-theme";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({
  children,
}: ThemeProviderProps): JSX.Element {
  const themeState = useTheme();

  const value = useMemo(
    () => ({
      theme: themeState.theme,
      toggleTheme: themeState.toggleTheme,
    }),
    [themeState.theme, themeState.toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useThemeContext must be used within ThemeProvider");
  }

  return context;
}
