import { RadioGroupField } from "../RadioGroupField";
import { Location, location } from "@/lib/schemas/formSchema";
import { RadioChangeHandler } from "../ApplicationForm";

interface LocationStepProps {
  value: Location;
  handleRadioChange: RadioChangeHandler;
  error?: string;
}

export default function LocationStep({
  value,
  handleRadioChange,
  error,
}: LocationStepProps) {
  return (
    <RadioGroupField
      label="Where do you currently live?"
      value={value}
      options={location.options}
      onChange={(value) => handleRadioChange("location", value as Location)}
      error={error}
      name="location"
    />
  );
}
