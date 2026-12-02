interface FormSelectOption {
  value: string;
  label: string;
}

interface FormSelectProps {
  label: string;
  id: string;
  options?: FormSelectOption[];
  placeholder?: string;
  required?: boolean;
}

export default function FormSelect({
  label,
  id,
  options = [],
  placeholder = "Selecione uma opção",
  required = false,
}: FormSelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-white/80">
        {label}
      </label>

      <select
        id={id}
        name={id}
        defaultValue=""
        required={required}
        className="w-full rounded-lg border-2 border-white/10 bg-[#171717] px-4 py-3
         text-white/80 outline-none focus:border-(--primary) focus:ring-1 focus:ring-(--primary)"
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
