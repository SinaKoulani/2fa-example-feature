import { z } from "zod";

export const twoFactorSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(32, "Password must not exceed 32 characters."),
});

export type TwoFactorFormData = z.infer<typeof twoFactorSchema>;
