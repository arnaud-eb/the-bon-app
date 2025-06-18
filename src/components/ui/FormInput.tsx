import React from "react";
import { Label } from "./Label";
import { Input } from "./Input";
import { cn } from "@/lib/utils";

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
  const hasError = Array.isArray(error) ? error.length > 0 : !!error;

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
      <Input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={cn(
          "mt-1 bg-white focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90",
          {
            "border-red-500": hasError,
            "border-pinkmimi": !hasError,
          }
        )}
        placeholder={placeholder}
      />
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
