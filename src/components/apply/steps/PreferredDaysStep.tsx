import { PreferredDay, preferredDays } from "@/lib/schemas/formSchema";
import { Label } from "@/components/ui/Label";
import { CheckboxGroupField } from "../CheckboxGroupField";
import { HandleCheckboxChange } from "../ApplicationForm";

interface PreferredDaysStepProps {
  selectedValues: PreferredDay[];
  onCheckboxChange: HandleCheckboxChange;
  error?: string | string[];
}

export default function PreferredDaysStep({
  selectedValues,
  onCheckboxChange,
  error,
}: PreferredDaysStepProps) {
  const handleCheckboxChange = (value: PreferredDay, checked: boolean) => {
    onCheckboxChange({ name: "preferredDays", value, checked });
  };

  return (
    <div>
      <Label className="font-display italic text-bluepurple text-xl">
        Do you have preferred days to attend The Bond events?
      </Label>
      <div className="mt-2 space-y-2">
        <CheckboxGroupField
          options={preferredDays.options}
          selectedValues={selectedValues}
          onChange={handleCheckboxChange}
          name="preferredDays"
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1">
          {Array.isArray(error) ? error[0] : error}
        </p>
      )}
    </div>
  );
}
