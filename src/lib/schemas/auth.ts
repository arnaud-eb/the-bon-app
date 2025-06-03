import { z } from "zod";

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email({ message: "Invalid email address." }),
});

export type ForgotPasswordFormData = z.infer<typeof ForgotPasswordSchema>;
