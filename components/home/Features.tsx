import { CarFront, CreditCard, Headset, ShieldCheck } from "lucide-react";
import Card from "../ui/Card";
import Container from "../ui/Container";

export default function Features() {
  return (
    <section className="min-h-[50svh] flex items-center">
      <Container className="grid md:grid-cols-4 gap-4 ">
        <Card
          icon={<CarFront />}
          title="Frota Selecionada"
          description="Encontre veículos de qualidade para cada necessidade, com diferentes modelos e categorias."
        />

        <Card
          icon={<ShieldCheck />}
          title="Segurança e Confiança"
          description="Alugue com tranquilidade, contando com veículos revisados e processos seguros."
        />

        <Card
          icon={<CreditCard />}
          title="Pagamento Facilitado"
          description="Conte com opções de pagamento práticas e transparentes para sua locação."
        />

        <Card
          icon={<Headset />}
          title="Suporte Especializado"
          description="Tenha assistência e atendimento sempre que precisar, durante toda a sua experiência."
        />
      </Container>
    </section>
  );
}
