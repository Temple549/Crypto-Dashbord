"use client";

import { FiMoon, FiSun } from "react-icons/fi";

import { useThemeContext } from "./ThemeProvider";
import styles from "./ThemeToggle.module.css";
import { JSX } from "react/jsx-runtime";

export function ThemeToggle(): JSX.Element {
  const { theme, toggleTheme } = useThemeContext();
  const isLight = theme === "light";

  return (
    <button
      className={styles.toggle}
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
    >
      <span className={styles.icon} aria-hidden="true">
        {isLight ? <FiMoon /> : <FiSun />}
      </span>
      <span className={styles.label}>{isLight ? "Dark" : "Light"}</span>
    </button>
  );
}
