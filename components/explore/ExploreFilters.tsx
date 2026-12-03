import FormField from "../ui/FormField";
import Button from "./ui/Button";

const label = "text-(--primary) text-sm mb-1 font-semibold";

export default function Filters() {
  return (
    <aside className="p-8 max-w-100 flex flex-col gap-4 border border-neutral-600 rounded-2xl">
      <div className="flex flex-col">
        <h3 className={`${label}`}>Preço por diária</h3>
        <div className="flex gap-4">
          <FormField id="name" placeholder="R$ 50" required />
          <FormField id="name" placeholder="R$ 500" required />
        </div>
      </div>
      <div className="flex flex-col">
        <h3 className={`${label}`}>Transmissão</h3>
        <div className="flex gap-4">
          <Button>Automático</Button>
          <Button>Manual</Button>
        </div>
      </div>
      <div className="flex flex-col">
        <h3 className={`${label}`}>Combustível</h3>
        <div className="flex flex-wrap gap-4">
          <Button>Flex</Button>
          <Button>Gasolina</Button>
          <Button>Diesel</Button>
          <Button>Elétrico</Button>
          <Button>Híbrido</Button>
        </div>
      </div>
      <div className="flex flex-col">
        <h3 className={`${label}`}>Lugares</h3>
        <div className="flex gap-4 ">
          <Button>2 lugares</Button>
          <Button>5 lugares</Button>
          <Button>7 lugares</Button>
          <Button>8+ lugares</Button>
        </div>
      </div>
    </aside>
  );
}

// whitespace-nowrap
