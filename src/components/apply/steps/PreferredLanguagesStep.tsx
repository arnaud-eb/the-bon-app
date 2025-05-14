import CheckboxGroupWithOther from "@/components/apply/CheckboxGroupWithOther";
import {
  PreferredLanguage,
  preferredLanguages,
  CheckboxWithOtherField,
} from "@/lib/schemas/formSchema";
import { HandleCheckboxChange } from "../ApplicationForm";

interface PreferredLanguagesStepProps {
  selectedValues: (PreferredLanguage | string)[];
  onCheckboxChange: HandleCheckboxChange;
  onOtherChange: (
    field: CheckboxWithOtherField,
    predefinedOptions: PreferredLanguage[],
    checked: boolean,
    value?: string
  ) => void;
  error?: string | string[];
}

const PREDEFINED_OPTIONS = preferredLanguages.options;

export default function PreferredLanguagesStep({
  selectedValues,
  onCheckboxChange,
  onOtherChange,
  error,
}: PreferredLanguagesStepProps) {
  const handleOtherChange = (checked: boolean) => {
    onOtherChange("preferredLanguages", PREDEFINED_OPTIONS, checked);
  };

  const handleOtherInputChange = (value: string) => {
    onOtherChange("preferredLanguages", PREDEFINED_OPTIONS, true, value);
  };

  const handleCheckboxChange = (value: PreferredLanguage, checked: boolean) => {
    onCheckboxChange({ name: "preferredLanguages", value, checked });
  };

  return (
    <CheckboxGroupWithOther<PreferredLanguage>
      title="What are your preferred languages for communication?"
      options={PREDEFINED_OPTIONS}
      selectedValues={selectedValues}
      onCheckboxChange={handleCheckboxChange}
      onOtherChange={handleOtherChange}
      onOtherInputChange={handleOtherInputChange}
      error={error}
    />
  );
}
