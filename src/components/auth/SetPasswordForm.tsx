import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { SetPasswordFormData, SetPasswordSchema } from "@/lib/schemas/auth";
import FormInput from "../ui/FormInput";

export interface PasswordFormErrors {
  password?: string[];
  confirmPassword?: string[];
}

interface SetPasswordFormProps {
  onSubmit: (data: SetPasswordFormData) => void;
  isSubmitting: boolean;
  submitButtonText: string;
  passwordLabel?: string;
  confirmPasswordLabel?: string;
}

export const SetPasswordForm: React.FC<SetPasswordFormProps> = ({
  onSubmit,
  isSubmitting,
  submitButtonText,
  passwordLabel = "New Password",
  confirmPasswordLabel = "Confirm New Password",
}) => {
  const [formData, setFormData] = useState<SetPasswordFormData>({
    password: "",
    confirmPassword: "",
  });
  const [validationErrors, setValidationErrors] = useState<PasswordFormErrors>(
    {}
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (validationErrors.password || validationErrors.confirmPassword) {
      setValidationErrors({});
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = await SetPasswordSchema.safeParseAsync(formData);
    if (!result.success) {
      const newErrors: PasswordFormErrors = {};
      result.error.errors.forEach((err) => {
        const pathKey = err.path[0] as keyof SetPasswordFormData;
        if (pathKey === "password" || pathKey === "confirmPassword") {
          newErrors[pathKey] = (newErrors[pathKey] || []).concat(err.message);
        }
      });
      setValidationErrors(newErrors);
      return;
    }
    onSubmit(result.data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <FormInput
        label={passwordLabel}
        name="password"
        type="password"
        value={formData.password}
        handleChange={handleInputChange}
        placeholder="••••••••"
        error={validationErrors.password}
      />
      <FormInput
        label={confirmPasswordLabel}
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        handleChange={handleInputChange}
        placeholder="••••••••"
        error={validationErrors.confirmPassword}
      />
      <Button
        type="submit"
        disabled={
          isSubmitting || !formData.password || !formData.confirmPassword
        }
        className="w-full bg-cerise-500 hover:bg-cerise-700 text-white font-flex py-3 rounded-lg transition-colors duration-200 flex items-center justify-center"
      >
        {isSubmitting ? <Spinner className="w-5 h-5" /> : submitButtonText}
      </Button>
    </form>
  );
};
