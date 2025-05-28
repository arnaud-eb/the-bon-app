import { Label } from "@/components/ui/Label";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { CheckboxGroupField } from "./CheckboxGroupField";

interface CheckboxGroupWithOtherProps<T extends string> {
  title: string;
  options: T[];
  selectedValues: (T | string)[];
  onCheckboxChange: (value: T, checked: boolean) => void;
  onOtherChange: (checked: boolean) => void;
  onOtherInputChange: (value: string) => void;
  error?: string | string[];
}

export default function CheckboxGroupWithOther<T extends string>({
  title,
  options,
  selectedValues,
  onCheckboxChange,
  onOtherChange,
  onOtherInputChange,
  error,
}: CheckboxGroupWithOtherProps<T>) {
  const hasOther = selectedValues.some(
    (value) => !options.includes(value as T)
  );
  const otherValue =
    selectedValues.find((value) => !options.includes(value as T)) || "";

  return (
    <div>
      <Label className="font-display italic text-bluepurple text-xl">
        {title}
      </Label>
      <div className="mt-2 space-y-2">
        <CheckboxGroupField
          options={options}
          selectedValues={selectedValues}
          onChange={onCheckboxChange}
          name={title}
        />
        <div className="flex items-center space-x-2">
          <Checkbox
            id="other"
            checked={hasOther}
            onCheckedChange={(checked) => onOtherChange(checked as boolean)}
            className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
          />
          <Label
            htmlFor="other"
            className="ml-2 font-flex font-light text-bluepurple/90 cursor-pointer"
          >
            Other
          </Label>
        </div>
        {hasOther && (
          <Input
            type="text"
            placeholder="Please specify"
            value={otherValue}
            onChange={(e) => onOtherInputChange(e.target.value)}
            className="mt-2 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
          />
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1">
          {Array.isArray(error) ? error[0] : error}
        </p>
      )}
    </div>
  );
}
