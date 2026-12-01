import FormField from "@/components/ui/FormField";
import Button from "../ui/Button";
import SearchSelect from "../ui/SearchSelect";

const carOptions = [
  { value: "bmw-x1", label: "BMW X1" },
  { value: "corolla-cross", label: "Corolla Cross" },
  { value: "honda-civic", label: "Honda Civic" },
];

export default function ContactForm() {
  return (
    <section className="bg-neutral-800/50 w-full max-w-[40rem]">
      <div className="w-full rounded-2xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl ">
        <form className="flex flex-col gap-5">
          <FormField
            label="Nome completo"
            id="name"
            placeholder="Seu nome"
            required
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              label="E-mail"
              id="email"
              type="email"
              placeholder="seu@email.com"
              required
            />

            <FormField
              label="Telefone"
              id="phone"
              type="tel"
              placeholder="(00) 00000-0000"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="subject"
              className="text-sm font-medium text-white/80"
            >
              Assunto
            </label>

            <SearchSelect
              label="Veículo desejado"
              id="vehicle"
              options={carOptions}
              placeholder="Selecione um veículo"
              searchPlaceholder="Digite o nome do carro..."
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-white/80"
            >
              Mensagem
            </label>

            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Escreva sua mensagem..."
              required
              className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3
               text-white outline-none placeholder:text-white/30 focus:border-(--primary) focus:ring-1 focus:ring-(--primary)"
            />
          </div>

          <Button>Enviar Mensagem</Button>
        </form>
      </div>
    </section>
  );
}
