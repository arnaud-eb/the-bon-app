import CheckboxGroupWithOther from "@/components/apply/CheckboxGroupWithOther";
import {
  AreaOfInterest,
  areasOfInterest,
  CheckboxWithOtherField,
} from "@/lib/schemas/formSchema";
import { HandleCheckboxChange } from "../ApplicationForm";

interface AreasOfInterestStepProps {
  selectedValues: (AreaOfInterest | string)[];
  onCheckboxChange: HandleCheckboxChange;
  onOtherChange: (
    field: CheckboxWithOtherField,
    predefinedOptions: AreaOfInterest[],
    checked: boolean,
    value?: string
  ) => void;
  error?: string | string[];
}

const PREDEFINED_OPTIONS = areasOfInterest.options;

export default function AreasOfInterestStep({
  selectedValues,
  onCheckboxChange,
  onOtherChange,
  error,
}: AreasOfInterestStepProps) {
  const handleOtherChange = (checked: boolean) => {
    onOtherChange("areasOfInterest", PREDEFINED_OPTIONS, checked);
  };

  const handleOtherInputChange = (value: string) => {
    onOtherChange("areasOfInterest", PREDEFINED_OPTIONS, true, value);
  };

  const handleCheckboxChange = (value: AreaOfInterest, checked: boolean) => {
    onCheckboxChange({ name: "areasOfInterest", value, checked });
  };

  return (
    <CheckboxGroupWithOther<AreaOfInterest>
      title="What are your areas of interest?"
      options={PREDEFINED_OPTIONS}
      selectedValues={selectedValues}
      onCheckboxChange={handleCheckboxChange}
      onOtherChange={handleOtherChange}
      onOtherInputChange={handleOtherInputChange}
      error={error}
    />
  );
}
