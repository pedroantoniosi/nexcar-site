import { cars } from "@/data/carsData";
import type { Car } from "@/types/carTypes";
import type { CarFilters } from "@/types/filterTypes";

// Busca todos os veículos ou aplica filtros
export async function getCars(filters?: CarFilters): Promise<Car[]> {
  let result = [...cars];

  if (!filters) return result;

  if (filters.minPrice !== undefined) {
    result = result.filter((car) => car.dailyRate >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    result = result.filter((car) => car.dailyRate <= filters.maxPrice!);
  }

  if (filters.transmission?.length) {
    result = result.filter((car) =>
      filters.transmission!.includes(car.transmission),
    );
  }

  if (filters.fuel?.length) {
    result = result.filter((car) => filters.fuel!.includes(car.fuel));
  }

  if (filters.seats?.length) {
    result = result.filter((car) =>
      filters.seats!.some((seat) => {
        const quantity = Number(seat);

        return quantity === 8 ? car.seats >= 8 : car.seats === quantity;
      }),
    );
  }

  return result;
}

// Busca um veículo específico pelo ID
export async function getCarById(id: number): Promise<Car> {
  const car = cars.find((item) => item.id === id);

  if (!car) {
    throw new Error("Veículo não encontrado.");
  }

  return car;
}
