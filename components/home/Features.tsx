import { CalendarCheck, CarFront, Headset, ShieldCheck } from "lucide-react";

import Card from "../ui/Card";
import Container from "../ui/Container";

const features = [
  {
    icon: <CarFront />,
    title: "Frota diversificada",
    description:
      "Carros e SUVs para atender diferentes necessidades e estilos de viagem.",
  },
  {
    icon: <CalendarCheck />,
    title: "Reserva simplificada",
    description:
      "Encontre seu veículo ideal e faça sua reserva de forma rápida e prática.",
  },
  {
    icon: <ShieldCheck />,
    title: "Segurança e confiança",
    description:
      "Veículos revisados e preparados para proporcionar tranquilidade em cada viagem.",
  },
  {
    icon: <Headset />,
    title: "Suporte especializado",
    description:
      "Atendimento dedicado para ajudar você em todas as etapas da locação.",
  },
];

export default function Features() {
  return (
    <section>
      <Container className="grid gap-4 md:grid-cols-4">
        {features.map((feature) => (
          <Card
            key={feature.title}
            icon={feature.icon}
            variant="feature"
            title={feature.title}
            description={feature.description}
          />
        ))}
      </Container>
    </section>
  );
}
