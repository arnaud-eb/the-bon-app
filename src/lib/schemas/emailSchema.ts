import { z } from "zod";

export const emailSchema = z.string().email();
export const fromEmailSchema = z.union([
  z.literal("info@thebond.lu"),
  z.object({
    email: z.literal("info@thebond.lu"),
    name: z.literal("The Bond Crew"),
  }),
]);
