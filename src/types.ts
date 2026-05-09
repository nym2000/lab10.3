export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export type Filter = "all" | "active" | "completed";
export type Theme = "light" | "dark";

export interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number, newText: string) => void;
  clearCompleted: () => void;
}

export interface FilterContextType {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}
