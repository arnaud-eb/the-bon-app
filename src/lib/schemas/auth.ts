import { z } from "zod";
import { validatePassword } from "../password-validation";

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Invalid email address." }),
});

export type ForgotPasswordFormData = z.infer<typeof ForgotPasswordSchema>;

// Schema for setting the initial password with advanced validation
export const SetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long.")
      .max(128, "Password must be less than 128 characters.")
      .refine(
        async (password) => {
          const result = await validatePassword(password);
          return result.isValid;
        },
        {
          message:
            "Password does not meet security requirements. Please create a stronger password that hasn't been compromised in data breaches.",
        }
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SetPasswordFormData = z.infer<typeof SetPasswordSchema>;

export const LoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export type LoginFormData = z.infer<typeof LoginSchema>;
