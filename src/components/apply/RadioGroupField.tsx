import { Label } from "@/components/ui/Label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";

interface RadioGroupFieldProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  error?: string;
  name: string;
}

export function RadioGroupField({
  label,
  value,
  options,
  onChange,
  error,
  name,
}: RadioGroupFieldProps) {
  return (
    <div>
      <Label className="font-display italic text-bluepurple text-xl">
        {label}
      </Label>
      <RadioGroup
        value={value}
        onValueChange={onChange}
        className="mt-2 space-y-2"
      >
        {options.map((option) => (
          <div key={option} className="flex items-center">
            <RadioGroupItem
              value={option}
              id={`${name}-${option}`}
              className="text-bluepurple focus:ring-bluepurple"
            />
            <Label
              htmlFor={`${name}-${option}`}
              className="ml-2 font-flex font-light text-bluepurple/90 cursor-pointer"
            >
              {option}
            </Label>
          </div>
        ))}
      </RadioGroup>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
