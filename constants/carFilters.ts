export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterGroup {
  id: string;
  label: string;
  type: "range" | "multiple";
  options?: FilterOption[];
}

export const carFilters: FilterGroup[] = [
  {
    id: "transmission",
    label: "Transmissão",
    type: "multiple",
    options: [
      { label: "Automático", value: "automatic" },
      { label: "Manual", value: "manual" },
    ],
  },
  {
    id: "fuel",
    label: "Combustível",
    type: "multiple",
    options: [
      { label: "Flex", value: "flex" },
      { label: "Gasolina", value: "gasoline" },
      { label: "Diesel", value: "diesel" },
      { label: "Elétrico", value: "electric" },
      { label: "Híbrido", value: "hybrid" },
    ],
  },
  {
    id: "seats",
    label: "Lugares",
    type: "multiple",
    options: [
      { label: "2 lugares", value: "2" },
      { label: "5 lugares", value: "5" },
      { label: "7 lugares", value: "7" },
      { label: "8+ lugares", value: "8+" },
    ],
  },
];
