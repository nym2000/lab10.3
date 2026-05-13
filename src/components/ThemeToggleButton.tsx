import React from "react";
import { useTheme } from "../contexts/ThemeContext";

export function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      title="Toggle theme"
      className="text-lg p-1 rounded transition-transform hover:scale-110"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
