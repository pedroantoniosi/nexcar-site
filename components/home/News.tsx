import Card from "../ui/Card";

export default function News() {
  return (
    <section className="w-full bg-neutral-950 px-6 py-16">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 md:h-[65vh]  md:grid-cols-[1.5fr_1fr]">
        {/* Card principal */}
        <div className=" md:row-span-2">
          <Card
            variant="news"
            title="Destaque principal"
            description="Confira as últimas novidades da Nexcar."
            image="/assets/home/news-1.png"
            category="Destaque"
            date="01/12/2026"
            href="/noticias/destaque"
          />
        </div>

        {/* Cards secundários */}
        <div className="grid grid-rows-2 gap-6 md:min-h-0">
          <Card
            variant="news"
            title="Novidades da Nexcar"
            description="Conheça as novidades da nossa plataforma."
            image="/assets/home/news-2.png"
            category="Novidades"
            date="01/12/2026"
            href="/noticias/novidades"
          />

          <Card
            variant="news"
            title="Nossa frota"
            description="Conheça os veículos disponíveis para locação."
            image="/assets/home/news-3.png"
            category="Frota"
            date="01/12/2026"
            href="/noticias/frota"
          />
        </div>
      </div>
    </section>
  );
}
