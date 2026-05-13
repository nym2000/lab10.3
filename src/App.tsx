import React from "react";
import { useTheme } from "./contexts/ThemeContext";
import { AppProviders } from "./contexts/AppProviders";
import { TodoInput } from "./components/TodoInput";
import { TodoList } from "./components/TodoList";
import { FilterButtons } from "./components/FilterButtons";
import { ThemeToggleButton } from "./components/ThemeToggleButton";

function AppContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${isDark ? "bg-gray-900" : "bg-gray-100"}`}
    >
      <div className="max-w-md mx-auto pt-16 px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-800"}`}
          >
            ToDo App (Context API)
          </h1>
          <ThemeToggleButton />
        </div>

        {/* Card */}
        <div
          className={`rounded-xl p-6 shadow-sm ${isDark ? "bg-gray-850 border border-gray-700" : "bg-white border border-gray-200"}`}
        >
          <TodoInput />
          <FilterButtons />
          <TodoList />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}
