import { useCallback, useEffect, useState } from "react";

const THEME_COLORS = { dark: "#0e0d0c", light: "#f4f1ea" };

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

// The initial value comes from the inline script in public/index.html,
// so React and the pre-paint theme always agree.
export default function useTheme() {
  const [theme, setThemeState] = useState(currentTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  const setTheme = useCallback((next) => {
    setThemeState(next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage unavailable: theme still applies for this visit */
    }
  }, []);

  return { theme, setTheme };
}
