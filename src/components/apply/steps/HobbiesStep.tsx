"use client";

import { useState } from "react";
import { RadioGroupField } from "@/components/apply/RadioGroupField";
import FormInput from "../../ui/FormInput";
import { HandleChange } from "../ApplicationForm";

const HOBBIES_PLACEHOLDER = "Tell us about your hobbies and skills";

interface HobbiesStepProps {
  value: string;
  onChange: HandleChange;
  error?: string;
}

export default function HobbiesStep({
  value,
  onChange,
  error,
}: HobbiesStepProps) {
  const [hasHobbies, setHasHobbies] = useState(false);

  const handleStatusChange = (newValue: string) => {
    const newHasHobbies = newValue === "Yes";
    setHasHobbies(newHasHobbies);
    if (!newHasHobbies) {
      onChange({
        target: { name: "hobbiesOrSkills", value: "" },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div>
      <RadioGroupField
        label="Do you have any hobbies or skills you'd like to share or teach others in the community?"
        value={hasHobbies ? "Yes" : "No"}
        options={["Yes", "No"]}
        onChange={handleStatusChange}
        name="hasHobbies"
      />
      {hasHobbies && (
        <FormInput
          type="text"
          name="hobbiesOrSkills"
          label={HOBBIES_PLACEHOLDER}
          value={value}
          handleChange={onChange}
          placeholder={HOBBIES_PLACEHOLDER}
          error={error}
          className="mt-4"
          labelClassName="sr-only"
        />
      )}
    </div>
  );
}
