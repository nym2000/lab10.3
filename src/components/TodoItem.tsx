import React, { useState } from "react";
import type { Todo } from "../types";
import { useTodos } from "../contexts/TodoContext";
import { useTheme } from "../contexts/ThemeContext";

export function TodoItem({ todo }: { todo: Todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const { theme } = useTheme();

  const isDark = theme === "dark";

  function handleEdit() {
    if (editText.trim() && editText.trim() !== todo.text) {
      editTodo(todo.id, editText.trim());
    }
    setIsEditing(false);
  }

  return (
    <li
      className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors
      ${isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="w-4 h-4 accent-indigo-500 cursor-pointer flex-shrink-0"
      />

      {isEditing ? (
        <input
          autoFocus
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          className={`flex-1 text-sm px-2 py-0.5 rounded border outline-none
            ${
              isDark
                ? "bg-gray-700 border-gray-500 text-white"
                : "bg-gray-50 border-gray-300 text-gray-800"
            }`}
        />
      ) : (
        <span
          className={`flex-1 text-sm select-none
          ${
            todo.completed
              ? "line-through " + (isDark ? "text-gray-500" : "text-gray-400")
              : isDark
                ? "text-gray-100"
                : "text-gray-700"
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-1 flex-shrink-0">
        <button
          onClick={() => setIsEditing(true)}
          title="Edit"
          className={`text-xs px-2 py-1 rounded transition-colors
            ${isDark ? "text-gray-400 hover:text-indigo-300" : "text-gray-400 hover:text-indigo-500"}`}
        >
          ✏️
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          title="Delete"
          className={`text-xs px-2 py-1 rounded transition-colors
            ${isDark ? "text-gray-400 hover:text-red-400" : "text-gray-400 hover:text-red-500"}`}
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
