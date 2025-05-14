import { RadioGroupField } from "../RadioGroupField";
import { EducationDegree, educationDegree } from "@/lib/schemas/formSchema";
import { RadioChangeHandler } from "../ApplicationForm";

interface EducationStepProps {
  value: EducationDegree;
  handleRadioChange: RadioChangeHandler;
  error?: string;
}

export default function EducationStep({
  value,
  handleRadioChange,
  error,
}: EducationStepProps) {
  return (
    <RadioGroupField
      label="What is your education degree?"
      value={value}
      options={educationDegree.options}
      onChange={(value) =>
        handleRadioChange("educationDegree", value as EducationDegree)
      }
      error={error}
      name="educationDegree"
    />
  );
}
