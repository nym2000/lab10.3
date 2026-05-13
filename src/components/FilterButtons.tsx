import React from "react";
import { useFilter } from "../contexts/FilterContext";
import { useTheme } from "../contexts/ThemeContext";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "completed"];

export function FilterButtons() {
  const { filter, setFilter } = useFilter();
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <div className="flex gap-1 mb-4">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-3 py-1 text-xs rounded-md capitalize font-medium transition-colors
            ${
              filter === f
                ? "bg-indigo-500 text-white"
                : isDark
                  ? "text-gray-400 hover:text-white hover:bg-gray-700"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
