"use client"

import { createContext, useContext, useEffect, useState } from "react";

// 1. Create the context
const ThemeContext = createContext();

// 2. Provider component — wraps entire app
export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  // On first load → check localStorage
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Custom hook — easy way to USE the context
export function useTheme() {
  return useContext(ThemeContext);
}