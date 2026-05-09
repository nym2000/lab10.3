import React, { createContext, useContext, useState, useMemo } from "react";
import type { Filter, FilterContextType } from "../types";

const FilterContext = createContext<FilterContextType>({
  filter: "all",
  setFilter: () => console.warn("no FilterProvider"),
});

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");

  const value = useMemo(() => ({ filter, setFilter }), [filter]);

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export function useFilter() {
  return useContext(FilterContext);
}
