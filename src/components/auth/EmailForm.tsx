import { useState } from "react";
import FormInput from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { emailSchema } from "@/lib/schemas/emailSchema";

interface EmailFormProps {
  onSubmit: (email: string) => void;
  isLoading: boolean;
  buttonText: string;
}

export const EmailForm = ({
  onSubmit,
  isLoading,
  buttonText,
}: EmailFormProps) => {
  const [email, setEmail] = useState("");
  const [validationError, setValidationError] = useState<string | string[]>([]);

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    if (validationError) {
      setValidationError([]);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = emailSchema.safeParse(email);
    if (validation.success) {
      onSubmit(email);
      setEmail("");
      setValidationError([]);
    } else {
      setValidationError(validation.error.errors[0].message);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <FormInput
        label="Your Email Address"
        name="email"
        type="email"
        value={email}
        handleChange={handleEmailChange}
        error={validationError}
        placeholder="Enter your email"
        labelClassName="text-lg"
        disabled={isLoading}
      />
      <Button
        type="submit"
        disabled={isLoading || !email}
        className="flex w-full mx-auto items-center justify-center rounded-lg bg-cerise-500 py-3 text-base font-flex text-white transition-colors duration-200 hover:bg-cerise-700"
      >
        {isLoading ? <Spinner className="h-5 w-5" /> : buttonText}
      </Button>
    </form>
  );
};
