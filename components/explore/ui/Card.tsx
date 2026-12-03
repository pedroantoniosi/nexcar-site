import type { Car } from "@/types/carTypes";
import {
  CalendarDays,
  CarFront,
  Check,
  DoorOpen,
  Fuel,
  Gauge,
  Settings2,
  Snowflake,
  Users,
  X,
} from "lucide-react";

interface CardProps {
  car: Car;
}

export default function Card({ car }: CardProps) {
  const specifications = [
    {
      label: "Transmissão",
      value: car.transmission,
      icon: Settings2,
    },
    {
      label: "Combustível",
      value: car.fuel,
      icon: Fuel,
    },
    {
      label: "Passageiros",
      value: `${car.seats} lugares`,
      icon: Users,
    },
    {
      label: "Portas",
      value: `${car.doors} portas`,
      icon: DoorOpen,
    },
    {
      label: "Quilometragem",
      value: `${car.mileage.toLocaleString("pt-BR")} km`,
      icon: Gauge,
    },
    {
      label: "Ar-condicionado",
      value: car.airConditioning ? "Sim" : "Não",
      icon: Snowflake,
    },
  ];

  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(car.dailyRate);

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-neutral-600 bg-neutral-950">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-neutral-800 p-4">
        <span className="rounded-md bg-(--primary) px-3 py-1 text-xs font-semibold text-black">
          {car.category}
        </span>

        <span
          className={`flex items-center gap-1.5 text-xs font-medium ${
            car.available ? "text-green-500" : "text-red-500"
          }`}
        >
          {car.available ? <Check size={14} /> : <X size={14} />}

          {car.available ? "Disponível" : "Indisponível"}
        </span>
      </div>

      {/* Vehicle information */}
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-neutral-400">{car.brand}</span>

          <h3 className="text-xl font-bold text-white">{car.model}</h3>

          <div className="flex items-center gap-2 text-sm text-neutral-400">
            <span>{car.version}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <CalendarDays size={14} />
              {car.year}
            </span>
          </div>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-2 gap-3 border-y border-neutral-800 py-4">
          {specifications.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={17} className="shrink-0 text-(--primary)" />

              <div className="flex min-w-0 flex-col">
                <span className="text-xs text-neutral-500">{label}</span>

                <span className="truncate text-sm text-neutral-200">
                  {value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="line-clamp-3 text-sm leading-relaxed text-neutral-400">
          {car.description}
        </p>

        {/* Price */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-neutral-800 pt-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-neutral-500">Diária a partir de</span>

            <div className="flex items-baseline gap-1">
              <strong className="text-2xl font-bold text-(--primary)">
                {formattedPrice}
              </strong>

              <span className="text-xs text-neutral-400">/dia</span>
            </div>
          </div>

          <CarFront size={26} className="text-neutral-600" />
        </div>
      </div>
    </article>
  );
}
