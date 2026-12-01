interface ButtonProps {
  children: React.ReactNode;
}

export default function Button({ children }: ButtonProps) {
  return (
    <>
      <button
        type="submit"
        className="cursor-pointer rounded-lg bg-(--primary) px-6 py-3.5 font-bold max-w-55 mx-auto text-black transition-colors hover:bg-(--primary-hover) active:scale-[0.99]"
      >
        {children}
      </button>
    </>
  );
}
