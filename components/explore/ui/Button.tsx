interface ButtonProps {
  children: React.ReactNode;
}

export default function Button({ children }: ButtonProps) {
  return (
    <>
      <button className="cursor-pointer px-2 py-1 border border-neutral-600 rounded-lg bg-neutral-900">
        {children}
      </button>
    </>
  );
}
