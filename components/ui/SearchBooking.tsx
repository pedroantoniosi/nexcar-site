"use client";

import { Bike, CalendarDays, CarFront, MapPin, Search } from "lucide-react";
import { useState } from "react";

type VehicleType = "car" | "motorcycle";

const categories = {
  car: [
    { value: "all", label: "Todas as categorias" },
    { value: "economy", label: "Econômico" },
    { value: "hatch", label: "Hatch" },
    { value: "sedan", label: "Sedan" },
    { value: "suv", label: "SUV" },
    { value: "pickup", label: "Picape" },
    { value: "executive", label: "Executivo" },
  ],
  motorcycle: [
    { value: "all", label: "Todas as categorias" },
    { value: "scooter", label: "Scooter" },
    { value: "street", label: "Street" },
    { value: "naked", label: "Naked" },
    { value: "trail", label: "Trail" },
    { value: "sport", label: "Esportiva" },
    { value: "touring", label: "Touring" },
  ],
};

export default function SearchBooking() {
  const [vehicleType, setVehicleType] = useState<VehicleType>("car");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const searchData = {
      vehicleType,
      location: formData.get("location"),
      pickupDate: formData.get("pickupDate"),
      returnDate: formData.get("returnDate"),
      category: formData.get("category"),
    };

    console.log("Dados da busca:", searchData);
  }

  return (
    <section className="w-full px-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-2xl border border-white/20
         p-5 shadow-2xl bg-neutral-950/20 backdrop-blur-xl sm:p-7"
      >
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-white">
              Encontre seu veículo
            </h2>

            <p className="text-sm text-white/60">
              Escolha seu veículo e planeje sua próxima viagem.
            </p>
          </div>

          {/* Tipo de veículo */}
          <div className="flex w-full rounded-xl border border-white/15 bg-white/5 p-1 sm:w-fit">
            <button
              type="button"
              onClick={() => setVehicleType("car")}
              aria-pressed={vehicleType === "car"}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none ${
                vehicleType === "car"
                  ? "bg-[#FFFF00] text-black"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <CarFront size={18} />
              Carros
            </button>

            <button
              type="button"
              onClick={() => setVehicleType("motorcycle")}
              aria-pressed={vehicleType === "motorcycle"}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none ${
                vehicleType === "motorcycle"
                  ? "bg-[#FFFF00] text-black"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Bike size={18} />
              Motos
            </button>
          </div>
        </div>

        {/* Campos de pesquisa */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          {/* Localização */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="location"
              className="text-xs font-semibold uppercase tracking-wider text-white/70"
            >
              Local de retirada
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 transition-colors focus-within:border-[#FFFF00]/60">
              <MapPin size={19} className="shrink-0 text(--primary)" />

              <input
                id="location"
                name="location"
                type="text"
                placeholder="Cidade ou endereço"
                required
                className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
              />
            </div>
          </div>

          {/* Retirada */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="pickupDate"
              className="text-xs font-semibold uppercase tracking-wider text-white/70"
            >
              Data de retirada
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 transition-colors focus-within:border-[#FFFF00]/60">
              <CalendarDays size={19} className="shrink-0 text(--primary)" />

              <input
                id="pickupDate"
                name="pickupDate"
                type="datetime-local"
                required
                className="w-full min-w-0 bg-transparent text-sm text-white outline-none [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Devolução */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="returnDate"
              className="text-xs font-semibold uppercase tracking-wider text-white/70"
            >
              Data de devolução
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3 py-3 transition-colors focus-within:border-[#FFFF00]/60">
              <CalendarDays size={19} className="shrink-0 text(--primary)" />

              <input
                id="returnDate"
                name="returnDate"
                type="datetime-local"
                required
                className="w-full min-w-0 bg-transparent text-sm text-white outline-none [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Categoria */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="category"
              className="text-xs font-semibold uppercase tracking-wider text-white/70"
            >
              Categoria
            </label>

            <select
              key={vehicleType}
              id="category"
              name="category"
              className="h-[46px] w-full rounded-xl border border-white/15 bg-[#292929] px-3 text-sm text-white outline-none transition-colors focus:border-[#FFFF00]/60"
            >
              {categories[vehicleType].map((category) => (
                <option
                  key={category.value}
                  value={category.value}
                  className="bg-[#21222D] text-white"
                >
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Botão */}
          <div className="flex flex-col justify-end">
            <button
              type="submit"
              className="flex h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FFFF00] px-6 text-sm font-bold text-black transition-colors hover:bg-[#E6E600]"
            >
              <Search size={18} />
              Buscar
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
