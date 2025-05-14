import React from "react";
import { Label } from "../ui/Label";
import { Input } from "../ui/Input";
import { FormData, HandleChange } from "./ApplicationForm";
import { cn } from "@/lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type: "text" | "date" | "email";
  name: keyof FormData;
  label: string;
  placeholder?: string;
  value?: string;
  handleChange: HandleChange;
  error?: Extract<FormData[keyof FormData], string | boolean | string[]>;
  className?: string;
  labelClassName?: string;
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
}) => {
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
        className="mt-1 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
        placeholder={placeholder}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormInput;
