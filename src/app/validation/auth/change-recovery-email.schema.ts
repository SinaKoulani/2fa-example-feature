import { z } from "zod";

export const changeRecoveryEmailSchema = z.object({
  password: z.string().min(1, "Two-factor password is required."),

  newRecoveryEmail: z
    .string()
    .min(1, "Recovery email is required.")
    .email("Please enter a valid recovery email address."),
});

export type ChangeRecoveryEmailFormData = z.infer<
  typeof changeRecoveryEmailSchema
>;
