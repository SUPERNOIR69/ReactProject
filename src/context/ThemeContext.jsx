import { ACCENTS } from "../data/accents";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const MODE_KEY = "calihub:theme";
const ACCENT_KEY = "calihub:accent";
const DEFAULT_ACCENT = "orange";

const ThemeContext = createContext(null);

function readStored(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function systemPrefersDark() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => readStored(MODE_KEY, "system")); // light | dark | system
  const [accent, setAccentState] = useState(() => {
    const saved = readStored(ACCENT_KEY, DEFAULT_ACCENT);
    return ACCENTS.some((a) => a.id === saved) ? saved : DEFAULT_ACCENT;
  });
  const [systemDark, setSystemDark] = useState(systemPrefersDark);

  // Follow OS changes while in "system" mode.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const resolved = mode === "system" ? (systemDark ? "dark" : "light") : mode;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", resolved === "dark");
  }, [resolved]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
  }, [accent]);

  const withTransition = (fn) => {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    fn();
    window.setTimeout(() => root.classList.remove("theme-transition"), 250);
  };

  const setMode = useCallback((next) => {
    withTransition(() => setModeState(next));
    try { localStorage.setItem(MODE_KEY, next); } catch { /* storage unavailable */ }
  }, []);

  const setAccent = useCallback((next) => {
    withTransition(() => setAccentState(next));
    try { localStorage.setItem(ACCENT_KEY, next); } catch { /* storage unavailable */ }
  }, []);

  const toggle = useCallback(() => setMode(resolved === "dark" ? "light" : "dark"), [resolved, setMode]);

  const value = useMemo(
    () => ({ mode, resolved, accent, setMode, setAccent, toggle }),
    [mode, resolved, accent, setMode, setAccent, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
