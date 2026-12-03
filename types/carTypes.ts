export type CarCategory = "Hatch" | "Sedan" | "SUV" | "Pickup" | "Premium";

export type CarTransmission = "Manual" | "Automatic";

export type CarFuel = "Flex" | "Gasoline" | "Diesel" | "Hybrid" | "Electric";

export interface Car {
  id: number;
  brand: string;
  model: string;
  version: string;
  category: CarCategory;
  year: number;
  transmission: CarTransmission;
  fuel: CarFuel;
  seats: number;
  doors: number;
  airConditioning: boolean;
  dailyRate: number;
  available: boolean;
  mileage: number;
  description: string;
}
