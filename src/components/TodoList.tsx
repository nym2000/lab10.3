import React from "react";
import { useTodos } from "../contexts/TodoContext";
import { useFilter } from "../contexts/FilterContext";
import { useTheme } from "../contexts/ThemeContext";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const { todos, clearCompleted } = useTodos();
  const { filter } = useFilter();
  const { theme } = useTheme();

  const isDark = theme === "dark";

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  if (todos.length === 0) {
    return (
      <p
        className={`text-center text-sm py-8 ${isDark ? "text-gray-500" : "text-gray-400"}`}
      >
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <div>
      <ul className="list-none p-0 m-0">
        {filteredTodos.length === 0 ? (
          <p
            className={`text-center text-sm py-6 ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            No {filter} todos.
          </p>
        ) : (
          filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </ul>

      {/* Footer */}
      <div
        className={`flex justify-between items-center mt-4 pt-3 border-t text-xs
        ${isDark ? "border-gray-700 text-gray-400" : "border-gray-200 text-gray-500"}`}
      >
        <span>
          {activeCount} item{activeCount !== 1 ? "s" : ""} left
        </span>
        {hasCompleted && (
          <button
            onClick={clearCompleted}
            className="hover:text-red-500 transition-colors"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
