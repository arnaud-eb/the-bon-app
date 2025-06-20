import React, { useState } from "react";
import { Label } from "./Label";
import { Input } from "./Input";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type: "text" | "date" | "email" | "password";
  name: string;
  label: string;
  placeholder?: string;
  value?: string;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string | string[];
  className?: string;
  labelClassName?: string;
  disabled?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  type,
  name,
  label,
  value,
  placeholder,
  handleChange,
  error,
  className,
  labelClassName,
  disabled,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const hasError = Array.isArray(error) ? error.length > 0 : !!error;

  const isPasswordField = type === "password";
  const inputType = isPasswordField && showPassword ? "text" : type;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={className}>
      <Label
        htmlFor={name}
        className={cn(
          "font-display italic text-bluepurple text-xl",
          labelClassName
        )}
      >
        {label}
      </Label>
      <div className="relative mt-1">
        <Input
          type={inputType}
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={cn(
            "bg-white focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90",
            {
              "border-red-500": hasError,
              "border-pinkmimi": !hasError,
              "pr-10": isPasswordField,
            }
          )}
          placeholder={placeholder}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-bluepurple/70 hover:text-bluepurple transition-colors cursor-pointer"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      {typeof error === "string" ? (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      ) : (
        Array.isArray(error) &&
        error.map((err, i) => (
          <p key={i} className="text-red-500 text-sm mt-1">
            {err}
          </p>
        ))
      )}
    </div>
  );
};

export default FormInput;
