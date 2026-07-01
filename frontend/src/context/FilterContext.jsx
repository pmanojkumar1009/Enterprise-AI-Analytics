import { createContext, useContext, useState } from "react";

const FilterContext = createContext();

export function FilterProvider({ children }) {
  // Applied Filters
  const [state, setState] = useState("All");
  const [category, setCategory] = useState("All");
  const [dateRange, setDateRange] = useState("All Time");

  // Temporary Filters
  const [selectedState, setSelectedState] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDateRange, setSelectedDateRange] = useState("All Time");

  function applyFilters() {
    setState(selectedState);
    setCategory(selectedCategory);
    setDateRange(selectedDateRange);
  }

  function resetFilters() {
    setSelectedState("All");
    setSelectedCategory("All");
    setSelectedDateRange("All Time");

    setState("All");
    setCategory("All");
    setDateRange("All Time");
  }

  return (
    <FilterContext.Provider
      value={{
        state,
        category,
        dateRange,
        
        setState,
        setCategory,
        setDateRange,

        selectedState,
        selectedCategory,
        selectedDateRange,

        setSelectedState,
        setSelectedCategory,
        setSelectedDateRange,

        applyFilters,
        resetFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  return useContext(FilterContext);
}