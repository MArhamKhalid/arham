"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "main" | "dark" | "custom";

interface ThemeContextType {
  theme: Theme;
  changeTheme: (newTheme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Lazy initializer - direct localStorage se initial value uthao
  // (ye extra re-render bachata hai jo useEffect wale approach mein hota)
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme") as Theme | null;
      return saved || "main";
    }
    return "main";
  });

  const applyTheme = (newTheme: Theme) => {
    if (newTheme === "main") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", newTheme);
    }
  };

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Sirf attribute ko state ke sath sync rakhne ke liye
  // (blink is se nahi hoti - wo already head script se lag chuka hai)
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  return context;
};