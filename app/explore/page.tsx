"use client";

import { useEffect, useState } from "react";

import { getCars } from "@/services/carRequisition";
import type { Car } from "@/types/carTypes";

import ExploreFilters from "@/components/explore/ExploreFilters";
import ExploreList from "@/components/explore/ExploreList";

export default function ExplorePage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCars() {
      try {
        setLoading(true);
        setError(null);

        const data = await getCars();
        setCars(data);
      } catch (error) {
        console.error("Erro ao carregar veículos:", error);
        setError("Não foi possível carregar os veículos.");
      } finally {
        setLoading(false);
      }
    }

    fetchCars();
  }, []);

  return (
    <main className="flex flex-col gap-6 p-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-white">Explore veículos</h1>

        <p className="text-sm text-neutral-400">
          Encontre o veículo ideal para sua próxima viagem.
        </p>
      </header>

      <div className="flex flex-col gap-6 lg:flex-row">
        <ExploreFilters onResultsChange={setCars} />

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {loading ? (
            <p className="text-sm text-neutral-400">Carregando veículos...</p>
          ) : error ? (
            <p className="text-sm text-red-500">{error}</p>
          ) : (
            <ExploreList cars={cars} />
          )}
        </div>
      </div>
    </main>
  );
}
