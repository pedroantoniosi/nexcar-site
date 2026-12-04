import { cars } from "@/data/carsData";
import type { Car } from "@/types/carTypes";
import type { CarFilters } from "@/types/filterTypes";

// Valida os filtros recebidos
function validateFilters(filters: CarFilters): CarFilters {
  const { minPrice, maxPrice, transmission, fuel, seats } = filters;

  // Validação de preços
  if (minPrice !== undefined && (!Number.isFinite(minPrice) || minPrice < 0)) {
    throw new Error("Preço mínimo inválido.");
  }

  if (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0)) {
    throw new Error("Preço máximo inválido.");
  }

  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    throw new Error("O preço mínimo não pode ser maior que o preço máximo.");
  }

  // Validação de transmissão
  if (
    transmission !== undefined &&
    (!Array.isArray(transmission) ||
      !transmission.every((value) => typeof value === "string"))
  ) {
    throw new Error("Filtro de transmissão inválido.");
  }

  // Validação de combustível
  if (
    fuel !== undefined &&
    (!Array.isArray(fuel) || !fuel.every((value) => typeof value === "string"))
  ) {
    throw new Error("Filtro de combustível inválido.");
  }

  // Validação de passageiros
  if (
    seats !== undefined &&
    (!Array.isArray(seats) ||
      !seats.every((value) => {
        const quantity = Number(value);

        return Number.isInteger(quantity) && quantity > 0;
      }))
  ) {
    throw new Error("Filtro de passageiros inválido.");
  }

  return filters;
}

// Filtra veículos pelo preço mínimo
function filterByMinPrice(cars: Car[], minPrice?: number): Car[] {
  if (minPrice === undefined) return cars;

  return cars.filter((car) => car.dailyRate >= minPrice);
}

// Filtra veículos pelo preço máximo
function filterByMaxPrice(cars: Car[], maxPrice?: number): Car[] {
  if (maxPrice === undefined) return cars;

  return cars.filter((car) => car.dailyRate <= maxPrice);
}

// Filtra veículos pela transmissão
function filterByTransmission(
  cars: Car[],
  transmission?: NonNullable<CarFilters["transmission"]>,
): Car[] {
  if (!transmission?.length) return cars;

  return cars.filter((car) => transmission.includes(car.transmission));
}

// Filtra veículos pelo combustível
function filterByFuel(
  cars: Car[],
  fuel?: NonNullable<CarFilters["fuel"]>,
): Car[] {
  if (!fuel?.length) return cars;

  return cars.filter((car) => fuel.includes(car.fuel));
}

// Filtra veículos pela quantidade de passageiros
function filterBySeats(
  cars: Car[],
  seats?: NonNullable<CarFilters["seats"]>,
): Car[] {
  if (!seats?.length) return cars;

  const quantities = seats.map(Number);

  return cars.filter((car) =>
    quantities.some((quantity) =>
      quantity === 8 ? car.seats >= 8 : car.seats === quantity,
    ),
  );
}

// Busca todos os veículos ou aplica os filtros informados
export async function getCars(filters?: CarFilters): Promise<Car[]> {
  if (!filters) return [...cars];

  const validatedFilters = validateFilters(filters);

  let result = [...cars];

  result = filterByMinPrice(result, validatedFilters.minPrice);
  result = filterByMaxPrice(result, validatedFilters.maxPrice);
  result = filterByTransmission(result, validatedFilters.transmission);
  result = filterByFuel(result, validatedFilters.fuel);
  result = filterBySeats(result, validatedFilters.seats);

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
