export default function Header() {
  return (
    <>
      <div className="mb-8 flex flex-col gap-2">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-(--primary)">
          Fale conosco
        </span>

        <h2 className="text-3xl font-bold text-white">Como podemos ajudar?</h2>

        <p className="text-sm leading-relaxed text-white/60">
          Tem dúvidas sobre nossos veículos ou deseja fazer uma reserva? Envie
          sua mensagem.
        </p>
      </div>
    </>
  );
}
