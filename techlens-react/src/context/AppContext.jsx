import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("techlens_theme") !== "light";
    } catch {
      return true;
    }
  });
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem("techlens_theme", darkMode ? "dark" : "light");
    } catch {
      /* storage unavailable - ignore */
    }
  }, [darkMode]);

  const toggleTheme = useCallback(() => setDarkMode((prev) => !prev), []);

  const addRecentlyViewed = useCallback((device) => {
    setRecentlyViewed((prev) =>
      [device, ...prev.filter((item) => item.id !== device.id)].slice(0, 5)
    );
  }, []);

  const value = useMemo(
    () => ({ darkMode, toggleTheme, recentlyViewed, addRecentlyViewed }),
    [darkMode, toggleTheme, recentlyViewed, addRecentlyViewed]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}