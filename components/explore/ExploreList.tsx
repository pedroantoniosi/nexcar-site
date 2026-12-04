import Card from "@/components/explore/ui/Card";
import type { Car } from "@/types/carTypes";

interface ExploreListProps {
  cars: Car[];
}

export default function ExploreList({ cars }: ExploreListProps) {
  return (
    <section className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cars.length > 0 ? (
        cars.map((car) => <Card key={car.id} car={car} />)
      ) : (
        <p className="col-span-full py-8 text-center text-sm text-neutral-400">
          Nenhum veículo encontrado.
        </p>
      )}
    </section>
  );
}
