import { useState } from "react";
import { RadioGroupField } from "../RadioGroupField";
import { RadioChangeHandler } from "../ApplicationForm";
import FormInput from "../../ui/FormInput";

const SOURCES = ["Instagram", "Facebook", "Google", "Word of mouth", "Other"];
const OTHER_PLACEHOLDER = "Please specify";

interface HearAboutUsStepProps {
  value: string;
  onChange: RadioChangeHandler;
  error?: string;
}

export default function HearAboutUsStep({
  value,
  onChange,
  error,
}: HearAboutUsStepProps) {
  const [showOtherInput, setShowOtherInput] = useState(
    !SOURCES.includes(value)
  );

  const handleRadioChange = (newValue: string) => {
    if (newValue === "Other") {
      setShowOtherInput(true);
      onChange("hearAboutUs", "");
    } else {
      setShowOtherInput(false);
      onChange("hearAboutUs", newValue);
    }
  };

  return (
    <div>
      <RadioGroupField
        label="How did you hear about The Bond?"
        value={SOURCES.includes(value) ? value : "Other"}
        options={SOURCES}
        onChange={handleRadioChange}
        name="hearAboutUs"
      />
      {showOtherInput && (
        <FormInput
          type="text"
          name="hearAboutUs"
          label={OTHER_PLACEHOLDER}
          value={value}
          handleChange={(e) => onChange("hearAboutUs", e.target.value)}
          placeholder={OTHER_PLACEHOLDER}
          error={error}
          className="mt-4"
          labelClassName="sr-only"
        />
      )}
    </div>
  );
}
