import CheckboxGroupWithOther from "@/components/apply/CheckboxGroupWithOther";
import {
  LookingFor,
  lookingFor,
  CheckboxWithOtherField,
} from "@/lib/schemas/formSchema";
import { HandleCheckboxChange } from "../ApplicationForm";

interface LookingForStepProps {
  selectedValues: (LookingFor | string)[];
  onCheckboxChange: HandleCheckboxChange;
  onOtherChange: (
    field: CheckboxWithOtherField,
    predefinedOptions: LookingFor[],
    checked: boolean,
    value?: string
  ) => void;
  error?: string | string[];
}

const PREDEFINED_OPTIONS = lookingFor.options;

export default function LookingForStep({
  selectedValues,
  onCheckboxChange,
  onOtherChange,
  error,
}: LookingForStepProps) {
  const handleOtherChange = (checked: boolean) => {
    onOtherChange("lookingFor", PREDEFINED_OPTIONS, checked);
  };

  const handleOtherInputChange = (value: string) => {
    onOtherChange("lookingFor", PREDEFINED_OPTIONS, true, value);
  };

  const handleCheckboxChange = (value: LookingFor, checked: boolean) => {
    onCheckboxChange({ name: "lookingFor", value, checked });
  };

  return (
    <CheckboxGroupWithOther<LookingFor>
      title="What are you looking for in The Bond?"
      options={PREDEFINED_OPTIONS}
      selectedValues={selectedValues}
      onCheckboxChange={handleCheckboxChange}
      onOtherChange={handleOtherChange}
      onOtherInputChange={handleOtherInputChange}
      error={error}
    />
  );
}
