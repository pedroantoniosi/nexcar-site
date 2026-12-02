"use client";

import { Check, ChevronDown, Search } from "lucide-react";
import { useState } from "react";

interface SearchSelectOption {
  value: string;
  label: string;
}

interface SearchSelectProps {
  label: string;
  id: string;
  options?: SearchSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  required?: boolean;
}

export default function SearchSelect({
  label,
  id,
  options = [],
  placeholder = "Selecione uma opção",
  searchPlaceholder = "Pesquisar veículo...",
  required = false,
}: SearchSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SearchSelectOption | null>(null);

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSelect(option: SearchSelectOption) {
    setSelected(option);
    setSearch("");
    setIsOpen(false);
  }

  return (
    <div className="relative flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-white/80">
        {label}
      </label>

      <button
        type="button"
        id={id}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg border-2 border-white/10 bg-[#171717]
         px-4 py-3 text-left text-white/80 outline-none focus:border-(--primary)"
      >
        <span className={selected ? "text-white" : "text-white/40"}>
          {selected?.label || placeholder}
        </span>

        <ChevronDown
          size={18}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-lg border border-white/10 bg-[#171717] shadow-xl">
          <div className="flex items-center gap-2 border-b border-white/10 px-3">
            <Search size={17} className="text-white/40" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/40"
            />
          </div>

          <ul className="max-h-52 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/10"
                  >
                    {option.label}

                    {selected?.value === option.value && (
                      <Check size={16} className="text-(--primary)" />
                    )}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-sm text-white/40">
                Nenhum veículo encontrado.
              </li>
            )}
          </ul>
        </div>
      )}

      <input
        type="hidden"
        name={id}
        value={selected?.value || ""}
        required={required}
      />
    </div>
  );
}
