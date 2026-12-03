import { cars } from "@/data/carsData";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    // Price filters
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    // Multiple filters
    const transmission = searchParams.getAll("transmission");
    const fuel = searchParams.getAll("fuel");
    const seats = searchParams.getAll("seats");

    // Filter vehicles
    const filteredCars = cars.filter((car) => {
      const matchesMinPrice =
        minPrice === null || car.dailyRate >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === null || car.dailyRate <= Number(maxPrice);

      const matchesTransmission =
        transmission.length === 0 ||
        transmission.some(
          (value) => value.toLowerCase() === car.transmission.toLowerCase(),
        );

      const matchesFuel =
        fuel.length === 0 ||
        fuel.some((value) => value.toLowerCase() === car.fuel.toLowerCase());

      const matchesSeats =
        seats.length === 0 ||
        seats.some((value) => {
          if (value === "8+") return car.seats >= 8;

          return car.seats === Number(value);
        });

      return (
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesTransmission &&
        matchesFuel &&
        matchesSeats
      );
    });

    return NextResponse.json({
      success: true,
      total: filteredCars.length,
      data: filteredCars,
    });
  } catch (error) {
    console.error("Error fetching cars:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Não foi possível buscar os veículos.",
      },
      { status: 500 },
    );
  }
}
