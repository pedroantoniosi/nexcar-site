"use client";

import { useState } from "react";

export interface CarFilters {
  minPrice: number;
  maxPrice: number;
  transmission: string[];
  fuel: string[];
  seats: string[];
}

const initialFilters: CarFilters = {
  minPrice: 50,
  maxPrice: 1000,
  transmission: [],
  fuel: [],
  seats: [],
};

export default function useCarFilters() {
  const [filters, setFilters] = useState<CarFilters>(initialFilters);

  // Atualiza um campo específico
  function updateFilter<K extends keyof CarFilters>(
    key: K,
    value: CarFilters[K],
  ) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  // Seleciona ou desmarca uma opção
  function toggleOption(key: "transmission" | "fuel" | "seats", value: string) {
    setFilters((prev) => {
      const currentValues = prev[key];

      const updatedValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...prev,
        [key]: updatedValues,
      };
    });
  }

  // Limpa todos os filtros
  function clearFilters() {
    setFilters({ ...initialFilters });
  }

  return {
    filters,
    updateFilter,
    toggleOption,
    clearFilters,
  };
}
