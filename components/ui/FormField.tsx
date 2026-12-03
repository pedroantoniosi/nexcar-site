interface FormFieldProps {
  label?: string;
  id: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  required?: boolean;
}

export default function FormField({
  label,
  id,
  type = "text",
  placeholder,
  required = false,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-white/80">
        {label}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-white/10 bg-white/3 px-4 py-3
         text-white outline-none placeholder:text-white/30 focus:border-(--primary) focus:ring-1 focus:ring-(--primary)"
      />
    </div>
  );
}
