import type { Car } from "@/types/carTypes";
import type { CarFilters } from "@/types/filterTypes";

interface CarsResponse {
  success: boolean;
  total: number;
  data: Car[];
}

interface CarResponse {
  success: boolean;
  data: Car;
}

const API_URL = "/api/cars";

// Busca todos os veículos ou aplica filtros
export async function getCars(filters?: CarFilters): Promise<Car[]> {
  const params = new URLSearchParams();

  if (filters) {
    if (filters.minPrice !== undefined) {
      params.set("minPrice", String(filters.minPrice));
    }

    if (filters.maxPrice !== undefined) {
      params.set("maxPrice", String(filters.maxPrice));
    }

    filters.transmission?.forEach((value) =>
      params.append("transmission", value),
    );

    filters.fuel?.forEach((value) => params.append("fuel", value));

    filters.seats?.forEach((value) => params.append("seats", String(value)));
  }

  const query = params.toString();
  const url = query ? `${API_URL}?${query}` : API_URL;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Não foi possível buscar os veículos.");
  }

  const result: CarsResponse = await response.json();

  if (!result.success) {
    throw new Error("Não foi possível carregar os veículos.");
  }

  return result.data;
}

// Busca um veículo específico pelo ID
export async function getCarById(id: number): Promise<Car> {
  const response = await fetch(`${API_URL}/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Não foi possível buscar o veículo.");
  }

  const result: CarResponse = await response.json();

  if (!result.success) {
    throw new Error("Não foi possível carregar o veículo.");
  }

  return result.data;
}
