import { z } from "zod";

export const otpSchema = z.object({
  code: z
    .string()
    .trim()
    .length(6, "Verification code must be 6 digits.")
    .regex(/^[0-9]{6}$/, "Verification code must contain only numbers."),
});

export type OtpFormData = z.infer<typeof otpSchema>;
