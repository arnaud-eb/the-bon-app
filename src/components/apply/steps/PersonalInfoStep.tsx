import FormInput from "@/components/apply/FormInput";
import { FormData, HandleChange } from "@/components/apply/ApplicationForm";

interface PersonalInfoStepProps {
  formData: FormData;
  handleChange: HandleChange;
  errors: Partial<FormData>;
}

export default function PersonalInfoStep({
  formData,
  handleChange,
  errors,
}: PersonalInfoStepProps) {
  return (
    <>
      <FormInput
        type="text"
        name="firstName"
        label="What is your first name?"
        value={formData.firstName}
        handleChange={handleChange}
        placeholder="Enter your first name"
        error={errors.firstName}
      />
      <FormInput
        type="text"
        name="familyName"
        label="What is your family name?"
        value={formData.familyName}
        handleChange={handleChange}
        placeholder="Enter your family name"
        error={errors.familyName}
      />
      <FormInput
        type="date"
        name="dateOfBirth"
        label="What is your date of birth?"
        value={formData.dateOfBirth}
        handleChange={handleChange}
        error={errors.dateOfBirth}
        //TODO: style the calendar-picker-indicator
      />
      <FormInput
        type="text"
        name="email"
        label="What is your email?"
        value={formData.email}
        handleChange={handleChange}
        placeholder="Enter your email address"
        error={errors.email}
      />
    </>
  );
}
