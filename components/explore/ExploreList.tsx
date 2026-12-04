"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import type { Car } from "@/types/carTypes";
import Card from "./ui/Card";

interface ExploreListProps {
  cars: Car[];
}

export default function ExploreList({ cars }: ExploreListProps) {
  const { visibleItems, sentinelRef, hasMore } = useInfiniteScroll(cars, {
    initialItems: 12,
    itemsPerLoad: 12,
  });

  return (
    <section className="flex flex-col gap-8">
      {/* Grid de veículos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((car) => (
          <div key={car.id}>
            <Card car={car} />
          </div>
        ))}
      </div>

      {/* Elemento observado pelo Intersection Observer */}
      {hasMore && (
        <div ref={sentinelRef} className="h-10 w-full" aria-hidden="true" />
      )}

      {/* Mensagem de finalização */}
      {!hasMore && cars.length > 0 && (
        <p className="text-center text-neutral-500">
          Você chegou ao final dos resultados.
        </p>
      )}

      {/* Nenhum resultado */}
      {cars.length === 0 && (
        <p className="text-center text-neutral-500">
          Nenhum veículo encontrado.
        </p>
      )}
    </section>
  );
}
