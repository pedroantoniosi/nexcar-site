"use client";

import { useState } from "react";

import Button from "@/components/explore/ui/Button";
import { getCars } from "@/services/carRequisition";
import type { Car } from "@/types/carTypes";
import type { CarFilters } from "@/types/filterTypes";

interface ExploreFiltersProps {
  onResultsChange: (cars: Car[]) => void;
}

type Transmission = NonNullable<CarFilters["transmission"]>[number];
type Fuel = NonNullable<CarFilters["fuel"]>[number];
type Seats = NonNullable<CarFilters["seats"]>[number];

const transmissionOptions: Transmission[] = ["Automático", "Manual"];

const fuelOptions: Fuel[] = [
  "Flex",
  "Gasolina",
  "Diesel",
  "Elétrico",
  "Híbrido",
];

const seatsOptions: Seats[] = ["2", "5", "7", "8"];

const labelStyles = "text-sm font-semibold text-(--primary)";

const inputStyles =
  "w-full min-w-0 rounded-lg border border-neutral-600 bg-neutral-900 px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-(--primary)";

const applyButtonStyles =
  "w-full rounded-lg border border-(--primary) bg-(--primary) px-4 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50";

export default function ExploreFilters({
  onResultsChange,
}: ExploreFiltersProps) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [transmission, setTransmission] = useState<Transmission[]>([]);
  const [fuel, setFuel] = useState<Fuel[]>([]);
  const [seats, setSeats] = useState<Seats[]>([]);

  const [loading, setLoading] = useState(false);

  function toggleFilter<T>(
    value: T,
    current: T[],
    setter: (values: T[]) => void,
  ) {
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    setter(updated);
  }

  async function handleApplyFilters() {
    try {
      setLoading(true);

      const filters: CarFilters = {
        ...(minPrice.trim() !== "" && {
          minPrice: Number(minPrice),
        }),
        ...(maxPrice.trim() !== "" && {
          maxPrice: Number(maxPrice),
        }),
        transmission,
        fuel,
        seats,
      };

      const cars = await getCars(filters);

      onResultsChange(cars);
    } catch (error) {
      console.error("Erro ao aplicar filtros:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleClearFilters() {
    setMinPrice("");
    setMaxPrice("");
    setTransmission([]);
    setFuel([]);
    setSeats([]);

    try {
      setLoading(true);

      const cars = await getCars();

      onResultsChange(cars);
    } catch (error) {
      console.error("Erro ao limpar filtros:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="flex h-fit w-full max-w-100 flex-col gap-5 rounded-2xl border border-neutral-600 bg-neutral-950 p-6">
      {/* Preço por diária */}
      <div className="flex flex-col gap-2">
        <h3 className={labelStyles}>Preço por diária</h3>

        <div className="flex gap-3">
          <input
            id="minPrice"
            type="number"
            min="0"
            placeholder="Mínimo"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            className={inputStyles}
          />

          <input
            id="maxPrice"
            type="number"
            min="0"
            placeholder="Máximo"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            className={inputStyles}
          />
        </div>
      </div>

      {/* Transmissão */}
      <div className="flex flex-col gap-2">
        <h3 className={labelStyles}>Transmissão</h3>

        <div className="flex flex-wrap gap-2">
          {transmissionOptions.map((value) => (
            <Button
              key={value}
              selected={transmission.includes(value)}
              onClick={() => toggleFilter(value, transmission, setTransmission)}
            >
              {value}
            </Button>
          ))}
        </div>
      </div>

      {/* Combustível */}
      <div className="flex flex-col gap-2">
        <h3 className={labelStyles}>Combustível</h3>

        <div className="flex flex-wrap gap-2">
          {fuelOptions.map((value) => (
            <Button
              key={value}
              selected={fuel.includes(value)}
              onClick={() => toggleFilter(value, fuel, setFuel)}
            >
              {value}
            </Button>
          ))}
        </div>
      </div>

      {/* Lugares */}
      <div className="flex flex-col gap-2">
        <h3 className={labelStyles}>Lugares</h3>

        <div className="flex flex-wrap gap-2">
          {seatsOptions.map((value) => (
            <Button
              key={value}
              selected={seats.includes(value)}
              onClick={() => toggleFilter(value, seats, setSeats)}
            >
              {value === "8" ? "8+ lugares" : `${value} lugares`}
            </Button>
          ))}
        </div>
      </div>

      {/* Ações */}
      <div className="flex flex-col gap-3 border-t border-neutral-800 pt-4">
        <button
          type="button"
          onClick={handleApplyFilters}
          disabled={loading}
          className={applyButtonStyles}
        >
          {loading ? "Aplicando..." : "Aplicar filtros"}
        </button>

        <button
          type="button"
          onClick={handleClearFilters}
          disabled={loading}
          className="text-sm text-neutral-400 transition-colors hover:text-(--primary) disabled:opacity-50"
        >
          Limpar filtros
        </button>
      </div>
    </aside>
  );
}
