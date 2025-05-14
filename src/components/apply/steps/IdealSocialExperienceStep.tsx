import { RadioGroupField } from "../RadioGroupField";
import {
  IdealSocialExperience,
  idealSocialExperience,
} from "@/lib/schemas/formSchema";
import { RadioChangeHandler } from "../ApplicationForm";

interface IdealSocialExperienceStepProps {
  value: IdealSocialExperience;
  handleRadioChange: RadioChangeHandler;
  error?: string;
}

export default function IdealSocialExperienceStep({
  value,
  handleRadioChange,
  error,
}: IdealSocialExperienceStepProps) {
  return (
    <RadioGroupField
      label="How would you describe your ideal social experience?"
      value={value}
      options={idealSocialExperience.options}
      onChange={(value) =>
        handleRadioChange(
          "idealSocialExperience",
          value as IdealSocialExperience
        )
      }
      error={error}
      name="idealSocialExperience"
    />
  );
}
