import Card from "../ui/Card";
import Container from "../ui/Container";

export default function News() {
  return (
    <section className="w-full px-6 py-16">
      <Container className="grid md:grid-cols-2 gap-4 md:grid-rows-[700px]">
        {/* Card principal */}
        <div className="w-full h-full min-h-0">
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
        <div className="flex w-full h-full min-h-0 flex-col gap-6">
          <div className="min-h-0 flex-1">
            <Card
              variant="news"
              title="Novidades da Nexcar"
              description="Conheça as novidades da nossa plataforma."
              image="/assets/home/news-2.png"
              category="Novidades"
              date="01/12/2026"
              href="/noticias/novidades"
            />
          </div>

          <div className="min-h-0 flex-1">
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
      </Container>
    </section>
  );
}
