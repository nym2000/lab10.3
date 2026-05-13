import React, { useState } from "react";
import { useTodos } from "../contexts/TodoContext";
import { useTheme } from "../contexts/ThemeContext";

export function TodoInput() {
  const [text, setText] = useState("");
  const { addTodo } = useTodos();
  const { theme } = useTheme();

  const isDark = theme === "dark";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text.trim());
      setText("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
        className={`flex-1 px-4 py-2 rounded-lg border text-sm outline-none transition-colors
          ${
            isDark
              ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-indigo-400"
              : "bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:border-indigo-500"
          }`}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors"
      >
        Add
      </button>
    </form>
  );
}
