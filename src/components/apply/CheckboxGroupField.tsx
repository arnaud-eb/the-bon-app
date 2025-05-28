import { Checkbox } from "@/components/ui/Checkbox";
import { Label } from "@/components/ui/Label";

interface CheckboxGroupFieldProps<T extends string> {
  options: T[];
  selectedValues: (T | string)[];
  onChange: (value: T, checked: boolean) => void;
  name: string;
}

export function CheckboxGroupField<T extends string>({
  options,
  selectedValues,
  onChange,
  name,
}: CheckboxGroupFieldProps<T>) {
  return (
    <>
      {options.map((option) => (
        <div key={option} className="flex items-center space-x-2">
          <Checkbox
            id={`${name}-${option}`}
            checked={selectedValues.includes(option)}
            onCheckedChange={(checked) => onChange(option, checked as boolean)}
            className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
          />
          <Label
            htmlFor={`${name}-${option}`}
            className="ml-2 font-flex font-light text-bluepurple/90 cursor-pointer"
          >
            {option}
          </Label>
        </div>
      ))}
    </>
  );
}
