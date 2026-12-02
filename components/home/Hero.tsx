import SearchBooking from "@/components/ui/SearchBooking";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-svh flex-col items-center justify-end 
    bg-[url('/assets/home/banner.webp')] bg-cover bg-center px-4 pb-10"
    >
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/40 to-black/80" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <h1 className="max-w-2xl text-4xl font-bold text-white md:text-6xl">
          Sua próxima viagem começa aqui.
        </h1>

        <p className="mt-4 max-w-xl text-white/70 md:text-lg">
          Encontre o veículo ideal para cada destino. Alugue carros e motos com
          praticidade.
        </p>
      </div>

      <div className="relative z-10 w-full">
        <SearchBooking />
      </div>
    </section>
  );
}
